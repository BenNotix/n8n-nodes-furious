// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CATéGORIE TODO API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const todoCategoryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['todoCategory'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a todo category',
				action: 'Create a todo category',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve todo category items, with optional filters',
				action: 'Get many todo category items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a todo category',
				action: 'Update a todo category',
			},
		],
		default: 'create',
	},
];

export const todoCategoryFields: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Titre',
		displayOptions: {
			show: { resource: ['todoCategory'], operation: ['create'] },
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
			show: { resource: ['todoCategory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'number',
		required: true,
		default: 0,
		description: 'Statut (1: Backlog|5: Waiting|2: In progress|3: Done|4: Closed)',
		displayOptions: {
			show: { resource: ['todoCategory'], operation: ['create'] },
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
			show: { resource: ['todoCategory'], operation: ['update'] },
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
			show: { resource: ['todoCategory'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Project ID',
				name: 'project_id',
				type: 'number',
				default: 0,
				description: 'ID projet',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description: 'Statut (1: Backlog|5: Waiting|2: In progress|3: Done|4: Closed)',
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Titre',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['todoCategory'], operation: ['search'] },
		},
		options: [
			{ name: 'Created At', value: 'created_at', description: 'Date création' },
			{ name: 'ID', value: 'id' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'Proposal ID', value: 'proposal_id', description: 'ID Devis' },
			{ name: 'Status', value: 'status', description: 'Statut' },
			{ name: 'Status Name', value: 'status_name', description: 'Nom du statut' },
			{ name: 'Title', value: 'title', description: 'Titre' },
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
			show: { resource: ['todoCategory'], operation: ['search'] },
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
							{ name: 'Created At', value: 'created_at', description: 'Date création' },
							{ name: 'ID', value: 'id' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Proposal ID', value: 'proposal_id', description: 'ID Devis' },
							{ name: 'Status', value: 'status', description: 'Statut' },
							{ name: 'Status Name', value: 'status_name', description: 'Nom du statut' },
							{ name: 'Title', value: 'title', description: 'Titre' },
							{ name: 'Updated At', value: 'updated_at', description: 'Date de mise à jour' },
						],
						default: 'created_at',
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
			show: { resource: ['todoCategory'], operation: ['search'] },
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
			show: { resource: ['todoCategory'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['todoCategory'], operation: ['search'] },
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
									{ name: 'Created At', value: 'created_at' },
									{ name: 'ID', value: 'id' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Proposal ID', value: 'proposal_id' },
									{ name: 'Status', value: 'status' },
									{ name: 'Status Name', value: 'status_name' },
									{ name: 'Title', value: 'title' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'created_at',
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
