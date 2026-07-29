// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CONTRAT UTILISATEUR API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const userContractOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['userContract'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a user contract',
				action: 'Create a user contract',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve user contract items, with optional filters',
				action: 'Get many user contract items',
			},
		],
		default: 'create',
	},
];

export const userContractFields: INodeProperties[] = [
	{
		displayName: 'User ID',
		name: 'user_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID utilisateur',
		displayOptions: {
			show: { resource: ['userContract'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Nom',
		displayOptions: {
			show: { resource: ['userContract'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Date Limit',
		name: 'date_limit',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Date limite',
		displayOptions: {
			show: { resource: ['userContract'], operation: ['create'] },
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
			show: { resource: ['userContract'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Content',
				name: 'content',
				type: 'string',
				default: '',
				description: 'Contenu',
			},
			{
				displayName: 'Entity',
				name: 'entity',
				type: 'string',
				default: '',
				description: 'Entité (the entity slugs of your instance)',
			},
			{
				displayName: 'Prevenance',
				name: 'prevenance',
				type: 'number',
				default: 0,
				description: 'Préavis',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['userContract'], operation: ['search'] },
		},
		options: [
			{ name: 'Content', value: 'content', description: 'Contenu' },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Date Limit', value: 'date_limit', description: 'Date limite' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'ID', value: 'id' },
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Prevenance', value: 'prevenance', description: 'Préavis' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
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
			show: { resource: ['userContract'], operation: ['search'] },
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
							{ name: 'Content', value: 'content', description: 'Contenu' },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Date Limit', value: 'date_limit', description: 'Date limite' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'ID', value: 'id' },
							{ name: 'Name', value: 'name', description: 'Nom' },
							{ name: 'Prevenance', value: 'prevenance', description: 'Préavis' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
						],
						default: 'content',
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
			show: { resource: ['userContract'], operation: ['search'] },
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
			show: { resource: ['userContract'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['userContract'], operation: ['search'] },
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
									{ name: 'Content', value: 'content' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Date Limit', value: 'date_limit' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Name', value: 'name' },
									{ name: 'Prevenance', value: 'prevenance' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'User ID', value: 'user_id' },
								],
								default: 'content',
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
