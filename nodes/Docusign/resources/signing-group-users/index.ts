import type { INodeProperties } from 'n8n-workflow';

export const signingGroupUsersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					]
				}
			},
			"options": [
				{
					"name": "Signing Groups Delete Signing Group Users",
					"value": "Signing Groups Delete Signing Group Users",
					"action": "Deletes  one or more members from a signing group.",
					"description": "Deletes  one or more members from the specified signing group. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups/{{$parameter[\"signingGroupId\"]}}/users"
						}
					}
				},
				{
					"name": "Signing Groups Get Signing Group Users",
					"value": "Signing Groups Get Signing Group Users",
					"action": "Gets a list of members in a Signing Group.",
					"description": "Retrieves the list of members in the specified Signing Group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups/{{$parameter[\"signingGroupId\"]}}/users"
						}
					}
				},
				{
					"name": "Signing Groups Put Signing Group Users",
					"value": "Signing Groups Put Signing Group Users",
					"action": "Adds members to a signing group. ",
					"description": "Adds one or more new members to a signing group. A signing group can have a maximum of 50 members. ",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signing_groups/{{$parameter[\"signingGroupId\"]}}/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/signing_groups/{signingGroupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Delete Signing Group Users"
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
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Delete Signing Group Users"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"required": true,
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n\n**Note:** When you send an envelope to a signing group,\nanyone in the group can open it and sign it with their own signature.\nFor this reason, DocuSign recommends that\nyou do not include non-signer recipients\n(such as carbon copy recipients)\nin the same signing group as signer recipients.\nHowever, you could create a second signing group\nfor the non-signer recipients and change t\nhe default action of Needs to Sign to a different value,\nsuch as Receives a Copy.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Delete Signing Group Users"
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
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Delete Signing Group Users"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signing_groups/{signingGroupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Get Signing Group Users"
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
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Get Signing Group Users"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"required": true,
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n\n**Note:** When you send an envelope to a signing group,\nanyone in the group can open it and sign it with their own signature.\nFor this reason, DocuSign recommends that\nyou do not include non-signer recipients\n(such as carbon copy recipients)\nin the same signing group as signer recipients.\nHowever, you could create a second signing group\nfor the non-signer recipients and change t\nhe default action of Needs to Sign to a different value,\nsuch as Receives a Copy.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Get Signing Group Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signing_groups/{signingGroupId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Put Signing Group Users"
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
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Put Signing Group Users"
					]
				}
			}
		},
		{
			"displayName": "Signing Group ID",
			"name": "signingGroupId",
			"required": true,
			"description": "The ID of the [signing group](https://support.docusign.com/en/guides/ndse-user-guide-signing-groups).\n\n**Note:** When you send an envelope to a signing group,\nanyone in the group can open it and sign it with their own signature.\nFor this reason, DocuSign recommends that\nyou do not include non-signer recipients\n(such as carbon copy recipients)\nin the same signing group as signer recipients.\nHowever, you could create a second signing group\nfor the non-signer recipients and change t\nhe default action of Needs to Sign to a different value,\nsuch as Receives a Copy.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Put Signing Group Users"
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
						"Signing Group Users"
					],
					"operation": [
						"Signing Groups Put Signing Group Users"
					]
				}
			}
		},
];
