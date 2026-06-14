import type { INodeProperties } from 'n8n-workflow';

export const envelopeLocksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					]
				}
			},
			"options": [
				{
					"name": "Lock Delete Envelope Lock",
					"value": "Lock Delete Envelope Lock",
					"action": "Deletes an envelope lock.",
					"description": "Deletes the lock from the specified envelope.\nThe user deleting the lock must be the same user\nwho locked the envelope.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/).\n\nThis method takes an optional query parameter\nthat lets you specify whether\nchanges made while the envelope was locked\nare kept or discarded.\n\n\n| Query Parameter | Description                                                                                                                                                                         |\n| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `save_changes`  | When **true** (the default), any changes made while the lock was active are saved. When **false,** any changes made while the envelope was locked are discarded. |\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Get Envelope Lock",
					"value": "Lock Get Envelope Lock",
					"action": "Gets envelope lock information.",
					"description": "Retrieves general information about an envelope lock.\n\nThe user requesting the information must be the same user\nwho locked the envelope.\n\nYou can use this method to recover the lock information,\nincluding the `lockToken`,\nfor a locked envelope.\nThe `X-DocuSign-Edit` header is included in the response.\n\nSee [EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/)\nfor a description of the `X-DocuSign-Edit` header.\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Post Envelope Lock",
					"value": "Lock Post Envelope Lock",
					"action": "Locks an envelope.",
					"description": "This method locks the specified envelope and sets the time until\nthe lock expires to prevent other users or recipients from\nchanging the envelope.\n\nThe response to this request includes a `lockToken` parameter\nthat you must use in the `X-DocuSign-Edit` header for\nevery PUT method (typically a method that updates an envelope)\nwhile the envelope is locked.\n\n\nIf you do not provide the `lockToken` when accessing\na locked envelope, you will get the following\nerror:\n\n```\n{\n   \"errorCode\": \"EDIT_LOCK_NOT_LOCK_OWNER\",\n   \"message\": \"The user is not the owner of the lock. The template is locked by another user or in another application\"\n}\n```\n\n\n### The X-DocuSign-Edit header\n\nThe `X-DocuSign-Edit` header looks like this\nand can be specified in either JSON or XML.\n\n**JSON**\n```\n{\n  \"LockToken\": \"token-from-response\",\n  \"LockDurationInSeconds\": \"600\"\n}\n```\n\n**XML**\n```\n<DocuSignEdit>\n  <LockToken>token-from-response</LockToken>\n  <LockDurationInSeconds>600</LockDurationInSeconds>\n</DocuSignEdit>\n```\n\nIn the actual HTTP header, you would remove the linebreaks:\n\n```\nX-DocuSign-Edit: {\"LockToken\": \"token-from-response\", \"LockDurationInSeconds\": \"600\" }\n    or\nX-DocuSign-Edit:<DocuSignEdit><LockToken>token-from-response</LockToken><LockDurationInSeconds>600</LockDurationInSeconds></DocuSignEdit>\n```\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/lock"
						}
					}
				},
				{
					"name": "Lock Put Envelope Lock",
					"value": "Lock Put Envelope Lock",
					"action": "Updates an envelope lock.",
					"description": "Updates the lock information for a locked envelope.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/).\n\n\nUse this method to change the duration\nof the lock (`lockDurationInSeconds`)\nor the `lockedByApp` string.\n\nThe request body is a full `lockRequest` object,\nbut you only need to specify the\nproperties that you are updating. For example:\n\n```\n{\n  \"lockDurationInSeconds\": \"3600\",\n  \"lockedByApp\": \"My Application\"\n}\n```\n\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/lock"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Delete Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Delete Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Delete Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Get Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Get Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Get Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Post Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/lock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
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
						"Envelope Locks"
					],
					"operation": [
						"Lock Put Envelope Lock"
					]
				}
			}
		},
];
