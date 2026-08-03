// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (HISTORIQUE DES TAXES UTILISATEUR API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const userTaxHistoryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['userTaxHistory'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create an user tax history',
				action: 'Create an user tax history',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an user tax history',
				action: 'Delete an user tax history',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve user tax history items, with optional filters',
				action: 'Get many user tax history items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update an user tax history',
				action: 'Update an user tax history',
			},
		],
		default: 'create',
	},
];

export const userTaxHistoryFields: INodeProperties[] = [
	{
		displayName: 'User ID',
		name: 'user_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'User Tax',
		name: 'user_tax',
		type: 'number',
		required: true,
		default: 0,
		description: 'User tax percentage',
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Date',
		name: 'date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Date. Format: 2026-07-29.',
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to update',
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['update'] },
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
			show: { resource: ['userTaxHistory'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Date',
				name: 'date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date. Format: 2026-07-29.',
			},
			{
				displayName: 'User Tax',
				name: 'user_tax',
				type: 'number',
				default: 0,
				description: 'User tax percentage',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to delete',
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['delete'] },
		},
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['search'] },
		},
		options: [
			{ name: 'Date', value: 'date' },
			{ name: 'ID', value: 'id' },
			{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
			{ name: 'User ID', value: 'user_id' },
			{ name: 'User Tax', value: 'user_tax', description: 'User tax percentage' },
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
			show: { resource: ['userTaxHistory'], operation: ['search'] },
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
							{ name: 'Date', value: 'date' },
							{ name: 'ID', value: 'id' },
							{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
							{ name: 'User ID', value: 'user_id' },
							{ name: 'User Tax', value: 'user_tax', description: 'User tax percentage' },
						],
						default: 'date',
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
			show: { resource: ['userTaxHistory'], operation: ['search'] },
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
			show: { resource: ['userTaxHistory'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['userTaxHistory'], operation: ['search'] },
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
									{ name: 'Date', value: 'date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'User ID', value: 'user_id' },
									{ name: 'User Tax', value: 'user_tax' },
								],
								default: 'date',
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
