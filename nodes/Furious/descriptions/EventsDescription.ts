// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (EVéNEMENTS API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const eventsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['events'] },
		},
		options: [
			{
				name: 'Update',
				value: 'update',
				description: 'Update a event',
				action: 'Update a event',
			},
		],
		default: 'update',
	},
];

export const eventsFields: INodeProperties[] = [
	{
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Index pour la mise à jour, requis',
		displayOptions: {
			show: { resource: ['events'], operation: ['update'] },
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
			show: { resource: ['events'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Active',
				name: 'active',
				type: 'number',
				default: 0,
				description: 'Actif ( 0 | 1 )',
			},
			{
				displayName: 'Available Authorizations',
				name: 'available_authorizations',
				type: 'string',
				default: '',
				description:
					"Autorisations disponibles (Liste des codes d'autorisations si recipients = 'levels'. Choix possibles : admin | direction | back_office | business | project | team). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Bus',
				name: 'available_bus',
				type: 'string',
				default: '',
				description:
					"BUs disponibles (Liste des codes de BUs si recipients = 'bu'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Clients',
				name: 'available_clients',
				type: 'string',
				default: '',
				description:
					"Clients disponibles (Liste des IDs contacts si recipients = 'external'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Available Users',
				name: 'available_users',
				type: 'string',
				default: '',
				description:
					"Utilisateurs disponibles (Liste des pseudos d'utilisateurs si recipients = 'users'). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Channels',
				name: 'channels',
				type: 'string',
				default: '',
				description:
					'Canaux (email | chat | furious_notification | furious_webhook). Comma-separated list or JSON array.',
			},
			{
				displayName: 'Entity',
				name: 'entity',
				type: 'string',
				default: '',
				description: 'Entité (the entity slugs of your instance)',
			},
			{
				displayName: 'Excluded Users',
				name: 'excluded_users',
				type: 'string',
				default: '',
				description:
					"Utilisateurs exclus (Liste des pseudos d'utilisateurs). Comma-separated list or JSON array.",
			},
			{
				displayName: 'Recipients',
				name: 'recipients',
				type: 'string',
				default: '',
				description:
					'Destinataires (all | levels | manager | owner_manager | users | bu | bu_manager | external | related_external | owner)',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
				description: 'Sujet',
			},
			{
				displayName: 'Template',
				name: 'template',
				type: 'string',
				default: '',
				description: 'Modèle ( normal | error | none )',
			},
			{
				displayName: 'Trigger At',
				name: 'trigger_at',
				type: 'string',
				default: '',
				placeholder: 'YYYY-MM-DD',
				description:
					"Déclencher à (Uniquement si l'événement est une campagne), Prioritaire sur trigger_period si saisi",
			},
			{
				displayName: 'Trigger Day',
				name: 'trigger_day',
				type: 'number',
				default: 0,
				description:
					'Jour de déclenchement (Uniquement si l\'événement est une campagne et if trigger_period is "weekly") : Dimanche : 0 | Lundi : 1 | Mardi : 2 | Mercredi : 3 | Jeudi : 4 | Vendredi : 5 | Samedi : 6',
			},
			{
				displayName: 'Trigger Period',
				name: 'trigger_period',
				type: 'string',
				default: '',
				description:
					"Période de déclenchement (Uniquement si l'événement est une campagne) : morning | evening | weekly | end_of_month",
			},
			{
				displayName: 'Webhook URL',
				name: 'webhook_url',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Webhook Variables',
				name: 'webhook_variables',
				type: 'string',
				default: '',
				description:
					'Webhook variables (Liste des variables souhaitées). Comma-separated list or JSON array.',
			},
		],
	},
];
