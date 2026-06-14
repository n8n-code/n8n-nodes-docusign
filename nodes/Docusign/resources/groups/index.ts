import type { INodeProperties } from 'n8n-workflow';

export const groupsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					]
				}
			},
			"options": [
				{
					"name": "Groups Delete Groups",
					"value": "Groups Delete Groups",
					"action": "Deletes an existing user group.",
					"description": "Deletes an existing user group.\n\nWhen you delete a group, you include only the `groupId` in the request body.\n\nExample:\n\n```\n{\n  \"groups\": [\n    {\n      \"groupId\": \"12345\"\n    }\n}\n```\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups"
						}
					}
				},
				{
					"name": "Groups Get Groups",
					"value": "Groups Get Groups",
					"action": "Gets information about groups associated with the account.",
					"description": "Retrieves information about groups associated with the account.\n\n**Note:** To retrieve a group's users, use this endpoint to get the group ID and then call the [listGroupUsers](/docs/esign-rest-api/reference/usergroups/groupusers/list/) endpoint.\n\n ### Related topics\n\n- [How to set a permission profile](/docs/esign-rest-api/how-to/permission-profile-setting/)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups"
						}
					}
				},
				{
					"name": "Groups Post Groups",
					"value": "Groups Post Groups",
					"action": "Creates one or more groups for the account.",
					"description": "Creates one or more groups for the account.\n\nGroups can be used to help manage users by associating users with a group. You can associate a group with a Permission Profile, which sets the user permissions for users in that group without having to set the `userSettings` property for each user. You are not required to set Permission Profiles for a group, but it makes it easier to manage user permissions for a large number of users. You can also use groups with template sharing to limit user access to templates.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups"
						}
					}
				},
				{
					"name": "Groups Put Groups",
					"value": "Groups Put Groups",
					"action": "Updates the group information for a group.",
					"description": "Updates the group name and modifies, or sets, the permission profile for the group.\n\n### Related topics\n\n- [How-To Set Up a Permission Profile](/docs/esign-rest-api/how-to/permission-profile-setting/)",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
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
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "End Position",
			"name": "endPosition",
			"type": "string",
			"default": "",
			"description": "The last index position in the result set. ",
			"routing": {
				"send": {
					"property": "endPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Groups",
			"name": "groups",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"users\": [\n      {\n        \"errorDetails\": {}\n      }\n    ]\n  }\n]",
			"description": "A collection group objects containing information about the groups.",
			"routing": {
				"send": {
					"property": "groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Uri",
			"name": "nextUri",
			"type": "string",
			"default": "",
			"description": "The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ",
			"routing": {
				"send": {
					"property": "nextUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Previous Uri",
			"name": "previousUri",
			"type": "string",
			"default": "",
			"description": "The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ",
			"routing": {
				"send": {
					"property": "previousUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Result Set Size",
			"name": "resultSetSize",
			"type": "string",
			"default": "",
			"description": "The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.",
			"routing": {
				"send": {
					"property": "resultSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "startPosition",
			"type": "string",
			"default": "",
			"description": "The starting index position of the current result set.",
			"routing": {
				"send": {
					"property": "startPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "Total Set Size",
			"name": "totalSetSize",
			"type": "string",
			"default": "",
			"description": "The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.",
			"routing": {
				"send": {
					"property": "totalSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Delete Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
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
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nValid values: `1` to `100`",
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
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Group Type",
			"name": "group_type",
			"description": "The type of group to return. Valid values:\n\n* `AdminGroup`\n* `CustomGroup`\n* `EveryoneGroup`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Include Usercount",
			"name": "include_usercount",
			"description": "When **true,** every group returned in the response includes a `userCount` property that contains the total number of users in the group. The default is **true.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_usercount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Filters the results of a GET request based on the text that you specify.",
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
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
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
						"Groups"
					],
					"operation": [
						"Groups Get Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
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
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "End Position",
			"name": "endPosition",
			"type": "string",
			"default": "",
			"description": "The last index position in the result set. ",
			"routing": {
				"send": {
					"property": "endPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Groups",
			"name": "groups",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"users\": [\n      {\n        \"errorDetails\": {}\n      }\n    ]\n  }\n]",
			"description": "A collection group objects containing information about the groups.",
			"routing": {
				"send": {
					"property": "groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Uri",
			"name": "nextUri",
			"type": "string",
			"default": "",
			"description": "The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ",
			"routing": {
				"send": {
					"property": "nextUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Previous Uri",
			"name": "previousUri",
			"type": "string",
			"default": "",
			"description": "The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ",
			"routing": {
				"send": {
					"property": "previousUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Result Set Size",
			"name": "resultSetSize",
			"type": "string",
			"default": "",
			"description": "The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.",
			"routing": {
				"send": {
					"property": "resultSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "startPosition",
			"type": "string",
			"default": "",
			"description": "The starting index position of the current result set.",
			"routing": {
				"send": {
					"property": "startPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "Total Set Size",
			"name": "totalSetSize",
			"type": "string",
			"default": "",
			"description": "The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.",
			"routing": {
				"send": {
					"property": "totalSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Post Groups"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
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
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "End Position",
			"name": "endPosition",
			"type": "string",
			"default": "",
			"description": "The last index position in the result set. ",
			"routing": {
				"send": {
					"property": "endPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Groups",
			"name": "groups",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"users\": [\n      {\n        \"errorDetails\": {}\n      }\n    ]\n  }\n]",
			"description": "A collection group objects containing information about the groups.",
			"routing": {
				"send": {
					"property": "groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Uri",
			"name": "nextUri",
			"type": "string",
			"default": "",
			"description": "The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ",
			"routing": {
				"send": {
					"property": "nextUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Previous Uri",
			"name": "previousUri",
			"type": "string",
			"default": "",
			"description": "The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ",
			"routing": {
				"send": {
					"property": "previousUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Result Set Size",
			"name": "resultSetSize",
			"type": "string",
			"default": "",
			"description": "The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.",
			"routing": {
				"send": {
					"property": "resultSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "startPosition",
			"type": "string",
			"default": "",
			"description": "The starting index position of the current result set.",
			"routing": {
				"send": {
					"property": "startPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
		{
			"displayName": "Total Set Size",
			"name": "totalSetSize",
			"type": "string",
			"default": "",
			"description": "The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.",
			"routing": {
				"send": {
					"property": "totalSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Groups Put Groups"
					]
				}
			}
		},
];
