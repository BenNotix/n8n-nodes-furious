// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (DOCUMENT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const documentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['document'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a document',
				action: 'Create a document',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve document items, with optional filters',
				action: 'Get many document items',
			},
		],
		default: 'create',
	},
];

export const documentFields: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Titre',
		displayOptions: {
			show: { resource: ['document'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Project ID',
		name: 'project_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID projet',
		displayOptions: {
			show: { resource: ['document'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Model ID',
		name: 'model_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID du modèle',
		displayOptions: {
			show: { resource: ['document'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['document'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'End Date',
				name: 'end_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Fin',
			},
			{
				displayName: 'File',
				name: 'file',
				type: 'string',
				default: '',
				description: 'Contenu fichier Base64 PDF',
			},
			{
				displayName: 'Start Date',
				name: 'start_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Début',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'string',
				default: '',
				description: 'Comma-separated list or JSON array',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['document'], operation: ['search'] },
		},
		options: [
			{ name: 'Author', value: 'author', description: 'Auteur' },
			{ name: 'Content', value: 'content', description: 'Contenu' },
			{ name: 'Date', value: 'date' },
			{ name: 'ID', value: 'id' },
			{ name: 'Model ID', value: 'model_id', description: 'ID du modèle' },
			{ name: 'Model Name', value: 'model_name', description: 'Nom du modèle' },
			{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
			{ name: 'Tags', value: 'tags' },
			{ name: 'Title', value: 'title', description: 'Titre' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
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
			show: { resource: ['document'], operation: ['search'] },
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
							{ name: 'Author', value: 'author', description: 'Auteur' },
							{ name: 'Date', value: 'date' },
							{ name: 'ID', value: 'id' },
							{ name: 'Model ID', value: 'model_id', description: 'ID du modèle' },
							{ name: 'Model Name', value: 'model_name', description: 'Nom du modèle' },
							{ name: 'Project ID', value: 'project_id', description: 'ID projet' },
							{ name: 'Tags', value: 'tags' },
							{ name: 'Title', value: 'title', description: 'Titre' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
						],
						default: 'author',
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
			show: { resource: ['document'], operation: ['search'] },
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
			show: { resource: ['document'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['document'], operation: ['search'] },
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
									{ name: 'Author', value: 'author' },
									{ name: 'Content', value: 'content' },
									{ name: 'Date', value: 'date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Model ID', value: 'model_id' },
									{ name: 'Model Name', value: 'model_name' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Tags', value: 'tags' },
									{ name: 'Title', value: 'title' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'author',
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
