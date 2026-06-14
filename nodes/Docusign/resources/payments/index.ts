import type { INodeProperties } from 'n8n-workflow';

export const paymentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					]
				}
			},
			"options": [
				{
					"name": "Billing Payments Get Payment List",
					"value": "Billing Payments Get Payment List",
					"action": "Gets payment information for one or more payments.",
					"description": "Retrieves a list containing information about one or more payments. If the from date or to date queries are not used, the response returns payment information for the last 365 days. \n\nPrivileges required: account administrator ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_payments"
						}
					}
				},
				{
					"name": "Billing Payments Post Payment",
					"value": "Billing Payments Post Payment",
					"action": "Posts a payment to a past due invoice.",
					"description": "Posts a payment to a past due invoice.\n\nThis method can only be used if the `paymentAllowed` value for a past due invoice is true. This can be determined calling [Billing::listInvoicesPastDue](/docs/esign-rest-api/reference/billing/invoices/listpastdue/).\n\nThe response returns information for a single payment\nif a payment ID was used in the endpoint, or a list of payments.\nIf the from date or to date queries or payment ID are not used,\nthe response returns payment information for the last 365 days.\n\nIf the request was for a single payment ID, the `nextUri` and `previousUri` properties are not returned.\n\nPrivileges required: account administrator\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_payments"
						}
					}
				},
				{
					"name": "Billing Payments Get Payment",
					"value": "Billing Payments Get Payment",
					"action": "Gets billing payment information for a specific payment.",
					"description": "Retrieves the information for a specified payment. \n\nPrivileges required: account administrator ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_payments/{{$parameter[\"paymentId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment List"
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
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment List"
					]
				}
			}
		},
		{
			"displayName": "From Date",
			"name": "from_date",
			"description": "Specifies the date/time of the earliest payment in the account to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment List"
					]
				}
			}
		},
		{
			"displayName": "To Date",
			"name": "to_date",
			"description": "Specifies the date/time of the latest payment in the account to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/billing_payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Post Payment"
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
						"Payments"
					],
					"operation": [
						"Billing Payments Post Payment"
					]
				}
			}
		},
		{
			"displayName": "Payment Amount",
			"name": "paymentAmount",
			"type": "string",
			"default": "",
			"description": "The payment amount for the past due invoices. This value must match the pastDueBalance value retrieved using Get Past Due Invoices.",
			"routing": {
				"send": {
					"property": "paymentAmount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Post Payment"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_payments/{paymentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment"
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
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment"
					]
				}
			}
		},
		{
			"displayName": "Payment ID",
			"name": "paymentId",
			"required": true,
			"description": "The ID of the payment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments"
					],
					"operation": [
						"Billing Payments Get Payment"
					]
				}
			}
		},
];
