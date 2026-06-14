import type { INodeProperties } from 'n8n-workflow';

export const signingGroupsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					]
				}
			},
			"options": [
				{
					"name": "Signing Groups Delete Signing Groups",
					"value": "Signing Groups Delete Signing Groups",
					"action": "Deletes one or more signing groups.",
					"description": "Deletes one or more signing groups in the specified account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups"
						}
					}
				},
				{
					"name": "Signing Groups Get Signing Groups",
					"value": "Signing Groups Get Signing Groups",
					"action": "Gets a list of the Signing Groups in an account.",
					"description": "Retrieves a list of all signing groups in the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups"
						}
					}
				},
				{
					"name": "Signing Groups Post Signing Groups",
					"value": "Signing Groups Post Signing Groups",
					"action": "Creates a signing group. ",
					"description": "Creates one or more signing groups. \n\nMultiple signing groups can be created in one call. Only users with account administrator privileges can create signing groups. \n\nAn account can have a maximum of 50 signing groups. Each signing group can have a maximum of 50 group members.\n \nSigning groups can be used by any account user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups"
						}
					}
				},
				{
					"name": "Signing Groups Put Signing Groups",
					"value": "Signing Groups Put Signing Groups",
					"action": "Updates signing group names.",
					"description": "Updates the name of one or more existing signing groups. ",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups"
						}
					}
				},
				{
					"name": "Signing Groups Get Signing Group",
					"value": "Signing Groups Get Signing Group",
					"action": "Gets information about a signing group. ",
					"description": "Retrieves information, including group member information, for the specified signing group. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups/{{$parameter[\"signingGroupId\"]}}"
						}
					}
				},
				{
					"name": "Signing Groups Put Signing Group",
					"value": "Signing Groups Put Signing Group",
					"action": "Updates a signing group. ",
					"description": "Updates signing group name and member information. You can also add new members to the signing group. A signing group can have a maximum of 50 members. ",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups/{{$parameter[\"signingGroupId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/signing_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Delete Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Delete Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Delete Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signing_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "Group Type",
			"name": "group_type",
			"description": "Filters by the type of signing group. Valid values:\n* `sharedSigningGroup`\n* `privateSigningGroup`\n* `systemSigningGroup`",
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "Include Users",
			"name": "include_users",
			"description": "When **true,** the response includes the signing group members. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_users",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/signing_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Post Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Post Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Post Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signing_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Groups"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signing_groups/{signingGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Group"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"required": true,
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Get Signing Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signing_groups/{signingGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"required": true,
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the signing group was created. This property is read-only.",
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Created By",
			"name": "createdBy",
			"type": "string",
			"default": "",
			"description": "The name of the user who created the signing group. This property is read-only.",
			"routing": {
				"send": {
					"property": "createdBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Group Email",
			"name": "groupEmail",
			"type": "string",
			"default": "",
			"description": "The email address for the signing group. You can use a group email address to email all of the group members at the same time.",
			"routing": {
				"send": {
					"property": "groupEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "groupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "groupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Group Type",
			"name": "groupType",
			"type": "string",
			"default": "",
			"description": "The type of the group. The only valid value for this request is `sharedSigningGroup`.",
			"routing": {
				"send": {
					"property": "groupType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Modified",
			"name": "modified",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the signing group was last modified. This property is read-only.",
			"routing": {
				"send": {
					"property": "modified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Modified By",
			"name": "modifiedBy",
			"type": "string",
			"default": "",
			"description": "The user ID (GUID) of the user who last modified this user record. This property is read-only.",
			"routing": {
				"send": {
					"property": "modifiedBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"type": "string",
			"default": "",
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n",
			"routing": {
				"send": {
					"property": "signingGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "User management information.",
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
						"Signing Groups"
					],
					"operation": [
						"Signing Groups Put Signing Group"
					]
				}
			}
		},
];
