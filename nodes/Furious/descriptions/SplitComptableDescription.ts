// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (SPLIT COMPTABLE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const splitComptableOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['splitComptable'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a accounting split',
				action: 'Create a accounting split',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve accounting split items, with optional filters',
				action: 'Get many accounting split items',
			},
		],
		default: 'create',
	},
];

export const splitComptableFields: INodeProperties[] = [
	{
		displayName: 'Entity',
		name: 'entity',
		type: 'string',
		required: true,
		default: '',
		description: 'Entité (the entity slugs of your instance)',
		displayOptions: {
			show: { resource: ['splitComptable'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Libelle',
		name: 'libelle',
		type: 'string',
		required: true,
		default: '',
		description: 'Libellé',
		displayOptions: {
			show: { resource: ['splitComptable'], operation: ['create'] },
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
			show: { resource: ['splitComptable'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Customer Account Accounting Code',
				name: 'customer_account_accounting_code',
				type: 'string',
				default: '',
				description: 'Code comptable compte client',
			},
			{
				displayName: 'Product Account Accounting Code',
				name: 'product_account_accounting_code',
				type: 'string',
				default: '',
				description: 'Code comptable compte produit',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['splitComptable'], operation: ['search'] },
		},
		options: [
			{
				name: 'Customer Account Accounting Code',
				value: 'customer_account_accounting_code',
				description: 'Code comptable compte client',
			},
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'ID', value: 'id' },
			{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
			{
				name: 'Product Account Accounting Code',
				value: 'product_account_accounting_code',
				description: 'Code comptable compte produit',
			},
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
			show: { resource: ['splitComptable'], operation: ['search'] },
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
								name: 'Customer Account Accounting Code',
								value: 'customer_account_accounting_code',
								description: 'Code comptable compte client',
							},
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'ID', value: 'id' },
							{ name: 'Libelle', value: 'libelle', description: 'Libellé' },
							{
								name: 'Product Account Accounting Code',
								value: 'product_account_accounting_code',
								description: 'Code comptable compte produit',
							},
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'customer_account_accounting_code',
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
			show: { resource: ['splitComptable'], operation: ['search'] },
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
			show: { resource: ['splitComptable'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['splitComptable'], operation: ['search'] },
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
									{
										name: 'Customer Account Accounting Code',
										value: 'customer_account_accounting_code',
									},
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Libelle', value: 'libelle' },
									{
										name: 'Product Account Accounting Code',
										value: 'product_account_accounting_code',
									},
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'customer_account_accounting_code',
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
