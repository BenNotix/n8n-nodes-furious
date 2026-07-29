// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (COMPéTENCES API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const skillsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['skills'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a skill',
				action: 'Create a skill',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve skill items, with optional filters',
				action: 'Get many skill items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a skill',
				action: 'Update a skill',
			},
		],
		default: 'create',
	},
];

export const skillsFields: INodeProperties[] = [
	{
		displayName: 'Libelle',
		name: 'libelle',
		type: 'string',
		required: true,
		default: '',
		description: 'Libellé',
		displayOptions: {
			show: { resource: ['skills'], operation: ['create'] },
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
			show: { resource: ['skills'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Category Name',
				name: 'category_name',
				type: 'string',
				default: '',
				description: 'Catégorie',
			},
			{
				displayName: 'CJM',
				name: 'cjm',
				type: 'number',
				default: 0,
				description: 'Coût journalier moyen',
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
			show: { resource: ['skills'], operation: ['update'] },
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
			show: { resource: ['skills'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Category Name',
				name: 'category_name',
				type: 'string',
				default: '',
				description: 'Catégorie',
			},
			{
				displayName: 'CJM',
				name: 'cjm',
				type: 'number',
				default: 0,
				description: 'Coût journalier moyen',
			},
			{
				displayName: 'Libelle',
				name: 'libelle',
				type: 'string',
				default: '',
				description: 'Libellé',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['skills'], operation: ['search'] },
		},
		options: [
			{ name: 'Category ID', value: 'category_id', description: 'ID catégorie' },
			{ name: 'Category Name', value: 'category_name', description: 'Nom de la catégorie' },
			{ name: 'Code', value: 'code' },
			{ name: 'Daily Cost', value: 'daily_cost', description: 'Coût journalier' },
			{ name: 'ID', value: 'id' },
			{ name: 'Is Visible', value: 'is_visible', description: 'Est visible' },
			{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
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
			show: { resource: ['skills'], operation: ['search'] },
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
							{ name: 'Category Name', value: 'category_name', description: 'Nom de la catégorie' },
							{ name: 'Code', value: 'code' },
							{ name: 'Daily Cost', value: 'daily_cost', description: 'Coût journalier' },
							{ name: 'ID', value: 'id' },
							{ name: 'Is Visible', value: 'is_visible', description: 'Est visible' },
							{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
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
			show: { resource: ['skills'], operation: ['search'] },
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
			show: { resource: ['skills'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['skills'], operation: ['search'] },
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
									{ name: 'Category Name', value: 'category_name' },
									{ name: 'Code', value: 'code' },
									{ name: 'Daily Cost', value: 'daily_cost' },
									{ name: 'ID', value: 'id' },
									{ name: 'Is Visible', value: 'is_visible' },
									{ name: 'Libelle', value: 'libelle' },
									{ name: 'Updated At', value: 'updated_at' },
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
