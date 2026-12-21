/**
 * Generates the per-resource n8n description files and the runtime resource
 * metadata from scripts/api-spec.json (extracted from the official Furious
 * API PDF documentation).
 *
 * Usage: npm run generate   (then `npm run format`)
 *
 * Outputs:
 *   nodes/Furious/descriptions/<Resource>Description.ts  (one per module)
 *   nodes/Furious/descriptions/index.ts
 *   nodes/Furious/resources.ts
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPEC = JSON.parse(readFileSync(join(ROOT, 'scripts', 'api-spec.json'), 'utf8'));
const OUT_DIR = join(ROOT, 'nodes', 'Furious', 'descriptions');
mkdirSync(OUT_DIR, { recursive: true });

/** Curated English display names, keyed by API path. */
const DISPLAY_NAMES = {
	crm: 'Client (CRM)',
	'crm-history': 'CRM History',
	contract: 'Contract',
	'user-contract': 'User Contract',
	'crm-cutoff-pipeline': 'CRM Cutoff Pipeline',
	'client-opportunity-cutoff-pipeline': 'Opportunity Cutoff Pipeline',
	'client-opportunity-history': 'Opportunity History',
	'client-event': 'CRM Interaction',
	'client-objective': 'Client Objective',
	'client-opportunity': 'Client Opportunity',
	'client-opportunity-relation': 'Opportunity Relation',
	company: 'Company',
	'proposal-addon': 'Proposal Addon',
	'quotes-cutoff': 'Quotes Cutoff',
	'quotes-cutoff-pipeline': 'Quotes Cutoff Pipeline',
	proposal: 'Proposal',
	'proposal-pdf': 'Proposal PDF',
	'proposal-rate-card': 'Proposal Rate Card',
	'proposal-history': 'Proposal History',
	'project-rate-card-history': 'Project Rate Card History',
	'project-advancement': 'Project Advancement',
	'todo-category': 'Todo Category',
	'sprint-category': 'Time Category',
	'project-cutoff-bu': 'Project Cutoff BU',
	document: 'Document',
	'project-rate-card': 'Project Rate Card',
	'project-kpis': 'Project KPI',
	'predefined-todo-list': 'Predefined Todo List',
	'project-gantt-phases': 'Project Gantt Phase',
	project: 'Project',
	'project-cutoff': 'Project Cutoff',
	todo: 'Todo',
	'todo-task': 'Todo Task',
	'todo-comment': 'Todo Comment',
	sprint: 'Time Entry',
	'external-sprint': 'External Time Entry',
	'stand-alone-invoice': 'Invoice',
	'stand-alone-invoice-pdf': 'Invoice PDF',
	'invoice-milestone': 'Invoice Milestone',
	'partial-stand-alone-invoice': 'Partial Invoice',
	'split-comptable': 'Accounting Split',
	purchase: 'Purchase',
	'purchase-pdf': 'Purchase PDF',
	'purchase-partial': 'Partial Purchase',
	'purchase-history': 'Purchase History',
	'purchase-type': 'Purchase Type',
	absence: 'Absence',
	'absence-cancelled': 'Cancelled Absence',
	'absence-solde': 'Absence Balance',
	skills: 'Skill',
	'candidate-skills': 'Candidate Skill',
	'user-skills': 'User Skill',
	team: 'Team',
	'user-daily-cost-history': 'User Daily Cost History',
	'user-tax-history': 'User Tax History',
	'user-daily-hours-history': 'User Daily Hours History',
	'user-salary-history': 'User Salary History',
	'user-medical-visit-history': 'User Medical Visit History',
	'user-diploma-history': 'User Diploma History',
	'global-disponibility-kpi': 'Availability KPI',
	'user-production-kpi': 'User Production KPI',
	'user-office-booking': 'Desk Booking',
	user: 'User',
	'user-archived': 'Archived User',
	faq: 'Knowledge Base',
	'business-unit': 'Business Unit',
	campaign: 'Campaign',
	'cutoff-ai': 'Cutoff AI',
	'external-email': 'External Email',
	entity: 'Entity',
	evaluation: 'Evaluation',
	events: 'Event',
	'days-off': 'Public Holiday',
	permissions: 'Permission',
	postit: 'Post-It',
	'equipment-room-booking': 'Equipment Room Booking',
	'equipment-room': 'Equipment Room',
	'cjm-history': 'CJM History',
	'cash-planner': 'Cash Planner',
	'cutoff-bu-period': 'Cutoff BU Period',
	'cutoff-entity-period': 'Cutoff Entity Period',
	'accounting-export': 'Accounting Export',
	'financial-flows': 'Financial Flow',
	'kpi-invoice-not-paid-overview': 'Unpaid Invoices KPI',
	'tjm-history': 'TJM History',
	'currency-exchange-rate': 'Currency Exchange Rate',
	tax: 'Tax',
};

/** Resources whose search endpoint requires a specific filter. */
const MANDATORY_FILTERS = {
	'client-opportunity-relation': 'opportunity_id',
};

/**
 * Curated description hints for fields whose documented shape is not
 * derivable from the spec's type string, keyed by `<path>/<operation>/<field>`.
 */
const FIELD_HINTS = {
	'purchase/create/dispatch':
		'JSON array of VAT segments, e.g. [{"amount_ht": 8.34, "vat": "5.500", "vat_code": "44566"}]',
	'predefined-todo-list/create/predefined_todos': 'JSON array of todo objects',
};

/**
 * Nouns used in operation `action` strings, which n8n lint forces to sentence
 * case (no parentheses, no acronyms, no hyphens).
 */
const ACTION_NOUN_OVERRIDES = {
	crm: 'client',
};

function actionNoun(path, noun) {
	return (
		ACTION_NOUN_OVERRIDES[path] ??
		noun.replace(/[()]/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim()
	);
}

const ACRONYMS = new Set([
	'id',
	'ids',
	'crm',
	'pdf',
	'url',
	'api',
	'kpi',
	'kpis',
	'bu',
	'tva',
	'vat',
	'iban',
	'bic',
	'rcs',
	'ape',
	'ai',
	'cjm',
	'tjm',
	'rgpd',
	'sms',
	'faq',
	'ip',
	'siren',
	'siret',
	'cf',
	'bc',
	'rfa',
	'ca',
	'jf',
	'ttc',
	'ht',
]);

function camelCase(kebab) {
	return kebab.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
}

function pascalCase(kebab) {
	const camel = camelCase(kebab);
	return camel[0].toUpperCase() + camel.slice(1);
}

/**
 * Field names whose Title Case rendering needs a hand-written English label
 * (word order or meaning differs from a word-by-word translation). Labels
 * only - the parameter `name` always stays the raw API field.
 */
const FIELD_DISPLAY_OVERRIDES = {
	type_achat: 'Purchase Type',
	id_facture: 'Invoice ID',
	solde_cp: 'Paid Leave Balance',
	solde_recup: 'Recovery Leave Balance',
	solde_rtt: 'RTT Balance',
	apply_date_rtt: 'RTT Application Date',
	echeance: 'Payment Term',
	echeance_date: 'Due Date',
	echeance_fin_mois: 'End-of-Month Payment Term',
	tva_intra: 'Intra-Community VAT Number',
	date_valeur: 'Value Date',
	localisation_office: 'Office Location',
	adress_entity: 'Entity Address',
	secteur_activite: 'Business Sector',
	referents_projet: 'Project Referents',
};

/**
 * Word-level English translations for French tokens inside field names
 * (labels only; `exact` is the Exact accounting software, a proper noun).
 */
const WORD_OVERRIDES = {
	libelle: 'Label',
	statut: 'Status',
	etat: 'State',
	entite: 'Entity',
	actif: 'Active',
	sexe: 'Gender',
	facturable: 'Billable',
	facture: 'Invoice',
	achat: 'Purchase',
	projet: 'Project',
	produit: 'Product',
	comptable: 'Accounting',
	paiement: 'Payment',
	solde: 'Balance',
	taux: 'Rate',
	taxe: 'Tax',
	valeur: 'Value',
	secteur: 'Sector',
	activite: 'Activity',
	univers: 'Universe',
	mtier: 'Profession',
	recup: 'Recovery',
	medicale: 'Medical',
	planified: 'Planned',
	informations: 'Information',
	adress: 'Address',
	campain: 'Campaign',
	localisation: 'Location',
	matricule: 'Employee Number',
	prevenance: 'Notice Period',
	reconduction: 'Renewal',
	tacite: 'Tacit',
	ponderations: 'Weightings',
	ponderated: 'Weighted',
	ndf: 'Expense Reports',
	jf: 'Public Holidays',
	rgpd: 'GDPR',
	tva: 'VAT',
	ttc: 'Incl. Tax',
	ht: 'Excl. Tax',
	mb: 'Gross Margin',
	ca: 'Revenue',
	interco: 'Intercompany',
	nb: 'Number of',
	mois: 'Month',
};

function fieldDisplayName(field) {
	const override = FIELD_DISPLAY_OVERRIDES[field];
	if (override !== undefined) return override;
	return field
		.split('_')
		.map((word) => {
			const translated = WORD_OVERRIDES[word];
			if (translated !== undefined) return translated;
			if (ACRONYMS.has(word)) return word.toUpperCase();
			if (word.length === 0) return word;
			return word[0].toUpperCase() + word.slice(1);
		})
		.join(' ');
}

function cleanDescription(text) {
	let clean = String(text ?? '')
		.replace(/\s+/g, ' ')
		.replace(/</g, '‹')
		.replace(/>/g, '›')
		.trim();
	if (clean.length === 0) return undefined;
	clean = clean[0].toUpperCase() + clean.slice(1);
	clean = clean.replace(/\.+$/, '');
	clean = clean
		.replace(/\b[Ii]d\b/g, 'ID')
		.replace(/\b[Ii]ds\b/g, 'IDs')
		.replace(/\burl\b/gi, 'URL');
	return clean;
}

/**
 * n8n lint: multi-sentence descriptions must end with a period. Sentences are
 * counted the way the lint rule counts them: split on ". " once "e.g." is removed.
 */
function finishDescription(description) {
	const sentences = description.replace('e.g.', '').split('. ').length;
	if (sentences > 1 && !/[.!?]$/.test(description)) {
		return `${description}.`;
	}
	return description;
}

function isNumberType(type) {
	// Booleans are documented as 0|1 in the request samples - expose them as
	// number properties so the API receives the documented unquoted values
	return /^(integer|float|int|double|bool)/.test(String(type ?? '').trim());
}

function isArrayType(type) {
	const text = String(type ?? '').trim();
	// "[Vat]" / "[Todo]" are arrays of objects in the Furious docs
	return /array/.test(text) || /^\[.*\]$/.test(text);
}

function isObjectListType(type) {
	return /^\[.*\]$/.test(String(type ?? '').trim());
}

const FORMAT_PLACEHOLDERS = {
	'Y-m-d': 'e.g. 2026-01-31',
	'H:i': 'e.g. 17:30',
	'Y-m-d H:i:s': 'e.g. 2026-01-31 17:30:00',
};

/** Placeholder for date/datetime types, derived from the documented format. */
function datePlaceholder(type) {
	const text = String(type ?? '').trim();
	if (!/^date/.test(text)) return undefined;
	const match = /format:\s*([^)]+)/.exec(text);
	const format = match ? match[1].trim() : 'Y-m-d';
	return FORMAT_PLACEHOLDERS[format] ?? format;
}

/** JS source literal for a string */
const s = (value) => JSON.stringify(value);

/**
 * Option literal for a field dropdown: Title Case name (n8n lint requirement),
 * raw API field name as value, description only when it adds information.
 */
function fieldOptionLiteral(field, { withDescription }) {
	const name = fieldDisplayName(field.name);
	const description = withDescription ? cleanDescription(field.description) : undefined;
	const redundant = description === undefined || description.toLowerCase() === name.toLowerCase();
	return `{ name: ${s(name)}, value: ${s(field.name)}${
		redundant ? '' : `, description: ${s(finishDescription(description))}`
	} }`;
}

/** Sort fields by their humanized display name (n8n lint sorts options by name). */
function sortByDisplayName(fields) {
	return [...fields].sort((a, b) =>
		fieldDisplayName(a.name).localeCompare(fieldDisplayName(b.name)),
	);
}

/** Option literals for a closed enum field, sorted by name (n8n lint). */
function enumOptionLiterals(field) {
	return [...field.options]
		.sort((a, b) => a.name.localeCompare(b.name))
		.map((option) => `{ name: ${s(option.name)}, value: ${s(option.value)} }`);
}

/** Default value of a closed enum field: the first option in display order. */
function enumDefault(field) {
	return [...field.options].sort((a, b) => a.name.localeCompare(b.name))[0].value;
}

function hasOptions(field) {
	return Array.isArray(field.options) && field.options.length > 0;
}

function fieldProperty(module, resource, operation, field, { topLevel }) {
	if (hasOptions(field)) {
		return enumFieldProperty(resource, operation, field, { topLevel });
	}
	const lines = [];
	const displayName = fieldDisplayName(field.name);
	const description = cleanDescription(field.description);
	const number = isNumberType(field.type);
	const array = isArrayType(field.type);
	const objectList = isObjectListType(field.type);
	const placeholder = datePlaceholder(field.type);
	const color = !number && field.name === 'color';
	const email = !number && /email/.test(field.name);
	const password = !number && /password/.test(field.name);

	lines.push(`{`);
	lines.push(`displayName: ${s(displayName)},`);
	lines.push(`name: ${s(field.name)},`);
	lines.push(`type: ${s(number ? 'number' : color ? 'color' : 'string')},`);
	if (password) {
		lines.push(`typeOptions: { password: true },`);
	}
	if (topLevel && field.required === true) {
		lines.push(`required: true,`);
	}
	lines.push(`default: ${number ? '0' : "''"},`);
	if (placeholder !== undefined) {
		lines.push(`placeholder: ${s(placeholder)},`);
	} else if (email) {
		lines.push(`placeholder: 'e.g. name@email.com',`);
	}
	const descriptionParts = [];
	if (description !== undefined && description.toLowerCase() !== displayName.toLowerCase()) {
		descriptionParts.push(description);
	}
	const hint = FIELD_HINTS[`${module.path}/${operation}/${field.name}`];
	if (hint !== undefined) {
		descriptionParts.push(hint);
	} else if (objectList) {
		descriptionParts.push(`JSON array of ${field.type.trim().slice(1, -1)} objects`);
	} else if (array) {
		descriptionParts.push('Comma-separated list or JSON array');
	}
	if (descriptionParts.length > 0) {
		lines.push(`description: ${s(finishDescription(descriptionParts.join('. ')))},`);
	}
	if (topLevel) {
		lines.push(`displayOptions: {`);
		lines.push(`show: { resource: [${s(resource)}], operation: [${s(operation)}] },`);
		if (operation === 'create' || operation === 'update') {
			lines.push(`hide: { jsonParameters: [true] },`);
		}
		lines.push(`},`);
	}
	lines.push(`}`);
	return lines.join('\n');
}

/**
 * Closed enum: English labels in the UI, raw Furious values (sometimes
 * French slugs) sent to the API.
 */
function enumFieldProperty(resource, operation, field, { topLevel }) {
	const lines = [];
	const displayName = fieldDisplayName(field.name);
	const description = cleanDescription(field.description);
	lines.push(`{`);
	lines.push(`displayName: ${s(displayName)},`);
	lines.push(`name: ${s(field.name)},`);
	lines.push(`type: 'options',`);
	lines.push(`options: [${enumOptionLiterals(field).join(', ')}],`);
	if (topLevel && field.required === true) {
		lines.push(`required: true,`);
	}
	lines.push(`default: ${s(enumDefault(field))},`);
	if (description !== undefined && description.toLowerCase() !== displayName.toLowerCase()) {
		lines.push(`description: ${s(finishDescription(description))},`);
	}
	if (topLevel) {
		lines.push(`displayOptions: {`);
		lines.push(`show: { resource: [${s(resource)}], operation: [${s(operation)}] },`);
		if (operation === 'create' || operation === 'update') {
			lines.push(`hide: { jsonParameters: [true] },`);
		}
		lines.push(`},`);
	}
	lines.push(`}`);
	return lines.join('\n');
}

function collectionProperty(module, resource, operation, name, displayName, fields) {
	const sorted = [...fields].sort((a, b) =>
		fieldDisplayName(a.name).localeCompare(fieldDisplayName(b.name)),
	);
	const options = sorted.map((field) =>
		fieldProperty(module, resource, operation, field, { topLevel: false }),
	);
	return `{
displayName: ${s(displayName)},
name: ${s(name)},
type: 'collection',
placeholder: 'Add Field',
default: {},
displayOptions: {
show: { resource: [${s(resource)}], operation: [${s(operation)}] },
hide: { jsonParameters: [true] },
},
options: [
${options.join(',\n')}
],
}`;
}

/** "a client" but "an invoice" - and "a user" (consonant sound). */
function withArticle(noun) {
	return `${/^[aeiou]/i.test(noun) && !/^user\b/i.test(noun) ? 'an' : 'a'} ${noun}`;
}

const OPERATION_META = {
	create: (noun, verbNoun) => ({
		name: 'Create',
		description: `Create ${withArticle(noun)}`,
		action: `Create ${withArticle(verbNoun)}`,
	}),
	delete: (noun, verbNoun) => ({
		name: 'Delete',
		description: `Delete ${withArticle(noun)}`,
		action: `Delete ${withArticle(verbNoun)}`,
	}),
	search: (noun, verbNoun) => ({
		name: 'Get Many',
		description: `Retrieve ${noun} items, with optional filters`,
		action: `Get many ${verbNoun} items`,
	}),
	update: (noun, verbNoun) => ({
		name: 'Update',
		description: `Update ${withArticle(noun)}`,
		action: `Update ${withArticle(verbNoun)}`,
	}),
};

const OPERATION_ORDER = ['create', 'delete', 'search', 'update'];

const warnings = [];
const resourceEntries = [];
const importLines = [];
const propertySpreads = [];

const modules = [...SPEC.modules];

for (const module of modules) {
	const path = module.path;
	const resource = camelCase(path);
	const displayName = DISPLAY_NAMES[path] ?? fieldDisplayName(path.replace(/-/g, '_'));
	const noun = displayName.toLowerCase();
	const ops = module.operations ?? {};
	const availableOps = OPERATION_ORDER.filter((op) => ops[op] !== undefined);
	if (availableOps.length === 0) {
		warnings.push(`SKIP ${path}: no operations`);
		continue;
	}

	// ---- operations dropdown ----
	const opOptions = availableOps.map((op) => {
		const meta = OPERATION_META[op](noun, actionNoun(path, noun));
		return `{
name: ${s(meta.name)},
value: ${s(op)},
description: ${s(meta.description)},
action: ${s(meta.action)},
}`;
	});
	const operationsProperty = `{
displayName: 'Operation',
name: 'operation',
type: 'options',
noDataExpression: true,
displayOptions: {
show: { resource: [${s(resource)}] },
},
options: [
${opOptions.join(',\n')}
],
default: ${s(availableOps[0])},
}`;

	// ---- fields ----
	const fieldProperties = [];
	const opsMeta = {};

	for (const op of ['create', 'update', 'delete']) {
		if (ops[op] === undefined) continue;
		const fields = ops[op].fields ?? [];
		const required = fields.filter((field) => field.required === true);
		const optional = fields.filter((field) => field.required !== true);
		if ((op === 'update' || op === 'delete') && required.length === 0) {
			warnings.push(`WARN ${path}/${op}: no required field (expected an ID field)`);
		}
		for (const field of required) {
			fieldProperties.push(fieldProperty(module, resource, op, field, { topLevel: true }));
		}
		if (optional.length > 0) {
			const collectionName = op === 'update' ? 'updateFields' : 'additionalFields';
			const collectionDisplay = op === 'update' ? 'Update Fields' : 'Additional Fields';
			if (op === 'delete') {
				warnings.push(`WARN ${path}/delete: unexpected optional fields`);
			}
			fieldProperties.push(
				collectionProperty(module, resource, op, collectionName, collectionDisplay, optional),
			);
		}
		const kinds = {};
		for (const field of fields) {
			if (isNumberType(field.type)) kinds[field.name] = 'number';
			else if (isArrayType(field.type)) kinds[field.name] = 'array';
		}
		opsMeta[op] = {
			required: required.map((field) => field.name),
			kinds,
		};
	}

	if (ops.search !== undefined) {
		const searchFields = (ops.search.fields ?? []).map((field) => field.name);
		const filterable = (ops.search.fields ?? []).filter((field) => field.filterable === true);
		if (module.searchEntity == null) {
			warnings.push(`WARN ${path}: search operation without entity name`);
		}
		opsMeta.search = { fields: searchFields };

		const sortedFields = sortByDisplayName(ops.search.fields ?? []);
		const returnFieldOptions = sortedFields.map((field) =>
			fieldOptionLiteral(field, { withDescription: true }),
		);
		fieldProperties.push(`{
displayName: 'Fields to Return',
name: 'returnFields',
type: 'multiOptions',
displayOptions: {
show: { resource: [${s(resource)}], operation: ['search'] },
},
options: [
${returnFieldOptions.join(',\n')}
],
default: [],
description: 'Fields to include in the results. Leave empty to return all documented fields.',
}`);

		const sortedFilterable = sortByDisplayName(filterable);
		if (sortedFilterable.length > 0) {
			const filterFieldOptions = sortedFilterable.map((field) =>
				fieldOptionLiteral(field, { withDescription: true }),
			);
			const enumFilterable = sortedFilterable.filter(hasOptions);
			const stringValueDisplay =
				enumFilterable.length === 0
					? ''
					: `displayOptions: { hide: { field: [${enumFilterable.map((field) => s(field.name)).join(', ')}] } },\n`;
			const enumValueProperties = enumFilterable.map(
				(field) => `,
{
displayName: 'Value',
name: 'optionValue',
type: 'options',
options: [${enumOptionLiterals(field).join(', ')}],
default: ${s(enumDefault(field))},
displayOptions: { show: { field: [${s(field.name)}] } },
}`,
			);
			const mandatoryFilter = MANDATORY_FILTERS[path];
			const filtersDescription =
				mandatoryFilter === undefined
					? 'Conditions the results must match. Conditions on different fields are combined with AND.'
					: `Conditions the results must match. The Furious API requires a filter on ${mandatoryFilter} for this resource.`;
			fieldProperties.push(`{
displayName: 'Filters',
name: 'filters',
type: 'fixedCollection',
typeOptions: { multipleValues: true },
placeholder: 'Add Filter',
default: {},
description: ${s(filtersDescription)},
displayOptions: {
show: { resource: [${s(resource)}], operation: ['search'] },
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
${filterFieldOptions.join(',\n')}
],
default: ${s(sortedFilterable[0].name)},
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
description: 'For In / Not In, use a comma-separated list. For Is Null, use true or false.',
${stringValueDisplay}}${enumValueProperties.join('')},
],
},
],
}`);
		}

		fieldProperties.push(`{
displayName: 'Return All',
name: 'returnAll',
type: 'boolean',
default: false,
description: 'Whether to return all results or only up to a given limit',
displayOptions: {
show: { resource: [${s(resource)}], operation: ['search'] },
},
}`);
		fieldProperties.push(`{
displayName: 'Limit',
name: 'limit',
type: 'number',
typeOptions: { minValue: 1 },
default: 50,
description: 'Max number of results to return',
displayOptions: {
show: { resource: [${s(resource)}], operation: ['search'], returnAll: [false] },
},
}`);

		const sortFieldOptions = sortedFields.map((field) =>
			fieldOptionLiteral(field, { withDescription: false }),
		);
		fieldProperties.push(`{
displayName: 'Options',
name: 'searchOptions',
type: 'collection',
placeholder: 'Add option',
default: {},
displayOptions: {
show: { resource: [${s(resource)}], operation: ['search'] },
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
${sortFieldOptions.join(',\n')}
],
default: ${s(sortedFields[0].name)},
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
}`);
	}

	// ---- write description file ----
	const pascal = pascalCase(path);
	const fileName = `${pascal}Description.ts`;
	const operationsExport = `${resource}Operations`;
	const fieldsExport = `${resource}Fields`;
	const banner = `// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (${displayName} module).
// Do not edit by hand - update the spec and re-run \`npm run generate\`.`;
	const content = `${banner}
import type { INodeProperties } from 'n8n-workflow';

export const ${operationsExport}: INodeProperties[] = [
${operationsProperty},
];

export const ${fieldsExport}: INodeProperties[] = [
${fieldProperties.join(',\n')}${fieldProperties.length > 0 ? ',' : ''}
];
`;
	writeFileSync(join(OUT_DIR, fileName), content);

	importLines.push(
		`import { ${fieldsExport}, ${operationsExport} } from './${pascal}Description';`,
	);
	propertySpreads.push({ resource, displayName, operationsExport, fieldsExport });

	resourceEntries.push({
		resource,
		meta: {
			displayName,
			path,
			entity: module.searchEntity ?? null,
			operations: opsMeta,
		},
	});
}

// ---- descriptions/index.ts ----
propertySpreads.sort((a, b) => a.displayName.localeCompare(b.displayName));
resourceEntries.sort((a, b) => a.meta.displayName.localeCompare(b.meta.displayName));

const resourceOptions = propertySpreads
	.map(
		(entry) => `{
name: ${s(entry.displayName)},
value: ${s(entry.resource)},
}`,
	)
	.join(',\n');

const indexContent = `// This file is generated by scripts/generate-descriptions.mjs. Do not edit by hand.
import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

${importLines.sort().join('\n')}

export const furiousResourceOptions: INodePropertyOptions[] = [
${resourceOptions},
];

export const furiousGeneratedProperties: INodeProperties[] = [
${propertySpreads.map((entry) => `...${entry.operationsExport},\n...${entry.fieldsExport},`).join('\n')}
];
`;
writeFileSync(join(OUT_DIR, 'index.ts'), indexContent);

// ---- resources.ts ----
const resourcesContent = `// This file is generated by scripts/generate-descriptions.mjs. Do not edit by hand.
import type { FuriousFieldKind } from './GenericFunctions';

export interface FuriousWriteOpMeta {
	required: string[];
	kinds: { [field: string]: FuriousFieldKind };
}

export interface FuriousSearchOpMeta {
	fields: string[];
}

export interface FuriousResourceMeta {
	displayName: string;
	path: string;
	entity: string | null;
	operations: {
		create?: FuriousWriteOpMeta;
		update?: FuriousWriteOpMeta;
		delete?: FuriousWriteOpMeta;
		search?: FuriousSearchOpMeta;
	};
}

export const FURIOUS_RESOURCES: { [resource: string]: FuriousResourceMeta } = ${JSON.stringify(
	Object.fromEntries(resourceEntries.map((entry) => [entry.resource, entry.meta])),
	null,
	1,
)};
`;
writeFileSync(join(ROOT, 'nodes', 'Furious', 'resources.ts'), resourcesContent);

console.log(`Generated ${propertySpreads.length} resource descriptions.`);
for (const warning of warnings) {
	console.log(warning);
}
