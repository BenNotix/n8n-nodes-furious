// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (EMAIL EXTERNE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const externalEmailOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['externalEmail'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve external email items, with optional filters',
				action: 'Get many external email items',
			},
		],
		default: 'search',
	},
];

export const externalEmailFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['externalEmail'], operation: ['search'] },
		},
		options: [
			{ name: 'Attachment', value: 'attachment', description: 'Contenu du PDF encodé en base 64' },
			{ name: 'Author', value: 'author', description: 'Auteur' },
			{ name: 'Content', value: 'content', description: 'Contenu' },
			{ name: 'ID', value: 'id' },
			{ name: 'Recipient', value: 'recipient', description: 'Destinataire' },
			{
				name: 'Reference',
				value: 'reference',
				description: 'Référence (ID Devis ou ID système facture par exemple)',
			},
			{ name: 'Send Date', value: 'send_date', description: 'Date' },
			{ name: 'Subject', value: 'subject', description: 'Sujet' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{ name: 'URL', value: 'url' },
		],
		default: [],
		description: 'Fields to include in the results. Leave empty to return all documented fields.',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		placeholder: 'Add Filter',
		default: {},
		description:
			'Conditions the results must match. Conditions on different fields are combined with AND.',
		displayOptions: {
			show: { resource: ['externalEmail'], operation: ['search'] },
		},
		options: [
			{
				displayName: 'Condition',
				name: 'conditions',
				values: [
					{
						displayName: 'Field',
						name: 'field',
						type: 'options',
						options: [
							{ name: 'Author', value: 'author', description: 'Auteur' },
							{ name: 'ID', value: 'id' },
							{ name: 'Recipient', value: 'recipient', description: 'Destinataire' },
							{
								name: 'Reference',
								value: 'reference',
								description: 'Référence (ID Devis ou ID système facture par exemple)',
							},
							{ name: 'Send Date', value: 'send_date', description: 'Date' },
							{ name: 'Subject', value: 'subject', description: 'Sujet' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'URL', value: 'url' },
						],
						default: 'author',
					},
					{
						displayName: 'Operator',
						name: 'operator',
						type: 'options',
						options: [
							{ name: 'Contains', value: 'like' },
							{ name: 'Does Not Contain', value: 'nlike' },
							{ name: 'Equals', value: 'eq' },
							{ name: 'Greater Than', value: 'gt' },
							{ name: 'Greater Than or Equal', value: 'gte' },
							{ name: 'In', value: 'in' },
							{ name: 'Is Null', value: 'null' },
							{ name: 'Less Than', value: 'le' },
							{ name: 'Less Than or Equal', value: 'leq' },
							{ name: 'Not Equals', value: 'neq' },
							{ name: 'Not In', value: 'nin' },
						],
						default: 'eq',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						description:
							'For In / Not In, use a comma-separated list. For Is Null, use true or false.',
					},
				],
			},
		],
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: { resource: ['externalEmail'], operation: ['search'] },
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: { resource: ['externalEmail'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['externalEmail'], operation: ['search'] },
		},
		options: [
			{
				displayName: 'Offset',
				name: 'offset',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
				description: 'Number of results to skip from the start',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'fixedCollection',
				typeOptions: { multipleValues: true },
				placeholder: 'Add Sort Rule',
				default: {},
				description: 'Sorted fields must be part of the returned fields',
				options: [
					{
						displayName: 'Rule',
						name: 'rules',
						values: [
							{
								displayName: 'Field',
								name: 'field',
								type: 'options',
								options: [
									{ name: 'Attachment', value: 'attachment' },
									{ name: 'Author', value: 'author' },
									{ name: 'Content', value: 'content' },
									{ name: 'ID', value: 'id' },
									{ name: 'Recipient', value: 'recipient' },
									{ name: 'Reference', value: 'reference' },
									{ name: 'Send Date', value: 'send_date' },
									{ name: 'Subject', value: 'subject' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'URL', value: 'url' },
								],
								default: 'attachment',
							},
							{
								displayName: 'Direction',
								name: 'direction',
								type: 'options',
								options: [
									{ name: 'Ascending', value: 'asc' },
									{ name: 'Descending', value: 'desc' },
								],
								default: 'asc',
							},
						],
					},
				],
			},
		],
	},
];
