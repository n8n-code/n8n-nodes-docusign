import type { INodeProperties } from 'n8n-workflow';

export const envelopeTemplatesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					]
				}
			},
			"options": [
				{
					"name": "Templates Get Document Templates",
					"value": "Templates Get Document Templates",
					"action": "Gets the templates associated with a document in an existing envelope.",
					"description": "Retrieves the templates associated with a document in the specified envelope.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/documents/{{$parameter[\"documentId\"]}}/templates"
						}
					}
				},
				{
					"name": "Templates Post Document Templates",
					"value": "Templates Post Document Templates",
					"action": "Adds templates to a document in an  envelope.",
					"description": "Adds templates to a document in the specified envelope.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/documents/{{$parameter[\"documentId\"]}}/templates"
						}
					}
				},
				{
					"name": "Templates Delete Document Templates",
					"value": "Templates Delete Document Templates",
					"action": "Deletes a template from a document in an existing envelope.",
					"description": "Deletes the specified template from a document in an existing envelope.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/documents/{{$parameter[\"documentId\"]}}/templates/{{$parameter[\"templateId\"]}}"
						}
					}
				},
				{
					"name": "Templates Get Envelope Templates",
					"value": "Templates Get Envelope Templates",
					"action": "Get List of Templates used in an Envelope",
					"description": "This returns a list of the server-side templates, their name and ID, used in an envelope.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/templates"
						}
					}
				},
				{
					"name": "Templates Post Envelope Templates",
					"value": "Templates Post Envelope Templates",
					"action": "Adds templates to an envelope.",
					"description": "Adds templates to the specified envelope.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/templates"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/documents/{documentId}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "A comma-separated list that limits the results.\nValid values are:\n\n* `applied`\n* `matched`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Document Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/documents/{documentId}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Preserve Template Recipient",
			"name": "preserve_template_recipient",
			"description": "If omitted or set to false (the default),\nenvelope recipients _will be removed_\nif the template being applied\nincludes only  tabs positioned via anchor text for the recipient,\nand none of the documents include the anchor text. \n\nWhen **true,** the recipients _will be preserved_ after the template is applied.\n\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preserve_template_recipient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Document Templates",
			"name": "documentTemplates",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "documentTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Document Templates"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/documents/{documentId}/templates/{templateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Delete Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Delete Document Templates"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Delete Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Delete Document Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Delete Document Templates"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Envelope Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Envelope Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Envelope Templates"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "The possible value is `matching_applied`, which returns template matching information for the template.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Get Envelope Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Envelope Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Envelope Templates"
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
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Envelope Templates"
					]
				}
			}
		},
		{
			"displayName": "Preserve Template Recipient",
			"name": "preserve_template_recipient",
			"description": "If omitted or set to false (the default),\nenvelope recipients _will be removed_\nif the template being applied\nincludes only  tabs positioned via anchor text for the recipient,\nand none of the documents include the anchor text. \n\nWhen **true,** the recipients _will be preserved_ after the template is applied.\n\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preserve_template_recipient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Envelope Templates"
					]
				}
			}
		},
		{
			"displayName": "Document Templates",
			"name": "documentTemplates",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "documentTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Templates"
					],
					"operation": [
						"Templates Post Envelope Templates"
					]
				}
			}
		},
];
