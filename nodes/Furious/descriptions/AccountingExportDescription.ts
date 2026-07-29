// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (EXPORT COMPTABLE API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const accountingExportOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['accountingExport'] },
		},
		options: [
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve accounting export items, with optional filters',
				action: 'Get many accounting export items',
			},
		],
		default: 'search',
	},
];

export const accountingExportFields: INodeProperties[] = [
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['accountingExport'], operation: ['search'] },
		},
		options: [
			{
				name: 'Account',
				value: 'account',
				description:
					'Identifiant unique de compte. (doit être fourni avec "year" et "month" et optionnellement "day").',
			},
			{ name: 'Day', value: 'day', description: 'Jour (doit être fourni avec "year" et "month")' },
			{ name: 'Entity', value: 'entity', description: 'Entité' },
			{
				name: 'ID',
				value: 'id',
				description:
					'Identifiant unique de document. Mutuellement exclusif avec "month" et "year": fournissez soit "ID", soit le couple ("month" ET "year"). Sémantique selon "type": pour "invoice" et "invoice_payment", il s\'agit d\'un ID de facture ; pour "purchase" et "purchase_payment", il s\'agit d\'un ID de bon de commande.',
			},
			{
				name: 'Month',
				value: 'month',
				description:
					'Mois (mutuellement exclusif avec "ID" — doit être fourni avec "year" lorsque "ID" est absent)',
			},
			{
				name: 'PDF',
				value: 'pdf',
				description: 'PDF Base 64 (1 ou 0, 0 par défaut. Facture uniquement.).',
			},
			{
				name: 'Type',
				value: 'type',
				description: 'Type ( invoice, purchase, invoice_payment, purchase_payment )',
			},
			{
				name: 'Year',
				value: 'year',
				description:
					'Année (mutuellement exclusif avec "ID" — doit être fourni avec "month" lorsque "ID" est absent)',
			},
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
			show: { resource: ['accountingExport'], operation: ['search'] },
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
								name: 'Account',
								value: 'account',
								description:
									'Identifiant unique de compte. (doit être fourni avec "year" et "month" et optionnellement "day").',
							},
							{
								name: 'Day',
								value: 'day',
								description: 'Jour (doit être fourni avec "year" et "month")',
							},
							{ name: 'Entity', value: 'entity', description: 'Entité' },
							{
								name: 'ID',
								value: 'id',
								description:
									'Identifiant unique de document. Mutuellement exclusif avec "month" et "year": fournissez soit "ID", soit le couple ("month" ET "year"). Sémantique selon "type": pour "invoice" et "invoice_payment", il s\'agit d\'un ID de facture ; pour "purchase" et "purchase_payment", il s\'agit d\'un ID de bon de commande.',
							},
							{
								name: 'Month',
								value: 'month',
								description:
									'Mois (mutuellement exclusif avec "ID" — doit être fourni avec "year" lorsque "ID" est absent)',
							},
							{
								name: 'PDF',
								value: 'pdf',
								description: 'PDF Base 64 (1 ou 0, 0 par défaut. Facture uniquement.).',
							},
							{
								name: 'Type',
								value: 'type',
								description: 'Type ( invoice, purchase, invoice_payment, purchase_payment )',
							},
							{
								name: 'Year',
								value: 'year',
								description:
									'Année (mutuellement exclusif avec "ID" — doit être fourni avec "month" lorsque "ID" est absent)',
							},
						],
						default: 'account',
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
			show: { resource: ['accountingExport'], operation: ['search'] },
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
			show: { resource: ['accountingExport'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['accountingExport'], operation: ['search'] },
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
									{ name: 'Account', value: 'account' },
									{ name: 'Day', value: 'day' },
									{ name: 'Entity', value: 'entity' },
									{ name: 'ID', value: 'id' },
									{ name: 'Month', value: 'month' },
									{ name: 'PDF', value: 'pdf' },
									{ name: 'Type', value: 'type' },
									{ name: 'Year', value: 'year' },
								],
								default: 'account',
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
