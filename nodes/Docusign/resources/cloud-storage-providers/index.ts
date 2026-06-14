import type { INodeProperties } from 'n8n-workflow';

export const cloudStorageProvidersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					]
				}
			},
			"options": [
				{
					"name": "Cloud Storage Delete Cloud Storage Providers",
					"value": "Cloud Storage Delete Cloud Storage Providers",
					"action": "Deletes the user authentication information for one or more cloud storage providers.",
					"description": "Deletes the user authentication information for one or more cloud storage providers. The next time the user tries to access the cloud storage provider, they must pass normal authentication.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage"
						}
					}
				},
				{
					"name": "Cloud Storage Get Cloud Storage Providers",
					"value": "Cloud Storage Get Cloud Storage Providers",
					"action": "Get the Cloud Storage Provider configuration for the specified user.",
					"description": "Retrieves the list of cloud storage providers enabled for the account and the configuration information for the user.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage"
						}
					}
				},
				{
					"name": "Cloud Storage Post Cloud Storage",
					"value": "Cloud Storage Post Cloud Storage",
					"action": "Configures the redirect URL information  for one or more cloud storage providers for the specified user.",
					"description": "Configures the redirect URL information  for one or more cloud storage providers for the specified user. The redirect URL is added to the authentication URL to complete the return route.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage"
						}
					}
				},
				{
					"name": "Cloud Storage Delete Cloud Storage",
					"value": "Cloud Storage Delete Cloud Storage",
					"action": "Deletes the user authentication information for the specified cloud storage provider.",
					"description": "Deletes the user authentication information for the specified cloud storage provider. The next time the user tries to access the cloud storage provider, they must pass normal authentication for this cloud storage provider.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage/{{$parameter[\"serviceId\"]}}"
						}
					}
				},
				{
					"name": "Cloud Storage Get Cloud Storage",
					"value": "Cloud Storage Get Cloud Storage",
					"action": "Gets the specified Cloud Storage Provider configuration for the User.",
					"description": "Retrieves the list of cloud storage providers enabled for the account and the configuration information for the user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/cloud_storage/{{$parameter[\"serviceId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/cloud_storage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage Providers"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage Providers"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage Providers"
					]
				}
			}
		},
		{
			"displayName": "Storage Providers",
			"name": "storageProviders",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An Array containing the storage providers associated with the user.",
			"routing": {
				"send": {
					"property": "storageProviders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage Providers"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/cloud_storage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage Providers"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage Providers"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage Providers"
					]
				}
			}
		},
		{
			"displayName": "Redirect URL",
			"name": "redirectUrl",
			"description": " The URL the user is redirected to after the cloud storage provider authenticates the user. Using this will append the redirectUrl to the authenticationUrl.\n\nThe redirectUrl is restricted to URLs in the docusign.com or docusign.net domains.\n ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirectUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage Providers"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/users/{userId}/cloud_storage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Post Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Post Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Post Cloud Storage"
					]
				}
			}
		},
		{
			"displayName": "Storage Providers",
			"name": "storageProviders",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An Array containing the storage providers associated with the user.",
			"routing": {
				"send": {
					"property": "storageProviders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Post Cloud Storage"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/cloud_storage/{serviceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Delete Cloud Storage"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/cloud_storage/{serviceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage"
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
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage"
					]
				}
			}
		},
		{
			"displayName": "Redirect URL",
			"name": "redirectUrl",
			"description": " The URL the user is redirected to after the cloud storage provider authenticates the user. Using this will append the redirectUrl to the authenticationUrl.\n\nThe redirectUrl is restricted to URLs in the docusign.com or docusign.net domains.\n ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirectUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cloud Storage Providers"
					],
					"operation": [
						"Cloud Storage Get Cloud Storage"
					]
				}
			}
		},
];
