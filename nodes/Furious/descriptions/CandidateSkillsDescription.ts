// This file is generated from scripts/api-spec.json by scripts/generate-descriptions.mjs.
// Source: official Furious API documentation (COMPéTENCES DU CANDIDAT API).
// Do not edit by hand — update the spec and re-run `npm run generate`.
import type { INodeProperties } from 'n8n-workflow';

export const candidateSkillsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: { resource: ['candidateSkills'] },
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a candidate skill',
				action: 'Create a candidate skill',
			},
			{
				name: 'Get Many',
				value: 'search',
				description: 'Retrieve candidate skill items, with optional filters',
				action: 'Get many candidate skill items',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a candidate skill',
				action: 'Update a candidate skill',
			},
		],
		default: 'create',
	},
];

export const candidateSkillsFields: INodeProperties[] = [
	{
		displayName: 'Candidate ID',
		name: 'candidate_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Skill Name',
		name: 'skill_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Rate',
		name: 'rate',
		type: 'number',
		required: true,
		default: 0,
		description: 'Rating (1 to 5)',
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
	},
	{
		displayName: 'Staffing',
		name: 'staffing',
		type: 'number',
		required: true,
		default: 0,
		description: 'Staffing (1: No | 2: No preference | 3: Yes)',
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['create'] },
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
			show: { resource: ['candidateSkills'], operation: ['create'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'CJM',
				name: 'cjm',
				type: 'number',
				default: 0,
				description: 'Average daily cost',
			},
			{
				displayName: 'Skill Category',
				name: 'skill_category',
				type: 'string',
				default: '',
				description: 'Skill categories',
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
			show: { resource: ['candidateSkills'], operation: ['update'] },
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
			show: { resource: ['candidateSkills'], operation: ['update'] },
			hide: { jsonParameters: [true] },
		},
		options: [
			{
				displayName: 'Dissociate',
				name: 'dissociate',
				type: 'number',
				default: 0,
				description: 'Dissociate (0 | 1). Default: 0.',
			},
			{
				displayName: 'Rate',
				name: 'rate',
				type: 'number',
				default: 0,
				description: 'Rating (1 to 5)',
			},
			{
				displayName: 'Staffing',
				name: 'staffing',
				type: 'number',
				default: 0,
				description: 'Staffing (1: No | 2: No preference | 3: Yes)',
			},
		],
	},
	{
		displayName: 'Fields to Return',
		name: 'returnFields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['search'] },
		},
		options: [
			{ name: 'Candidate ID', value: 'candidate_id' },
			{ name: 'CJM', value: 'cjm', description: 'Average daily cost' },
			{ name: 'ID', value: 'id' },
			{ name: 'Rate', value: 'rate', description: 'Line' },
			{ name: 'Skill Category', value: 'skill_category', description: 'Skill categories' },
			{ name: 'Skill ID', value: 'skill_id' },
			{ name: 'Skill Libelle', value: 'skill_libelle', description: 'Skill label' },
			{ name: 'Skill Name', value: 'skill_name' },
			{ name: 'Staffing', value: 'staffing', description: 'Time detail' },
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
			show: { resource: ['candidateSkills'], operation: ['search'] },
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
							{ name: 'Candidate ID', value: 'candidate_id' },
							{ name: 'CJM', value: 'cjm', description: 'Average daily cost' },
							{ name: 'ID', value: 'id' },
							{ name: 'Rate', value: 'rate', description: 'Line' },
							{ name: 'Skill Category', value: 'skill_category', description: 'Skill categories' },
							{ name: 'Skill ID', value: 'skill_id' },
							{ name: 'Skill Libelle', value: 'skill_libelle', description: 'Skill label' },
							{ name: 'Skill Name', value: 'skill_name' },
							{ name: 'Staffing', value: 'staffing', description: 'Time detail' },
						],
						default: 'candidate_id',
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
			show: { resource: ['candidateSkills'], operation: ['search'] },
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
			show: { resource: ['candidateSkills'], operation: ['search'], returnAll: [false] },
		},
	},
	{
		displayName: 'Options',
		name: 'searchOptions',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: {
			show: { resource: ['candidateSkills'], operation: ['search'] },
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
									{ name: 'Candidate ID', value: 'candidate_id' },
									{ name: 'CJM', value: 'cjm' },
									{ name: 'ID', value: 'id' },
									{ name: 'Rate', value: 'rate' },
									{ name: 'Skill Category', value: 'skill_category' },
									{ name: 'Skill ID', value: 'skill_id' },
									{ name: 'Skill Libelle', value: 'skill_libelle' },
									{ name: 'Skill Name', value: 'skill_name' },
									{ name: 'Staffing', value: 'staffing' },
								],
								default: 'candidate_id',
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
