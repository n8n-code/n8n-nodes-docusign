import type { INodeProperties } from 'n8n-workflow';

export const accountSealProvidersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Seal Providers"
					]
				}
			},
			"options": [
				{
					"name": "Account Signature Providers Get Seal Providers",
					"value": "Account Signature Providers Get Seal Providers",
					"action": "Returns available seals for specified account.",
					"description": "Returns available seals for specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/seals"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/seals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Seal Providers"
					],
					"operation": [
						"Account Signature Providers Get Seal Providers"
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
						"Account Seal Providers"
					],
					"operation": [
						"Account Signature Providers Get Seal Providers"
					]
				}
			}
		},
];
