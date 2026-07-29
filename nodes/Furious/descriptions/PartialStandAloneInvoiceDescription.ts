// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (FACTURES PAIEMENTS PARTIELS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const partialStandAloneInvoiceOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a partial invoice',
				action: 'Create a partial invoice',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a partial invoice',
				action: 'Delete a partial invoice',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve partial invoice items, with optional filters',
				action: 'Get many partial invoice items',
			},
		],
		default: 'create',
	},
];

export const partialStandAloneInvoiceFields: INodeProperties[] = [
	{
		displayName: 'ID Facture',
		name: 'id_facture',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Entity',
		name: 'entity',
		type: 'string',
		required: true,
		default: '',
		description: 'Entité',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Invoice Amount',
		name: 'invoice_amount',
		type: 'number',
		required: true,
		default: 0,
		description: 'Facture TTC',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Reception Date',
		name: 'reception_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Date de réception',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Bank',
		name: 'bank',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID banque',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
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
			show: { resource: ['partialStandAloneInvoice'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Detail',
				name: 'detail',
				type: 'string',
				default: '',
				description: 'Détail',
			},
			{
				displayName: 'Reference',
				name: 'reference',
				type: 'string',
				default: '',
				description: 'Référence',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index à supprimer, obligatoire',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['delete'] },
		},
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['search'] },
		},
		options: [
			{ name: 'Bank ID', value: 'bank_id', description: 'Banque' },
			{ name: 'Detail', value: 'detail', description: 'Détail' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'ID', value: 'id', description: 'ID paiement partiel' },
			{ name: 'ID Facture', value: 'id_facture' },
			{ name: 'Invoice TTC', value: 'invoice_ttc', description: 'Facture TTC' },
			{ name: 'Reception Date', value: 'reception_date', description: 'Date de réception' },
			{
				name: 'Registration Author',
				value: 'registration_author',
				description: "Auteur de l'inscription",
			},
			{ name: 'Registration Date', value: 'registration_date', description: "Date d'inscription" },
			{ name: 'Status', value: 'status', description: 'Statut' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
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
			show: { resource: ['partialStandAloneInvoice'], operation: ['search'] },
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
							{ name: 'Bank ID', value: 'bank_id', description: 'Banque' },
							{ name: 'Detail', value: 'detail', description: 'Détail' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'ID', value: 'id', description: 'ID paiement partiel' },
							{ name: 'ID Facture', value: 'id_facture' },
							{ name: 'Invoice TTC', value: 'invoice_ttc', description: 'Facture TTC' },
							{ name: 'Reception Date', value: 'reception_date', description: 'Date de réception' },
							{
								name: 'Registration Author',
								value: 'registration_author',
								description: "Auteur de l'inscription",
							},
							{
								name: 'Registration Date',
								value: 'registration_date',
								description: "Date d'inscription",
							},
							{ name: 'Status', value: 'status', description: 'Statut' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'bank_id',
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
			show: { resource: ['partialStandAloneInvoice'], operation: ['search'] },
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
			show: { resource: ['partialStandAloneInvoice'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['partialStandAloneInvoice'], operation: ['search'] },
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
									{ name: 'Bank ID', value: 'bank_id' },
									{ name: 'Detail', value: 'detail' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'ID Facture', value: 'id_facture' },
									{ name: 'Invoice TTC', value: 'invoice_ttc' },
									{ name: 'Reception Date', value: 'reception_date' },
									{ name: 'Registration Author', value: 'registration_author' },
									{ name: 'Registration Date', value: 'registration_date' },
									{ name: 'Status', value: 'status' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'bank_id',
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
