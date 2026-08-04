import type {
	IDataObject,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { furiousSearch } from '../Furious/GenericFunctions';
import { FURIOUS_RESOURCES } from '../Furious/resources';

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

// Trigger nodes cannot be used as AI tools and `usableAsTool` only accepts `true`,
// so the property is intentionally absent here.
// eslint-disable-next-line @n8n/community-nodes/node-usable-as-tool
export class FuriousTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Furious Trigger',
		name: 'furiousTrigger',
		icon: { light: 'file:../../icons/furious.svg', dark: 'file:../../icons/furious.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle:
			'={{$parameter["onlyEvents"] || ($parameter["enrich"] ? "Webhook + full record" : "Webhook")}}',
		description: 'Starts a workflow when a Furious webhook event arrives',
		defaults: {
			name: 'Furious Trigger',
		},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'furiousApi',
				required: false,
			},
		],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName:
					"Furious does not register webhooks automatically. In Furious, enable the webhook service (Configuration > General configuration > Webhook configuration), then open Configuration > Messages & Automation > Events configuration, edit the event you want, select the webhook channel and paste this node's production webhook URL. The variables you pick there become the fields of the payload received here. Tip: add an 'event' variable identifying each event — it lets this node filter with Only Events, and lets a single hub workflow route several event types to sub-workflows (see the README).",
				name: 'notice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Expected Token',
				name: 'expectedToken',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				description:
					'Optional shared secret. Furious does not sign its webhook calls: add a webhook variable with this exact value in the Furious event configuration, and calls that do not carry it are rejected with a 401. Leave empty to accept every call.',
			},
			{
				displayName: 'Token Field',
				name: 'tokenField',
				// This is the NAME of the payload field, not the secret itself —
				// masking it would only hurt usability.
				// eslint-disable-next-line n8n-nodes-base/node-param-type-options-password-missing
				type: 'string',
				default: 'token',
				description: 'Name of the payload field that carries the shared secret',
				displayOptions: {
					hide: {
						expectedToken: [''],
					},
				},
			},
			{
				displayName: 'Only Events',
				name: 'onlyEvents',
				type: 'string',
				default: '',
				placeholder: 'proposal_created, invoice_paid',
				description:
					'Comma-separated list of accepted values for the event field. Calls whose event does not match are acknowledged with a 200 but do not start the workflow. Leave empty to accept every call.',
			},
			{
				displayName: 'Event Field',
				name: 'eventField',
				type: 'string',
				default: 'event',
				description:
					'Name of the payload field that identifies the event. Add it as a webhook variable in the Furious event configuration.',
				displayOptions: {
					hide: {
						onlyEvents: [''],
					},
				},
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
				name: 'resource',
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
				displayName: 'ID Field in Payload',
				name: 'idField',
				type: 'string',
				default: 'id',
				description:
					'Name of the webhook payload field that contains the record ID. Add the ID variable to the webhook in the Furious event configuration.',
				displayOptions: {
					show: {
						enrich: [true],
					},
				},
			},
		],
	};

	// Furious offers no API to manage webhooks — they are configured by hand in
	// the Furious UI, so the standard lifecycle hooks are no-ops.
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

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const bodyData = this.getBodyData();
		const body: IDataObject = Array.isArray(bodyData)
			? { data: bodyData }
			: ((bodyData ?? {}) as IDataObject);

		const expectedToken = this.getNodeParameter('expectedToken') as string;
		if (expectedToken !== '') {
			const tokenField = this.getNodeParameter('tokenField') as string;
			const providedToken = body[tokenField];
			// Compare as strings — Furious may deliver numeric variables as JSON numbers
			if (providedToken === undefined || String(providedToken) !== expectedToken) {
				const response = this.getResponseObject();
				response.status(401).json({ success: false, message: 'Invalid webhook token' });
				return { noWebhookResponse: true };
			}
			// The secret has done its job — keep it out of the workflow data
			delete body[tokenField];
		}

		const onlyEvents = this.getNodeParameter('onlyEvents') as string;
		if (onlyEvents.trim() !== '') {
			const eventField = this.getNodeParameter('eventField') as string;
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
		if (this.getNodeParameter('enrich') as boolean) {
			output = { ...body, record: null };
			const resource = this.getNodeParameter('resource') as string;
			const idField = this.getNodeParameter('idField') as string;
			const meta = FURIOUS_RESOURCES[resource];
			const idValue = body[idField];

			if (meta?.entity == null || meta.operations.search === undefined) {
				output.enrichError = `Resource "${resource}" cannot be searched`;
			} else if (idValue === undefined || idValue === null || idValue === '') {
				output.enrichError = `Field "${idField}" is missing from the webhook payload — add the ID variable to the webhook in Furious`;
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
						output.enrichError = `Furious returned a record with ID ${String(record.id)} instead of ${String(idValue)} — the ID filter may not be supported for this resource`;
					} else {
						output.record = record;
					}
				} catch (error) {
					// Never lose the event because the enrichment call failed —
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
