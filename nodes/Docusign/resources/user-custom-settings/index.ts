import type { INodeProperties } from 'n8n-workflow';

export const userCustomSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					]
				}
			},
			"options": [
				{
					"name": "User Custom Settings Delete Custom Settings",
					"value": "User Custom Settings Delete Custom Settings",
					"action": "Deletes custom user settings for a specified user.",
					"description": "Deletes the specified custom user settings for a single user.\n\nIf the custom user settings you want to delete are grouped, you\nmust include the `X-DocuSign-User-Settings-Key` header\nin the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nIf the `X-DocuSign-User-Settings-Key` header is not included,\nonly the custom user settings that were added without\na group are deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/custom_settings"
						}
					}
				},
				{
					"name": "User Custom Settings Get Custom Settings",
					"value": "User Custom Settings Get Custom Settings",
					"action": "Retrieves the custom user settings for a specified user.",
					"description": "Retrieves a list of custom user settings for a single user.\n\nCustom settings provide a flexible way to store and retrieve\ncustom user information that can be used in your own system.\n\n**Note:** Custom user settings are not the same as user account\nsettings.\n\n\nIf the custom user settings you want to retrieve are grouped, you\nmust include the `X-DocuSign-User-Settings-Key` header\nin the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nIf the `X-DocuSign-User-Settings-Key` header is not included, only the custom\nuser settings that were added without a group are retrieved.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/custom_settings"
						}
					}
				},
				{
					"name": "User Custom Settings Put Custom Settings",
					"value": "User Custom Settings Put Custom Settings",
					"action": "Adds or updates custom user settings for the specified user.",
					"description": "Adds or updates custom user settings for the specified user.\n\n**Note:** Custom user settings are not the same as user account\nsettings.\n\nCustom settings provide a flexible way to store and retrieve\ncustom user information that you can use in your own system.\n\n**Important:** There is a limit on the size for all the custom\nuser settings for a single user. The limit is 4,000 characters,\nwhich includes the XML and JSON structure for the settings.\n\nYou can group custom user settings when adding them. Grouping\nallows you to retrieve settings that are in a specific group,\ninstead of retrieving all the user custom settings.\n\nTo group custom user settings, include the\n`X-DocuSign-User-Settings-Key` header in the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nWhen getting or deleting grouped custom user settings, you must\ninclude the `X-DocuSign-User-Settings-Key` header information.\n\nGrouping custom user settings is not required and if the `X-DocuSign-User-Settings-Key`\nheader information is not included, the custom user settings are\nadded normally and can be retrieved or deleted without including\nthe `X-DocuSign-User-Settings-Key` header.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/custom_settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/custom_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Delete Custom Settings"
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
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Delete Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Delete Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "Custom Settings",
			"name": "customSettings",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The name/value pair information for the user custom setting.",
			"routing": {
				"send": {
					"property": "customSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Delete Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/custom_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Get Custom Settings"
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
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Get Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Get Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/custom_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Put Custom Settings"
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
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Put Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Put Custom Settings"
					]
				}
			}
		},
		{
			"displayName": "Custom Settings",
			"name": "customSettings",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The name/value pair information for the user custom setting.",
			"routing": {
				"send": {
					"property": "customSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Custom Settings"
					],
					"operation": [
						"User Custom Settings Put Custom Settings"
					]
				}
			}
		},
];
