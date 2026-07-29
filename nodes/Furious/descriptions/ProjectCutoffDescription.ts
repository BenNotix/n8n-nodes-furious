// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (PROJET CUTOFF API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const projectCutoffOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['projectCutoff'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a project cutoff',
				action: 'Create a project cutoff',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve project cutoff items, with optional filters',
				action: 'Get many project cutoff items',
			},
		],
		default: 'create',
	},
];

export const projectCutoffFields: INodeProperties[] = [
	{
		displayName: 'Project ID',
		name: 'project_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID projet',
		displayOptions: {
			show: { resource: ['projectCutoff'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Value Date',
		name: 'value_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Date de valeur. Format : 2026-07-29.',
		displayOptions: {
			show: { resource: ['projectCutoff'], operation: ['create'] },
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
			show: { resource: ['projectCutoff'], operation: ['create'] },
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
				displayName: 'Cutoff CA',
				name: 'cutoff_ca',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Cutoff Mb',
				name: 'cutoff_mb',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Cutoff Purchase',
				name: 'cutoff_purchase',
				type: 'number',
				default: 0,
				description: 'Cutoff achat',
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Titre',
			},
			{
				displayName: 'Total CA',
				name: 'total_ca',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Total Mb',
				name: 'total_mb',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Total Purchase',
				name: 'total_purchase',
				type: 'number',
				default: 0,
				description: 'Achat total',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['projectCutoff'], operation: ['search'] },
		},
		options: [
			{ name: 'Budget Distributed', value: 'budget_distributed', description: 'Budget distribué' },
			{ name: 'CA', value: 'ca' },
			{ name: 'Cost', value: 'cost', description: 'Coût' },
			{ name: 'Cutoff Date End', value: 'cutoff_date_end', description: 'Date cutoff' },
			{ name: 'Etat', value: 'etat', description: 'Statut du projet (1 = ouvert | 0 = fermé)' },
			{ name: 'Gross Margin', value: 'gross_margin', description: 'Marge brute' },
			{ name: 'Month', value: 'month', description: 'Mois' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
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
			show: { resource: ['projectCutoff'], operation: ['search'] },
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
							{ name: 'Month', value: 'month', description: 'Mois' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Year', value: 'year', description: 'Année' },
						],
						default: 'month',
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
			show: { resource: ['projectCutoff'], operation: ['search'] },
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
			show: { resource: ['projectCutoff'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['projectCutoff'], operation: ['search'] },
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
									{ name: 'Budget Distributed', value: 'budget_distributed' },
									{ name: 'CA', value: 'ca' },
									{ name: 'Cost', value: 'cost' },
									{ name: 'Cutoff Date End', value: 'cutoff_date_end' },
									{ name: 'Etat', value: 'etat' },
									{ name: 'Gross Margin', value: 'gross_margin' },
									{ name: 'Month', value: 'month' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Year', value: 'year' },
								],
								default: 'budget_distributed',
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
