// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (PROJECT GANTT PHASES API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const projectGanttPhasesOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['projectGanttPhases'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a project gantt phase',
				action: 'Create a project gantt phase',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve project gantt phase items, with optional filters',
				action: 'Get many project gantt phase items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a project gantt phase',
				action: 'Update a project gantt phase',
			},
		],
		default: 'create',
	},
];

export const projectGanttPhasesFields: INodeProperties[] = [
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Nom',
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Project ID',
		name: 'project_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID projet',
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Start Date',
		name: 'start_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Début',
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'End Date',
		name: 'end_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Fin',
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['create'] },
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
			show: { resource: ['projectGanttPhases'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Category ID',
				name: 'category_id',
				type: 'number',
				default: 0,
				description: 'ID catégorie',
			},
			{
				displayName: 'Color',
				name: 'color',
				type: 'color',
				default: '',
				description: 'Couleur',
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
			show: { resource: ['projectGanttPhases'], operation: ['update'] },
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
			show: { resource: ['projectGanttPhases'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Category ID',
				name: 'category_id',
				type: 'number',
				default: 0,
				description: 'ID catégorie',
			},
			{
				displayName: 'Color',
				name: 'color',
				type: 'color',
				default: '',
				description: 'Couleur',
			},
			{
				displayName: 'End Date',
				name: 'end_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Fin',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Nom',
			},
			{
				displayName: 'Project ID',
				name: 'project_id',
				type: 'number',
				default: 0,
				description: 'ID projet',
			},
			{
				displayName: 'Start Date',
				name: 'start_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Début',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['search'] },
		},
		options: [
			{ name: 'Category ID', value: 'category_id', description: 'ID catégorie' },
			{ name: 'Color', value: 'color', description: 'Couleur' },
			{ name: 'End Date', value: 'end_date', description: 'Fin' },
			{ name: 'ID', value: 'id' },
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'Start Date', value: 'start_date', description: 'Début' },
			{ name: 'Type', value: 'type' },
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
			show: { resource: ['projectGanttPhases'], operation: ['search'] },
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
							{ name: 'Category ID', value: 'category_id', description: 'ID catégorie' },
							{ name: 'Color', value: 'color', description: 'Couleur' },
							{ name: 'End Date', value: 'end_date', description: 'Fin' },
							{ name: 'ID', value: 'id' },
							{ name: 'Name', value: 'name', description: 'Nom' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Start Date', value: 'start_date', description: 'Début' },
							{ name: 'Type', value: 'type' },
						],
						default: 'category_id',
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
			show: { resource: ['projectGanttPhases'], operation: ['search'] },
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
			show: { resource: ['projectGanttPhases'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['projectGanttPhases'], operation: ['search'] },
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
									{ name: 'Category ID', value: 'category_id' },
									{ name: 'Color', value: 'color' },
									{ name: 'End Date', value: 'end_date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Name', value: 'name' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Start Date', value: 'start_date' },
									{ name: 'Type', value: 'type' },
								],
								default: 'category_id',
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
