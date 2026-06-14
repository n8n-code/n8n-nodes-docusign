import type { INodeProperties } from 'n8n-workflow';

export const workspacesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					]
				}
			},
			"options": [
				{
					"name": "Workspace Get Workspaces",
					"value": "Workspace Get Workspaces",
					"action": "List Workspaces",
					"description": "Gets information about the Workspaces that have been created.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces"
						}
					}
				},
				{
					"name": "Workspace Post Workspace",
					"value": "Workspace Post Workspace",
					"action": "Create a Workspace",
					"description": "This method creates a new workspace.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces"
						}
					}
				},
				{
					"name": "Workspace Delete Workspace",
					"value": "Workspace Delete Workspace",
					"action": "Delete Workspace",
					"description": "Deletes an existing workspace (logically).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}"
						}
					}
				},
				{
					"name": "Workspace Get Workspace",
					"value": "Workspace Get Workspace",
					"action": "Get Workspace",
					"description": "Retrieves properties about a workspace given a unique workspaceId. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}"
						}
					}
				},
				{
					"name": "Workspace Put Workspace",
					"value": "Workspace Put Workspace",
					"action": "Update Workspace",
					"description": "Updates information about a specific workspace.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/workspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Get Workspaces"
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
						"Workspaces"
					],
					"operation": [
						"Workspace Get Workspaces"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/workspaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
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
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Billable Account ID",
			"name": "billableAccountId",
			"type": "string",
			"default": "",
			"description": "The ID of the account to bill.",
			"routing": {
				"send": {
					"property": "billableAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Caller Information",
			"name": "callerInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "callerInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the workspace user authorization was created.",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Created By Information",
			"name": "createdByInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "createdByInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "Utc date and time the comment was last updated (can only be done by creator.)",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By Information",
			"name": "lastModifiedByInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "lastModifiedByInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{}",
			"description": "This object provides information about the settings for the workspace.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Base URL",
			"name": "workspaceBaseUrl",
			"type": "string",
			"default": "",
			"description": "The relative URL for accessing the workspace.",
			"routing": {
				"send": {
					"property": "workspaceBaseUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Description",
			"name": "workspaceDescription",
			"type": "string",
			"default": "",
			"description": "Text describing the purpose of the workspace.",
			"routing": {
				"send": {
					"property": "workspaceDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace ID",
			"name": "workspaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the workspace, always populated.",
			"routing": {
				"send": {
					"property": "workspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Name",
			"name": "workspaceName",
			"type": "string",
			"default": "",
			"description": "The name of the workspace.",
			"routing": {
				"send": {
					"property": "workspaceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Uri",
			"name": "workspaceUri",
			"type": "string",
			"default": "",
			"description": "The relative URI for accessing the workspace.",
			"routing": {
				"send": {
					"property": "workspaceUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Post Workspace"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/workspaces/{workspaceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Delete Workspace"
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
						"Workspaces"
					],
					"operation": [
						"Workspace Delete Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace ID",
			"name": "workspaceId",
			"required": true,
			"description": "The ID of the workspace.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Delete Workspace"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/workspaces/{workspaceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Get Workspace"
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
						"Workspaces"
					],
					"operation": [
						"Workspace Get Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace ID",
			"name": "workspaceId",
			"required": true,
			"description": "The ID of the workspace.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Get Workspace"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/workspaces/{workspaceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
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
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace ID",
			"name": "workspaceId",
			"required": true,
			"description": "The ID of the workspace.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Billable Account ID",
			"name": "billableAccountId",
			"type": "string",
			"default": "",
			"description": "The ID of the account to bill.",
			"routing": {
				"send": {
					"property": "billableAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Caller Information",
			"name": "callerInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "callerInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the workspace user authorization was created.",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Created By Information",
			"name": "createdByInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "createdByInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "Utc date and time the comment was last updated (can only be done by creator.)",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By Information",
			"name": "lastModifiedByInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "This object represents the workspace user. This property is only returned in response to user specific GET call. ",
			"routing": {
				"send": {
					"property": "lastModifiedByInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{}",
			"description": "This object provides information about the settings for the workspace.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Base URL",
			"name": "workspaceBaseUrl",
			"type": "string",
			"default": "",
			"description": "The relative URL for accessing the workspace.",
			"routing": {
				"send": {
					"property": "workspaceBaseUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Description",
			"name": "workspaceDescription",
			"type": "string",
			"default": "",
			"description": "Text describing the purpose of the workspace.",
			"routing": {
				"send": {
					"property": "workspaceDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace ID",
			"name": "workspaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the workspace, always populated.",
			"routing": {
				"send": {
					"property": "workspaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Name",
			"name": "workspaceName",
			"type": "string",
			"default": "",
			"description": "The name of the workspace.",
			"routing": {
				"send": {
					"property": "workspaceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
		{
			"displayName": "Workspace Uri",
			"name": "workspaceUri",
			"type": "string",
			"default": "",
			"description": "The relative URI for accessing the workspace.",
			"routing": {
				"send": {
					"property": "workspaceUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspaces"
					],
					"operation": [
						"Workspace Put Workspace"
					]
				}
			}
		},
];
