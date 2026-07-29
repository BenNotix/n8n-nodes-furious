// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (BUSINESS UNIT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const businessUnitOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['businessUnit'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve business unit items, with optional filters',
				action: 'Get many business unit items',
			},
		],
		default: 'search',
	},
];

export const businessUnitFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['businessUnit'], operation: ['search'] },
		},
		options: [
			{ name: 'Account BU Code', value: 'account_bu_code', description: 'Code BU du compte' },
			{
				name: 'Add Mb On BU',
				value: 'add_mb_on_bu',
				description: 'Ajouter une marge brute à la BU',
			},
			{ name: 'Description', value: 'description' },
			{ name: 'Display Order', value: 'display_order', description: "Ordre d'affichage" },
			{ name: 'ID', value: 'id' },
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Short Name', value: 'short_name', description: 'Nom court' },
			{ name: 'Show On Planning', value: 'show_on_planning', description: 'Voir en planning' },
			{ name: 'TJM Cost', value: 'tjm_cost', description: 'Coût journalier moyen' },
			{ name: 'TJM Sales', value: 'tjm_sales', description: 'Prix journalier moyen' },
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
			show: { resource: ['businessUnit'], operation: ['search'] },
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
								name: 'Account BU Code',
								value: 'account_bu_code',
								description: 'Code BU du compte',
							},
							{
								name: 'Add Mb On BU',
								value: 'add_mb_on_bu',
								description: 'Ajouter une marge brute à la BU',
							},
							{ name: 'Description', value: 'description' },
							{ name: 'Display Order', value: 'display_order', description: "Ordre d'affichage" },
							{ name: 'ID', value: 'id' },
							{ name: 'Name', value: 'name', description: 'Nom' },
							{ name: 'Short Name', value: 'short_name', description: 'Nom court' },
							{
								name: 'Show On Planning',
								value: 'show_on_planning',
								description: 'Voir en planning',
							},
							{ name: 'TJM Cost', value: 'tjm_cost', description: 'Coût journalier moyen' },
							{ name: 'TJM Sales', value: 'tjm_sales', description: 'Prix journalier moyen' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'account_bu_code',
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
			show: { resource: ['businessUnit'], operation: ['search'] },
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
			show: { resource: ['businessUnit'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['businessUnit'], operation: ['search'] },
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
									{ name: 'Account BU Code', value: 'account_bu_code' },
									{ name: 'Add Mb On BU', value: 'add_mb_on_bu' },
									{ name: 'Description', value: 'description' },
									{ name: 'Display Order', value: 'display_order' },
									{ name: 'ID', value: 'id' },
									{ name: 'Name', value: 'name' },
									{ name: 'Short Name', value: 'short_name' },
									{ name: 'Show On Planning', value: 'show_on_planning' },
									{ name: 'TJM Cost', value: 'tjm_cost' },
									{ name: 'TJM Sales', value: 'tjm_sales' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'account_bu_code',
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
