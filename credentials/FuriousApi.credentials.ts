import type {
	IAuthenticateGeneric,
	ICredentialDataDecryptedObject,
	ICredentialTestRequest,
	ICredentialType,
	IHttpRequestHelper,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class FuriousApi implements ICredentialType {
	name = 'furiousApi';

	displayName = 'Furious API';

	documentationUrl = 'https://github.com/BenNotix/n8n-nodes-furious?tab=readme-ov-file#credentials';

	icon: Icon = { light: 'file:../icons/furious.svg', dark: 'file:../icons/furious.dark.svg' };

	properties: INodeProperties[] = [
		{
			displayName: 'Session Token',
			name: 'sessionToken',
			type: 'hidden',
			typeOptions: {
				expirable: true,
				password: true,
			},
			default: '',
		},
		{
			displayName:
				'Use a Furious API user. Its permissions determine which modules the node can read and write. The token is fetched and renewed automatically.',
			name: 'notice',
			type: 'notice',
			default: '',
		},
		{
			displayName: 'Instance URL',
			name: 'baseUrl',
			type: 'string',
			required: true,
			default: '',
			placeholder: 'e.g. https://your-agency.furious-squad.com',
			description: 'Base URL of your Furious instance, without a trailing slash',
		},
		{
			displayName: 'Username',
			name: 'username',
			type: 'string',
			required: true,
			default: '',
			description: 'Username of the Furious API user',
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Password of the Furious API user',
		},
	];

	async preAuthentication(this: IHttpRequestHelper, credentials: ICredentialDataDecryptedObject) {
		let baseUrl = (credentials.baseUrl as string).trim().replace(/\/+$/, '');
		if (baseUrl !== '' && !/^https?:\/\//i.test(baseUrl)) {
			baseUrl = `https://${baseUrl}`;
		}
		const response = (await this.helpers.httpRequest({
			method: 'POST',
			url: `${baseUrl}/api/v2/auth/`,
			headers: { 'Content-Type': 'application/json' },
			body: {
				action: 'auth',
				data: {
					username: credentials.username as string,
					password: credentials.password as string,
				},
			},
			json: true,
		})) as { success?: boolean; token?: string; message?: string | string[] };

		if (response.success === false || !response.token) {
			const message = Array.isArray(response.message)
				? response.message.join(', ')
				: (response.message ?? 'no token returned');
			throw new Error(`Furious authentication failed: ${message}`);
		}
		return { sessionToken: response.token };
	}

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'F-Auth-Token': '={{$credentials.sessionToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL:
				'={{ ($credentials.baseUrl.trim().toLowerCase().startsWith("http") ? $credentials.baseUrl.trim() : "https://" + $credentials.baseUrl.trim()).replace(new RegExp("/+$"), "") }}',
			url: '/api/v2/entity/',
			qs: {
				query: '{Entity(limit:1){id}}',
			},
		},
	};
}
