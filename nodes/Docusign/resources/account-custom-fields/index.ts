import type { INodeProperties } from 'n8n-workflow';

export const accountCustomFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "Account Custom Fields Get Account Custom Fields",
					"value": "Account Custom Fields Get Account Custom Fields",
					"action": "Gets a list of custom fields.",
					"description": "This method returns a list of the envelope and document custom fields associated with an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Account Custom Fields Post Account Custom Fields",
					"value": "Account Custom Fields Post Account Custom Fields",
					"action": "Creates an account custom field.",
					"description": "This method creates a custom field and makes it available for all new envelopes associated with an account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Account Custom Fields Delete Account Custom Fields",
					"value": "Account Custom Fields Delete Account Custom Fields",
					"action": "Deletes an account custom field.",
					"description": "This method deletes an existing account custom field.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/custom_fields/{{$parameter[\"customFieldId\"]}}"
						}
					}
				},
				{
					"name": "Account Custom Fields Put Account Custom Fields",
					"value": "Account Custom Fields Put Account Custom Fields",
					"action": "Updates an account custom field.",
					"description": "This method updates an existing account custom field.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/custom_fields/{{$parameter[\"customFieldId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Get Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Get Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Apply To Templates",
			"name": "apply_to_templates",
			"description": "(Optional) When **true,** the new custom field is applied to all of the templates on the account.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "apply_to_templates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Type",
			"name": "customFieldType",
			"type": "string",
			"default": "",
			"description": "The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`",
			"routing": {
				"send": {
					"property": "customFieldType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"type": "string",
			"default": "",
			"description": "The ID of the custom field.",
			"routing": {
				"send": {
					"property": "fieldId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Items",
			"name": "listItems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.",
			"routing": {
				"send": {
					"property": "listItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the custom field.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Required",
			"name": "required",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer must complete the custom field.",
			"routing": {
				"send": {
					"property": "required",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Show",
			"name": "show",
			"type": "string",
			"default": "",
			"description": "When **true,** the custom field displays at the top of the Certificate of Completion.",
			"routing": {
				"send": {
					"property": "show",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Post Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/custom_fields/{customFieldId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Delete Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Delete Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Custom Field ID",
			"name": "customFieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Delete Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Apply To Templates",
			"name": "apply_to_templates",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "apply_to_templates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Delete Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/custom_fields/{customFieldId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Custom Field ID",
			"name": "customFieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Apply To Templates",
			"name": "apply_to_templates",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "apply_to_templates",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Type",
			"name": "customFieldType",
			"type": "string",
			"default": "",
			"description": "The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`",
			"routing": {
				"send": {
					"property": "customFieldType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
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
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"type": "string",
			"default": "",
			"description": "The ID of the custom field.",
			"routing": {
				"send": {
					"property": "fieldId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Items",
			"name": "listItems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.",
			"routing": {
				"send": {
					"property": "listItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the custom field.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Required",
			"name": "required",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer must complete the custom field.",
			"routing": {
				"send": {
					"property": "required",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Show",
			"name": "show",
			"type": "string",
			"default": "",
			"description": "When **true,** the custom field displays at the top of the Certificate of Completion.",
			"routing": {
				"send": {
					"property": "show",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Custom Fields"
					],
					"operation": [
						"Account Custom Fields Put Account Custom Fields"
					]
				}
			}
		},
];
