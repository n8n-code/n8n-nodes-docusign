import type { INodeProperties } from 'n8n-workflow';

export const contactsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					]
				}
			},
			"options": [
				{
					"name": "Contacts Delete Contacts",
					"value": "Contacts Delete Contacts",
					"action": "Deletes multiple contacts from an account.",
					"description": "This method deletes multiple contacts associated with an account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/contacts"
						}
					}
				},
				{
					"name": "Contacts Post Contacts",
					"value": "Contacts Post Contacts",
					"action": "Add contacts to a contacts list.",
					"description": "This method adds multiple contacts into a contacts list.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/contacts"
						}
					}
				},
				{
					"name": "Contacts Put Contacts",
					"value": "Contacts Put Contacts",
					"action": "Updates one or more contacts.",
					"description": "This method updates one or more contacts associated with an account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/contacts"
						}
					}
				},
				{
					"name": "Contacts Delete Contact With ID",
					"value": "Contacts Delete Contact With ID",
					"action": "Deletes a contact.",
					"description": "This method deletes a contact associated with an account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/contacts/{{$parameter[\"contactId\"]}}"
						}
					}
				},
				{
					"name": "Contacts Get Contact By ID",
					"value": "Contacts Get Contact By ID",
					"action": "Gets one or more contacts.",
					"description": "This method returns one or more contacts\nassociated with a DocuSign account. You can also\nretrieve contacts from connected [cloud storage][CloudStorage] providers by using the\n`cloud_provider` query parameter. By default,\ncontacts are retrieved from the DocuSign account's\ndefault address book.\n\nTo return a specific contact, use the `contactId`\nquery parameter. To return all contacts associated\nwith an account, omit this parameter.\n\n[CloudStorage]: /docs/esign-rest-api/reference/cloudstorage/",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/contacts/{{$parameter[\"contactId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contacts"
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
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contacts"
					]
				}
			}
		},
		{
			"displayName": "Contact List",
			"name": "contactList",
			"type": "json",
			"default": "[\n  {\n    \"contactPhoneNumbers\": [\n      {}\n    ],\n    \"emails\": [\n      null\n    ],\n    \"errorDetails\": {},\n    \"notaryContactDetails\": {\n      \"jurisdictions\": [\n        {}\n      ]\n    }\n  }\n]",
			"description": "A list of contacts.",
			"routing": {
				"send": {
					"property": "contactList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contacts"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Post Contacts"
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
						"Contacts"
					],
					"operation": [
						"Contacts Post Contacts"
					]
				}
			}
		},
		{
			"displayName": "Contact List",
			"name": "contactList",
			"type": "json",
			"default": "[\n  {\n    \"contactPhoneNumbers\": [\n      {}\n    ],\n    \"emails\": [\n      null\n    ],\n    \"errorDetails\": {},\n    \"notaryContactDetails\": {\n      \"jurisdictions\": [\n        {}\n      ]\n    }\n  }\n]",
			"description": "A list of contacts.",
			"routing": {
				"send": {
					"property": "contactList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Post Contacts"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Put Contacts"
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
						"Contacts"
					],
					"operation": [
						"Contacts Put Contacts"
					]
				}
			}
		},
		{
			"displayName": "Contact List",
			"name": "contactList",
			"type": "json",
			"default": "[\n  {\n    \"contactPhoneNumbers\": [\n      {}\n    ],\n    \"emails\": [\n      null\n    ],\n    \"errorDetails\": {},\n    \"notaryContactDetails\": {\n      \"jurisdictions\": [\n        {}\n      ]\n    }\n  }\n]",
			"description": "A list of contacts.",
			"routing": {
				"send": {
					"property": "contactList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Put Contacts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/contacts/{contactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contact With ID"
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
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contact With ID"
					]
				}
			}
		},
		{
			"displayName": "Contact ID",
			"name": "contactId",
			"required": true,
			"description": "The ID of a contact person in the account's address book.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Delete Contact With ID"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/contacts/{contactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Get Contact By ID"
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
						"Contacts"
					],
					"operation": [
						"Contacts Get Contact By ID"
					]
				}
			}
		},
		{
			"displayName": "Contact ID",
			"name": "contactId",
			"required": true,
			"description": "The ID of a contact person in the account's address book.\n\n**Note:** To return all contacts, omit this parameter. It is not required.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Get Contact By ID"
					]
				}
			}
		},
		{
			"displayName": "Cloud Provider",
			"name": "cloud_provider",
			"description": "(Optional) The cloud provider from which to retrieve the contacts. Valid values are:\n\n- `rooms`\n- `docusignCore` (default)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cloud_provider",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Contacts Get Contact By ID"
					]
				}
			}
		},
];
