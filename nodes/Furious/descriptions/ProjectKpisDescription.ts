// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (KPIS PROJET API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const projectKpisOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['projectKpis'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve project kpi items, with optional filters',
				action: 'Get many project kpi items',
			},
		],
		default: 'search',
	},
];

export const projectKpisFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['projectKpis'], operation: ['search'] },
		},
		options: [
			{ name: 'Budget', value: 'budget' },
			{ name: 'Cost', value: 'cost', description: 'Coût' },
			{ name: 'Gross Margin', value: 'gross_margin', description: 'Marge brute' },
			{ name: 'Net Profitability', value: 'net_profitability', description: 'Rentabilité nette' },
			{ name: 'Production', value: 'production' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{
				name: 'Time Planified Amount',
				value: 'time_planified_amount',
				description: 'Montant temps planifié',
			},
			{
				name: 'Time Planified Days',
				value: 'time_planified_days',
				description: 'Temps planifié en jours',
			},
			{
				name: 'Time Sold Budget Days',
				value: 'time_sold_budget_days',
				description: 'Budget temps vendu en jours',
			},
			{
				name: 'Time Sold Proposal Days',
				value: 'time_sold_proposal_days',
				description: 'Temps vendu devis en jours',
			},
			{
				name: 'Time Spent Amount',
				value: 'time_spent_amount',
				description: 'Montant du temps passé',
			},
			{ name: 'Time Spent Days', value: 'time_spent_days', description: 'Temps passé en jours' },
			{
				name: 'Time Spent End Project Amount',
				value: 'time_spent_end_project_amount',
				description: 'Temps passé montant final du projet',
			},
			{ name: 'Turnover', value: 'turnover', description: "Chiffre d'affaires (CA)" },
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
			show: { resource: ['projectKpis'], operation: ['search'] },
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
						options: [{ name: 'Project ID', value: 'project_id', description: 'ID projet' }],
						default: 'project_id',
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
			show: { resource: ['projectKpis'], operation: ['search'] },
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
			show: { resource: ['projectKpis'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['projectKpis'], operation: ['search'] },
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
									{ name: 'Budget', value: 'budget' },
									{ name: 'Cost', value: 'cost' },
									{ name: 'Gross Margin', value: 'gross_margin' },
									{ name: 'Net Profitability', value: 'net_profitability' },
									{ name: 'Production', value: 'production' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Time Planified Amount', value: 'time_planified_amount' },
									{ name: 'Time Planified Days', value: 'time_planified_days' },
									{ name: 'Time Sold Budget Days', value: 'time_sold_budget_days' },
									{ name: 'Time Sold Proposal Days', value: 'time_sold_proposal_days' },
									{ name: 'Time Spent Amount', value: 'time_spent_amount' },
									{ name: 'Time Spent Days', value: 'time_spent_days' },
									{ name: 'Time Spent End Project Amount', value: 'time_spent_end_project_amount' },
									{ name: 'Turnover', value: 'turnover' },
								],
								default: 'budget',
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
