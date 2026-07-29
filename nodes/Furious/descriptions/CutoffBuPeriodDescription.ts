// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CUT-OFF BU PAR PéRIODE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const cutoffBuPeriodOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['cutoffBuPeriod'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve cutoff bu period items, with optional filters',
				action: 'Get many cutoff bu period items',
			},
		],
		default: 'search',
	},
];

export const cutoffBuPeriodFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['cutoffBuPeriod'], operation: ['search'] },
		},
		options: [
			{
				name: 'Amount',
				value: 'amount',
				description: 'Montant du cutoff pour le type demandé (CA ou marge, produit ou facturé)',
			},
			{ name: 'BU ID', value: 'bu_id' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
			{
				name: 'Type',
				value: 'type',
				description:
					'Type (prod_gross_margin | prod_turnover | invoiced_gross_margin | invoiced_turnover)',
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
			show: { resource: ['cutoffBuPeriod'], operation: ['search'] },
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
							{ name: 'BU ID', value: 'bu_id' },
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
							{
								name: 'Type',
								value: 'type',
								description:
									'Type (prod_gross_margin | prod_turnover | invoiced_gross_margin | invoiced_turnover)',
							},
						],
						default: 'bu_id',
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
			show: { resource: ['cutoffBuPeriod'], operation: ['search'] },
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
			show: { resource: ['cutoffBuPeriod'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['cutoffBuPeriod'], operation: ['search'] },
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
									{ name: 'Amount', value: 'amount' },
									{ name: 'BU ID', value: 'bu_id' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'From Date', value: 'from_date' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'To Date', value: 'to_date' },
									{ name: 'Type', value: 'type' },
								],
								default: 'amount',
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
