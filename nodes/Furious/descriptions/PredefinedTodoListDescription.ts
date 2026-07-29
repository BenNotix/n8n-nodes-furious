// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (LISTES DE TODOS PRéDéFINIES API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const predefinedTodoListOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['predefinedTodoList'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a predefined todo list',
				action: 'Create a predefined todo list',
			},
		],
		default: 'create',
	},
];

export const predefinedTodoListFields: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Titre',
		displayOptions: {
			show: { resource: ['predefinedTodoList'], operation: ['create'] },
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
			show: { resource: ['predefinedTodoList'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Author',
				name: 'author',
				type: 'string',
				default: '',
				description: 'Auteur',
			},
			{
				displayName: 'Predefined Todos',
				name: 'predefined_todos',
				type: 'string',
				default: '',
				description: 'Tâches Prédéfinies. JSON array of todo objects.',
			},
		],
	},
];
