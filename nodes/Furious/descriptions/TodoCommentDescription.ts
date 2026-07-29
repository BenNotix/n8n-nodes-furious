// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (TODO COMMENTAIRE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const todoCommentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['todoComment'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a todo comment',
				action: 'Create a todo comment',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve todo comment items, with optional filters',
				action: 'Get many todo comment items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a todo comment',
				action: 'Update a todo comment',
			},
		],
		default: 'create',
	},
];

export const todoCommentFields: INodeProperties[] = [
	{
		displayName: 'Todo ID',
		name: 'todo_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID todo',
		displayOptions: {
			show: { resource: ['todoComment'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Comment',
		name: 'comment',
		type: 'string',
		required: true,
		default: '',
		description: 'Commentaire',
		displayOptions: {
			show: { resource: ['todoComment'], operation: ['create'] },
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
			show: { resource: ['todoComment'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Author ID',
				name: 'author_id',
				type: 'number',
				default: 0,
				description: 'ID auteur',
			},
			{
				displayName: 'Is Private',
				name: 'is_private',
				type: 'number',
				default: 0,
				description: 'Est-ce privé ? (default: 0)',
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
			show: { resource: ['todoComment'], operation: ['update'] },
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
			show: { resource: ['todoComment'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Author ID',
				name: 'author_id',
				type: 'number',
				default: 0,
				description: 'ID auteur',
			},
			{
				displayName: 'Comment',
				name: 'comment',
				type: 'string',
				default: '',
				description: 'Commentaire',
			},
			{
				displayName: 'Is Private',
				name: 'is_private',
				type: 'number',
				default: 0,
				description: 'Est-ce privé ? (default: 0)',
			},
			{
				displayName: 'Todo ID',
				name: 'todo_id',
				type: 'number',
				default: 0,
				description: 'ID todo',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['todoComment'], operation: ['search'] },
		},
		options: [
			{ name: 'Author ID', value: 'author_id', description: 'ID auteur' },
			{ name: 'Comment', value: 'comment', description: 'Commentaire' },
			{ name: 'Created At', value: 'created_at', description: 'Date de création le' },
			{ name: 'ID', value: 'id' },
			{ name: 'Spent Time', value: 'spent_time', description: 'Temps écoulé' },
			{ name: 'Todo ID', value: 'todo_id', description: 'ID todo' },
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
			show: { resource: ['todoComment'], operation: ['search'] },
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
							{ name: 'Author ID', value: 'author_id', description: 'ID auteur' },
							{ name: 'Comment', value: 'comment', description: 'Commentaire' },
							{ name: 'Created At', value: 'created_at', description: 'Date de création le' },
							{ name: 'ID', value: 'id' },
							{ name: 'Spent Time', value: 'spent_time', description: 'Temps écoulé' },
							{ name: 'Todo ID', value: 'todo_id', description: 'ID todo' },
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
			show: { resource: ['todoComment'], operation: ['search'] },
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
			show: { resource: ['todoComment'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['todoComment'], operation: ['search'] },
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
									{ name: 'Comment', value: 'comment' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'ID', value: 'id' },
									{ name: 'Spent Time', value: 'spent_time' },
									{ name: 'Todo ID', value: 'todo_id' },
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
