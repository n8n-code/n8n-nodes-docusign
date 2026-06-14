import type { INodeProperties } from 'n8n-workflow';

export const notaryJournalsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Journals"
					]
				}
			},
			"options": [
				{
					"name": "Notary Journals Get Notary Journals",
					"value": "Notary Journals Get Notary Journals",
					"action": "Gets notary jurisdictions for a user.",
					"description": "Gets notary jurisdictions for a user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/current_user/notary/journals"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/current_user/notary/journals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Journals"
					],
					"operation": [
						"Notary Journals Get Notary Journals"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Journals"
					],
					"operation": [
						"Notary Journals Get Notary Journals"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Use this parameter to search for specific text.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search_text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Journals"
					],
					"operation": [
						"Notary Journals Get Notary Journals"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "start_position",
			"description": "The position within the total result set from which to start returning values. The value **thumbnail** may be used to return the page image.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Journals"
					],
					"operation": [
						"Notary Journals Get Notary Journals"
					]
				}
			}
		},
];
