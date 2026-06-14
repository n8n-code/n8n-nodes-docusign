import type { INodeProperties } from 'n8n-workflow';

export const envelopeDocumentVisibilityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					]
				}
			},
			"options": [
				{
					"name": "Recipients Put Recipients Document Visibility",
					"value": "Recipients Put Recipients Document Visibility",
					"action": "Updates document visibility for recipients",
					"description": "This method updates document visibility for one or more recipients based on the `recipientId` and `visible` values that you include in the request body.\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/recipients/document_visibility"
						}
					}
				},
				{
					"name": "Recipients Get Recipient Document Visibility",
					"value": "Recipients Get Recipient Document Visibility",
					"action": "Returns document visibility for a recipient",
					"description": "This method returns information about document visibility for a recipient.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/recipients/{{$parameter[\"recipientId\"]}}/document_visibility"
						}
					}
				},
				{
					"name": "Recipients Put Recipient Document Visibility",
					"value": "Recipients Put Recipient Document Visibility",
					"action": "Updates document visibility for a recipient",
					"description": "This method updates document visibility for a recipient.\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/recipients/{{$parameter[\"recipientId\"]}}/document_visibility"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/recipients/document_visibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipients Document Visibility"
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
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipients Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipients Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Document Visibility",
			"name": "documentVisibility",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of `documentVisibility` objects that specifies which documents are visible to which recipients.",
			"routing": {
				"send": {
					"property": "documentVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipients Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/recipients/{recipientId}/document_visibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Get Recipient Document Visibility"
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
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Get Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Get Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipientId",
			"required": true,
			"description": "A local reference that senders use to map recipients to other objects, such as specific document tabs. Within an envelope, each `recipientId` must be unique, but there is no uniqueness requirement across envelopes. For example, many envelopes assign the first recipient a `recipientId` of `1`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Get Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/recipients/{recipientId}/document_visibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipient Document Visibility"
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
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipientId",
			"required": true,
			"description": "A local reference that senders use to map recipients to other objects, such as specific document tabs. Within an envelope, each `recipientId` must be unique, but there is no uniqueness requirement across envelopes. For example, many envelopes assign the first recipient a `recipientId` of `1`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipient Document Visibility"
					]
				}
			}
		},
		{
			"displayName": "Document Visibility",
			"name": "documentVisibility",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of `documentVisibility` objects that specifies which documents are visible to which recipients.",
			"routing": {
				"send": {
					"property": "documentVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Document Visibility"
					],
					"operation": [
						"Recipients Put Recipient Document Visibility"
					]
				}
			}
		},
];
