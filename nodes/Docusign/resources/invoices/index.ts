import type { INodeProperties } from 'n8n-workflow';

export const invoicesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					]
				}
			},
			"options": [
				{
					"name": "Billing Invoices Get Billing Invoices",
					"value": "Billing Invoices Get Billing Invoices",
					"action": "Get a List of Billing Invoices",
					"description": "Retrieves a list of invoices for the account. If the from date or to date queries are not specified, the response returns invoices for the last 365 days.\n\nPrivileges required: account administrator ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_invoices"
						}
					}
				},
				{
					"name": "Billing Invoices Get Billing Invoice",
					"value": "Billing Invoices Get Billing Invoice",
					"action": "Retrieves a billing invoice.",
					"description": "Retrieves the specified invoice.\n\n**Note:** If the `pdfAvailable` property in the response is set to *true*, you can download a PDF version of the invoice. To download the PDF, make the call again and change the value of the `Accept` property in the header to `Accept: application/pdf`.\n\nPrivileges required: account administrator\n\nThe response returns a list of charges and information about the charges. Quantities are usually shown as 'unlimited' or an integer. Amounts are shown in the currency set for the account.\n\n**Response**\nThe following table provides a description of the different `chargeName` property values. The information will grow as more chargeable items are added to the system.\n\n| chargeName | Description |\n| --- | --- |\n| id_check | ID Check Charge |\n| in_person_signing | In Person Signing charge |\n| envelopes Included | Sent Envelopes for the account |\n| age_verify | Age verification check |\n| ofac | OFAC Check |\n| id_confirm | ID confirmation check |\n| student_authentication | STAN PIN authentication check |\n| wet_sign_fax | Pages for returning signed documents by fax |\n| attachment_fax | Pages for returning attachments by fax |\n| phone_authentication | Phone authentication charge |\n| powerforms | PowerForm envelopes sent |\n| signer_payments | Payment processing charge |\n| outbound_fax | Send by fax charge |\n| bulk_recipient_envelopes | Bulk Recipient Envelopes sent |\n| sms_authentications | SMS authentication charge |\n| saml_authentications | SAML authentication charge |\n| express_signer_certificate | DocuSign Express Certificate charge |\n| personal_signer_certificate | Personal Signer Certificate charge |\n| safe_certificate | SAFE BioPharma Signer Certificate charge |\n| seats | Included active seats charge |\n| open_trust_certificate | OpenTrust Signer Certificate charge |",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_invoices/{{$parameter[\"invoiceId\"]}}"
						}
					}
				},
				{
					"name": "Billing Invoices Get Billing Invoices Past Due",
					"value": "Billing Invoices Get Billing Invoices Past Due",
					"action": "Get a list of past due invoices.",
					"description": "Returns a list past due invoices for the account and notes if payment can be made through the REST API. \n\nPrivileges Required: account administrator",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_invoices_past_due"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices"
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
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices"
					]
				}
			}
		},
		{
			"displayName": "From Date",
			"name": "from_date",
			"description": "Specifies the date/time of the earliest invoice in the account to retrieve.",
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
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices"
					]
				}
			}
		},
		{
			"displayName": "To Date",
			"name": "to_date",
			"description": "Specifies the date/time of the latest invoice in the account to retrieve.",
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
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_invoices/{invoiceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoice"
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
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoice"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "The ID of the invoice.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoice"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_invoices_past_due",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices Past Due"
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
						"Invoices"
					],
					"operation": [
						"Billing Invoices Get Billing Invoices Past Due"
					]
				}
			}
		},
];
