// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (RéSERVATION DE BUREAU API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const userOfficeBookingOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['userOfficeBooking'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve desk booking items, with optional filters',
				action: 'Get many desk booking items',
			},
		],
		default: 'search',
	},
];

export const userOfficeBookingFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['userOfficeBooking'], operation: ['search'] },
		},
		options: [
			{ name: 'Created At', value: 'created_at', description: 'Date de création le' },
			{ name: 'Created By', value: 'created_by', description: 'Créé par ID utilisateur' },
			{ name: 'Date End', value: 'date_end', description: 'Fin' },
			{ name: 'Date Start', value: 'date_start', description: 'Début' },
			{ name: 'Entite', value: 'entite', description: 'Entité' },
			{
				name: 'Half Day',
				value: 'half_day',
				description: 'Demie-journée (0 = Journée | 1 = Matin | 2 = Après-midi)',
			},
			{ name: 'ID', value: 'id' },
			{ name: 'Office', value: 'office', description: 'Bureau' },
			{ name: 'Status', value: 'status', description: 'Statut' },
			{ name: 'Updated At', value: 'updated_at', description: 'Date mise à jour le' },
			{ name: 'Updated By', value: 'updated_by', description: 'Mis à jour par ID utilisateur' },
			{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
			{ name: 'User Pseudo', value: 'user_pseudo', description: 'Pseudo utilisateur' },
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
			show: { resource: ['userOfficeBooking'], operation: ['search'] },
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
							{ name: 'Created At', value: 'created_at', description: 'Date de création le' },
							{ name: 'Created By', value: 'created_by', description: 'Créé par ID utilisateur' },
							{ name: 'Date End', value: 'date_end', description: 'Fin' },
							{ name: 'Date Start', value: 'date_start', description: 'Début' },
							{ name: 'Entite', value: 'entite', description: 'Entité' },
							{
								name: 'Half Day',
								value: 'half_day',
								description: 'Demie-journée (0 = Journée | 1 = Matin | 2 = Après-midi)',
							},
							{ name: 'ID', value: 'id' },
							{ name: 'Office', value: 'office', description: 'Bureau' },
							{ name: 'Status', value: 'status', description: 'Statut' },
							{ name: 'Updated At', value: 'updated_at', description: 'Date mise à jour le' },
							{
								name: 'Updated By',
								value: 'updated_by',
								description: 'Mis à jour par ID utilisateur',
							},
							{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
							{ name: 'User Pseudo', value: 'user_pseudo', description: 'Pseudo utilisateur' },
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
			show: { resource: ['userOfficeBooking'], operation: ['search'] },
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
			show: { resource: ['userOfficeBooking'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['userOfficeBooking'], operation: ['search'] },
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
									{ name: 'Created By', value: 'created_by' },
									{ name: 'Date End', value: 'date_end' },
									{ name: 'Date Start', value: 'date_start' },
									{ name: 'Entite', value: 'entite' },
									{ name: 'Half Day', value: 'half_day' },
									{ name: 'ID', value: 'id' },
									{ name: 'Office', value: 'office' },
									{ name: 'Status', value: 'status' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'Updated By', value: 'updated_by' },
									{ name: 'User ID', value: 'user_id' },
									{ name: 'User Pseudo', value: 'user_pseudo' },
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
