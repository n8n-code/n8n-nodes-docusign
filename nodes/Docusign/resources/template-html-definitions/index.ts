import type { INodeProperties } from 'n8n-workflow';

export const templateHtmlDefinitionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template HTML Definitions"
					]
				}
			},
			"options": [
				{
					"name": "Responsive HTML Get Template HTML Definitions",
					"value": "Responsive HTML Get Template HTML Definitions",
					"action": "Gets the Original HTML Definition used to generate the Responsive HTML for the template.",
					"description": "Gets the Original HTML Definition used to generate the Responsive HTML for the template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/html_definitions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/html_definitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template HTML Definitions"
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
						"Template HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template HTML Definitions"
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
						"Template HTML Definitions"
					],
					"operation": [
						"Responsive HTML Get Template HTML Definitions"
					]
				}
			}
		},
];
