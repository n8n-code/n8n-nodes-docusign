import type { INodeProperties } from 'n8n-workflow';

export const bccEmailArchiveDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					]
				}
			},
			"options": [
				{
					"name": "BCC Email Archive Get BCC Email Archive List",
					"value": "BCC Email Archive Get BCC Email Archive List",
					"action": "Gets the BCC email archive configurations for an account.",
					"description": "This method retrieves all of the BCC email archive configurations associated with an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/bcc_email_archives"
						}
					}
				},
				{
					"name": "BCC Email Archive Post BCC Email Archive",
					"value": "BCC Email Archive Post BCC Email Archive",
					"action": "Creates a BCC email archive configuration.",
					"description": "This method creates a BCC email archive configuration for an account (adds a BCC email address to the account for archiving the emails that DocuSign generates).\n\nThe only property that you must set in the request body is the BCC email address that you want to use.\n\n**Note:** An account can have up to five active and pending email archive addresses combined, but you must use this method to add them to the account one at a time. Each email address is considered a separate BCC email archive configuration.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/bcc_email_archives"
						}
					}
				},
				{
					"name": "BCC Email Archive Delete BCC Email Archive",
					"value": "BCC Email Archive Delete BCC Email Archive",
					"action": "Deletes a BCC email archive configuration.",
					"description": "This method deletes a BCC email archive configuration from an account.\n\nWhen you use this method, the status of the BCC email archive configuration switches to `closed` and the BCC email address is no longer used to archive DocuSign-generated email messages.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/bcc_email_archives/{{$parameter[\"bccEmailArchiveId\"]}}"
						}
					}
				},
				{
					"name": "BCC Email Archive Get BCC Email Archive History List",
					"value": "BCC Email Archive Get BCC Email Archive History List",
					"action": "Gets a BCC email archive configuration and its history.",
					"description": "This method returns a specific BCC email archive configuration for an account, as well as the history of changes to the email address.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/bcc_email_archives/{{$parameter[\"bccEmailArchiveId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/bcc_email_archives",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive List"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive List"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive List"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/settings/bcc_email_archives",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The ID of the account that owns the BCC email archive configuration.",
			"routing": {
				"send": {
					"property": "accountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Bcc Email Archive ID",
			"name": "bccEmailArchiveId",
			"type": "string",
			"default": "",
			"description": "The ID of the BCC email archive configuration.",
			"routing": {
				"send": {
					"property": "bccEmailArchiveId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the BCC email archive configuration was created.",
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Created By",
			"name": "createdBy",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "createdBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The BCC email address to use for archiving DocuSign messages.\n\nExample: customer_bcc@example.com",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Email Notification ID",
			"name": "emailNotificationId",
			"type": "string",
			"default": "",
			"description": "The GUID of the activation email message sent to the BCC email address.",
			"routing": {
				"send": {
					"property": "emailNotificationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Modified",
			"name": "modified",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the BCC email archive configuration was last modified.",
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Modified By",
			"name": "modifiedBy",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "modifiedBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "The status of the BCC email address. Possible values are:\n\n- `activation_sent`: An activation link has been sent to the BCC email address.\n- `active`: The BCC email address is actively used for archiving.\n- `closed`: The BCC email address is no longer used for archiving.",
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "The helper URI for retrieving the BCC email archive.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Post BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/settings/bcc_email_archives/{bccEmailArchiveId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Delete BCC Email Archive"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Delete BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "Bcc Email Archive ID",
			"name": "bccEmailArchiveId",
			"required": true,
			"description": "The ID of the BCC email archive configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Delete BCC Email Archive"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/bcc_email_archives/{bccEmailArchiveId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive History List"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive History List"
					]
				}
			}
		},
		{
			"displayName": "Bcc Email Archive ID",
			"name": "bccEmailArchiveId",
			"required": true,
			"description": "The ID of the BCC email archive configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive History List"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of items to skip.\n",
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive History List"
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
						"BCC Email Archive"
					],
					"operation": [
						"BCC Email Archive Get BCC Email Archive History List"
					]
				}
			}
		},
];
