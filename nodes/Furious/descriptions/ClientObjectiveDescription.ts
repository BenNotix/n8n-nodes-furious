// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (OBJECTIF CLIENT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const clientObjectiveOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['clientObjective'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a client objective',
				action: 'Create a client objective',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve client objective items, with optional filters',
				action: 'Get many client objective items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a client objective',
				action: 'Update a client objective',
			},
		],
		default: 'create',
	},
];

export const clientObjectiveFields: INodeProperties[] = [
	{
		displayName: 'Client ID',
		name: 'client_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID client',
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Entity',
		name: 'entity',
		type: 'string',
		required: true,
		default: '',
		description: 'Entité (the entity slugs of your instance)',
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Objective',
		name: 'objective',
		type: 'number',
		required: true,
		default: 0,
		description: 'Objectif',
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Year',
		name: 'year',
		type: 'number',
		required: true,
		default: 0,
		description: 'Année',
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['create'] },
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
			show: { resource: ['clientObjective'], operation: ['update'] },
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
			show: { resource: ['clientObjective'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Entity',
				name: 'entity',
				type: 'string',
				default: '',
				description: 'Entité (the entity slugs of your instance)',
			},
			{
				displayName: 'Objective',
				name: 'objective',
				type: 'number',
				default: 0,
				description: 'Objectif',
			},
			{
				displayName: 'Year',
				name: 'year',
				type: 'number',
				default: 0,
				description: 'Année',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['search'] },
		},
		options: [
			{ name: 'Client ID', value: 'client_id', description: 'ID client' },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'ID', value: 'id' },
			{ name: 'Objective', value: 'objective', description: 'Objectif' },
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
			show: { resource: ['clientObjective'], operation: ['search'] },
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
							{ name: 'Client ID', value: 'client_id', description: 'ID client' },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'ID', value: 'id' },
							{ name: 'Objective', value: 'objective', description: 'Objectif' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'Year', value: 'year', description: 'Année' },
						],
						default: 'client_id',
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
			show: { resource: ['clientObjective'], operation: ['search'] },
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
			show: { resource: ['clientObjective'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['clientObjective'], operation: ['search'] },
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
									{ name: 'Client ID', value: 'client_id' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Objective', value: 'objective' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'Year', value: 'year' },
								],
								default: 'client_id',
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
