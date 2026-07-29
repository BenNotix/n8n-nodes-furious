// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (BASE DE CONNAISSANCE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const faqOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['faq'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a knowledge base',
				action: 'Create a knowledge base',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a knowledge base',
				action: 'Delete a knowledge base',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve knowledge base items, with optional filters',
				action: 'Get many knowledge base items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a knowledge base',
				action: 'Update a knowledge base',
			},
		],
		default: 'create',
	},
];

export const faqFields: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Titre',
		displayOptions: {
			show: { resource: ['faq'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Categories',
		name: 'categories',
		type: 'string',
		required: true,
		default: '',
		description: 'Chaine de caractères. Comma-separated list or JSON array.',
		displayOptions: {
			show: { resource: ['faq'], operation: ['create'] },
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
			show: { resource: ['faq'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Client ID',
				name: 'client_id',
				type: 'number',
				default: 0,
				description: 'ID client',
			},
			{
				displayName: 'Content',
				name: 'content',
				type: 'string',
				default: '',
				description: 'Contenu',
			},
			{
				displayName: 'Entity ID',
				name: 'entity_id',
				type: 'number',
				default: 0,
				description: 'Entité ID',
			},
			{
				displayName: 'Entity Type',
				name: 'entity_type',
				type: 'string',
				default: '',
				description: "Type d'entité ( comment | projet | client )",
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'string',
				default: '',
				description: 'Chaine de caractères. Comma-separated list or JSON array.',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['faq'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['faq'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Categories',
				name: 'categories',
				type: 'string',
				default: '',
				description: 'Chaine de caractères. Comma-separated list or JSON array.',
			},
			{
				displayName: 'Client ID',
				name: 'client_id',
				type: 'number',
				default: 0,
				description: 'ID client',
			},
			{
				displayName: 'Content',
				name: 'content',
				type: 'string',
				default: '',
				description: 'Contenu',
			},
			{
				displayName: 'Entity ID',
				name: 'entity_id',
				type: 'number',
				default: 0,
				description: 'Entité ID',
			},
			{
				displayName: 'Entity Type',
				name: 'entity_type',
				type: 'string',
				default: '',
				description: "Type d'entité ( comment | projet | client )",
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'string',
				default: '',
				description: 'Chaine de caractères. Comma-separated list or JSON array.',
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Titre',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index à supprimer, obligatoire',
		displayOptions: {
			show: { resource: ['faq'], operation: ['delete'] },
		},
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['faq'], operation: ['search'] },
		},
		options: [
			{ name: 'Author ID', value: 'author_id', description: "Filtrer par identifiant de l'auteur" },
			{ name: 'Client ID', value: 'client_id', description: 'ID client lié' },
			{ name: 'Content', value: 'content', description: 'Le contenu de la FAQ' },
			{ name: 'Created At', value: 'created_at', description: 'Date création' },
			{ name: 'ID', value: 'id', description: "L'identifiant unique de la FAQ" },
			{ name: 'Linked Item ID', value: 'linked_item_id', description: "Identifiant d'entité liée" },
			{
				name: 'Linked Table Name',
				value: 'linked_table_name',
				description: "Type d'entité liée (comment | projet | client)",
			},
			{ name: 'Title', value: 'title', description: 'Le titre de la FAQ' },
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
			show: { resource: ['faq'], operation: ['search'] },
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
								name: 'Author ID',
								value: 'author_id',
								description: "Filtrer par identifiant de l'auteur",
							},
							{ name: 'Client ID', value: 'client_id', description: 'ID client lié' },
							{ name: 'Content', value: 'content', description: 'Le contenu de la FAQ' },
							{ name: 'Created At', value: 'created_at', description: 'Date création' },
							{ name: 'ID', value: 'id', description: "L'identifiant unique de la FAQ" },
							{
								name: 'Linked Item ID',
								value: 'linked_item_id',
								description: "Identifiant d'entité liée",
							},
							{
								name: 'Linked Table Name',
								value: 'linked_table_name',
								description: "Type d'entité liée (comment | projet | client)",
							},
							{ name: 'Title', value: 'title', description: 'Le titre de la FAQ' },
						],
						default: 'author_id',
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
			show: { resource: ['faq'], operation: ['search'] },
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
			show: { resource: ['faq'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['faq'], operation: ['search'] },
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
									{ name: 'Author ID', value: 'author_id' },
									{ name: 'Client ID', value: 'client_id' },
									{ name: 'Content', value: 'content' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'ID', value: 'id' },
									{ name: 'Linked Item ID', value: 'linked_item_id' },
									{ name: 'Linked Table Name', value: 'linked_table_name' },
									{ name: 'Title', value: 'title' },
								],
								default: 'author_id',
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
