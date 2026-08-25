// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Invoice Milestone module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const invoiceMilestoneOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['invoiceMilestone'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create an invoice milestone',
				action: 'Create an invoice milestone',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an invoice milestone',
				action: 'Delete an invoice milestone',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update an invoice milestone',
				action: 'Update an invoice milestone',
			},
		],
		default: 'create',
	},
];

export const invoiceMilestoneFields: INodeProperties[] = [
	{
		displayName: 'Proposal ID',
		name: 'proposal_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'The proposal (Dxxxxxxx)',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		description: 'Amount of the milestone',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Automatic Invoice',
				name: 'automatic_invoice',
				type: 'number',
				default: 0,
				description: 'Automatic invoicing (0|1)',
			},
			{
				displayName: 'Automatic Invoice Rows',
				name: 'automatic_invoice_rows',
				type: 'number',
				default: 0,
				description: 'Automatic invoice rows (0|1, default: 1)',
			},
			{
				displayName: 'Contact ID',
				name: 'contact_id',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Create Invoice',
				name: 'create_invoice',
				type: 'number',
				default: 0,
				description: 'Create the invoice',
			},
			{
				displayName: 'Details',
				name: 'details',
				type: 'string',
				default: '',
				description: 'Invoice details',
			},
			{
				displayName: 'Invoice Date',
				name: 'invoice_date',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
			},
			{
				displayName: 'Mode',
				name: 'mode',
				type: 'string',
				default: '',
				description: 'Invoice numbering mode (auto | new, default: auto)',
			},
			{
				displayName: 'Payment Date',
				name: 'payment_date',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
			},
			{
				displayName: 'Period End',
				name: 'period_end',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Covered period end',
			},
			{
				displayName: 'Period Start',
				name: 'period_start',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Covered period start',
			},
		],
	},
	{
		displayName: 'ID System',
		name: 'id_system',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to update',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['update'] },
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
			show: { resource: ['invoiceMilestone'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Contact ID',
				name: 'contact_id',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Invoice Date',
				name: 'invoice_date',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
			},
			{
				displayName: 'Invoice Rows',
				name: 'invoice_rows',
				type: 'string',
				default: '',
				description: 'Invoice row(s). Comma-separated list or JSON array.',
			},
			{
				displayName: 'Period End',
				name: 'period_end',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Covered period end',
			},
			{
				displayName: 'Period Start',
				name: 'period_start',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Covered period start',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'string',
				default: '',
				description: 'Comma-separated list or JSON array',
			},
		],
	},
	{
		displayName: 'ID System',
		name: 'id_system',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to delete',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['delete'] },
		},
	},
];
