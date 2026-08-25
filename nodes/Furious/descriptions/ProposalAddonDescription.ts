// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Proposal Addon module).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const proposalAddonOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['proposalAddon'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a proposal addon',
				action: 'Create a proposal addon',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve proposal addon items, with optional filters',
				action: 'Get many proposal addon items',
			},
		],
		default: 'create',
	},
];

export const proposalAddonFields: INodeProperties[] = [
	{
		displayName: 'Proposal ID',
		name: 'proposal_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Assigned To',
		name: 'assigned_to',
		type: 'string',
		required: true,
		default: '',
		description: 'Assigned to (username)',
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Date',
		name: 'date',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 2026-01-31',
		description: 'Date. Format: 2026-07-29.',
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['create'] },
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
			show: { resource: ['proposalAddon'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Client ID',
				name: 'client_id',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Custom Fields',
				name: 'custom_fields',
				type: 'string',
				default: '',
				description:
					'Custom fields of your instance, as a JSON array of {"name": ..., "value": ...} objects. Comma-separated list or JSON array.',
			},
			{
				displayName: 'Detail',
				name: 'detail',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Discount',
				name: 'discount',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Probability',
				name: 'probability',
				type: 'number',
				default: 0,
				description: 'Probability (0|5|10|20|25|30|40|50|60|70|75|80|90|95|100)',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description:
					'Status (0: pending validation | 1: integrated into invoicing | 2: addon validated)',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['search'] },
		},
		options: [
			{ name: 'Amount', value: 'amount', description: 'Proposal amount' },
			{ name: 'Author', value: 'author', description: 'Author ID' },
			{ name: 'Contact ID', value: 'contact_id' },
			{ name: 'Created At', value: 'created_at', description: 'Creation date' },
			{ name: 'Date', value: 'date', description: 'Proposal date' },
			{ name: 'Discount', value: 'discount' },
			{ name: 'ID', value: 'id', description: 'Proposal ID' },
			{ name: 'ID System', value: 'id_system', description: 'System ID' },
			{ name: 'Invoice Date', value: 'invoice_date' },
			{ name: 'Modality', value: 'modality', description: 'Terms' },
			{ name: 'Probability', value: 'probability' },
			{ name: 'Project ID', value: 'project_id' },
			{ name: 'Signature Date', value: 'signature_date' },
			{
				name: 'Status',
				value: 'status',
				description:
					'Status (0: pending validation | 1: integrated into invoicing | 2: addon validated)',
			},
			{ name: 'Title', value: 'title', description: 'Proposal title' },
			{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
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
			show: { resource: ['proposalAddon'], operation: ['search'] },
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
							{ name: 'Amount', value: 'amount', description: 'Proposal amount' },
							{ name: 'Author', value: 'author', description: 'Author ID' },
							{ name: 'Contact ID', value: 'contact_id' },
							{ name: 'Created At', value: 'created_at', description: 'Creation date' },
							{ name: 'Date', value: 'date', description: 'Proposal date' },
							{ name: 'Discount', value: 'discount' },
							{ name: 'ID', value: 'id', description: 'Proposal ID' },
							{ name: 'ID System', value: 'id_system', description: 'System ID' },
							{ name: 'Invoice Date', value: 'invoice_date' },
							{ name: 'Modality', value: 'modality', description: 'Terms' },
							{ name: 'Probability', value: 'probability' },
							{ name: 'Project ID', value: 'project_id' },
							{ name: 'Signature Date', value: 'signature_date' },
							{
								name: 'Status',
								value: 'status',
								description:
									'Status (0: pending validation | 1: integrated into invoicing | 2: addon validated)',
							},
							{ name: 'Title', value: 'title', description: 'Proposal title' },
							{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
						],
						default: 'amount',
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
			show: { resource: ['proposalAddon'], operation: ['search'] },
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
			show: { resource: ['proposalAddon'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['proposalAddon'], operation: ['search'] },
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
									{ name: 'Amount', value: 'amount' },
									{ name: 'Author', value: 'author' },
									{ name: 'Contact ID', value: 'contact_id' },
									{ name: 'Created At', value: 'created_at' },
									{ name: 'Date', value: 'date' },
									{ name: 'Discount', value: 'discount' },
									{ name: 'ID', value: 'id' },
									{ name: 'ID System', value: 'id_system' },
									{ name: 'Invoice Date', value: 'invoice_date' },
									{ name: 'Modality', value: 'modality' },
									{ name: 'Probability', value: 'probability' },
									{ name: 'Project ID', value: 'project_id' },
									{ name: 'Signature Date', value: 'signature_date' },
									{ name: 'Status', value: 'status' },
									{ name: 'Title', value: 'title' },
									{ name: 'Updated At', value: 'updated_at' },
								],
								default: 'amount',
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
