import type { INodeProperties } from 'n8n-workflow';

export const favoriteTemplatesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					]
				}
			},
			"options": [
				{
					"name": "Favorite Templates Un Favorite Template",
					"value": "Favorite Templates Un Favorite Template",
					"action": "Remove one or more templates from the account favorites.",
					"description": "Remove one or more templates from the account favorites. \n\nYour request should include each template to remove as a separate `favoriteTemplatesContentItem` JSON object, like this:\n```\n{\n    \"favoriteTemplates\": [\n        {\n            \"templateId\": \"6bc0584f-xxxx-xxxx-xxxx-35ab28cc44e1\"\n        },\n        {\n            \"templateId\": \"8ae9b3452-xxxx-xxxx-xxx-ac0de23fa57f\"\n        }\n    ]\n}\n```\n\nThe response includes the IDs of the templates that were successfully removed from your favorites. To get the account's remaining favorite templates, use the [getFavoriteTemplates](/docs/esign-rest-api/reference/accounts/favoritetemplates/getfavoritetemplates/) endpoint.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/favorite_templates"
						}
					}
				},
				{
					"name": "Favorite Templates Get Favorite Templates",
					"value": "Favorite Templates Get Favorite Templates",
					"action": "Retrieves the list of favorite templates for the account.",
					"description": "Retrieves the list of favorite templates for the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/favorite_templates"
						}
					}
				},
				{
					"name": "Favorite Templates Put Favorite Template",
					"value": "Favorite Templates Put Favorite Template",
					"action": "Set one or more templates as account favorites.",
					"description": "Set one or more templates as account favorites.\n\nYour request should include each template as a separate `favoriteTemplatesContentItem` JSON object, like this:\n```\n{\n    \"favoriteTemplates\": [\n        {\n            \"templateId\": \"6bc0584f-xxxx-xxxx-xxxx-35ab28cc44e1\"\n        },\n        {\n            \"templateId\": \"8ae9b3452-xxxx-xxxx-xxx-ac0de23fa57f\"\n        }\n    ]\n}\n```\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/favorite_templates"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/favorite_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Un Favorite Template"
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
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Un Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Error Details",
			"name": "errorDetails",
			"type": "json",
			"default": "{}",
			"description": "This object describes errors that occur. It is only valid for responses and ignored in requests.",
			"routing": {
				"send": {
					"property": "errorDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Un Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Favorite Templates",
			"name": "favoriteTemplates",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The favorite templates acted upon by the call.",
			"routing": {
				"send": {
					"property": "favoriteTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Un Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Templates Updated Count",
			"name": "templatesUpdatedCount",
			"type": "number",
			"default": 0,
			"description": "The number of templates successfully updated by the call. This property is read-only.",
			"routing": {
				"send": {
					"property": "templatesUpdatedCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Un Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/favorite_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Get Favorite Templates"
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
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Get Favorite Templates"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/favorite_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Put Favorite Template"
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
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Put Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Error Details",
			"name": "errorDetails",
			"type": "json",
			"default": "{}",
			"description": "This object describes errors that occur. It is only valid for responses and ignored in requests.",
			"routing": {
				"send": {
					"property": "errorDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Put Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Favorite Templates",
			"name": "favoriteTemplates",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The favorite templates acted upon by the call.",
			"routing": {
				"send": {
					"property": "favoriteTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Put Favorite Template"
					]
				}
			}
		},
		{
			"displayName": "Templates Updated Count",
			"name": "templatesUpdatedCount",
			"type": "number",
			"default": 0,
			"description": "The number of templates successfully updated by the call. This property is read-only.",
			"routing": {
				"send": {
					"property": "templatesUpdatedCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Favorite Templates"
					],
					"operation": [
						"Favorite Templates Put Favorite Template"
					]
				}
			}
		},
];
