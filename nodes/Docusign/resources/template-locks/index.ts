import type { INodeProperties } from 'n8n-workflow';

export const templateLocksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					]
				}
			},
			"options": [
				{
					"name": "Lock Delete Template Lock",
					"value": "Lock Delete Template Lock",
					"action": "Deletes a template lock.",
					"description": "Deletes the lock from the specified template.\nThe user deleting the lock must be the same user\nwho locked the template.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/).\n\nThis method takes an optional query parameter\nthat lets you specify whether\nchanges made while the template was locked\nare kept or discarded.\n\n\n| Query Parameter | Description                                                                                                                                                                         |\n| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `save_changes`  | When **true** (the default), any changes made while the lock was active are saved. When **false,** any changes made while the template was locked are discarded. |\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Get Template Lock",
					"value": "Lock Get Template Lock",
					"action": "Gets template lock information.",
					"description": "Retrieves general information about a template lock.\n\nThe user requesting the information must be the same user\nwho locked the template.\n\nYou can use this method to recover the lock information,\nincluding the `lockToken`,\nfor a locked template.\nThe `X-DocuSign-Edit` header is included in the response.\n\nSee\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/)\nfor a description of the `X-DocuSign-Edit` header.\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Post Template Lock",
					"value": "Lock Post Template Lock",
					"action": "Locks a template.",
					"description": "This method locks the specified template and sets the time until\nthe lock expires to prevent other users or recipients from\nchanging the template.\n\nThe response to this request includes a `lockToken` parameter\nthat you must use in the `X-DocuSign-Edit` header for\nevery PUT method (typically a method that updates a template)\nwhile the template is locked.\n\n\nIf you do not provide the `lockToken` when accessing\na locked template, you will get the following\nerror:\n\n```\n{\n   \"errorCode\": \"EDIT_LOCK_NOT_LOCK_OWNER\",\n   \"message\": \"The user is not the owner of the lock. The template is locked by another user or in another application\"\n}\n```\n\n\n### The X-DocuSign-Edit header\n\nThe `X-DocuSign-Edit` header looks like this\nand can be specified in either JSON or XML.\n\n**JSON**\n```\n{\n  \"LockToken\": \"token-from-response\",\n  \"LockDurationInSeconds\": \"600\"\n}\n```\n\n**XML**\n```\n<DocuSignEdit>\n  <LockToken>token-from-response</LockToken>\n  <LockDurationInSeconds>600</LockDurationInSeconds>\n</DocuSignEdit>\n```\n\nIn the actual HTTP header, you would remove the linebreaks:\n\n```\nX-DocuSign-Edit: {\"LockToken\": \"token-from-response\", \"LockDurationInSeconds\": \"600\" }\n    or\nX-DocuSign-Edit:<DocuSignEdit><LockToken>token-from-response</LockToken><LockDurationInSeconds>600</LockDurationInSeconds></DocuSignEdit>\n```\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Put Template Lock",
					"value": "Lock Put Template Lock",
					"action": "Updates a template lock.",
					"description": "Updates the lock information for a locked template.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/).\n\n\nUse this method to change the duration\nof the lock (`lockDurationInSeconds`)\nor the `lockedByApp` string.\n\nThe request body is a full `lockRequest` object,\nbut you only need to specify the\nproperties that you are updating. For example:\n\n```\n{\n  \"lockDurationInSeconds\": \"3600\",\n  \"lockedByApp\": \"My Application\"\n}\n```\n\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/lock"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Duration In Seconds",
			"name": "lockDurationInSeconds",
			"type": "string",
			"default": "",
			"description": "The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.",
			"routing": {
				"send": {
					"property": "lockDurationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Type",
			"name": "lockType",
			"type": "string",
			"default": "",
			"description": "The type of lock.  Currently `edit` is the only supported type.",
			"routing": {
				"send": {
					"property": "lockType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Locked By App",
			"name": "lockedByApp",
			"type": "string",
			"default": "",
			"description": "A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.",
			"routing": {
				"send": {
					"property": "lockedByApp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Template Password",
			"name": "templatePassword",
			"type": "string",
			"default": "",
			"description": "The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.",
			"routing": {
				"send": {
					"property": "templatePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Use Scratch Pad",
			"name": "useScratchPad",
			"type": "string",
			"default": "",
			"description": "When **true,** a scratchpad is used to edit information.\n ",
			"routing": {
				"send": {
					"property": "useScratchPad",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Delete Template Lock"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Get Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Get Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Get Template Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Duration In Seconds",
			"name": "lockDurationInSeconds",
			"type": "string",
			"default": "",
			"description": "The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.",
			"routing": {
				"send": {
					"property": "lockDurationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Type",
			"name": "lockType",
			"type": "string",
			"default": "",
			"description": "The type of lock.  Currently `edit` is the only supported type.",
			"routing": {
				"send": {
					"property": "lockType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Locked By App",
			"name": "lockedByApp",
			"type": "string",
			"default": "",
			"description": "A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.",
			"routing": {
				"send": {
					"property": "lockedByApp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Template Password",
			"name": "templatePassword",
			"type": "string",
			"default": "",
			"description": "The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.",
			"routing": {
				"send": {
					"property": "templatePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Use Scratch Pad",
			"name": "useScratchPad",
			"type": "string",
			"default": "",
			"description": "When **true,** a scratchpad is used to edit information.\n ",
			"routing": {
				"send": {
					"property": "useScratchPad",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Post Template Lock"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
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
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Duration In Seconds",
			"name": "lockDurationInSeconds",
			"type": "string",
			"default": "",
			"description": "The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.",
			"routing": {
				"send": {
					"property": "lockDurationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Lock Type",
			"name": "lockType",
			"type": "string",
			"default": "",
			"description": "The type of lock.  Currently `edit` is the only supported type.",
			"routing": {
				"send": {
					"property": "lockType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Locked By App",
			"name": "lockedByApp",
			"type": "string",
			"default": "",
			"description": "A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.",
			"routing": {
				"send": {
					"property": "lockedByApp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Template Password",
			"name": "templatePassword",
			"type": "string",
			"default": "",
			"description": "The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.",
			"routing": {
				"send": {
					"property": "templatePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
		{
			"displayName": "Use Scratch Pad",
			"name": "useScratchPad",
			"type": "string",
			"default": "",
			"description": "When **true,** a scratchpad is used to edit information.\n ",
			"routing": {
				"send": {
					"property": "useScratchPad",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Locks"
					],
					"operation": [
						"Lock Put Template Lock"
					]
				}
			}
		},
];
