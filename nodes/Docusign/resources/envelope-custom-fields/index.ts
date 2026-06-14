import type { INodeProperties } from 'n8n-workflow';

export const envelopeCustomFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "Custom Fields Delete Custom Fields",
					"value": "Custom Fields Delete Custom Fields",
					"action": "Deletes envelope custom fields for draft and in-process envelopes.",
					"description": "Deletes envelope custom fields for draft and in-process envelopes.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Get Custom Fields",
					"value": "Custom Fields Get Custom Fields",
					"action": "Gets the custom field information for the specified envelope.",
					"description": "Retrieves the custom field information for the specified envelope. You can use these fields in the envelopes for your account to record information about the envelope, help search for envelopes, and track information. The envelope custom fields are shown in the Envelope Settings section when a user is creating an envelope in the DocuSign member console. The envelope custom fields are not seen by the envelope recipients.\n\nThere are two types of envelope custom fields, text, and list. A text custom field lets the sender enter the value for the field. With a list custom field, the sender selects the value of the field from a pre-made list.\n\n\n### Related topics\n\n- [How to get envelope custom tab values](/docs/esign-rest-api/how-to/get-envelope-custom-tab-values/)\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Post Custom Fields",
					"value": "Custom Fields Post Custom Fields",
					"action": "Creates envelope custom fields for an envelope.",
					"description": "Updates the envelope custom fields for draft and in-process envelopes.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/custom_fields"
						}
					}
				},
				{
					"name": "Custom Fields Put Custom Fields",
					"value": "Custom Fields Put Custom Fields",
					"action": "Updates envelope custom fields in an envelope.",
					"description": "Updates the envelope custom fields in draft and in-process envelopes.\n\nEach custom field used in an envelope must have a unique name.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/custom_fields"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Delete Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Get Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Get Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Get Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Post Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Post Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Post Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Post Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Post Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/custom_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Put Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Put Custom Fields"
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
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Put Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "List Custom Fields",
			"name": "listCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"listItems\": [\n      null\n    ]\n  }\n]",
			"description": "An array of list custom fields.",
			"routing": {
				"send": {
					"property": "listCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Put Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Text Custom Fields",
			"name": "textCustomFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of text custom fields.",
			"routing": {
				"send": {
					"property": "textCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Custom Fields"
					],
					"operation": [
						"Custom Fields Put Custom Fields"
					]
				}
			}
		},
];
