// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (JOURS FéRIéS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const daysOffOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['daysOff'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a public holiday',
				action: 'Create a public holiday',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve public holiday items, with optional filters',
				action: 'Get many public holiday items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a public holiday',
				action: 'Update a public holiday',
			},
		],
		default: 'create',
	},
];

export const daysOffFields: INodeProperties[] = [
	{
		displayName: 'Libelle',
		name: 'libelle',
		type: 'string',
		required: true,
		default: '',
		description: 'Libellé',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Day',
		name: 'day',
		type: 'number',
		required: true,
		default: 0,
		description: 'Jour',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Month',
		name: 'month',
		type: 'number',
		required: true,
		default: 0,
		description: 'Mois',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Year',
		name: 'year',
		type: 'number',
		required: true,
		default: 0,
		description: 'Année("all" pour la récurrence)',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Entity ID',
		name: 'entity_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Entité ID',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['create'] },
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
			show: { resource: ['daysOff'], operation: ['update'] },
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
			show: { resource: ['daysOff'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Day',
				name: 'day',
				type: 'number',
				default: 0,
				description: 'Jour',
			},
			{
				displayName: 'Entity ID',
				name: 'entity_id',
				type: 'number',
				default: 0,
				description: 'Entité ID',
			},
			{
				displayName: 'Libelle',
				name: 'libelle',
				type: 'string',
				default: '',
				description: 'Libellé',
			},
			{
				displayName: 'Month',
				name: 'month',
				type: 'number',
				default: 0,
				description: 'Mois',
			},
			{
				displayName: 'Year',
				name: 'year',
				type: 'number',
				default: 0,
				description: 'Année("all" pour la récurrence)',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['search'] },
		},
		options: [
			{ name: 'Day', value: 'day', description: 'Jour' },
			{ name: 'Entity ID', value: 'entity_id', description: 'Entité ID' },
			{ name: 'ID', value: 'id' },
			{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
			{ name: 'Month', value: 'month', description: 'Mois' },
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
			show: { resource: ['daysOff'], operation: ['search'] },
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
							{ name: 'Day', value: 'day', description: 'Jour' },
							{ name: 'Entity ID', value: 'entity_id', description: 'Entité ID' },
							{ name: 'ID', value: 'id' },
							{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
							{ name: 'Month', value: 'month', description: 'Mois' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'Year', value: 'year', description: 'Année' },
						],
						default: 'day',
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
			show: { resource: ['daysOff'], operation: ['search'] },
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
			show: { resource: ['daysOff'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['daysOff'], operation: ['search'] },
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
									{ name: 'Day', value: 'day' },
									{ name: 'Entity ID', value: 'entity_id' },
									{ name: 'ID', value: 'id' },
									{ name: 'Libelle', value: 'libelle' },
									{ name: 'Month', value: 'month' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'Year', value: 'year' },
								],
								default: 'day',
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
