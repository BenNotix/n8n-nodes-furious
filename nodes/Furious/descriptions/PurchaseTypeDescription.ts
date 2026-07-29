// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (TYPE ACHAT API).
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
			{ name: 'Account Code', value: 'account_code', description: 'Code comptable' },
			{ name: 'Account Code Eu', value: 'account_code_eu', description: 'Code comptable UE' },
			{
				name: 'Account Code Inter',
				value: 'account_code_inter',
				description: 'Code comptable hors UE',
			},
			{
				name: 'Accounting Code Suppliers Accounts',
				value: 'accounting_code_suppliers_accounts',
				description: 'Code comptable comptes fournisseurs',
			},
			{
				name: 'Accounting Export Code Credit',
				value: 'accounting_export_code_credit',
				description: 'Code comptable taxe export crédit',
			},
			{
				name: 'Accounting Export Code Debit',
				value: 'accounting_export_code_debit',
				description: 'Code comptable taxe export debit',
			},
			{
				name: 'Auxiliary Code Export Tax',
				value: 'auxiliary_code_export_tax',
				description: 'Code taxe auxiliaire (export)',
			},
			{ name: 'Category', value: 'category', description: 'Catégorie' },
			{ name: 'Charge Rate', value: 'charge_rate', description: 'Taux de charge à appliquer' },
			{ name: 'Code', value: 'code', description: 'Code achat' },
			{
				name: 'Disable',
				value: 'disable',
				description: "Désactiver de la liste d'ajout d'un achat ?",
			},
			{
				name: 'Disable Ndf',
				value: 'disable_ndf',
				description: 'Désactiver pour les notes de frais?',
			},
			{ name: 'Entity', value: 'entity', description: 'Entité légale' },
			{
				name: 'Exclude From Exports',
				value: 'exclude_from_exports',
				description: 'Exclure des exports?',
			},
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Project ID', value: 'project_id', description: 'Associé au projet' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{ name: 'VAT Rate', value: 'vat_rate', description: 'TVA (%)' },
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
							{ name: 'Account Code', value: 'account_code', description: 'Code comptable' },
							{
								name: 'Account Code Eu',
								value: 'account_code_eu',
								description: 'Code comptable UE',
							},
							{
								name: 'Account Code Inter',
								value: 'account_code_inter',
								description: 'Code comptable hors UE',
							},
							{
								name: 'Accounting Code Suppliers Accounts',
								value: 'accounting_code_suppliers_accounts',
								description: 'Code comptable comptes fournisseurs',
							},
							{
								name: 'Accounting Export Code Credit',
								value: 'accounting_export_code_credit',
								description: 'Code comptable taxe export crédit',
							},
							{
								name: 'Accounting Export Code Debit',
								value: 'accounting_export_code_debit',
								description: 'Code comptable taxe export debit',
							},
							{
								name: 'Auxiliary Code Export Tax',
								value: 'auxiliary_code_export_tax',
								description: 'Code taxe auxiliaire (export)',
							},
							{ name: 'Category', value: 'category', description: 'Catégorie' },
							{
								name: 'Charge Rate',
								value: 'charge_rate',
								description: 'Taux de charge à appliquer',
							},
							{ name: 'Code', value: 'code', description: 'Code achat' },
							{
								name: 'Disable',
								value: 'disable',
								description: "Désactiver de la liste d'ajout d'un achat ?",
							},
							{
								name: 'Disable Ndf',
								value: 'disable_ndf',
								description: 'Désactiver pour les notes de frais?',
							},
							{ name: 'Entity', value: 'entity', description: 'Entité légale' },
							{
								name: 'Exclude From Exports',
								value: 'exclude_from_exports',
								description: 'Exclure des exports?',
							},
							{ name: 'Project ID', value: 'project_id', description: 'Associé au projet' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'VAT Rate', value: 'vat_rate', description: 'TVA (%)' },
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
									{ name: 'Disable Ndf', value: 'disable_ndf' },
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
