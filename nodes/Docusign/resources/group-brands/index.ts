import type { INodeProperties } from 'n8n-workflow';

export const groupBrandsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					]
				}
			},
			"options": [
				{
					"name": "Brands Delete Group Brands",
					"value": "Brands Delete Group Brands",
					"action": "Deletes brand information from a group.",
					"description": "This method deletes one or more brands from a group.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/brands"
						}
					}
				},
				{
					"name": "Brands Get Group Brands",
					"value": "Brands Get Group Brands",
					"action": "Gets the brand information for a group.",
					"description": "This method returns information about the brands associated with a group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/brands"
						}
					}
				},
				{
					"name": "Brands Put Group Brands",
					"value": "Brands Put Group Brands",
					"action": "Adds an existing brand to a group.",
					"description": "This method adds one or more existing brands to a group based on the `groupId`.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/groups/{{$parameter[\"groupId\"]}}/brands"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/groups/{groupId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Delete Group Brands"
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
						"Group Brands"
					],
					"operation": [
						"Brands Delete Group Brands"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The ID of the group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Delete Group Brands"
					]
				}
			}
		},
		{
			"displayName": "Brands",
			"name": "brands",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of brands.",
			"routing": {
				"send": {
					"property": "brands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Delete Group Brands"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/groups/{groupId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Get Group Brands"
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
						"Group Brands"
					],
					"operation": [
						"Brands Get Group Brands"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The ID of the group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Get Group Brands"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/groups/{groupId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Put Group Brands"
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
						"Group Brands"
					],
					"operation": [
						"Brands Put Group Brands"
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
						"Group Brands"
					],
					"operation": [
						"Brands Put Group Brands"
					]
				}
			}
		},
		{
			"displayName": "Brands",
			"name": "brands",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of brands.",
			"routing": {
				"send": {
					"property": "brands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group Brands"
					],
					"operation": [
						"Brands Put Group Brands"
					]
				}
			}
		},
];
