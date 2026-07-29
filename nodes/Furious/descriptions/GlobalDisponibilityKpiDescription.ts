// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (KPIS DISPONIBILITéS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const globalDisponibilityKpiOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['globalDisponibilityKpi'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve availability kpi items, with optional filters',
				action: 'Get many availability kpi items',
			},
		],
		default: 'search',
	},
];

export const globalDisponibilityKpiFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['globalDisponibilityKpi'], operation: ['search'] },
		},
		options: [
			{
				name: 'BU ID',
				value: 'bu_id',
				description: 'ID de business unit (entrez "all" pour toutes les business units)',
			},
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
			{ name: 'Skill Code', value: 'skill_code', description: 'Code de compétence' },
			{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
			{ name: 'User Pseudo', value: 'user_pseudo', description: 'Pseudo utilisateur' },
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
			show: { resource: ['globalDisponibilityKpi'], operation: ['search'] },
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
								name: 'BU ID',
								value: 'bu_id',
								description: 'ID de business unit (entrez "all" pour toutes les business units)',
							},
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{ name: 'From Date', value: 'from_date', description: 'A partir de la date' },
							{ name: 'Skill Code', value: 'skill_code', description: 'Code de compétence' },
							{ name: 'To Date', value: 'to_date', description: "Jusqu'à date" },
							{ name: 'User Pseudo', value: 'user_pseudo', description: 'Pseudo utilisateur' },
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
			show: { resource: ['globalDisponibilityKpi'], operation: ['search'] },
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
			show: { resource: ['globalDisponibilityKpi'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['globalDisponibilityKpi'], operation: ['search'] },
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
									{ name: 'BU ID', value: 'bu_id' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'From Date', value: 'from_date' },
									{ name: 'Skill Code', value: 'skill_code' },
									{ name: 'To Date', value: 'to_date' },
									{ name: 'User Pseudo', value: 'user_pseudo' },
								],
								default: 'bu_id',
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
