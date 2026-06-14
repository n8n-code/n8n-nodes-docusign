import type { INodeProperties } from 'n8n-workflow';

export const templateCustomFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "Custom Fields Delete Template Custom Fields",
					"value": "Custom Fields Delete Template Custom Fields",
					"action": "Deletes envelope custom fields in a template.",
					"description": "Deletes envelope custom fields in a template.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Get Template Custom Fields",
					"value": "Custom Fields Get Template Custom Fields",
					"action": "Gets the custom document fields from a template.",
					"description": "Retrieves the custom document field information from an existing template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Post Template Custom Fields",
					"value": "Custom Fields Post Template Custom Fields",
					"action": "Creates custom document fields in an existing template document.",
					"description": "Creates custom document fields in an existing template document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Put Template Custom Fields",
					"value": "Custom Fields Put Template Custom Fields",
					"action": "Updates envelope custom fields in a template.",
					"description": "Updates the custom fields in a template.\n\nEach custom field used in a template must have a unique name.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/custom_fields"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Get Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Get Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Get Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Post Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Post Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Post Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Post Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Post Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Put Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Put Template Custom Fields"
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
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Put Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Put Template Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Custom Fields"
					],
					"operation": [
						"Custom Fields Put Template Custom Fields"
					]
				}
			}
		},
];
