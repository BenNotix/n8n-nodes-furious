// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (CRM Interaction module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const clientEventOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['clientEvent'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a crm interaction',
				action: 'Create a crm interaction',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve crm interaction items, with optional filters',
				action: 'Get many crm interaction items',
			},
		],
		default: 'create',
	},
];

export const clientEventFields: INodeProperties[] = [
	{
		displayName: 'Client ID',
		name: 'client_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['clientEvent'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'options',
		options: [
			{ name: 'Call', value: 'call' },
			{ name: 'Emailing', value: 'emailing' },
			{ name: 'In Person', value: 'physique' },
			{ name: 'SMS', value: 'sms' },
			{ name: 'Web', value: 'web' },
		],
		required: true,
		default: 'call',
		description: 'Interaction type',
		displayOptions: {
			show: { resource: ['clientEvent'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Content',
		name: 'content',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['clientEvent'], operation: ['create'] },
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
			show: { resource: ['clientEvent'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Author',
				name: 'author',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Created At',
				name: 'created_at',
				type: 'string',
				default: '',
				placeholder: 'e.g. 2026-01-31',
				description: 'Creation date. Format: 2026-07-29.',
			},
			{
				displayName: 'Result',
				name: 'result',
				type: 'number',
				default: 0,
				description: 'Result (0: contact not reached | 1: contact reached | 2: not defined)',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['clientEvent'], operation: ['search'] },
		},
		options: [
			{ name: 'Author', value: 'author' },
			{ name: 'Client ID', value: 'client_id' },
			{ name: 'Content', value: 'content' },
			{ name: 'Date', value: 'date' },
			{ name: 'ID', value: 'id' },
			{
				name: 'Result',
				value: 'result',
				description: 'Result (0: contact not reached | 1: contact reached | 2: not defined)',
			},
			{ name: 'Type', value: 'type', description: 'Interaction type' },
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
			show: { resource: ['clientEvent'], operation: ['search'] },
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
							{ name: 'Author', value: 'author' },
							{ name: 'Client ID', value: 'client_id' },
							{ name: 'Content', value: 'content' },
							{ name: 'Date', value: 'date' },
							{ name: 'ID', value: 'id' },
							{
								name: 'Result',
								value: 'result',
								description:
									'Result (0: contact not reached | 1: contact reached | 2: not defined)',
							},
							{ name: 'Type', value: 'type', description: 'Interaction type' },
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
						displayOptions: { hide: { field: ['type'] } },
					},
					{
						displayName: 'Value',
						name: 'optionValue',
						type: 'options',
						options: [
							{ name: 'Call', value: 'call' },
							{ name: 'Emailing', value: 'emailing' },
							{ name: 'In Person', value: 'physique' },
							{ name: 'SMS', value: 'sms' },
							{ name: 'Web', value: 'web' },
						],
						default: 'call',
						displayOptions: { show: { field: ['type'] } },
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
			show: { resource: ['clientEvent'], operation: ['search'] },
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
			show: { resource: ['clientEvent'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['clientEvent'], operation: ['search'] },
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
									{ name: 'Client ID', value: 'client_id' },
									{ name: 'Content', value: 'content' },
									{ name: 'Date', value: 'date' },
									{ name: 'ID', value: 'id' },
									{ name: 'Result', value: 'result' },
									{ name: 'Type', value: 'type' },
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
