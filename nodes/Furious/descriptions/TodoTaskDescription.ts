// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (TODO TâCHE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const todoTaskOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['todoTask'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a todo task',
				action: 'Create a todo task',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve todo task items, with optional filters',
				action: 'Get many todo task items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a todo task',
				action: 'Update a todo task',
			},
		],
		default: 'create',
	},
];

export const todoTaskFields: INodeProperties[] = [
	{
		displayName: 'Project Todo ID',
		name: 'project_todo_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID todo projet',
		displayOptions: {
			show: { resource: ['todoTask'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Label',
		name: 'label',
		type: 'string',
		required: true,
		default: '',
		description: 'Libellé',
		displayOptions: {
			show: { resource: ['todoTask'], operation: ['create'] },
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
			show: { resource: ['todoTask'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Due Date',
				name: 'due_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date butoir',
			},
			{
				displayName: 'Is Done',
				name: 'is_done',
				type: 'number',
				default: 0,
				description: 'Fini ( O | 1 ) (default: 0)',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'number',
				default: 0,
				description: 'Ordre',
			},
			{
				displayName: 'User ID',
				name: 'user_id',
				type: 'number',
				default: 0,
				description: 'ID utilisateur ( User ID est prioritaire sur User Pseudo )',
			},
			{
				displayName: 'User Pseudo',
				name: 'user_pseudo',
				type: 'string',
				default: '',
				description: 'User Pseudo ( Si pas de User ID saisi )',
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
			show: { resource: ['todoTask'], operation: ['update'] },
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
			show: { resource: ['todoTask'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Due Date',
				name: 'due_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date butoir',
			},
			{
				displayName: 'Is Done',
				name: 'is_done',
				type: 'number',
				default: 0,
				description: 'Fini ( O | 1 ) (default: 0)',
			},
			{
				displayName: 'Label',
				name: 'label',
				type: 'string',
				default: '',
				description: 'Libellé',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'number',
				default: 0,
				description: 'Ordre',
			},
			{
				displayName: 'Project Todo ID',
				name: 'project_todo_id',
				type: 'number',
				default: 0,
				description: 'ID todo projet',
			},
			{
				displayName: 'User ID',
				name: 'user_id',
				type: 'number',
				default: 0,
				description: 'ID utilisateur ( User ID est prioritaire sur User Pseudo )',
			},
			{
				displayName: 'User Pseudo',
				name: 'user_pseudo',
				type: 'string',
				default: '',
				description: 'User Pseudo ( Si pas de User ID saisi )',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['todoTask'], operation: ['search'] },
		},
		options: [
			{ name: 'Created At', value: 'created_at', description: 'Créé le' },
			{ name: 'Due Date', value: 'due_date', description: 'Date butoir' },
			{ name: 'ID', value: 'id' },
			{ name: 'Is Done', value: 'is_done', description: 'Tâche faite' },
			{ name: 'Label', value: 'label', description: 'Titre' },
			{ name: 'Projet Todo ID', value: 'projet_todo_id', description: 'ID todo projet' },
			{ name: 'Task Order', value: 'task_order', description: 'Ordre tâche' },
			{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
			{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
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
			show: { resource: ['todoTask'], operation: ['search'] },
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
							{ name: 'Created At', value: 'created_at', description: 'Créé le' },
							{ name: 'Due Date', value: 'due_date', description: 'Date butoir' },
							{ name: 'ID', value: 'id' },
							{ name: 'Is Done', value: 'is_done', description: 'Tâche faite' },
							{ name: 'Label', value: 'label', description: 'Titre' },
							{ name: 'Projet Todo ID', value: 'projet_todo_id', description: 'ID todo projet' },
							{ name: 'Task Order', value: 'task_order', description: 'Ordre tâche' },
							{ name: 'Updated At', value: 'updated_at', description: 'Mis à jour à' },
							{ name: 'User ID', value: 'user_id', description: 'ID utilisateur' },
						],
						default: 'created_at',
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
			show: { resource: ['todoTask'], operation: ['search'] },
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
			show: { resource: ['todoTask'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['todoTask'], operation: ['search'] },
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
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Due Date', value: 'due_date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Is Done', value: 'is_done' },
									{ name: 'Label', value: 'label' },
									{ name: 'Projet Todo ID', value: 'projet_todo_id' },
									{ name: 'Task Order', value: 'task_order' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'User ID', value: 'user_id' },
								],
								default: 'created_at',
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
