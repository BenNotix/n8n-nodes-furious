// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (Entity module).
// Do not edit by hand - update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const entityOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['entity'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve entity items, with optional filters',
				action: 'Get many entity items',
			},
		],
		default: 'search',
	},
];

export const entityFields: INodeProperties[] = [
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
			show: { resource: ['entity'], operation: ['search'] },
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
							{ name: 'Allowed IP', value: 'allowed_ip', description: 'Authorized IP' },
							{ name: 'APE', value: 'ape' },
							{ name: 'BU', value: 'bu', description: 'Business unit' },
							{ name: 'Capacity', value: 'capacity' },
							{ name: 'City', value: 'city' },
							{
								name: 'Client Notif Email From Entity',
								value: 'client_notif_email_from_entity',
								description: 'Entity sender email',
							},
							{
								name: 'Client Notif Email Name Entity',
								value: 'client_notif_email_name_entity',
								description: 'Entity sender name',
							},
							{ name: 'Country Public Holidays', value: 'country_jf', description: 'Country jf' },
							{ name: 'Currency', value: 'currency' },
							{ name: 'Entity', value: 'entity' },
							{ name: 'Entity Address', value: 'adress_entity' },
							{ name: 'ID', value: 'id' },
							{ name: 'Language', value: 'language' },
							{ name: 'Legal Status', value: 'legal_status' },
							{ name: 'Postal Code', value: 'postal_code' },
							{ name: 'RCS', value: 'rcs' },
							{ name: 'SIREN', value: 'siren' },
							{ name: 'Social Capital', value: 'social_capital', description: 'Share capital' },
							{
								name: 'Start Fiscal Year',
								value: 'start_fiscal_year',
								description: 'Fiscal year start',
							},
							{ name: 'Timezone', value: 'timezone' },
							{ name: 'TJM Ratio', value: 'tjm_ratio', description: 'Average daily rate ratio' },
							{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
							{ name: 'VAT', value: 'vat', description: 'VAT number' },
						],
						default: 'allowed_ip',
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
			show: { resource: ['entity'], operation: ['search'] },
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
			show: { resource: ['entity'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['entity'], operation: ['search'] },
		},
		options: [
			{
				displayName: 'Fields to Return',
				name: 'returnFields',
				type: 'multiOptions',
				options: [
					{ name: 'Allowed IP', value: 'allowed_ip', description: 'Authorized IP' },
					{ name: 'APE', value: 'ape' },
					{ name: 'BU', value: 'bu', description: 'Business unit' },
					{ name: 'Capacity', value: 'capacity' },
					{ name: 'City', value: 'city' },
					{
						name: 'Client Notif Email From Entity',
						value: 'client_notif_email_from_entity',
						description: 'Entity sender email',
					},
					{
						name: 'Client Notif Email Name Entity',
						value: 'client_notif_email_name_entity',
						description: 'Entity sender name',
					},
					{ name: 'Country Public Holidays', value: 'country_jf', description: 'Country jf' },
					{ name: 'Currency', value: 'currency' },
					{ name: 'Entity', value: 'entity' },
					{ name: 'Entity Address', value: 'adress_entity' },
					{ name: 'ID', value: 'id' },
					{ name: 'Language', value: 'language' },
					{ name: 'Legal Status', value: 'legal_status' },
					{ name: 'Postal Code', value: 'postal_code' },
					{ name: 'RCS', value: 'rcs' },
					{ name: 'SIREN', value: 'siren' },
					{ name: 'Social Capital', value: 'social_capital', description: 'Share capital' },
					{
						name: 'Start Fiscal Year',
						value: 'start_fiscal_year',
						description: 'Fiscal year start',
					},
					{ name: 'Timezone', value: 'timezone' },
					{ name: 'TJM Ratio', value: 'tjm_ratio', description: 'Average daily rate ratio' },
					{ name: 'Updated At', value: 'updated_at', description: 'Last update date' },
					{ name: 'VAT', value: 'vat', description: 'VAT number' },
				],
				default: [],
				description:
					'Fields to include in the results. Leave empty to return all documented fields.',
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
									{ name: 'Allowed IP', value: 'allowed_ip' },
									{ name: 'APE', value: 'ape' },
									{ name: 'BU', value: 'bu' },
									{ name: 'Capacity', value: 'capacity' },
									{ name: 'City', value: 'city' },
									{
										name: 'Client Notif Email From Entity',
										value: 'client_notif_email_from_entity',
									},
									{
										name: 'Client Notif Email Name Entity',
										value: 'client_notif_email_name_entity',
									},
									{ name: 'Country Public Holidays', value: 'country_jf' },
									{ name: 'Currency', value: 'currency' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'Entity Address', value: 'adress_entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Language', value: 'language' },
									{ name: 'Legal Status', value: 'legal_status' },
									{ name: 'Postal Code', value: 'postal_code' },
									{ name: 'RCS', value: 'rcs' },
									{ name: 'SIREN', value: 'siren' },
									{ name: 'Social Capital', value: 'social_capital' },
									{ name: 'Start Fiscal Year', value: 'start_fiscal_year' },
									{ name: 'Timezone', value: 'timezone' },
									{ name: 'TJM Ratio', value: 'tjm_ratio' },
									{ name: 'Updated At', value: 'updated_at' },
									{ name: 'VAT', value: 'vat' },
								],
								default: 'allowed_ip',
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
