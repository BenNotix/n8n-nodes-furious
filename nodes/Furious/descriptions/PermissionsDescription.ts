// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (PERMISSIONS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const permissionsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['permissions'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve permission items, with optional filters',
				action: 'Get many permission items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a permission',
				action: 'Update a permission',
			},
		],
		default: 'search',
	},
];

export const permissionsFields: INodeProperties[] = [
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['permissions'], operation: ['update'] },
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
			show: { resource: ['permissions'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Available Authorizations',
				name: 'available_authorizations',
				type: 'string',
				default: '',
				description:
					"Autorisations disponibles (Liste des codes d'autorisations si permission_type = 'levels'. Choix possibles : admin | direction | back_office | business | project | team). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Users',
				name: 'available_users',
				type: 'string',
				default: '',
				description:
					"Utilisateurs disponibles (Liste des pseudos d'utilisateurs si permission_type = 'users'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Excluded Users',
				name: 'excluded_users',
				type: 'string',
				default: '',
				description:
					"Utilisateurs exclus (Liste des pseudos d'utilisateurs exclus). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Included Users',
				name: 'included_users',
				type: 'string',
				default: '',
				description:
					"Utilisateurs inclus (Liste des pseudos d'utilisateurs également autorisés). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Permission Type',
				name: 'permission_type',
				type: 'string',
				default: '',
				description:
					"Type d'autorisation (everyone | levels | users | concerned_user | manager | no_one)",
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['permissions'], operation: ['search'] },
		},
		options: [
			{
				name: 'Available Authorizations',
				value: 'available_authorizations',
				description: 'Autorisations disponibles',
			},
			{
				name: 'Available Users',
				value: 'available_users',
				description: 'Utilisateurs disponibles',
			},
			{ name: 'Code', value: 'code' },
			{ name: 'Excluded Users', value: 'excluded_users', description: 'Utilisateurs exclus' },
			{ name: 'ID', value: 'id' },
			{ name: 'Included Users', value: 'included_users', description: 'Utilisateurs inclus' },
			{ name: 'Permission Type', value: 'permission_type', description: "Type d'autorisation" },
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
			show: { resource: ['permissions'], operation: ['search'] },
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
							{
								name: 'Available Authorizations',
								value: 'available_authorizations',
								description: 'Autorisations disponibles',
							},
							{
								name: 'Available Users',
								value: 'available_users',
								description: 'Utilisateurs disponibles',
							},
							{ name: 'Code', value: 'code' },
							{
								name: 'Excluded Users',
								value: 'excluded_users',
								description: 'Utilisateurs exclus',
							},
							{ name: 'ID', value: 'id' },
							{
								name: 'Included Users',
								value: 'included_users',
								description: 'Utilisateurs inclus',
							},
							{
								name: 'Permission Type',
								value: 'permission_type',
								description: "Type d'autorisation",
							},
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'available_authorizations',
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
			show: { resource: ['permissions'], operation: ['search'] },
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
			show: { resource: ['permissions'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['permissions'], operation: ['search'] },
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
									{ name: 'Available Authorizations', value: 'available_authorizations' },
									{ name: 'Available Users', value: 'available_users' },
									{ name: 'Code', value: 'code' },
									{ name: 'Excluded Users', value: 'excluded_users' },
									{ name: 'ID', value: 'id' },
									{ name: 'Included Users', value: 'included_users' },
									{ name: 'Permission Type', value: 'permission_type' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'available_authorizations',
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
