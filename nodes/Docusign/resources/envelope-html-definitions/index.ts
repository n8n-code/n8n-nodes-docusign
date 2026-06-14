import type { INodeProperties } from 'n8n-workflow';

export const envelopeHtmlDefinitionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope HTML Definitions"
					]
				}
			},
			"options": [
				{
					"name": "Responsive HTML Get Envelope HTML Definitions",
					"value": "Responsive HTML Get Envelope HTML Definitions",
					"action": "Gets the Original HTML Definition used to generate the Responsive HTML for the envelope.",
					"description": "Gets the Original HTML Definition used to generate the Responsive HTML for the envelope.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/html_definitions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/html_definitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Envelope HTML Definitions"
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
						"Envelope HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Envelope HTML Definitions"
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
						"Envelope HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Envelope HTML Definitions"
					]
				}
			}
		},
];
