import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	INodePropertyOptions,
} from 'n8n-workflow';
import { jsonParse, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { furiousGeneratedProperties, furiousResourceOptions } from './descriptions';
import {
	customApiCallFields,
	customApiCallOperations,
} from './descriptions/CustomApiCallDescription';
import {
	coerceFieldValue,
	furiousApiRequest,
	furiousSearchPaginated,
	furiousWrite,
} from './GenericFunctions';
import type { FuriousSearchFilter, FuriousSearchSort } from './GenericFunctions';
import { FURIOUS_RESOURCES } from './resources';
import type { FuriousWriteOpMeta } from './resources';

const resourceOptions: INodePropertyOptions[] = [...furiousResourceOptions].sort((a, b) =>
	a.name.localeCompare(b.name),
);
// Must stay LAST: n8n core appends its own non-functional 'Custom API Call'
// stub to any resource options list that does not already end with one -
// keeping our real implementation last prevents a duplicate entry.
resourceOptions.push({ name: 'Custom API Call', value: 'custom' });

/** Search filters the Furious API requires for specific resources. */
const MANDATORY_SEARCH_FILTERS: { [resource: string]: string } = {
	clientOpportunityRelation: 'opportunity_id',
};

function parseJsonParameter(
	this: IExecuteFunctions,
	parameterName: string,
	itemIndex: number,
): IDataObject | IDataObject[] {
	const raw = this.getNodeParameter(parameterName, itemIndex, '');
	if (typeof raw === 'object' && raw !== null) {
		return raw as IDataObject | IDataObject[];
	}
	const text = String(raw ?? '').trim();
	if (text === '') {
		return {};
	}
	try {
		return jsonParse<IDataObject | IDataObject[]>(text);
	} catch {
		throw new NodeOperationError(
			this.getNode(),
			`Parameter "${parameterName}" must contain valid JSON`,
			{ itemIndex },
		);
	}
}

export class Furious implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Furious',
		name: 'furious',
		icon: { light: 'file:../../icons/furious.svg', dark: 'file:../../icons/furious.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Furious Squad API of your own instance',
		defaults: {
			name: 'Furious',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		builderHint: {
			searchHint:
				'Reads and writes Furious Squad ERP data on a self-hosted instance: CRM clients and opportunities, proposals, projects, invoices, purchases, time entries and HR records. Use Get Many with Filters to look records up; Create and Update accept a single record or a batch.',
			relatedNodes: [
				{
					nodeType: 'n8n-nodes-furious.furiousPollingTrigger',
					relationHint: 'Starts a workflow when Furious records are created or updated',
				},
				{
					nodeType: 'n8n-nodes-furious.furiousTrigger',
					relationHint: 'Starts a workflow from a Furious webhook event',
				},
			],
		},
		credentials: [
			{
				name: 'furiousApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: resourceOptions,
				default: 'crm',
			},
			...furiousGeneratedProperties,
			...customApiCallOperations,
			...customApiCallFields,
			{
				displayName: 'JSON Parameters',
				name: 'jsonParameters',
				type: 'boolean',
				required: true,
				default: false,
				description:
					'Whether to pass the data as raw JSON instead of using the fields below. Accepts a single object or an array of up to 10 objects (multi-batch); larger arrays are sent in chunks of 10.',
				displayOptions: {
					show: {
						operation: ['create', 'update'],
					},
				},
			},
			{
				displayName: 'Data (JSON)',
				name: 'dataJson',
				type: 'json',
				required: true,
				default: '{}',
				description:
					'The "data" payload of the request: one object, or an array of objects for multi-batch. For updates, each object must contain the ID field.',
				displayOptions: {
					show: {
						operation: ['create', 'update'],
						jsonParameters: [true],
					},
				},
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let responseData: IDataObject[];

				if (resource === 'custom') {
					const method = this.getNodeParameter('method', i) as IHttpRequestMethods;
					const endpoint = this.getNodeParameter('endpoint', i) as string;
					const qs = parseJsonParameter.call(this, 'queryParametersJson', i);
					if (Array.isArray(qs)) {
						throw new NodeOperationError(
							this.getNode(),
							'Query Parameters must be a JSON object, not an array',
							{ itemIndex: i },
						);
					}
					let body: IDataObject | undefined;
					if (method !== 'GET') {
						const parsedBody = parseJsonParameter.call(this, 'bodyJson', i);
						if (Array.isArray(parsedBody)) {
							throw new NodeOperationError(
								this.getNode(),
								'Body must be a JSON object, not an array',
								{ itemIndex: i },
							);
						}
						body = parsedBody;
					}
					const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
					const response = await furiousApiRequest.call(this, method, normalizedEndpoint, body, qs);
					responseData = Array.isArray(response) ? (response as IDataObject[]) : [response];
				} else {
					const meta = FURIOUS_RESOURCES[resource];
					if (meta === undefined) {
						throw new NodeOperationError(this.getNode(), `Unknown resource "${resource}"`, {
							itemIndex: i,
						});
					}

					if (operation === 'create' || operation === 'update' || operation === 'delete') {
						const opMeta = meta.operations[operation];
						if (opMeta === undefined) {
							throw new NodeOperationError(
								this.getNode(),
								`The resource "${meta.displayName}" does not support the "${operation}" operation`,
								{ itemIndex: i },
							);
						}

						const jsonParameters =
							operation === 'delete'
								? false
								: (this.getNodeParameter('jsonParameters', i, false) as boolean);

						let data: IDataObject | IDataObject[];
						if (jsonParameters) {
							data = parseJsonParameter.call(this, 'dataJson', i);
						} else {
							data = buildWriteData.call(this, operation, opMeta, i);
						}
						responseData = await furiousWrite.call(this, operation, meta.path, data, i);
					} else if (operation === 'search') {
						const searchMeta = meta.operations.search;
						if (searchMeta === undefined || meta.entity === null) {
							throw new NodeOperationError(
								this.getNode(),
								`The resource "${meta.displayName}" does not support the "search" operation`,
								{ itemIndex: i },
							);
						}

						const returnFields = this.getNodeParameter('returnFields', i, []) as string[];
						const fields = returnFields.length > 0 ? returnFields : searchMeta.fields;

						const filtersCollection = this.getNodeParameter('filters', i, {}) as {
							conditions?: Array<{
								field: string;
								operator: string;
								value?: string;
								optionValue?: string;
							}>;
						};
						// Enum fields expose a dropdown (optionValue) instead of the free-text value
						const filters: FuriousSearchFilter[] = (filtersCollection.conditions ?? []).map(
							(condition) => ({
								field: condition.field,
								operator: condition.operator,
								value: String(condition.optionValue ?? condition.value ?? ''),
							}),
						);

						const mandatoryFilter = MANDATORY_SEARCH_FILTERS[resource];
						if (
							mandatoryFilter !== undefined &&
							!filters.some((filter) => filter.field === mandatoryFilter)
						) {
							throw new NodeOperationError(
								this.getNode(),
								`The Furious API requires a filter on "${mandatoryFilter}" for this resource - add it under Filters`,
								{ itemIndex: i },
							);
						}

						const searchOptions = this.getNodeParameter('searchOptions', i, {}) as {
							offset?: number;
							sort?: { rules?: Array<{ field: string; direction: 'asc' | 'desc' }> };
						};
						const sort: FuriousSearchSort[] = (searchOptions.sort?.rules ?? []).map((rule) => ({
							field: rule.field,
							direction: rule.direction,
						}));

						const returnAll = this.getNodeParameter('returnAll', i, false) as boolean;
						const limit = this.getNodeParameter('limit', i, 50) as number;

						responseData = await furiousSearchPaginated.call(
							this,
							meta.path,
							meta.entity,
							{
								fields,
								filters,
								sort,
								offset: searchOptions.offset,
							},
							returnAll,
							limit,
						);
					} else {
						throw new NodeOperationError(this.getNode(), `Unknown operation "${operation}"`, {
							itemIndex: i,
						});
					}
				}

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(responseData),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message },
						pairedItem: { item: i },
					});
					continue;
				}
				// Errors reaching this point were already wrapped in NodeApiError /
				// NodeOperationError by the layers below - rethrow as-is
				const wrapped = error;
				throw wrapped;
			}
		}

		return [returnData];
	}
}

function buildWriteData(
	this: IExecuteFunctions,
	operation: 'create' | 'update' | 'delete',
	opMeta: FuriousWriteOpMeta,
	itemIndex: number,
): IDataObject {
	const data: IDataObject = {};

	const coerce = (name: string, value: unknown): unknown =>
		coerceFieldValue(this.getNode(), name, opMeta.kinds[name], value, itemIndex);

	for (const name of opMeta.required) {
		const value = this.getNodeParameter(name, itemIndex);
		const coerced = coerce(name, value);
		data[name] = coerced === undefined ? value : coerced;
	}

	if (operation !== 'delete') {
		const collectionName = operation === 'update' ? 'updateFields' : 'additionalFields';
		const extraFields = this.getNodeParameter(collectionName, itemIndex, {}) as IDataObject;
		for (const [name, value] of Object.entries(extraFields)) {
			const coerced = coerce(name, value);
			if (coerced !== undefined) {
				data[name] = coerced;
			}
		}
	}

	return data;
}
