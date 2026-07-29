// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CUTOFF BUSINESS UNIT PROJET API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const projectCutoffBuOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['projectCutoffBu'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a project cutoff bu',
				action: 'Create a project cutoff bu',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve project cutoff bu items, with optional filters',
				action: 'Get many project cutoff bu items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a project cutoff bu',
				action: 'Update a project cutoff bu',
			},
		],
		default: 'create',
	},
];

export const projectCutoffBuFields: INodeProperties[] = [
	{
		displayName: 'Project ID',
		name: 'project_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID projet',
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Mb',
		name: 'mb',
		type: 'number',
		required: true,
		default: 0,
		description: 'Cutoff MB',
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'BU ID',
		name: 'bu_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Cutoff BU',
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['create'] },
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
			show: { resource: ['projectCutoffBu'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['update'] },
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
			show: { resource: ['projectCutoffBu'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'BU ID',
				name: 'bu_id',
				type: 'number',
				default: 0,
				description: 'Cutoff BU',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['search'] },
		},
		options: [
			{ name: 'BU ID', value: 'bu_id' },
			{ name: 'BU Name', value: 'bu_name', description: 'Nom de la Business unit' },
			{ name: 'Cutoff Date', value: 'cutoff_date' },
			{ name: 'ID', value: 'id' },
			{ name: 'Mb', value: 'mb', description: 'Budget distribué' },
			{ name: 'Month', value: 'month', description: 'Mois' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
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
			show: { resource: ['projectCutoffBu'], operation: ['search'] },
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
							{ name: 'BU ID', value: 'bu_id' },
							{ name: 'BU Name', value: 'bu_name', description: 'Nom de la Business unit' },
							{ name: 'ID', value: 'id' },
							{ name: 'Month', value: 'month', description: 'Mois' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'Year', value: 'year', description: 'Année' },
						],
						default: 'bu_id',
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
			show: { resource: ['projectCutoffBu'], operation: ['search'] },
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
			show: { resource: ['projectCutoffBu'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['projectCutoffBu'], operation: ['search'] },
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
									{ name: 'BU ID', value: 'bu_id' },
									{ name: 'BU Name', value: 'bu_name' },
									{ name: 'Cutoff Date', value: 'cutoff_date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Mb', value: 'mb' },
									{ name: 'Month', value: 'month' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'Year', value: 'year' },
								],
								default: 'bu_id',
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
