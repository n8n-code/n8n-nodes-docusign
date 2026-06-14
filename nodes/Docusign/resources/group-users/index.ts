import type { INodeProperties } from 'n8n-workflow';

export const groupUsersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					]
				}
			},
			"options": [
				{
					"name": "Groups Delete Group Users",
					"value": "Groups Delete Group Users",
					"action": "Deletes one or more users from a group",
					"description": "Deletes one or more users from a group. This request takes a `userInfoList` that contains the users that you want to delete.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/users"
						}
					}
				},
				{
					"name": "Groups Get Group Users",
					"value": "Groups Get Group Users",
					"action": "Gets a list of users in a group.",
					"description": "Retrieves a list of users in a group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/users"
						}
					}
				},
				{
					"name": "Groups Put Group Users",
					"value": "Groups Put Group Users",
					"action": "Adds one or more users to an existing group.",
					"description": "Adds one or more existing DocuSign users to an existing group.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/groups/{groupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Delete Group Users"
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
						"Group Users"
					],
					"operation": [
						"Groups Delete Group Users"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The ID of the group being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Delete Group Users"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of `userInfo` objects containing information about the users in the group.",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Delete Group Users"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/groups/{groupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Get Group Users"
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
						"Group Users"
					],
					"operation": [
						"Groups Get Group Users"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The ID of the group being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Get Group Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nValid values: `1` to `100`\n",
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
						"Group Users"
					],
					"operation": [
						"Groups Get Group Users"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "start_position",
			"description": "The zero-based index of the\nresult from which to start returning results.\n\nUse with `count` to limit the number\nof results.\n\nThe default value is `0`.\n",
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
						"Group Users"
					],
					"operation": [
						"Groups Get Group Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/groups/{groupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Put Group Users"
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
						"Group Users"
					],
					"operation": [
						"Groups Put Group Users"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The ID of the group being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Put Group Users"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of `userInfo` objects containing information about the users in the group.",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group Users"
					],
					"operation": [
						"Groups Put Group Users"
					]
				}
			}
		},
];
