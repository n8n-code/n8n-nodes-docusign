import type { INodeProperties } from 'n8n-workflow';

export const eNoteConfigurationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					]
				}
			},
			"options": [
				{
					"name": "E Note Configuration Delete E Note Configuration",
					"value": "E Note Configuration Delete E Note Configuration",
					"action": "Deletes configuration information for the eNote eOriginal integration.",
					"description": "Deletes configuration information for the eNote eOriginal integration.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/enote_configuration"
						}
					}
				},
				{
					"name": "E Note Configuration Get E Note Configuration",
					"value": "E Note Configuration Get E Note Configuration",
					"action": "Returns the configuration information for the eNote eOriginal integration.",
					"description": "Returns the configuration information for the eNote eOriginal integration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/enote_configuration"
						}
					}
				},
				{
					"name": "E Note Configuration Put E Note Configuration",
					"value": "E Note Configuration Put E Note Configuration",
					"action": "Updates configuration information for the eNote eOriginal integration.",
					"description": "Updates configuration information for the eNote eOriginal integration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/enote_configuration"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/settings/enote_configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Delete E Note Configuration"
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
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Delete E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/enote_configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Get E Note Configuration"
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
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Get E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings/enote_configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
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
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "apiKey",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "apiKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "Connect Configured",
			"name": "connectConfigured",
			"type": "string",
			"default": "",
			"description": "When **false,** the user must configure Connect and eOriginal for the integration to work.",
			"routing": {
				"send": {
					"property": "connectConfigured",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "E Note Configured",
			"name": "eNoteConfigured",
			"type": "string",
			"default": "",
			"description": "When **false,** the user must configure eNote for the feature to work.\n\n**Note:** In the account settings, `allowENoteEOriginal` must be set to **true** to make changes to the configuration.",
			"routing": {
				"send": {
					"property": "eNoteConfigured",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "Organization",
			"name": "organization",
			"type": "string",
			"default": "",
			"description": "The name of the organization.",
			"routing": {
				"send": {
					"property": "organization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The user's encrypted password hash.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The user's username.",
			"routing": {
				"send": {
					"property": "userName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"E Note Configurations"
					],
					"operation": [
						"E Note Configuration Put E Note Configuration"
					]
				}
			}
		},
];
