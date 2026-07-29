// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (TEMPS EXTERNE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const externalSprintOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['externalSprint'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve external time entry items, with optional filters',
				action: 'Get many external time entry items',
			},
		],
		default: 'search',
	},
];

export const externalSprintFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['externalSprint'], operation: ['search'] },
		},
		options: [
			{ name: 'Category ID', value: 'category_id', description: 'ID catégorie' },
			{ name: 'Category Name', value: 'category_name', description: 'Nom de la catégorie' },
			{ name: 'Client ID', value: 'client_id', description: 'ID client' },
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Description', value: 'description' },
			{ name: 'End Date', value: 'end_date', description: 'Fin' },
			{ name: 'ID', value: 'id' },
			{ name: 'Last Update', value: 'last_update', description: 'Dernières MAJ' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{
				name: 'Project Rate Card ID',
				value: 'project_rate_card_id',
				description: 'Grille tarifaire projet ID',
			},
			{ name: 'Start Date', value: 'start_date', description: 'Début' },
			{ name: 'Status', value: 'status', description: 'Statut' },
			{ name: 'Time', value: 'time', description: 'Durée du temps (en jours )' },
			{ name: 'Title', value: 'title', description: 'Titre' },
			{ name: 'User ID', value: 'user_id', description: 'Assigné à' },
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
			show: { resource: ['externalSprint'], operation: ['search'] },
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
							{ name: 'Client ID', value: 'client_id', description: 'ID client' },
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Description', value: 'description' },
							{ name: 'End Date', value: 'end_date', description: 'Fin' },
							{ name: 'ID', value: 'id' },
							{ name: 'Last Update', value: 'last_update', description: 'Dernières MAJ' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{
								name: 'Project Rate Card ID',
								value: 'project_rate_card_id',
								description: 'Grille tarifaire projet ID',
							},
							{ name: 'Start Date', value: 'start_date', description: 'Début' },
							{ name: 'Status', value: 'status', description: 'Statut' },
							{ name: 'Time', value: 'time', description: 'Durée du temps (en jours )' },
							{ name: 'Title', value: 'title', description: 'Titre' },
							{ name: 'User ID', value: 'user_id', description: 'Assigné à' },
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
			show: { resource: ['externalSprint'], operation: ['search'] },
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
			show: { resource: ['externalSprint'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['externalSprint'], operation: ['search'] },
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
									{ name: 'Client ID', value: 'client_id' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Description', value: 'description' },
									{ name: 'End Date', value: 'end_date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Last Update', value: 'last_update' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Project Rate Card ID', value: 'project_rate_card_id' },
									{ name: 'Start Date', value: 'start_date' },
									{ name: 'Status', value: 'status' },
									{ name: 'Time', value: 'time' },
									{ name: 'Title', value: 'title' },
									{ name: 'User ID', value: 'user_id' },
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
