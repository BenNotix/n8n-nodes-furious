// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (TAXE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const taxOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['tax'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve tax items, with optional filters',
				action: 'Get many tax items',
			},
		],
		default: 'search',
	},
];

export const taxFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['tax'], operation: ['search'] },
		},
		options: [
			{ name: 'Account Code', value: 'account_code', description: 'Code comptable' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'Invoice Label', value: 'invoice_label', description: 'Label facture' },
			{ name: 'Is Default', value: 'is_default', description: 'Défaut' },
			{
				name: 'Is VAT Reverse Charge',
				value: 'is_vat_reverse_charge',
				description: 'TVA auto-liquidée',
			},
			{ name: 'Name', value: 'name', description: 'Nom' },
			{ name: 'Taux', value: 'taux' },
			{ name: 'Type', value: 'type' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{
				name: 'VAT Reverse Charge Code',
				value: 'vat_reverse_charge_code',
				description: 'Code comptable TVA auto-liquidée',
			},
			{
				name: 'VAT Reverse Charge Code Eu',
				value: 'vat_reverse_charge_code_eu',
				description: 'Code comptable TVA autoliquidée UE',
			},
			{
				name: 'VAT Reverse Charge Code Inter',
				value: 'vat_reverse_charge_code_inter',
				description: 'Code comptable TVA autoliquidée hors UE',
			},
			{
				name: 'VAT Reverse Charge Rate',
				value: 'vat_reverse_charge_rate',
				description: 'Taux auto-liquidation',
			},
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
			show: { resource: ['tax'], operation: ['search'] },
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
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'Invoice Label', value: 'invoice_label', description: 'Label facture' },
							{ name: 'Is Default', value: 'is_default', description: 'Défaut' },
							{
								name: 'Is VAT Reverse Charge',
								value: 'is_vat_reverse_charge',
								description: 'TVA auto-liquidée',
							},
							{ name: 'Name', value: 'name', description: 'Nom' },
							{ name: 'Taux', value: 'taux' },
							{ name: 'Type', value: 'type' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{
								name: 'VAT Reverse Charge Code',
								value: 'vat_reverse_charge_code',
								description: 'Code comptable TVA auto-liquidée',
							},
							{
								name: 'VAT Reverse Charge Code Eu',
								value: 'vat_reverse_charge_code_eu',
								description: 'Code comptable TVA autoliquidée UE',
							},
							{
								name: 'VAT Reverse Charge Code Inter',
								value: 'vat_reverse_charge_code_inter',
								description: 'Code comptable TVA autoliquidée hors UE',
							},
							{
								name: 'VAT Reverse Charge Rate',
								value: 'vat_reverse_charge_rate',
								description: 'Taux auto-liquidation',
							},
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
			show: { resource: ['tax'], operation: ['search'] },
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
			show: { resource: ['tax'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['tax'], operation: ['search'] },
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
									{ name: 'Entity', value: 'entity' },
									{ name: 'Invoice Label', value: 'invoice_label' },
									{ name: 'Is Default', value: 'is_default' },
									{ name: 'Is VAT Reverse Charge', value: 'is_vat_reverse_charge' },
									{ name: 'Name', value: 'name' },
									{ name: 'Taux', value: 'taux' },
									{ name: 'Type', value: 'type' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'VAT Reverse Charge Code', value: 'vat_reverse_charge_code' },
									{ name: 'VAT Reverse Charge Code Eu', value: 'vat_reverse_charge_code_eu' },
									{ name: 'VAT Reverse Charge Code Inter', value: 'vat_reverse_charge_code_inter' },
									{ name: 'VAT Reverse Charge Rate', value: 'vat_reverse_charge_rate' },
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
