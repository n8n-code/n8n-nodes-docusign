import type { INodeProperties } from 'n8n-workflow';

export const cloudStorageDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					]
				}
			},
			"options": [
				{
					"name": "Cloud Storage Folder Get Cloud Storage Folder All",
					"value": "Cloud Storage Folder Get Cloud Storage Folder All",
					"action": "Retrieves a list of all the items in a specified folder from the specified cloud storage provider.",
					"description": "Retrieves a list of all the items in a specified folder from the specified cloud storage provider. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage/{{$parameter[\"serviceId\"]}}/folders"
						}
					}
				},
				{
					"name": "Cloud Storage Folder Get Cloud Storage Folder",
					"value": "Cloud Storage Folder Get Cloud Storage Folder",
					"action": "Gets a list of items from a cloud storage provider.",
					"description": "Retrieves a list of the user's items from the specified cloud storage provider. \n\nTo limit the scope of the items returned, provide a comma-separated list of folder IDs in the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage/{{$parameter[\"serviceId\"]}}/folders/{{$parameter[\"folderId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/cloud_storage/{serviceId}/folders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"required": true,
			"description": "The ID of the service to access. \n\nValid values are the service name (\"Box\") or the numerical serviceId (\"4136\").",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Cloud Storage Folder Path",
			"name": "cloud_storage_folder_path",
			"description": "A comma separated list of folder IDs included in the request. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cloud_storage_folder_path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nDefault: `25`\n",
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The order in which to sort the results.\n\nValid values are: \n\n\n* `asc`: Ascending order.\n* `desc`: Descending order. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "order_by",
			"description": "The file attribute to use to sort the results.\n\nValid values are: \n\n* `modified`\n* `name`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order_by",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Use this parameter to search for specific text.",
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder All"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/cloud_storage/{serviceId}/folders/{folderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Folder ID",
			"name": "folderId",
			"required": true,
			"description": "The ID of the folder.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"required": true,
			"description": "The ID of the service to access. \n\nValid values are the service name (\"Box\") or the numerical serviceId (\"4136\").",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Cloud Storage Folder Path",
			"name": "cloud_storage_folder_path",
			"description": "The file path to a cloud storage folder.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cloud_storage_folder_path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Cloud Storage Folderid Plain",
			"name": "cloud_storage_folderid_plain",
			"description": "A plain-text folder ID that you can use as an alternative to the existing folder id. This property is mainly used for rooms. Enter multiple folder IDs as a comma-separated list.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cloud_storage_folderid_plain",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nDefault: `25`\n",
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The order in which to sort the results.\n\nValid values are: \n\n\n* `asc`: Ascending order.\n* `desc`: Descending order. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "order_by",
			"description": "The file attribute to use to sort the results.\n\nValid values are: \n\n* `modified`\n* `name`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order_by",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Use this parameter to search for specific text.",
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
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
						"Cloud Storage"
					],
					"operation": [
						"Cloud Storage Folder Get Cloud Storage Folder"
					]
				}
			}
		},
];
