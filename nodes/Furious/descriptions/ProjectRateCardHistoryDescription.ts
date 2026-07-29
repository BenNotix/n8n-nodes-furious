// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (AVANCEMENT GRILLE TARIFAIRE PROJET API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const projectRateCardHistoryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['projectRateCardHistory'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a project rate card history',
				action: 'Create a project rate card history',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve project rate card history items, with optional filters',
				action: 'Get many project rate card history items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a project rate card history',
				action: 'Update a project rate card history',
			},
		],
		default: 'create',
	},
];

export const projectRateCardHistoryFields: INodeProperties[] = [
	{
		displayName: 'Project Rate Card ID',
		name: 'project_rate_card_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID grille tarifaire projet',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'BU ID',
		name: 'bu_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID Business unit',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Quantity',
		name: 'quantity',
		type: 'number',
		required: true,
		default: 0,
		description: 'Quantité',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		description: 'Montant',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Unit Type',
		name: 'unit_type',
		type: 'string',
		required: true,
		default: '',
		description: 'Unité ( days | unit )',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'string',
		required: true,
		default: '',
		description: 'Type ( create | update )',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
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
			show: { resource: ['projectRateCardHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Advancement',
				name: 'advancement',
				type: 'number',
				default: 0,
				description: 'Avancement',
			},
			{
				displayName: 'Created At',
				name: 'created_at',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Créé à. Format : 2026-07-29.',
			},
			{
				displayName: 'Created At Hour',
				name: 'created_at_hour',
				type: 'string',
				default: '',
				placeholder: 'HH:MM',
				description: 'Créé à heure. Format : 18:01.',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['update'] },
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
			show: { resource: ['projectRateCardHistory'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Advancement',
				name: 'advancement',
				type: 'number',
				default: 0,
				description: 'Avancement',
			},
			{
				displayName: 'Amount',
				name: 'amount',
				type: 'number',
				default: 0,
				description: 'Montant',
			},
			{
				displayName: 'BU ID',
				name: 'bu_id',
				type: 'number',
				default: 0,
				description: 'ID Business unit',
			},
			{
				displayName: 'Quantity',
				name: 'quantity',
				type: 'number',
				default: 0,
				description: 'Quantité',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['search'] },
		},
		options: [
			{ name: 'Advancement', value: 'advancement', description: 'Avancement' },
			{ name: 'Amount', value: 'amount', description: 'Montant' },
			{ name: 'BU ID', value: 'bu_id', description: 'ID business unit' },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'ID', value: 'id' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{
				name: 'Project Rate Card ID',
				value: 'project_rate_card_id',
				description: 'ID Grille tarifaire',
			},
			{ name: 'Quantity', value: 'quantity', description: 'Quantité' },
			{ name: 'Unit Type', value: 'unit_type', description: 'Unité' },
			{ name: 'Updated At', value: 'updated_at', description: 'Date de mise à jour' },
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
			show: { resource: ['projectRateCardHistory'], operation: ['search'] },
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
							{ name: 'Advancement', value: 'advancement', description: 'Avancement' },
							{ name: 'Amount', value: 'amount', description: 'Montant' },
							{ name: 'BU ID', value: 'bu_id', description: 'ID business unit' },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'ID', value: 'id' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{
								name: 'Project Rate Card ID',
								value: 'project_rate_card_id',
								description: 'ID Grille tarifaire',
							},
							{ name: 'Quantity', value: 'quantity', description: 'Quantité' },
							{ name: 'Unit Type', value: 'unit_type', description: 'Unité' },
							{ name: 'Updated At', value: 'updated_at', description: 'Date de mise à jour' },
						],
						default: 'advancement',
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
			show: { resource: ['projectRateCardHistory'], operation: ['search'] },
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
			show: { resource: ['projectRateCardHistory'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['projectRateCardHistory'], operation: ['search'] },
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
									{ name: 'Advancement', value: 'advancement' },
									{ name: 'Amount', value: 'amount' },
									{ name: 'BU ID', value: 'bu_id' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'ID', value: 'id' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Project Rate Card ID', value: 'project_rate_card_id' },
									{ name: 'Quantity', value: 'quantity' },
									{ name: 'Unit Type', value: 'unit_type' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'advancement',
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
