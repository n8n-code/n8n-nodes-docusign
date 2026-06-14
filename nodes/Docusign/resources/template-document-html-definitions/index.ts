import type { INodeProperties } from 'n8n-workflow';

export const templateDocumentHtmlDefinitionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document HTML Definitions"
					]
				}
			},
			"options": [
				{
					"name": "Responsive HTML Get Template Document HTML Definitions",
					"value": "Responsive HTML Get Template Document HTML Definitions",
					"action": "Gets the Original HTML Definition used to generate the Responsive HTML for a given document in a template.",
					"description": "Gets the Original HTML Definition used to generate the Responsive HTML for a given document in a template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/html_definitions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/html_definitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template Document HTML Definitions"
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
						"Template Document HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template Document HTML Definitions"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template Document HTML Definitions"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template Document HTML Definitions"
					]
				}
			}
		},
];
