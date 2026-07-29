// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (RELATION D'OPPORTUNITé CLIENT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const clientOpportunityRelationOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['clientOpportunityRelation'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve opportunity relation items, with optional filters',
				action: 'Get many opportunity relation items',
			},
		],
		default: 'search',
	},
];

export const clientOpportunityRelationFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['clientOpportunityRelation'], operation: ['search'] },
		},
		options: [
			{ name: 'Archived', value: 'archived', description: 'Archivé ( 0 | 1 )' },
			{ name: 'Archived Tags', value: 'archived_tags', description: 'Tags archivés' },
			{ name: 'Budget', value: 'budget' },
			{
				name: 'Count On Total',
				value: 'count_on_total',
				description: 'Compter dans total ( 0 | 1 )',
			},
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Daily Cost', value: 'daily_cost', description: 'Coût journalier' },
			{ name: 'Date End', value: 'date_end', description: 'FIn' },
			{ name: 'Date Start', value: 'date_start', description: 'Début' },
			{ name: 'Opportunity ID', value: 'opportunity_id', description: 'ID opportunité' },
			{ name: 'Quantity', value: 'quantity', description: 'Quantité' },
			{ name: 'Relation ID', value: 'relation_id', description: 'ID relation' },
			{ name: 'Relation Type', value: 'relation_type' },
			{ name: 'Skill Rate', value: 'skill_rate', description: 'Prix compétence' },
			{ name: 'Sprint ID', value: 'sprint_id', description: 'ID du temps' },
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
			'Conditions the results must match. The Furious API requires a filter on opportunity_id for this resource.',
		displayOptions: {
			show: { resource: ['clientOpportunityRelation'], operation: ['search'] },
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
							{ name: 'Archived', value: 'archived', description: 'Archivé ( 0 | 1 )' },
							{ name: 'Budget', value: 'budget' },
							{
								name: 'Count On Total',
								value: 'count_on_total',
								description: 'Compter dans total ( 0 | 1 )',
							},
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Daily Cost', value: 'daily_cost', description: 'Coût journalier' },
							{ name: 'Date End', value: 'date_end', description: 'FIn' },
							{ name: 'Date Start', value: 'date_start', description: 'Début' },
							{ name: 'Opportunity ID', value: 'opportunity_id', description: 'ID opportunité' },
							{ name: 'Quantity', value: 'quantity', description: 'Quantité' },
							{ name: 'Relation ID', value: 'relation_id', description: 'ID relation' },
							{ name: 'Relation Type', value: 'relation_type' },
							{ name: 'Skill Rate', value: 'skill_rate', description: 'Prix compétence' },
							{ name: 'Sprint ID', value: 'sprint_id', description: 'ID du temps' },
						],
						default: 'archived',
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
			show: { resource: ['clientOpportunityRelation'], operation: ['search'] },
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
			show: { resource: ['clientOpportunityRelation'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['clientOpportunityRelation'], operation: ['search'] },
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
									{ name: 'Archived', value: 'archived' },
									{ name: 'Archived Tags', value: 'archived_tags' },
									{ name: 'Budget', value: 'budget' },
									{ name: 'Count On Total', value: 'count_on_total' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Daily Cost', value: 'daily_cost' },
									{ name: 'Date End', value: 'date_end' },
									{ name: 'Date Start', value: 'date_start' },
									{ name: 'Opportunity ID', value: 'opportunity_id' },
									{ name: 'Quantity', value: 'quantity' },
									{ name: 'Relation ID', value: 'relation_id' },
									{ name: 'Relation Type', value: 'relation_type' },
									{ name: 'Skill Rate', value: 'skill_rate' },
									{ name: 'Sprint ID', value: 'sprint_id' },
								],
								default: 'archived',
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
