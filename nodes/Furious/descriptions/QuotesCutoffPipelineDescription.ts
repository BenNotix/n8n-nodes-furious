// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CUTOFF PIPE DEVIS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const quotesCutoffPipelineOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['quotesCutoffPipeline'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve quotes cutoff pipeline items, with optional filters',
				action: 'Get many quotes cutoff pipeline items',
			},
		],
		default: 'search',
	},
];

export const quotesCutoffPipelineFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['quotesCutoffPipeline'], operation: ['search'] },
		},
		options: [
			{ name: 'Amount', value: 'amount', description: 'Montant' },
			{ name: 'Amount Ponderated', value: 'amount_ponderated', description: 'Montant pondéré' },
			{ name: 'Average Day', value: 'average_day', description: 'Nombre de jours moyen' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'Month', value: 'month', description: 'Mois' },
			{ name: 'Nb Quotes', value: 'nb_quotes', description: 'Nombre de devis' },
			{ name: 'Pipeline ID', value: 'pipeline_id', description: 'ID de pipe' },
			{ name: 'Pipeline Name', value: 'pipeline_name', description: 'Libellé du pipe' },
			{ name: 'Year', value: 'year', description: 'Année' },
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
			show: { resource: ['quotesCutoffPipeline'], operation: ['search'] },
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
							{ name: 'Amount', value: 'amount', description: 'Montant' },
							{
								name: 'Amount Ponderated',
								value: 'amount_ponderated',
								description: 'Montant pondéré',
							},
							{ name: 'Average Day', value: 'average_day', description: 'Nombre de jours moyen' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'Month', value: 'month', description: 'Mois' },
							{ name: 'Nb Quotes', value: 'nb_quotes', description: 'Nombre de devis' },
							{ name: 'Pipeline ID', value: 'pipeline_id', description: 'ID de pipe' },
							{ name: 'Year', value: 'year', description: 'Année' },
						],
						default: 'amount',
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
			show: { resource: ['quotesCutoffPipeline'], operation: ['search'] },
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
			show: { resource: ['quotesCutoffPipeline'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['quotesCutoffPipeline'], operation: ['search'] },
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
									{ name: 'Amount', value: 'amount' },
									{ name: 'Amount Ponderated', value: 'amount_ponderated' },
									{ name: 'Average Day', value: 'average_day' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'Month', value: 'month' },
									{ name: 'Nb Quotes', value: 'nb_quotes' },
									{ name: 'Pipeline ID', value: 'pipeline_id' },
									{ name: 'Pipeline Name', value: 'pipeline_name' },
									{ name: 'Year', value: 'year' },
								],
								default: 'amount',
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
