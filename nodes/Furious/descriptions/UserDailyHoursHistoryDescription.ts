// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (HISTORIQUE DES HEURES QUOTIDIENNES DE L'UTILISATEUR API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const userDailyHoursHistoryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a user daily hours history',
				action: 'Create a user daily hours history',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a user daily hours history',
				action: 'Delete a user daily hours history',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve user daily hours history items, with optional filters',
				action: 'Get many user daily hours history items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a user daily hours history',
				action: 'Update a user daily hours history',
			},
		],
		default: 'create',
	},
];

export const userDailyHoursHistoryFields: INodeProperties[] = [
	{
		displayName: 'User ID',
		name: 'user_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID utilisateur',
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Daily Hours',
		name: 'daily_hours',
		type: 'number',
		required: true,
		default: 0,
		description: 'Horaires journalières',
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'], operation: ['create'] },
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
			show: { resource: ['userDailyHoursHistory'], operation: ['create'] },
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
			show: { resource: ['userDailyHoursHistory'], operation: ['update'] },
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
			show: { resource: ['userDailyHoursHistory'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Daily Hours',
				name: 'daily_hours',
				type: 'number',
				default: 0,
				description: 'Horaires journalières',
			},
			{
				displayName: 'Date',
				name: 'date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date. Format: 2026-07-29.',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index à supprimer, obligatoire',
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'], operation: ['delete'] },
		},
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'], operation: ['search'] },
		},
		options: [
			{ name: 'Daily Hours', value: 'daily_hours', description: 'Horaires journalières' },
			{ name: 'Date', value: 'date' },
			{ name: 'ID', value: 'id' },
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
			show: { resource: ['userDailyHoursHistory'], operation: ['search'] },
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
							{ name: 'Daily Hours', value: 'daily_hours', description: 'Horaires journalières' },
							{ name: 'Date', value: 'date' },
							{ name: 'ID', value: 'id' },
							{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
						],
						default: 'daily_hours',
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
			show: { resource: ['userDailyHoursHistory'], operation: ['search'] },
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
			show: { resource: ['userDailyHoursHistory'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['userDailyHoursHistory'], operation: ['search'] },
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
									{ name: 'Daily Hours', value: 'daily_hours' },
									{ name: 'Date', value: 'date' },
									{ name: 'ID', value: 'id' },
									{ name: 'User ID', value: 'user_id' },
								],
								default: 'daily_hours',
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
