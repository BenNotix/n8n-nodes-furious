import type {
	IDataObject,
	INodeExecutionData,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
	IPollFunctions,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { furiousSearch, furiousSearchPaginated } from '../Furious/GenericFunctions';
import type { FuriousResourceMeta } from '../Furious/resources';
import { FURIOUS_RESOURCES } from '../Furious/resources';

/** Update-date fields used as the watermark for the Updated Item event. */
const UPDATE_FIELD_CANDIDATES = ['updated_at', 'last_update_at', 'last_updated_at'];

/** One request per poll run - never page with offsets inside a single call. */
const POLL_PAGE_MAX = 250;

/** How many boundary records to capture when initializing the update watermark. */
const INIT_SEEN_LIMIT = 5000;

/** Documented Furious date formats: Y-m-d and Y-m-d H:i(:s). */
const VALID_WATERMARK = /^\d{4}-\d{2}-\d{2}( \d{2}:\d{2}(:\d{2})?)?$/;

/**
 * Pollable resources: searchable and exposing an `id` field, which the
 * watermarks rely on.
 */
const pollableEntries = Object.entries(FURIOUS_RESOURCES).filter(
	([, meta]) =>
		meta.entity !== null &&
		meta.operations.search !== undefined &&
		meta.operations.search.fields.includes('id'),
);

function toOptions(entries: Array<[string, FuriousResourceMeta]>): INodePropertyOptions[] {
	return entries
		.map(([resource, meta]) => ({ name: meta.displayName, value: resource }))
		.sort((a, b) => a.name.localeCompare(b.name));
}

function updateFieldFor(meta: FuriousResourceMeta): string | undefined {
	const fields = meta.operations.search?.fields ?? [];
	return UPDATE_FIELD_CANDIDATES.find((field) => fields.includes(field));
}

const newItemResourceOptions = toOptions(pollableEntries);
const updatedItemResourceOptions = toOptions(
	pollableEntries.filter(([, meta]) => updateFieldFor(meta) !== undefined),
);

/**
 * Whether a value may advance the update watermark: well-formed and not
 * further than ~2 days in the future (guards against a single future-dated
 * or malformed record poisoning the watermark forever).
 */
function isValidWatermarkValue(value: string, horizon: string): boolean {
	return VALID_WATERMARK.test(value) && value <= horizon;
}

function watermarkHorizon(): string {
	return `${new Date(Date.now() + 48 * 3600 * 1000).toISOString().slice(0, 10)} 23:59:59`;
}

function maxNumericId(items: IDataObject[], fallback: number): number {
	return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), fallback);
}

// Trigger nodes cannot be used as AI tools and `usableAsTool` only accepts `true`,
// so the property is intentionally absent here.

export class FuriousPollingTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Furious Polling Trigger',
		name: 'furiousPollingTrigger',
		icon: { light: 'file:../../icons/furious.svg', dark: 'file:../../icons/furious.dark.svg' },
		group: ['trigger'],
		version: 1,
		polling: true,
		subtitle:
			'={{($parameter["event"] === "updatedItem" ? "Updated: " : "New: ") + $parameter["watchResource"]}}',
		description:
			'Starts a workflow when records are created or updated in Furious, by polling the search API',
		defaults: {
			name: 'Furious Polling Trigger',
		},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		builderHint: {
			searchHint:
				'Starts a workflow when Furious records are created or updated, by polling the search API on a schedule. Needs no configuration in Furious, so it is the default choice for reacting to Furious changes.',
			relatedNodes: [
				{
					nodeType: 'n8n-nodes-furious.furious',
					relationHint: 'Acts on the new or updated record',
				},
			],
		},
		credentials: [
			{
				name: 'furiousApi',
				required: true,
			},
		],
		properties: [
			{
				displayName:
					'Polls the Furious search API on the schedule below and emits only what changed since the previous poll. No webhook configuration is needed in Furious, and every workflow can have its own polling trigger.',
				name: 'notice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				options: [
					{
						name: 'New Item',
						value: 'newItem',
						description: 'Trigger on newly created records, tracked by ID',
					},
					{
						name: 'Updated Item',
						value: 'updatedItem',
						description:
							'Trigger on updated records, tracked by the update date field. On modules where that field has day precision, an item fires at most once per distinct update date.',
					},
				],
				default: 'newItem',
			},
			{
				displayName: 'Resource',
				name: 'watchResource',
				type: 'options',
				required: true,
				noDataExpression: true,
				options: newItemResourceOptions,
				default: 'crm',
				description: 'Resource to watch. All documented fields of the record are returned.',
				displayOptions: {
					show: { event: ['newItem'] },
				},
			},
			{
				displayName: 'Resource',
				name: 'watchResource',
				type: 'options',
				required: true,
				noDataExpression: true,
				options: updatedItemResourceOptions,
				default: 'crm',
				description:
					'Resource to watch (only resources with an update date field). All documented fields of the record are returned.',
				displayOptions: {
					show: { event: ['updatedItem'] },
				},
			},
			{
				displayName: 'Options',
				name: 'options',
				type: 'collection',
				placeholder: 'Add option',
				default: {},
				options: [
					{
						displayName: 'Max Items',
						name: 'maxItems',
						type: 'number',
						typeOptions: { minValue: 1, maxValue: 250 },
						default: 250,
						description:
							'Maximum number of records fetched per poll run (up to 250, the API page size). Any backlog is picked up by the following runs.',
					},
				],
			},
		],
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const event = this.getNodeParameter('event') as string;
		const resource = this.getNodeParameter('watchResource') as string;
		const options = this.getNodeParameter('options', {}) as { maxItems?: number };
		const maxItems = Math.min(Math.max(options.maxItems ?? POLL_PAGE_MAX, 1), POLL_PAGE_MAX);

		const meta = FURIOUS_RESOURCES[resource];
		if (meta?.entity == null || meta.operations.search === undefined) {
			throw new NodeOperationError(
				this.getNode(),
				`The resource "${resource}" cannot be polled - it has no search operation`,
			);
		}
		const fields = meta.operations.search.fields;

		const updateField = updateFieldFor(meta);
		if (event === 'updatedItem' && updateField === undefined) {
			throw new NodeOperationError(
				this.getNode(),
				`The resource "${meta.displayName}" has no update date field - use the New Item event instead`,
			);
		}

		// Sample run from the editor: return the latest records, do not touch state
		if (this.getMode() === 'manual') {
			const sortField = event === 'updatedItem' ? (updateField as string) : 'id';
			const { items } = await furiousSearch.call(this, meta.path, meta.entity, {
				fields,
				sort: [{ field: sortField, direction: 'desc' }],
				limit: 10,
			});
			if (items.length === 0) {
				return null;
			}
			return [this.helpers.returnJsonArray(items)];
		}

		// Reset the watermark when the node is repointed at another resource/event
		const staticData = this.getWorkflowStaticData('node');
		const stateKey = `${resource}:${event}`;
		if (staticData.stateKey !== stateKey) {
			delete staticData.lastId;
			delete staticData.watermark;
			delete staticData.seen;
			delete staticData.drainCursor;
			delete staticData.watermarkExclusive;
			staticData.stateKey = stateKey;
		}

		if (event === 'newItem') {
			return await pollNewItems.call(this, meta, fields, maxItems, staticData);
		}
		return await pollUpdatedItems.call(
			this,
			meta,
			fields,
			updateField as string,
			maxItems,
			staticData,
		);
	}
}

/**
 * New Item: strictly-increasing ID watermark - no duplicates, and no gaps as
 * long as the API exposes IDs in creation order.
 */
async function pollNewItems(
	this: IPollFunctions,
	meta: FuriousResourceMeta,
	fields: string[],
	maxItems: number,
	staticData: IDataObject,
): Promise<INodeExecutionData[][] | null> {
	const entity = meta.entity as string;
	const lastId = staticData.lastId as number | undefined;

	// First activation: start from the current maximum ID without backfilling
	if (lastId === undefined) {
		const { items } = await furiousSearch.call(this, meta.path, entity, {
			fields: ['id'],
			sort: [{ field: 'id', direction: 'desc' }],
			limit: 1,
		});
		staticData.lastId = items.length > 0 ? Number(items[0].id) || 0 : 0;
		return null;
	}

	const items = await furiousSearchPaginated.call(
		this,
		meta.path,
		entity,
		{
			fields,
			filters: [{ field: 'id', operator: 'gt', value: String(lastId) }],
			sort: [{ field: 'id', direction: 'asc' }],
		},
		false,
		maxItems,
	);
	if (items.length === 0) {
		return null;
	}
	staticData.lastId = maxNumericId(items, lastId);
	return [this.helpers.returnJsonArray(items)];
}

/**
 * Updated Item: watermark on the update date field.
 *
 * Values compare lexicographically in both documented formats (Y-m-d,
 * Y-m-d H:i:s). A `seen` (ID -> value) map deduplicates the records already
 * emitted at the watermark boundary. When a single boundary value holds more
 * than one page of records, the boundary is drained with a value-based cursor
 * (`updateField eq W` + `id gt cursor`), which is immune to row shifts; the
 * watermark itself only ever advances from a fresh offset-0 `gte` sweep, so
 * records that enter the boundary during a drain are swept up before the
 * watermark moves past them.
 */
async function pollUpdatedItems(
	this: IPollFunctions,
	meta: FuriousResourceMeta,
	fields: string[],
	updateField: string,
	maxItems: number,
	staticData: IDataObject,
): Promise<INodeExecutionData[][] | null> {
	const entity = meta.entity as string;
	const watermark = staticData.watermark as string | undefined;
	const seen = (staticData.seen ?? {}) as IDataObject;

	if (watermark === undefined) {
		return await initializeUpdatedWatermark.call(this, meta, updateField, staticData);
	}

	// Drain in progress: continue through the boundary with the ID cursor
	const drainCursor = staticData.drainCursor as number | undefined;
	if (drainCursor !== undefined) {
		const page = await furiousSearchPaginated.call(
			this,
			meta.path,
			entity,
			{
				fields,
				filters: [
					{ field: updateField, operator: 'eq', value: watermark },
					{ field: 'id', operator: 'gt', value: String(drainCursor) },
				],
				sort: [{ field: 'id', direction: 'asc' }],
			},
			false,
			maxItems,
		);
		const fresh = page.filter(
			(item) => String(seen[String(item.id)] ?? '') !== String(item[updateField] ?? ''),
		);
		for (const item of page) {
			seen[String(item.id)] = String(item[updateField] ?? '');
		}
		if (page.length === maxItems) {
			staticData.drainCursor = maxNumericId(page, drainCursor);
		} else {
			// Boundary drained - the next poll runs a fresh offset-0 sweep
			delete staticData.drainCursor;
		}
		staticData.seen = seen;
		return fresh.length > 0 ? [this.helpers.returnJsonArray(fresh)] : null;
	}

	// Fresh sweep from the watermark. `gt` only right after an init whose
	// boundary was too large to capture (watermarkExclusive).
	const operator = staticData.watermarkExclusive === true ? 'gt' : 'gte';
	const fetched = await furiousSearchPaginated.call(
		this,
		meta.path,
		entity,
		{
			fields,
			filters: [{ field: updateField, operator, value: watermark }],
			sort: [
				{ field: updateField, direction: 'asc' },
				{ field: 'id', direction: 'asc' },
			],
		},
		false,
		maxItems,
	);
	if (fetched.length === 0) {
		return null;
	}

	const fresh = fetched.filter(
		(item) => String(seen[String(item.id)] ?? '') !== String(item[updateField] ?? ''),
	);

	// Advance the watermark using valid values only, so a single future-dated
	// or malformed record cannot poison it
	const horizon = watermarkHorizon();
	let newWatermark = watermark;
	for (const item of fetched) {
		const value = String(item[updateField] ?? '');
		seen[String(item.id)] = value;
		if (value > newWatermark && isValidWatermarkValue(value, horizon)) {
			newWatermark = value;
		}
	}

	if (fetched.length === maxItems && newWatermark === watermark) {
		// One boundary value fills the whole page - switch to the cursor drain
		staticData.drainCursor = maxNumericId(fetched, 0);
	}

	if (newWatermark !== watermark) {
		delete staticData.watermarkExclusive;
		const pruned: IDataObject = {};
		for (const [id, value] of Object.entries(seen)) {
			if (String(value) >= newWatermark) {
				pruned[id] = value;
			}
		}
		staticData.seen = pruned;
		staticData.watermark = newWatermark;
	} else {
		staticData.seen = seen;
	}

	return fresh.length > 0 ? [this.helpers.returnJsonArray(fresh)] : null;
}

/**
 * First activation: take the newest valid update date as the watermark and
 * remember every record already at that boundary (value-based cursor pages),
 * without emitting anything.
 */
async function initializeUpdatedWatermark(
	this: IPollFunctions,
	meta: FuriousResourceMeta,
	updateField: string,
	staticData: IDataObject,
): Promise<null> {
	const entity = meta.entity as string;
	const { items } = await furiousSearch.call(this, meta.path, entity, {
		fields: ['id', updateField],
		sort: [{ field: updateField, direction: 'desc' }],
		limit: 1,
	});
	if (items.length === 0) {
		// Empty module - retry initialization on the next poll
		return null;
	}

	let watermark = String(items[0][updateField] ?? '');
	if (!isValidWatermarkValue(watermark, watermarkHorizon())) {
		// Malformed or far-future newest value - anchor on today instead
		watermark = new Date().toISOString().slice(0, 10);
	}

	const initialSeen: IDataObject = {};
	let cursor = 0;
	let overflow = false;
	for (;;) {
		const page = await furiousSearchPaginated.call(
			this,
			meta.path,
			entity,
			{
				fields: ['id', updateField],
				filters: [
					{ field: updateField, operator: 'gte', value: watermark },
					{ field: 'id', operator: 'gt', value: String(cursor) },
				],
				sort: [{ field: 'id', direction: 'asc' }],
			},
			false,
			POLL_PAGE_MAX,
		);
		for (const item of page) {
			initialSeen[String(item.id)] = String(item[updateField] ?? '');
		}
		if (page.length < POLL_PAGE_MAX) {
			break;
		}
		cursor = maxNumericId(page, cursor);
		if (Object.keys(initialSeen).length >= INIT_SEEN_LIMIT) {
			// Boundary too large to snapshot - start strictly after it instead
			// of re-emitting pre-activation records as spurious updates
			overflow = true;
			break;
		}
	}

	staticData.watermark = watermark;
	staticData.seen = overflow ? {} : initialSeen;
	if (overflow) {
		staticData.watermarkExclusive = true;
	}
	return null;
}
