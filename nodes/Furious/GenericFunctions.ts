import type {
	IDataObject,
	IExecuteFunctions,
	IHookFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	ILoadOptionsFunctions,
	INode,
	IPollFunctions,
	IWebhookFunctions,
	JsonObject,
} from 'n8n-workflow';
import { jsonParse, NodeApiError, NodeOperationError } from 'n8n-workflow';

export type FuriousContext =
	IExecuteFunctions | IHookFunctions | ILoadOptionsFunctions | IPollFunctions | IWebhookFunctions;

/** Maximum page size accepted by the Furious search API */
export const FURIOUS_PAGE_SIZE_MAX = 250;

/** Maximum number of elements accepted per create/update request */
export const FURIOUS_BATCH_LIMIT = 10;

/** Trim, default the protocol to https and strip trailing slashes. */
export function normalizeBaseUrl(baseUrl: string): string {
	let url = baseUrl.trim().replace(/\/+$/, '');
	if (url !== '' && !/^https?:\/\//i.test(url)) {
		url = `https://${url}`;
	}
	return url;
}

export async function getFuriousBaseUrl(this: FuriousContext): Promise<string> {
	const credentials = await this.getCredentials('furiousApi');
	return normalizeBaseUrl(credentials.baseUrl as string);
}

/**
 * Whether a response is a Furious "invalid/expired token" envelope. These come
 * back as HTTP 200 with success:false, so n8n's 401-based credential refresh
 * never triggers for them.
 */
function isTokenFailure(response: unknown): boolean {
	if (response === null || typeof response !== 'object' || Array.isArray(response)) {
		return false;
	}
	const { success, message } = response as IDataObject;
	return success === false && typeof message === 'string' && /jeton|token/i.test(message);
}

/**
 * Make an authenticated request against the Furious API.
 * The endpoint is relative to the instance, e.g. `/api/v2/crm/`.
 *
 * If the API answers with a 200 "invalid token" envelope, the request is
 * retried once with a freshly fetched token.
 */
export async function furiousApiRequest(
	this: FuriousContext,
	method: IHttpRequestMethods,
	endpoint: string,
	body?: IDataObject,
	qs?: IDataObject,
): Promise<IDataObject> {
	const credentials = await this.getCredentials('furiousApi');
	const baseUrl = normalizeBaseUrl(credentials.baseUrl as string);

	const requestOptions: IHttpRequestOptions = {
		method,
		url: `${baseUrl}${endpoint}`,
		json: true,
	};
	if (body !== undefined) {
		requestOptions.body = body;
	}
	if (qs !== undefined && Object.keys(qs).length > 0) {
		requestOptions.qs = qs;
	}

	try {
		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'furiousApi',
			requestOptions,
		);
		if (isTokenFailure(response)) {
			// Furious signals token expiry as HTTP 200 + success:false for every
			// case (verified against a live instance: invalid, missing and expired
			// tokens all answer 200), so n8n's 401-based credential refresh never
			// triggers. Fetch a fresh token explicitly and retry once.
			const token = await fetchFreshToken.call(
				this,
				baseUrl,
				credentials.username as string,
				credentials.password as string,
			);
			return await retryWithToken.call(this, requestOptions, token);
		}
		return (response ?? {}) as IDataObject;
	} catch (error) {
		if (error instanceof NodeApiError) {
			// Already wrapped by a lower layer - rethrow as-is
			const wrapped = error;
			throw wrapped;
		}
		throw new NodeApiError(this.getNode(), error as JsonObject);
	}
}

/**
 * Authenticate against /api/v2/auth/ with explicitly provided credentials and
 * return the fresh token. `httpRequestWithAuthentication` cannot be used here:
 * it would inject the stale stored token this fallback exists to replace.
 */
async function fetchFreshToken(
	this: FuriousContext,
	baseUrl: string,
	username: string,
	password: string,
): Promise<string> {
	const auth = (await this.helpers.httpRequest({
		method: 'POST',
		url: `${baseUrl}/api/v2/auth/`,
		headers: { 'Content-Type': 'application/json' },
		body: {
			action: 'auth',
			data: { username, password },
		},
		json: true,
	})) as IDataObject;

	if (auth.success === false || typeof auth.token !== 'string') {
		throw new NodeApiError(this.getNode(), auth as JsonObject, {
			message: 'Furious re-authentication failed after an invalid-token response',
		});
	}
	return auth.token;
}

/** Replay a request once, carrying the freshly fetched token. */
async function retryWithToken(
	this: FuriousContext,
	requestOptions: IHttpRequestOptions,
	token: string,
): Promise<IDataObject> {
	const response = await this.helpers.httpRequest({
		...requestOptions,
		headers: { ...(requestOptions.headers ?? {}), 'F-Auth-Token': token },
	});
	if (isTokenFailure(response)) {
		throw new NodeApiError(this.getNode(), response as JsonObject, {
			message: 'Furious still rejects the token after re-authentication',
		});
	}
	return (response ?? {}) as IDataObject;
}

export interface FuriousSearchFilter {
	field: string;
	operator: string;
	value: string;
}

export interface FuriousSearchSort {
	field: string;
	direction: 'asc' | 'desc';
}

export interface FuriousSearchParams {
	fields: string[];
	filters?: FuriousSearchFilter[];
	sort?: FuriousSearchSort[];
	limit?: number;
	offset?: number;
}

function escapeQueryValue(value: string): string {
	return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function renderFilterValue(operator: string, value: string): string {
	if (operator === 'null') {
		return value.trim().toLowerCase() === 'false' ? 'false' : 'true';
	}
	if (operator === 'in' || operator === 'nin') {
		const parts = value
			.split(',')
			.map((part) => part.trim())
			.filter((part) => part.length > 0);
		return `[${parts.map(escapeQueryValue).join(',')}]`;
	}
	return escapeQueryValue(value);
}

/**
 * Build a Furious search query string, e.g.
 * `{Clients(filter:{lastname:{eq:"tom"}},limit:25,offset:0,order:[{id:desc}]){id,lastname}}`
 */
export function buildSearchQuery(node: INode, entity: string, params: FuriousSearchParams): string {
	const args: string[] = [];

	if (params.filters !== undefined && params.filters.length > 0) {
		// Multiple conditions on the same field are merged: {id:{gte:"1",le:"9"}}
		const byField = new Map<string, string[]>();
		const seenOperators = new Set<string>();
		for (const filter of params.filters) {
			const operatorKey = `${filter.field}|${filter.operator}`;
			if (seenOperators.has(operatorKey)) {
				// Duplicate keys in the query object would silently drop one condition
				// server-side.
				throw new NodeOperationError(
					node,
					`Two filter conditions use the same field and operator (${filter.field} / ${filter.operator}) - the Furious query language cannot express this`,
				);
			}
			seenOperators.add(operatorKey);
			const rendered = `${filter.operator}:${renderFilterValue(filter.operator, filter.value)}`;
			const existing = byField.get(filter.field);
			if (existing === undefined) {
				byField.set(filter.field, [rendered]);
			} else {
				existing.push(rendered);
			}
		}
		const rendered = [...byField.entries()]
			.map(([field, conditions]) => `${field}:{${conditions.join(',')}}`)
			.join(',');
		args.push(`filter:{${rendered}}`);
	}

	if (params.limit !== undefined) {
		args.push(`limit:${params.limit}`);
	}
	if (params.offset !== undefined && params.offset > 0) {
		args.push(`offset:${params.offset}`);
	}
	if (params.sort !== undefined && params.sort.length > 0) {
		const rendered = params.sort.map((sort) => `{${sort.field}:${sort.direction}}`).join(',');
		args.push(`order:[${rendered}]`);
	}

	const argsPart = args.length > 0 ? `(${args.join(',')})` : '';
	return `{${entity}${argsPart}{${params.fields.join(',')}}}`;
}

export interface FuriousSearchResult {
	items: IDataObject[];
	meta: IDataObject;
}

/**
 * Run one page of a Furious search and unwrap the entity list.
 */
export async function furiousSearch(
	this: FuriousContext,
	path: string,
	entity: string,
	params: FuriousSearchParams,
): Promise<FuriousSearchResult> {
	const query = buildSearchQuery(this.getNode(), entity, params);
	const response = await furiousApiRequest.call(this, 'GET', `/api/v2/${path}/`, undefined, {
		query,
	});

	const errors = response.errors as Array<{ message?: string }> | undefined;
	if (Array.isArray(errors) && errors.length > 0) {
		const message = errors.map((error) => error.message ?? 'Unknown error').join('; ');
		throw new NodeApiError(this.getNode(), response as JsonObject, { message });
	}
	if (response.success === false) {
		throw new NodeApiError(this.getNode(), response as JsonObject, {
			message: 'The Furious search request failed',
		});
	}

	const data = (response.data ?? {}) as IDataObject;
	const items = (data[entity] ?? []) as IDataObject[];
	return { items, meta: (response.meta ?? {}) as IDataObject };
}

/**
 * Fetch items of a Furious search with offset pagination.
 * When `returnAll` is false, stops after `limit` items.
 */
export async function furiousSearchPaginated(
	this: FuriousContext,
	path: string,
	entity: string,
	params: FuriousSearchParams,
	returnAll: boolean,
	limit: number,
): Promise<IDataObject[]> {
	const all: IDataObject[] = [];
	let offset = params.offset ?? 0;

	for (;;) {
		const remaining = returnAll ? FURIOUS_PAGE_SIZE_MAX : limit - all.length;
		const pageSize = Math.min(remaining, FURIOUS_PAGE_SIZE_MAX);
		if (pageSize <= 0) {
			break;
		}
		const { items, meta } = await furiousSearch.call(this, path, entity, {
			...params,
			limit: pageSize,
			offset,
		});
		all.push(...items);
		if (items.length === 0) {
			break;
		}
		// The server may clamp the requested page size - trust its reported
		// effective limit (meta.limit) over the requested one when deciding
		// whether this page was the last one.
		const effectiveLimit = typeof meta.limit === 'number' ? meta.limit : pageSize;
		const total = [meta.totalElementsWithFilters, meta.totalElements, meta.total].find(
			(candidate) => typeof candidate === 'number',
		) as number | undefined;
		if (total !== undefined && offset + items.length >= total) {
			break;
		}
		if (items.length < Math.min(effectiveLimit, pageSize)) {
			break;
		}
		offset += items.length;
	}

	return returnAll ? all : all.slice(0, limit);
}

const WRITE_METHODS: { [action: string]: IHttpRequestMethods } = {
	create: 'POST',
	update: 'PUT',
	delete: 'DELETE',
};

/**
 * Run a create (POST), update (PUT) or delete (DELETE) against a Furious
 * module. Accepts a single data object or an array (multi-batch). Arrays
 * larger than the API batch limit of 10 are chunked into successive requests.
 */
export async function furiousWrite(
	this: IExecuteFunctions,
	action: 'create' | 'update' | 'delete',
	path: string,
	data: IDataObject | IDataObject[],
	itemIndex: number,
): Promise<IDataObject[]> {
	const method = WRITE_METHODS[action];
	const endpoint = `/api/v2/${path}/`;

	if (!Array.isArray(data)) {
		const response = await furiousApiRequest.call(this, method, endpoint, { action, data });
		if (response.success === false || Array.isArray(response.errors)) {
			throw new NodeOperationError(
				this.getNode(),
				`Furious rejected the ${action} request: ${extractFuriousMessage(response)}`,
				{ itemIndex },
			);
		}
		// n8n UX guideline: delete operations return [{ "deleted": true }]
		return action === 'delete' ? [{ deleted: true }] : [response];
	}

	// Multi-batch: each element carries its own success flag in the results.
	// Per-element failures are passed through for the workflow to handle, but
	// a chunk where every element failed is treated as an error.
	const results: IDataObject[] = [];
	for (let start = 0; start < data.length; start += FURIOUS_BATCH_LIMIT) {
		const chunk = data.slice(start, start + FURIOUS_BATCH_LIMIT);
		const response = await furiousApiRequest.call(this, method, endpoint, {
			action,
			data: chunk,
		});
		const elements = Array.isArray(response) ? (response as IDataObject[]) : [response];
		const allFailed = elements.length > 0 && elements.every((element) => element.success === false);
		if (allFailed) {
			throw new NodeOperationError(
				this.getNode(),
				`Furious rejected all ${elements.length} elements of the ${action} batch: ${extractFuriousMessage(elements[0])}`,
				{ itemIndex },
			);
		}
		results.push(...elements);
	}
	return results;
}

/** Best-effort human-readable message out of a Furious error response. */
function extractFuriousMessage(response: IDataObject): string {
	if (typeof response.message === 'string') {
		return response.message;
	}
	if (Array.isArray(response.message)) {
		return response.message.join('; ');
	}
	const errors = response.errors as Array<{ message?: string }> | undefined;
	if (Array.isArray(errors) && errors.length > 0) {
		return errors.map((error) => error.message ?? 'Unknown error').join('; ');
	}
	return JSON.stringify(response);
}

export type FuriousFieldKind = 'string' | 'number' | 'array' | 'date';

/**
 * Coerce a UI value into what the Furious API expects for the field kind.
 * Array-kind fields accept a JSON array (`[{"my_entity":1}]`) or a comma-separated
 * list (`tag1,tag2`). Throws on text that looks like JSON but does not parse.
 */
export function coerceFieldValue(
	node: INode,
	fieldName: string,
	kind: FuriousFieldKind | undefined,
	value: unknown,
	itemIndex?: number,
): unknown {
	if (value === undefined || value === null) {
		return undefined;
	}
	if (kind === 'number') {
		if (typeof value === 'number') {
			return value;
		}
		// Boolean-documented fields are exposed as 0|1 numbers
		if (typeof value === 'boolean') {
			return value ? 1 : 0;
		}
		const text = String(value).trim();
		if (text === '') {
			return undefined;
		}
		if (text === 'true') {
			return 1;
		}
		if (text === 'false') {
			return 0;
		}
		const parsed = Number(text);
		return Number.isNaN(parsed) ? value : parsed;
	}
	if (kind === 'array') {
		if (Array.isArray(value)) {
			return value;
		}
		const text = String(value).trim();
		if (text === '') {
			return undefined;
		}
		if (text.startsWith('[') || text.startsWith('{')) {
			try {
				const parsed = jsonParse<unknown>(text);
				return Array.isArray(parsed) ? parsed : [parsed];
			} catch {
				throw new NodeOperationError(
					node,
					`Invalid value for field "${fieldName}": looks like JSON but could not be parsed (${text.length > 80 ? `${text.slice(0, 80)}…` : text})`,
					{ itemIndex },
				);
			}
		}
		return text
			.split(',')
			.map((part) => part.trim())
			.filter((part) => part.length > 0);
	}
	return value;
}
