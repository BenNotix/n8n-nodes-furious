// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Purchase Type module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const purchaseTypeOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['purchaseType'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve purchase type items, with optional filters',
				action: 'Get many purchase type items',
			},
		],
		default: 'search',
	},
];

export const purchaseTypeFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['purchaseType'], operation: ['search'] },
		},
		options: [
			{ name: 'Account Code', value: 'account_code', description: 'Accounting code' },
			{ name: 'Account Code Eu', value: 'account_code_eu', description: 'EU accounting code' },
			{
				name: 'Account Code Inter',
				value: 'account_code_inter',
				description: 'Non-EU accounting code',
			},
			{
				name: 'Accounting Code Suppliers Accounts',
				value: 'accounting_code_suppliers_accounts',
				description: 'Accounting code for supplier accounts',
			},
			{
				name: 'Accounting Export Code Credit',
				value: 'accounting_export_code_credit',
				description: 'Accounting export tax code (credit)',
			},
			{
				name: 'Accounting Export Code Debit',
				value: 'accounting_export_code_debit',
				description: 'Accounting export tax code (debit)',
			},
			{
				name: 'Auxiliary Code Export Tax',
				value: 'auxiliary_code_export_tax',
				description: 'Auxiliary tax code (export)',
			},
			{ name: 'Category', value: 'category' },
			{ name: 'Charge Rate', value: 'charge_rate', description: 'Charge rate to apply' },
			{ name: 'Code', value: 'code', description: 'Purchase code' },
			{
				name: 'Disable',
				value: 'disable',
				description: 'Disable from the purchase creation list?',
			},
			{
				name: 'Disable Expense Reports',
				value: 'disable_ndf',
				description: 'Disable for expense reports?',
			},
			{ name: 'Entity', value: 'entity', description: 'Legal entity' },
			{
				name: 'Exclude From Exports',
				value: 'exclude_from_exports',
				description: 'Exclude from exports?',
			},
			{ name: 'Name', value: 'name' },
			{ name: 'Project ID', value: 'project_id', description: 'Associated project' },
			{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
			{ name: 'VAT Rate', value: 'vat_rate', description: 'VAT (%)' },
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
			show: { resource: ['purchaseType'], operation: ['search'] },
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
							{ name: 'Account Code', value: 'account_code', description: 'Accounting code' },
							{
								name: 'Account Code Eu',
								value: 'account_code_eu',
								description: 'EU accounting code',
							},
							{
								name: 'Account Code Inter',
								value: 'account_code_inter',
								description: 'Non-EU accounting code',
							},
							{
								name: 'Accounting Code Suppliers Accounts',
								value: 'accounting_code_suppliers_accounts',
								description: 'Accounting code for supplier accounts',
							},
							{
								name: 'Accounting Export Code Credit',
								value: 'accounting_export_code_credit',
								description: 'Accounting export tax code (credit)',
							},
							{
								name: 'Accounting Export Code Debit',
								value: 'accounting_export_code_debit',
								description: 'Accounting export tax code (debit)',
							},
							{
								name: 'Auxiliary Code Export Tax',
								value: 'auxiliary_code_export_tax',
								description: 'Auxiliary tax code (export)',
							},
							{ name: 'Category', value: 'category' },
							{ name: 'Charge Rate', value: 'charge_rate', description: 'Charge rate to apply' },
							{ name: 'Code', value: 'code', description: 'Purchase code' },
							{
								name: 'Disable',
								value: 'disable',
								description: 'Disable from the purchase creation list?',
							},
							{
								name: 'Disable Expense Reports',
								value: 'disable_ndf',
								description: 'Disable for expense reports?',
							},
							{ name: 'Entity', value: 'entity', description: 'Legal entity' },
							{
								name: 'Exclude From Exports',
								value: 'exclude_from_exports',
								description: 'Exclude from exports?',
							},
							{ name: 'Project ID', value: 'project_id', description: 'Associated project' },
							{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
							{ name: 'VAT Rate', value: 'vat_rate', description: 'VAT (%)' },
						],
						default: 'account_code',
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
			show: { resource: ['purchaseType'], operation: ['search'] },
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
			show: { resource: ['purchaseType'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['purchaseType'], operation: ['search'] },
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
									{ name: 'Account Code', value: 'account_code' },
									{ name: 'Account Code Eu', value: 'account_code_eu' },
									{ name: 'Account Code Inter', value: 'account_code_inter' },
									{
										name: 'Accounting Code Suppliers Accounts',
										value: 'accounting_code_suppliers_accounts',
									},
									{ name: 'Accounting Export Code Credit', value: 'accounting_export_code_credit' },
									{ name: 'Accounting Export Code Debit', value: 'accounting_export_code_debit' },
									{ name: 'Auxiliary Code Export Tax', value: 'auxiliary_code_export_tax' },
									{ name: 'Category', value: 'category' },
									{ name: 'Charge Rate', value: 'charge_rate' },
									{ name: 'Code', value: 'code' },
									{ name: 'Disable', value: 'disable' },
									{ name: 'Disable Expense Reports', value: 'disable_ndf' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'Exclude From Exports', value: 'exclude_from_exports' },
									{ name: 'Name', value: 'name' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'VAT Rate', value: 'vat_rate' },
								],
								default: 'account_code',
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
