// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (HISTORIQUE OPPORTUNITéS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const clientOpportunityHistoryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['clientOpportunityHistory'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve opportunity history items, with optional filters',
				action: 'Get many opportunity history items',
			},
		],
		default: 'search',
	},
];

export const clientOpportunityHistoryFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['clientOpportunityHistory'], operation: ['search'] },
		},
		options: [
			{ name: 'Client ID', value: 'client_id', description: 'ID client' },
			{ name: 'Client Name', value: 'client_name', description: 'Nom client' },
			{
				name: 'Client Opportunity ID',
				value: 'client_opportunity_id',
				description: "ID d'opportunité client",
			},
			{
				name: 'Client Opportunity Title',
				value: 'client_opportunity_title',
				description: "Titre de l'opportunité",
			},
			{ name: 'Content', value: 'content', description: 'Contenu' },
			{ name: 'ID', value: 'id' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{ name: 'Updated By', value: 'updated_by', description: 'Mis à jour par' },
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
			show: { resource: ['clientOpportunityHistory'], operation: ['search'] },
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
							{ name: 'Client ID', value: 'client_id', description: 'ID client' },
							{ name: 'Client Name', value: 'client_name', description: 'Nom client' },
							{
								name: 'Client Opportunity ID',
								value: 'client_opportunity_id',
								description: "ID d'opportunité client",
							},
							{
								name: 'Client Opportunity Title',
								value: 'client_opportunity_title',
								description: "Titre de l'opportunité",
							},
							{ name: 'Content', value: 'content', description: 'Contenu' },
							{ name: 'ID', value: 'id' },
						],
						default: 'client_id',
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
			show: { resource: ['clientOpportunityHistory'], operation: ['search'] },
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
			show: { resource: ['clientOpportunityHistory'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['clientOpportunityHistory'], operation: ['search'] },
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
									{ name: 'Client ID', value: 'client_id' },
									{ name: 'Client Name', value: 'client_name' },
									{ name: 'Client Opportunity ID', value: 'client_opportunity_id' },
									{ name: 'Client Opportunity Title', value: 'client_opportunity_title' },
									{ name: 'Content', value: 'content' },
									{ name: 'ID', value: 'id' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'Updated By', value: 'updated_by' },
								],
								default: 'client_id',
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
