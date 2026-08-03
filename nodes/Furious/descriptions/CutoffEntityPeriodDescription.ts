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
			{ name: 'Business Pipe', value: 'business_pipe', description: 'Business pipeline' },
			{ name: 'Entity', value: 'entity' },
			{ name: 'From Date', value: 'from_date' },
			{
				name: 'Gross Margin Budget',
				value: 'gross_margin_budget',
				description: 'Budgeted gross margin',
			},
			{
				name: 'Gross Margin Firmed',
				value: 'gross_margin_firmed',
				description: 'Signed gross margin',
			},
			{
				name: 'Gross Margin Invoiced',
				value: 'gross_margin_invoiced',
				description: 'Invoiced gross margin',
			},
			{
				name: 'Gross Margin Not Invoiced',
				value: 'gross_margin_not_invoiced',
				description: 'Non-invoiced gross margin',
			},
			{
				name: 'Gross Margin Percent',
				value: 'gross_margin_percent',
				description: 'Gross margin percentage',
			},
			{ name: 'Invoiced', value: 'invoiced' },
			{ name: 'Invoiced Paid', value: 'invoiced_paid', description: 'Invoiced and paid' },
			{
				name: 'Operative Profitability',
				value: 'operative_profitability',
				description: 'Operating profitability',
			},
			{
				name: 'Operative Profitability Percent',
				value: 'operative_profitability_percent',
				description: 'Operating profitability percentage',
			},
			{ name: 'Production', value: 'production' },
			{ name: 'Purchase Budget', value: 'purchase_budget', description: 'Budgeted purchases' },
			{ name: 'Purchase Firmed', value: 'purchase_firmed', description: 'Signed purchases' },
			{ name: 'Purchase Internal', value: 'purchase_internal', description: 'Internal purchases' },
			{ name: 'Purchase Paid', value: 'purchase_paid', description: 'Paid purchases' },
			{ name: 'To Date', value: 'to_date' },
			{ name: 'Turnover Budget', value: 'turnover_budget', description: 'Budgeted revenue' },
			{ name: 'Turnover Firmed', value: 'turnover_firmed', description: 'Signed revenue' },
			{
				name: 'Turnover Production',
				value: 'turnover_production',
				description: 'Produced revenue',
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
							{ name: 'Entity', value: 'entity' },
							{ name: 'From Date', value: 'from_date' },
							{ name: 'To Date', value: 'to_date' },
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
