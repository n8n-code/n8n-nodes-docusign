import type { INodeProperties } from 'n8n-workflow';

export const servicesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					]
				}
			},
			"options": [
				{
					"name": "Service Information Get Service Information",
					"value": "Service Information Get Service Information",
					"action": "Retrieves the available REST API versions.",
					"description": "Retrieves the available REST API versions.\n\nDocuSign Production system: https://www.docusign.net/restapi/service_information\nDocuSign Demo system: https://demo.docusign.net/restapi/service_information\n\nYou do not need an integration key to view the REST API versions and resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/service_information"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /service_information",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					],
					"operation": [
						"Service Information Get Service Information"
					]
				}
			}
		},
];
