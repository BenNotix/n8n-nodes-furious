// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (ABSENCE ANNULéE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const absenceCancelledOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['absenceCancelled'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve cancelled absence items, with optional filters',
				action: 'Get many cancelled absence items',
			},
		],
		default: 'search',
	},
];

export const absenceCancelledFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['absenceCancelled'], operation: ['search'] },
		},
		options: [
			{ name: 'Cancelled Author', value: 'cancelled_author', description: 'Auteur' },
			{ name: 'Cancelled Date', value: 'cancelled_date', description: "Date d'annulation" },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'End Date', value: 'end_date', description: 'Fin' },
			{
				name: 'Half Day',
				value: 'half_day',
				description: 'Demie-journée (0 = Journée | 1 = Matin | 2 = Après-midi)',
			},
			{ name: 'ID', value: 'id' },
			{ name: 'Pseudo', value: 'pseudo' },
			{ name: 'Start Date', value: 'start_date', description: 'Début' },
			{ name: 'Status', value: 'status', description: 'Statut' },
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
			show: { resource: ['absenceCancelled'], operation: ['search'] },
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
							{ name: 'Cancelled Author', value: 'cancelled_author', description: 'Auteur' },
							{ name: 'Cancelled Date', value: 'cancelled_date', description: "Date d'annulation" },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'End Date', value: 'end_date', description: 'Fin' },
							{
								name: 'Half Day',
								value: 'half_day',
								description: 'Demie-journée (0 = Journée | 1 = Matin | 2 = Après-midi)',
							},
							{ name: 'ID', value: 'id' },
							{ name: 'Pseudo', value: 'pseudo' },
							{ name: 'Start Date', value: 'start_date', description: 'Début' },
							{ name: 'Status', value: 'status', description: 'Statut' },
							{ name: 'Type', value: 'type' },
						],
						default: 'cancelled_author',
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
			show: { resource: ['absenceCancelled'], operation: ['search'] },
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
			show: { resource: ['absenceCancelled'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['absenceCancelled'], operation: ['search'] },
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
									{ name: 'Cancelled Author', value: 'cancelled_author' },
									{ name: 'Cancelled Date', value: 'cancelled_date' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'End Date', value: 'end_date' },
									{ name: 'Half Day', value: 'half_day' },
									{ name: 'ID', value: 'id' },
									{ name: 'Pseudo', value: 'pseudo' },
									{ name: 'Start Date', value: 'start_date' },
									{ name: 'Status', value: 'status' },
									{ name: 'Type', value: 'type' },
								],
								default: 'cancelled_author',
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
