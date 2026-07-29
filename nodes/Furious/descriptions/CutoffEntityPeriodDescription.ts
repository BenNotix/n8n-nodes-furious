// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CUTOFF ENTITé PAR PéRIODE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const cutoffEntityPeriodOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['cutoffEntityPeriod'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve cutoff entity period items, with optional filters',
				action: 'Get many cutoff entity period items',
			},
		],
		default: 'search',
	},
];

export const cutoffEntityPeriodFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['cutoffEntityPeriod'], operation: ['search'] },
		},
		options: [
			{ name: 'Business Pipe', value: 'business_pipe', description: 'Pipe commercial' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
			{
				name: 'Gross Margin Budget',
				value: 'gross_margin_budget',
				description: 'Marge brute budgétée',
			},
			{ name: 'Gross Margin Firmed', value: 'gross_margin_firmed', description: 'MB signée' },
			{ name: 'Gross Margin Invoiced', value: 'gross_margin_invoiced', description: 'MB facturée' },
			{
				name: 'Gross Margin Not Invoiced',
				value: 'gross_margin_not_invoiced',
				description: 'Marge brute non facturée',
			},
			{
				name: 'Gross Margin Percent',
				value: 'gross_margin_percent',
				description: 'Pourcentage de marge brute',
			},
			{ name: 'Invoiced', value: 'invoiced', description: 'Facturé' },
			{ name: 'Invoiced Paid', value: 'invoiced_paid', description: 'Facturé payée' },
			{
				name: 'Operative Profitability',
				value: 'operative_profitability',
				description: 'Rentabilité opérationnelle',
			},
			{
				name: 'Operative Profitability Percent',
				value: 'operative_profitability_percent',
				description: 'Pourcentage de rentabilité opérationnelle',
			},
			{ name: 'Production', value: 'production' },
			{ name: 'Purchase Budget', value: 'purchase_budget', description: 'Achats budgétés' },
			{ name: 'Purchase Firmed', value: 'purchase_firmed', description: 'Achats signés' },
			{ name: 'Purchase Internal', value: 'purchase_internal', description: 'Achats internes' },
			{ name: 'Purchase Paid', value: 'purchase_paid', description: 'Achats payés' },
			{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
			{ name: 'Turnover Budget', value: 'turnover_budget', description: 'CA budgété' },
			{ name: 'Turnover Firmed', value: 'turnover_firmed', description: 'CA signé' },
			{ name: 'Turnover Production', value: 'turnover_production', description: 'CA produit' },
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
			show: { resource: ['cutoffEntityPeriod'], operation: ['search'] },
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
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
							{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
						],
						default: 'entity',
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
			show: { resource: ['cutoffEntityPeriod'], operation: ['search'] },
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
			show: { resource: ['cutoffEntityPeriod'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['cutoffEntityPeriod'], operation: ['search'] },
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
									{ name: 'Business Pipe', value: 'business_pipe' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'From Date', value: 'from_date' },
									{ name: 'Gross Margin Budget', value: 'gross_margin_budget' },
									{ name: 'Gross Margin Firmed', value: 'gross_margin_firmed' },
									{ name: 'Gross Margin Invoiced', value: 'gross_margin_invoiced' },
									{ name: 'Gross Margin Not Invoiced', value: 'gross_margin_not_invoiced' },
									{ name: 'Gross Margin Percent', value: 'gross_margin_percent' },
									{ name: 'Invoiced', value: 'invoiced' },
									{ name: 'Invoiced Paid', value: 'invoiced_paid' },
									{ name: 'Operative Profitability', value: 'operative_profitability' },
									{
										name: 'Operative Profitability Percent',
										value: 'operative_profitability_percent',
									},
									{ name: 'Production', value: 'production' },
									{ name: 'Purchase Budget', value: 'purchase_budget' },
									{ name: 'Purchase Firmed', value: 'purchase_firmed' },
									{ name: 'Purchase Internal', value: 'purchase_internal' },
									{ name: 'Purchase Paid', value: 'purchase_paid' },
									{ name: 'To Date', value: 'to_date' },
									{ name: 'Turnover Budget', value: 'turnover_budget' },
									{ name: 'Turnover Firmed', value: 'turnover_firmed' },
									{ name: 'Turnover Production', value: 'turnover_production' },
								],
								default: 'business_pipe',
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
