// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Event module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const eventsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['events'] },
		},
		options: [
			{
				name: 'Update',
				value: 'update',
				description: 'Update an event',
				action: 'Update an event',
			},
		],
		default: 'update',
	},
];

export const eventsFields: INodeProperties[] = [
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to update',
		displayOptions: {
			show: { resource: ['events'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['events'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Active',
				name: 'active',
				type: 'number',
				default: 0,
				description: 'Active (0 | 1)',
			},
			{
				displayName: 'Available Authorizations',
				name: 'available_authorizations',
				type: 'string',
				default: '',
				description:
					"Available authorizations (list of authorization codes if recipients = 'levels'. Possible values: admin | direction | back_office | business | project | team). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Bus',
				name: 'available_bus',
				type: 'string',
				default: '',
				description:
					"Available BUs (list of BU codes if recipients = 'bu'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Clients',
				name: 'available_clients',
				type: 'string',
				default: '',
				description:
					"Available clients (list of contact IDs if recipients = 'external'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Users',
				name: 'available_users',
				type: 'string',
				default: '',
				description:
					"Available users (list of user usernames if recipients = 'users'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Channels',
				name: 'channels',
				type: 'string',
				default: '',
				description:
					'Channels (email | chat | furious_notification | furious_webhook). Comma-separated list or JSON array.',
			},
			{
				displayName: 'Entity',
				name: 'entity',
				type: 'string',
				default: '',
				description: 'Entity (the entity slugs of your instance)',
			},
			{
				displayName: 'Excluded Users',
				name: 'excluded_users',
				type: 'string',
				default: '',
				description: 'Excluded users (list of user usernames). Comma-separated list or JSON array.',
			},
			{
				displayName: 'Recipients',
				name: 'recipients',
				type: 'string',
				default: '',
				description:
					'Recipients (all | levels | manager | owner_manager | users | bu | bu_manager | external | related_external | owner)',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Template',
				name: 'template',
				type: 'string',
				default: '',
				description: 'Template (normal | error | none)',
			},
			{
				displayName: 'Trigger At',
				name: 'trigger_at',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description:
					'Trigger at (only if the event is a campaign), takes priority over trigger_period if set',
			},
			{
				displayName: 'Trigger Day',
				name: 'trigger_day',
				type: 'number',
				default: 0,
				description:
					'Trigger day (only if the event is a campaign and if trigger_period is "weekly"): Sunday: 0 | Monday: 1 | Tuesday: 2 | Wednesday: 3 | Thursday: 4 | Friday: 5 | Saturday: 6',
			},
			{
				displayName: 'Trigger Period',
				name: 'trigger_period',
				type: 'string',
				default: '',
				description:
					'Trigger period (only if the event is a campaign): morning | evening | weekly | end_of_month',
			},
			{
				displayName: 'Webhook URL',
				name: 'webhook_url',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Webhook Variables',
				name: 'webhook_variables',
				type: 'string',
				default: '',
				description:
					'Webhook variables (list of the desired variables). Comma-separated list or JSON array.',
			},
		],
	},
];
