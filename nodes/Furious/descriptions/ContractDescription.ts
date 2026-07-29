// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CONTRAT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const contractOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['contract'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a contract',
				action: 'Create a contract',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve contract items, with optional filters',
				action: 'Get many contract items',
			},
		],
		default: 'create',
	},
];

export const contractFields: INodeProperties[] = [
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Nom',
		displayOptions: {
			show: { resource: ['contract'], operation: ['create'] },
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
			show: { resource: ['contract'], operation: ['create'] },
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
			show: { resource: ['contract'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Client Company ID',
				name: 'client_company_id',
				type: 'number',
				default: 0,
				description: 'Société ID',
			},
			{
				displayName: 'Content',
				name: 'content',
				type: 'string',
				default: '',
				description: 'Contenu',
			},
			{
				displayName: 'Custom Fields',
				name: 'custom_fields',
				type: 'string',
				default: '',
				description:
					'Aucun champ personnalisé disponible. Cliquez ici pour le créer. Comma-separated list or JSON array.',
			},
			{
				displayName: 'Entity',
				name: 'entity',
				type: 'string',
				default: '',
				description: 'Entité (the entity slugs of your instance)',
			},
			{
				displayName: 'File',
				name: 'file',
				type: 'string',
				default: '',
				description: 'Contenu fichier Base64 PDF',
			},
			{
				displayName: 'Prevenance',
				name: 'prevenance',
				type: 'number',
				default: 0,
				description: 'Préavis',
			},
			{
				displayName: 'Project ID',
				name: 'project_id',
				type: 'number',
				default: 0,
				description: 'ID projet',
			},
			{
				displayName: 'Tacite Reconduction',
				name: 'tacite_reconduction',
				type: 'number',
				default: 0,
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['contract'], operation: ['search'] },
		},
		options: [
			{ name: 'Client Company ID', value: 'client_company_id', description: 'Société ID' },
			{ name: 'Content', value: 'content', description: 'Contenu' },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Date Limit', value: 'date_limit', description: 'Date limite' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'ID', value: 'id' },
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Prevenance', value: 'prevenance', description: 'Préavis' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'Tacite Reconduction', value: 'tacite_reconduction' },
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
			show: { resource: ['contract'], operation: ['search'] },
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
							{ name: 'Client Company ID', value: 'client_company_id', description: 'Société ID' },
							{ name: 'Content', value: 'content', description: 'Contenu' },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Date Limit', value: 'date_limit', description: 'Date limite' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'ID', value: 'id' },
							{ name: 'Name', value: 'name', description: 'Nom' },
							{ name: 'Prevenance', value: 'prevenance', description: 'Préavis' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Tacite Reconduction', value: 'tacite_reconduction' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'client_company_id',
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
			show: { resource: ['contract'], operation: ['search'] },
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
			show: { resource: ['contract'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['contract'], operation: ['search'] },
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
									{ name: 'Client Company ID', value: 'client_company_id' },
									{ name: 'Content', value: 'content' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Date Limit', value: 'date_limit' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Name', value: 'name' },
									{ name: 'Prevenance', value: 'prevenance' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Tacite Reconduction', value: 'tacite_reconduction' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'client_company_id',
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
