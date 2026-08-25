// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Todo Task module).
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
			},
			{
				displayName: 'Is Done',
				name: 'is_done',
				type: 'number',
				default: 0,
				description: 'Done (0 | 1) (default: 0)',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'User ID',
				name: 'user_id',
				type: 'number',
				default: 0,
				description: 'User ID (User ID takes priority over User Pseudo)',
			},
			{
				displayName: 'User Pseudo',
				name: 'user_pseudo',
				type: 'string',
				default: '',
				description: 'User Pseudo (if no User ID provided)',
			},
		],
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'ID of the element to update',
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
			},
			{
				displayName: 'Is Done',
				name: 'is_done',
				type: 'number',
				default: 0,
				description: 'Done (0 | 1) (default: 0)',
			},
			{
				displayName: 'Label',
				name: 'label',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Project Todo ID',
				name: 'project_todo_id',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'User ID',
				name: 'user_id',
				type: 'number',
				default: 0,
				description: 'User ID (User ID takes priority over User Pseudo)',
			},
			{
				displayName: 'User Pseudo',
				name: 'user_pseudo',
				type: 'string',
				default: '',
				description: 'User Pseudo (if no User ID provided)',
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
			{ name: 'Created At', value: 'created_at', description: 'Creation date' },
			{ name: 'Due Date', value: 'due_date' },
			{ name: 'ID', value: 'id' },
			{ name: 'Is Done', value: 'is_done', description: 'Task done' },
			{ name: 'Label', value: 'label', description: 'Title' },
			{ name: 'Projet Todo ID', value: 'projet_todo_id', description: 'Project todo ID' },
			{ name: 'Task Order', value: 'task_order' },
			{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
			{ name: 'User ID', value: 'user_id' },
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
							{ name: 'Created At', value: 'created_at', description: 'Creation date' },
							{ name: 'Due Date', value: 'due_date' },
							{ name: 'ID', value: 'id' },
							{ name: 'Is Done', value: 'is_done', description: 'Task done' },
							{ name: 'Label', value: 'label', description: 'Title' },
							{ name: 'Projet Todo ID', value: 'projet_todo_id', description: 'Project todo ID' },
							{ name: 'Task Order', value: 'task_order' },
							{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
							{ name: 'User ID', value: 'user_id' },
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
