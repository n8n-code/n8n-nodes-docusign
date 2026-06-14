import type { INodeProperties } from 'n8n-workflow';

export const tabsBlobDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tabs Blob"
					]
				}
			},
			"options": [
				{
					"name": "Tabs Blob Get Tabs Blob",
					"value": "Tabs Blob Get Tabs Blob",
					"action": "Reserved for DocuSign.",
					"description": "This endpoint has been deprecated.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/tabs_blob"
						}
					}
				},
				{
					"name": "Tabs Blob Put Tabs Blob",
					"value": "Tabs Blob Put Tabs Blob",
					"action": "Reserved for DocuSign.",
					"description": "This endpoint has been deprecated.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/tabs_blob"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/tabs_blob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Get Tabs Blob"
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
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Get Tabs Blob"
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
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Get Tabs Blob"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/tabs_blob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Put Tabs Blob"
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
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Put Tabs Blob"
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
						"Tabs Blob"
					],
					"operation": [
						"Tabs Blob Put Tabs Blob"
					]
				}
			}
		},
];
