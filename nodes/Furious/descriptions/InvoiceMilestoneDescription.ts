// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (FACTURES ECHEANCES API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const invoiceMilestoneOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['invoiceMilestone'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a invoice milestone',
				action: 'Create a invoice milestone',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a invoice milestone',
				action: 'Delete a invoice milestone',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a invoice milestone',
				action: 'Update a invoice milestone',
			},
		],
		default: 'create',
	},
];

export const invoiceMilestoneFields: INodeProperties[] = [
	{
		displayName: 'Proposal ID',
		name: 'proposal_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Le devis (Dxxxxxxx)',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		description: "Montant de l'échéance",
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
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
			show: { resource: ['invoiceMilestone'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Automatic Invoice',
				name: 'automatic_invoice',
				type: 'number',
				default: 0,
				description: 'Facturation automatique (0|1)',
			},
			{
				displayName: 'Automatic Invoice Rows',
				name: 'automatic_invoice_rows',
				type: 'number',
				default: 0,
				description: 'Lignes de facture automatiques (0|1 par défaut : 1)',
			},
			{
				displayName: 'Contact ID',
				name: 'contact_id',
				type: 'number',
				default: 0,
				description: 'ID contact',
			},
			{
				displayName: 'Create Invoice',
				name: 'create_invoice',
				type: 'number',
				default: 0,
				description: 'Créer la facture',
			},
			{
				displayName: 'Details',
				name: 'details',
				type: 'string',
				default: '',
				description: 'Détails de la facture',
			},
			{
				displayName: 'Invoice Date',
				name: 'invoice_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date de facture',
			},
			{
				displayName: 'Mode',
				name: 'mode',
				type: 'string',
				default: '',
				description: 'Auto|new (défaut : auto)',
			},
			{
				displayName: 'Payment Date',
				name: 'payment_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'La date de paiement',
			},
			{
				displayName: 'Period End',
				name: 'period_end',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Période couverte fin',
			},
			{
				displayName: 'Period Start',
				name: 'period_start',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Période couverte début',
			},
		],
	},
	{
		displayName: 'ID System',
		name: 'id_system',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['update'] },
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
			show: { resource: ['invoiceMilestone'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Contact ID',
				name: 'contact_id',
				type: 'number',
				default: 0,
				description: 'ID contact',
			},
			{
				displayName: 'Invoice Date',
				name: 'invoice_date',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Date de facture',
			},
			{
				displayName: 'Invoice Rows',
				name: 'invoice_rows',
				type: 'string',
				default: '',
				description: 'Ligne(s) de la facture. Comma-separated list or JSON array.',
			},
			{
				displayName: 'Period End',
				name: 'period_end',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Période couverte fin',
			},
			{
				displayName: 'Period Start',
				name: 'period_start',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description: 'Période couverte début',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'string',
				default: '',
				description: 'Comma-separated list or JSON array',
			},
		],
	},
	{
		displayName: 'ID System',
		name: 'id_system',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index à supprimer, obligatoire',
		displayOptions: {
			show: { resource: ['invoiceMilestone'], operation: ['delete'] },
		},
	},
];
