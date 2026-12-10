// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Absence Balance module).
// Do not edit by hand - update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const absenceSoldeOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['absenceSolde'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create an absence balance',
				action: 'Create an absence balance',
			},
		],
		default: 'create',
	},
];

export const absenceSoldeFields: INodeProperties[] = [
	{
		displayName: 'Pseudo',
		name: 'pseudo',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['absenceSolde'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Paid Leave Balance',
		name: 'solde_cp',
		type: 'number',
		required: true,
		default: 0,
		description: 'Paid leave balance (CP)',
		displayOptions: {
			show: { resource: ['absenceSolde'], operation: ['create'] },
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
			show: { resource: ['absenceSolde'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Apply Date',
				name: 'apply_date',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Effective date',
			},
			{
				displayName: 'Comment',
				name: 'comment',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Recovery Leave Balance',
				name: 'solde_recup',
				type: 'number',
				default: 0,
				description: 'Recovery time balance',
			},
			{
				displayName: 'RTT Application Date',
				name: 'apply_date_rtt',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'RTT date',
			},
			{
				displayName: 'RTT Balance',
				name: 'solde_rtt',
				type: 'number',
				default: 0,
			},
		],
	},
];
