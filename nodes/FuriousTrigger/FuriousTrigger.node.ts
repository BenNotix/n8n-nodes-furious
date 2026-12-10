import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	IDataObject,
	INodeExecutionData,
	INodeProperties,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
	IPollFunctions,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { furiousSearch } from '../Furious/GenericFunctions';
import { FURIOUS_RESOURCES } from '../Furious/resources';
import { pollingProperties, runPoll } from './polling';

/**
 * Resources the trigger can enrich from: they must be searchable and expose an
 * `id` field to look the record up by.
 */
const enrichableResourceOptions: INodePropertyOptions[] = Object.entries(FURIOUS_RESOURCES)
	.filter(
		([, meta]) =>
			meta.entity !== null &&
			meta.operations.search !== undefined &&
			meta.operations.search.fields.includes('id'),
	)
	.map(([resource, meta]) => ({ name: meta.displayName, value: resource }))
	.sort((a, b) => a.name.localeCompare(b.name));

interface WebhookOptions {
	eventField?: string;
	expectedToken?: string;
	idField?: string;
	onlyEvents?: string;
	verificationField?: string;
}

/** Shows the parameters of one event source only. */
function forSource(
	source: 'webhook' | 'polling',
	properties: INodeProperties[],
): INodeProperties[] {
	return properties.map((property) => ({
		...property,
		displayOptions: {
			...property.displayOptions,
			show: { ...property.displayOptions?.show, eventSource: [source] },
		},
	}));
}

/** Constant-time comparison. Hashing first gives both sides the same length. */
function tokensMatch(provided: string, expected: string): boolean {
	const providedHash = createHash('sha256').update(provided).digest();
	const expectedHash = createHash('sha256').update(expected).digest();
	return timingSafeEqual(providedHash, expectedHash);
}

const webhookProperties: INodeProperties[] = [
	{
		displayName: 'Paste the production URL into a Furious event configuration. See the README.',
		name: 'notice',
		type: 'notice',
		default: '',
	},
	{
		displayName: 'Fetch Full Record',
		name: 'enrich',
		type: 'boolean',
		default: false,
		description:
			'Whether to fetch the complete record from the Furious API using an ID found in the webhook payload. Requires a Furious API credential.',
	},
	{
		displayName: 'Resource',
		name: 'enrichResource',
		type: 'options',
		noDataExpression: true,
		options: enrichableResourceOptions,
		default: 'crm',
		description: 'Resource to fetch the full record from',
		displayOptions: {
			show: {
				enrich: [true],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'webhookOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Event Field',
				name: 'eventField',
				type: 'string',
				default: 'event',
				description:
					'Name of the payload field that identifies the event. Used with Only Events. Add it as a webhook variable in the Furious event configuration.',
			},
			{
				displayName: 'Expected Token',
				name: 'expectedToken',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				description:
					'Shared secret that every call must carry in the Verification Field. Calls without it are rejected with a 401.',
			},
			{
				displayName: 'ID Field in Payload',
				name: 'idField',
				type: 'string',
				default: 'id',
				description:
					'Name of the webhook payload field that contains the record ID. Used with Fetch Full Record.',
			},
			{
				displayName: 'Only Events',
				name: 'onlyEvents',
				type: 'string',
				default: '',
				placeholder: 'e.g. proposal_created, invoice_paid',
				description:
					'Comma-separated list of accepted values for the Event Field. Other calls get a 200 but do not start the workflow.',
			},
			{
				displayName: 'Verification Field',
				name: 'verificationField',
				type: 'string',
				default: 'token',
				description: 'Name of the payload field that carries the Expected Token',
			},
		],
	},
];

// Trigger nodes cannot be used as AI tools and `usableAsTool` only accepts `true`,
// so the property is intentionally absent here.

export class FuriousTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Furious Trigger',
		name: 'furiousTrigger',
		icon: { light: 'file:../../icons/furious.svg', dark: 'file:../../icons/furious.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle:
			'={{$parameter["eventSource"] === "polling" ? ($parameter["event"] === "updatedItem" ? "Updated: " : "New: ") + $parameter["watchResource"] : "Webhook"}}',
		description:
			'Starts a workflow when a Furious webhook event arrives, or when records are created or updated in Furious',
		defaults: {
			name: 'Furious Trigger',
		},
		// The polling source runs on the Poll Times schedule, the webhook source on incoming calls
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		builderHint: {
			searchHint:
				'Starts a workflow on Furious changes. The Polling event source detects new or updated records with no setup in Furious, so it is the default choice. The Webhook event source receives Furious webhook events; Furious has no webhook registration API, so the user must paste the production URL into the Furious event configuration by hand.',
			relatedNodes: [
				{
					nodeType: 'n8n-nodes-furious.furious',
					relationHint: 'Reads or updates the record the event refers to',
				},
			],
		},
		// Optional for the webhook source without Fetch Full Record; polling needs it
		credentials: [
			{
				name: 'furiousApi',
				required: false,
			},
		],
		webhooks: [
			{
				name: 'default',
				// An empty method registers no webhook, so the polling source has none
				httpMethod: '={{$parameter["eventSource"] === "polling" ? "" : "POST"}}',
				responseMode: 'onReceived',
				path: 'webhook',
				ndvHideUrl: '={{$parameter["eventSource"] === "polling"}}',
				ndvHideMethod: '={{$parameter["eventSource"] === "polling"}}',
			},
		],
		properties: [
			{
				displayName: 'Event Source',
				name: 'eventSource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Webhook',
						value: 'webhook',
						description:
							'Furious calls this workflow when an event configured in Furious occurs. Poll Times is not used.',
					},
					{
						name: 'Polling',
						value: 'polling',
						description:
							'Checks Furious on the Poll Times schedule for new or updated records. Needs no setup in Furious.',
					},
				],
				default: 'webhook',
			},
			...forSource('webhook', webhookProperties),
			...forSource('polling', pollingProperties),
		],
	};

	// Furious has no API to manage webhooks: they are configured by hand in the
	// Furious UI, so there is nothing to register, check or remove.
	webhookMethods = {
		default: {
			async checkExists(): Promise<boolean> {
				return true;
			},
			async create(): Promise<boolean> {
				return true;
			},
			async delete(): Promise<boolean> {
				return true;
			},
		},
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		// The webhook source receives its events on the webhook instead
		if (this.getNodeParameter('eventSource', 'webhook') !== 'polling') {
			return null;
		}
		return await runPoll.call(this);
	}

	// Only the webhook source registers a webhook, so only it reaches this method
	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const bodyData = this.getBodyData();
		const body: IDataObject = Array.isArray(bodyData)
			? { data: bodyData }
			: ((bodyData ?? {}) as IDataObject);
		const options = this.getNodeParameter('webhookOptions', {}) as WebhookOptions;

		const expectedToken = options.expectedToken ?? '';
		if (expectedToken !== '') {
			const verificationField = options.verificationField || 'token';
			const providedToken = body[verificationField];
			// Compare as strings: Furious may deliver numeric variables as JSON numbers
			if (
				providedToken === undefined ||
				providedToken === null ||
				!tokensMatch(String(providedToken), expectedToken)
			) {
				const response = this.getResponseObject();
				response.status(401).json({ success: false, message: 'Invalid webhook token' });
				return { noWebhookResponse: true };
			}
			// Keep the secret out of the workflow data
			delete body[verificationField];
		}

		const onlyEvents = options.onlyEvents ?? '';
		if (onlyEvents.trim() !== '') {
			const eventField = options.eventField || 'event';
			const accepted = onlyEvents
				.split(',')
				.map((event) => event.trim())
				.filter((event) => event.length > 0);
			const received = String(body[eventField] ?? '');
			if (!accepted.includes(received)) {
				// Not an error: another workflow handles this event. Acknowledge
				// with a 200 so the Furious webhook log stays green.
				const response = this.getResponseObject();
				response.status(200).json({ success: true, ignored: true });
				return { noWebhookResponse: true };
			}
		}

		let output: IDataObject = body;
		if (this.getNodeParameter('enrich', false) as boolean) {
			output = { ...body, record: null };
			const resource = this.getNodeParameter('enrichResource') as string;
			const idField = options.idField || 'id';
			const meta = FURIOUS_RESOURCES[resource];
			const idValue = body[idField];

			if (meta?.entity == null || meta.operations.search === undefined) {
				output.enrichError = `Resource "${resource}" cannot be searched`;
			} else if (idValue === undefined || idValue === null || idValue === '') {
				output.enrichError = `Field "${idField}" is missing from the webhook payload - add the ID variable to the webhook in Furious`;
			} else {
				try {
					const { items } = await furiousSearch.call(this, meta.path, meta.entity, {
						fields: meta.operations.search.fields,
						filters: [{ field: 'id', operator: 'eq', value: String(idValue) }],
						limit: 1,
					});
					const record = items[0];
					if (record === undefined) {
						output.enrichError = `No ${meta.displayName} found with ID ${String(idValue)}`;
					} else if (String(record.id) !== String(idValue)) {
						// Guard against the server ignoring the id filter and
						// returning an arbitrary record
						output.enrichError = `Furious returned a record with ID ${String(record.id)} instead of ${String(idValue)} - the ID filter may not be supported for this resource`;
					} else {
						output.record = record;
					}
				} catch (error) {
					// Never lose the event because the enrichment call failed:
					// deliver the raw payload with the error attached instead
					output.enrichError = (error as Error).message;
				}
			}
		}

		return {
			workflowData: [this.helpers.returnJsonArray([output])],
		};
	}
}
