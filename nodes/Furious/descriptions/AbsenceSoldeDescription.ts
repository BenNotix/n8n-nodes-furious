// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (ABSENCE SOLDE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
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
				description: 'Create a absence balance',
				action: 'Create a absence balance',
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
		displayName: 'Solde Cp',
		name: 'solde_cp',
		type: 'number',
		required: true,
		default: 0,
		description: 'CP',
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
				placeholder: 'YYYY-MM-DD',
				description: 'Date de prise en compte',
			},
			{
				displayName: 'Apply Date Rtt',
				name: 'apply_date_rtt',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'RTT date',
			},
			{
				displayName: 'Comment',
				name: 'comment',
				type: 'string',
				default: '',
				description: 'Commentaire',
			},
			{
				displayName: 'Solde Recup',
				name: 'solde_recup',
				type: 'number',
				default: 0,
				description: 'Récupération',
			},
			{
				displayName: 'Solde Rtt',
				name: 'solde_rtt',
				type: 'number',
				default: 0,
				description: 'RTT',
			},
		],
	},
];
