import type { INodeProperties } from 'n8n-workflow';

export const accountSignatureProvidersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signature Providers"
					]
				}
			},
			"options": [
				{
					"name": "Account Signature Providers Get Signature Providers",
					"value": "Account Signature Providers Get Signature Providers",
					"action": "Gets the available signature providers for an account.",
					"description": "Returns a list of signature providers that the specified account can use.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatureProviders"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signatureProviders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signature Providers"
					],
					"operation": [
						"Account Signature Providers Get Signature Providers"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "The external account number (int) or account ID GUID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signature Providers"
					],
					"operation": [
						"Account Signature Providers Get Signature Providers"
					]
				}
			}
		},
];
