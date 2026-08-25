// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Partial Purchase module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const purchasePartialOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['purchasePartial'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a partial purchase',
				action: 'Create a partial purchase',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve partial purchase items, with optional filters',
				action: 'Get many partial purchase items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a partial purchase',
				action: 'Update a partial purchase',
			},
		],
		default: 'create',
	},
];

export const purchasePartialFields: INodeProperties[] = [
	{
		displayName: 'Bc Number',
		name: 'bc_number',
		type: 'number',
		required: true,
		default: 0,
		description: 'Purchase ID',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Reception Date',
		name: 'reception_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Echeance Date',
		name: 'echeance_date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'YYYY-MM-DD',
		description: 'Due date',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Invoice HT',
		name: 'invoice_ht',
		type: 'number',
		required: true,
		default: 0,
		description: 'Amount excluding tax',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Invoice Number',
		name: 'invoice_number',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Detail',
		name: 'detail',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'number',
		required: true,
		default: 0,
		description:
			'Status: 1 =› paid | 2 =› received not paid | 3 =› accepted not received | 5 =› received ok for payment |',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['create'] },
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
			show: { resource: ['purchasePartial'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'External Reference',
				name: 'external_reference',
				type: 'string',
				default: '',
			},
			{
				displayName: 'File Path',
				name: 'file_path',
				type: 'string',
				default: '',
				description: 'PDF file content in Base64',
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
			show: { resource: ['purchasePartial'], operation: ['update'] },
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
			show: { resource: ['purchasePartial'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Detail',
				name: 'detail',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Echeance Date',
				name: 'echeance_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Due date',
			},
			{
				displayName: 'External Reference',
				name: 'external_reference',
				type: 'string',
				default: '',
			},
			{
				displayName: 'File Path',
				name: 'file_path',
				type: 'string',
				default: '',
				description: 'PDF file content in Base64',
			},
			{
				displayName: 'Invoice HT',
				name: 'invoice_ht',
				type: 'number',
				default: 0,
				description: 'Amount excluding tax',
			},
			{
				displayName: 'Invoice Number',
				name: 'invoice_number',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Reception Date',
				name: 'reception_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['search'] },
		},
		options: [
			{ name: 'Bc Number', value: 'bc_number', description: 'BC number (purchase order)' },
			{ name: 'Created At', value: 'created_at', description: 'Creation date' },
			{ name: 'Detail', value: 'detail' },
			{ name: 'Echeance Date', value: 'echeance_date', description: 'Due date' },
			{ name: 'External Reference', value: 'external_reference' },
			{ name: 'ID', value: 'id', description: 'Partial purchase ID' },
			{ name: 'Invoice HT', value: 'invoice_ht', description: 'Amount excluding tax' },
			{ name: 'Invoice Number', value: 'invoice_number' },
			{ name: 'Reception Date', value: 'reception_date' },
			{ name: 'Status', value: 'status' },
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
			show: { resource: ['purchasePartial'], operation: ['search'] },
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
							{ name: 'Bc Number', value: 'bc_number', description: 'BC number (purchase order)' },
							{ name: 'Created At', value: 'created_at', description: 'Creation date' },
							{ name: 'Detail', value: 'detail' },
							{ name: 'Echeance Date', value: 'echeance_date', description: 'Due date' },
							{ name: 'External Reference', value: 'external_reference' },
							{ name: 'ID', value: 'id', description: 'Partial purchase ID' },
							{ name: 'Invoice HT', value: 'invoice_ht', description: 'Amount excluding tax' },
							{ name: 'Invoice Number', value: 'invoice_number' },
							{ name: 'Reception Date', value: 'reception_date' },
							{ name: 'Status', value: 'status' },
						],
						default: 'bc_number',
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
			show: { resource: ['purchasePartial'], operation: ['search'] },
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
			show: { resource: ['purchasePartial'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['purchasePartial'], operation: ['search'] },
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
									{ name: 'Bc Number', value: 'bc_number' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Detail', value: 'detail' },
									{ name: 'Echeance Date', value: 'echeance_date' },
									{ name: 'External Reference', value: 'external_reference' },
									{ name: 'ID', value: 'id' },
									{ name: 'Invoice HT', value: 'invoice_ht' },
									{ name: 'Invoice Number', value: 'invoice_number' },
									{ name: 'Reception Date', value: 'reception_date' },
									{ name: 'Status', value: 'status' },
								],
								default: 'bc_number',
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
