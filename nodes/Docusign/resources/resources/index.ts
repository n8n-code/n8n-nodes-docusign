import type { INodeProperties } from 'n8n-workflow';

export const resourcesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Resources"
					]
				}
			},
			"options": [
				{
					"name": "Service Information Get Resource Information",
					"value": "Service Information Get Resource Information",
					"action": "Lists resources for REST version specified",
					"description": "Retrieves the base resources available for the eSignature REST API.\n\nYou do not need an integrator key to view the REST API versions and resources.\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Resources"
					],
					"operation": [
						"Service Information Get Resource Information"
					]
				}
			}
		},
];
