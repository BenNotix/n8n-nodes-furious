import type { INodeProperties } from 'n8n-workflow';

export const customApiCallOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['custom'],
			},
		},
		options: [
			{
				name: 'Execute Request',
				value: 'execute',
				description: 'Run a raw request against any endpoint of your Furious instance',
				action: 'Execute a custom API request',
			},
		],
		default: 'execute',
	},
];

export const customApiCallFields: INodeProperties[] = [
	{
		displayName: 'Method',
		name: 'method',
		type: 'options',
		options: [
			{ name: 'DELETE', value: 'DELETE' },
			{ name: 'GET', value: 'GET' },
			{ name: 'POST', value: 'POST' },
			{ name: 'PUT', value: 'PUT' },
		],
		default: 'GET',
		displayOptions: {
			show: {
				resource: ['custom'],
			},
		},
	},
	{
		displayName: 'Endpoint',
		name: 'endpoint',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. /api/v2/crm/',
		description: 'Path relative to your instance URL, starting with a slash',
		displayOptions: {
			show: {
				resource: ['custom'],
			},
		},
	},
	{
		displayName: 'Query Parameters',
		name: 'queryParametersJson',
		type: 'json',
		required: true,
		default: '{}',
		description:
			'Query parameters as a JSON object, e.g. {"query": "{Clients(limit:5){lastname}}"}',
		displayOptions: {
			show: {
				resource: ['custom'],
				method: ['GET'],
			},
		},
	},
	{
		displayName: 'Body',
		name: 'bodyJson',
		type: 'json',
		required: true,
		default: '{}',
		description:
			'Request body as a JSON object, e.g. {"action": "create", "data": {"company": "ACME", "country": "FR"}}',
		displayOptions: {
			show: {
				resource: ['custom'],
				method: ['DELETE', 'POST', 'PUT'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'customOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: {
				resource: ['custom'],
				method: ['DELETE', 'POST', 'PUT'],
			},
		},
		options: [
			{
				displayName: 'Query Parameters',
				name: 'queryParametersJson',
				type: 'json',
				default: '{}',
				description: 'Query parameters as a JSON object',
			},
		],
	},
];
