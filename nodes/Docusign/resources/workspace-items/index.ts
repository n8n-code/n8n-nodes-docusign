import type { INodeProperties } from 'n8n-workflow';

export const workspaceItemsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					]
				}
			},
			"options": [
				{
					"name": "Workspace Folder Delete Workspace Items",
					"value": "Workspace Folder Delete Workspace Items",
					"action": "Deletes files or sub-folders from a workspace.",
					"description": "This method deletes one or more files or sub-folders from a workspace folder or root.\n\nNote: To delete items from a workspace, the `status` of the workspace must be `active`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}"
						}
					}
				},
				{
					"name": "Workspace Folder Get Workspace Folder",
					"value": "Workspace Folder Get Workspace Folder",
					"action": "List workspace folder contents",
					"description": "This method returns the contents of a workspace folder, which can include sub-folders and files.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}"
						}
					}
				},
				{
					"name": "Workspace File Post Workspace Files",
					"value": "Workspace File Post Workspace Files",
					"action": "Creates a workspace file.",
					"description": "This method adds a file to a workspace.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}/files"
						}
					}
				},
				{
					"name": "Workspace File Get Workspace File",
					"value": "Workspace File Get Workspace File",
					"action": "Gets a workspace file",
					"description": "This method returns a binary version of a file in a workspace.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}/files/{{$parameter[\"fileId\"]}}"
						}
					}
				},
				{
					"name": "Workspace File Put Workspace File",
					"value": "Workspace File Put Workspace File",
					"action": "Update workspace file or folder metadata",
					"description": "This method updates the metadata for one or more specific files or folders in a workspace.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}/files/{{$parameter[\"fileId\"]}}"
						}
					}
				},
				{
					"name": "Workspace File Pages Get Workspace File Pages",
					"value": "Workspace File Pages Get Workspace File Pages",
					"action": "List File Pages",
					"description": "This method returns a workspace file as rasterized pages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/workspaces/{{$parameter[\"workspaceId\"]}}/folders/{{$parameter[\"folderId\"]}}/files/{{$parameter[\"fileId\"]}}/pages"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Delete Workspace Items"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Delete Workspace Items"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Delete Workspace Items"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Delete Workspace Items"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  {\n    \"callerAuthorization\": {\n      \"errorDetails\": {},\n      \"workspaceUserInformation\": {\n        \"errorDetails\": {}\n      }\n    },\n    \"createdByInformation\": {},\n    \"lastModifiedByInformation\": {},\n    \"thumbnail\": {\n      \"errorDetails\": {}\n    },\n    \"userAuthorization\": {}\n  }\n]",
			"description": "A list of workspace items.",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Delete Workspace Items"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n",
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Include Files",
			"name": "include_files",
			"description": "When **true,** the response includes file information (in addition to folder information). The default is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_files",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Include Sub Folders",
			"name": "include_sub_folders",
			"description": "When **true,** the response includes information about the sub-folders of the current folder. The default is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_sub_folders",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Include Thumbnails",
			"name": "include_thumbnails",
			"description": "When **true,** the response returns thumbnails.  The default is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_thumbnails",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Include User Detail",
			"name": "include_user_detail",
			"description": "When **true,** the response includes extended details about the user. The default is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_user_detail",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "Workspace User ID",
			"name": "workspace_user_id",
			"description": "If set, the response only includes results associated with the `userId` that you specify.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workspace_user_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace Folder Get Workspace Folder"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}/files",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Post Workspace Files"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Post Workspace Files"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Post Workspace Files"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Post Workspace Files"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}/files/{fileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
					]
				}
			}
		},
		{
			"displayName": "File ID",
			"name": "fileId",
			"required": true,
			"description": "The ID of the file.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
					]
				}
			}
		},
		{
			"displayName": "Is Download",
			"name": "is_download",
			"description": "When **true,** the `Content-Disposition` header is set in the response. The value of the header provides the filename of the file. The default is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_download",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
					]
				}
			}
		},
		{
			"displayName": "PDF Version",
			"name": "pdf_version",
			"description": "When **true** the file is returned in PDF format.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pdf_version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Get Workspace File"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}/files/{fileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Put Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Put Workspace File"
					]
				}
			}
		},
		{
			"displayName": "File ID",
			"name": "fileId",
			"required": true,
			"description": "The ID of the file.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Put Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Put Workspace File"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Put Workspace File"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/workspaces/{workspaceId}/folders/{folderId}/files/{fileId}/pages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
		{
			"displayName": "File ID",
			"name": "fileId",
			"required": true,
			"description": "The ID of the file.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n",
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
		{
			"displayName": "Dpi",
			"name": "dpi",
			"description": "The number of dots per inch (DPI) for the resulting images. Valid values are 1-310 DPI. The default value is 94.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dpi",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
		{
			"displayName": "Max Height",
			"name": "max_height",
			"description": "Sets the maximum height of the returned images in pixels.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_height",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
		{
			"displayName": "Max Width",
			"name": "max_width",
			"description": "Sets the maximum width of the returned images in pixels.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "max_width",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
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
						"Workspace Items"
					],
					"operation": [
						"Workspace File Pages Get Workspace File Pages"
					]
				}
			}
		},
];
