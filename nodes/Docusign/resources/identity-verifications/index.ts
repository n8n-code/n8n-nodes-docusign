import type { INodeProperties } from 'n8n-workflow';

export const identityVerificationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Verifications"
					]
				}
			},
			"options": [
				{
					"name": "Account Identity Verification Get Account Identity Verification",
					"value": "Account Identity Verification Get Account Identity Verification",
					"action": "Retrieves the Identity Verification workflows available to an account.",
					"description": "This method returns a list of Identity Verification workflows that are available to an account.\n\n**Note:** To use this method, you must either be an account administrator or a sender.\n\n### Related topics\n\n- [How to require ID Verification (IDV) for a recipient](/docs/esign-rest-api/how-to/id-verification/)\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/identity_verification"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/identity_verification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Verifications"
					],
					"operation": [
						"Account Identity Verification Get Account Identity Verification"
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
						"Identity Verifications"
					],
					"operation": [
						"Account Identity Verification Get Account Identity Verification"
					]
				}
			}
		},
];
