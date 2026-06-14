import type { INodeProperties } from 'n8n-workflow';

export const paymentGatewayAccountsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Gateway Accounts"
					]
				}
			},
			"options": [
				{
					"name": "Payment Gateway Accounts Get All Payment Gateway Accounts",
					"value": "Payment Gateway Accounts Get All Payment Gateway Accounts",
					"action": "List payment gateway accounts",
					"description": "This method returns a list of payment gateway accounts and basic information about them.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/payment_gateway_accounts"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/payment_gateway_accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Gateway Accounts"
					],
					"operation": [
						"Payment Gateway Accounts Get All Payment Gateway Accounts"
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
						"Payment Gateway Accounts"
					],
					"operation": [
						"Payment Gateway Accounts Get All Payment Gateway Accounts"
					]
				}
			}
		},
];
