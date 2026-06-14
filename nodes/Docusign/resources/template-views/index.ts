import type { INodeProperties } from 'n8n-workflow';

export const templateViewsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Views"
					]
				}
			},
			"options": [
				{
					"name": "Views Post Template Edit View",
					"value": "Views Post Template Edit View",
					"action": "Gets a URL for a template edit view.",
					"description": "This method returns a URL for starting an edit view of a template that uses the DocuSign Template UI. The URL can only be used once.\n\nTo prevent the user from accessing the sending account, set the `returnUrl` value in the request body.\n\n## Information security notice\n\nIf the `returnUrl` value is not set, this method provides full access to the sending account. If the account has administrative privileges, then this method also provides administrator access.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/views/edit"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/views/edit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Views"
					],
					"operation": [
						"Views Post Template Edit View"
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
						"Template Views"
					],
					"operation": [
						"Views Post Template Edit View"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Views"
					],
					"operation": [
						"Views Post Template Edit View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Views"
					],
					"operation": [
						"Views Post Template Edit View"
					]
				}
			}
		},
];
