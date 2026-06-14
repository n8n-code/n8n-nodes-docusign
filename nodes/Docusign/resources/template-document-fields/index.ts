import type { INodeProperties } from 'n8n-workflow';

export const templateDocumentFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					]
				}
			},
			"options": [
				{
					"name": "Document Fields Delete Template Document Fields",
					"value": "Document Fields Delete Template Document Fields",
					"action": "Deletes custom document fields from an existing template document.",
					"description": "Deletes custom document fields from an existing template document.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/fields"
						}
					}
				},
				{
					"name": "Document Fields Get Template Document Fields",
					"value": "Document Fields Get Template Document Fields",
					"action": "Gets the custom document fields for a an existing template document.",
					"description": "This method retrieves the custom document fields for an existing template document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/fields"
						}
					}
				},
				{
					"name": "Document Fields Post Template Document Fields",
					"value": "Document Fields Post Template Document Fields",
					"action": "Creates custom document fields in an existing template document.",
					"description": "Creates custom document fields in an existing template document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/fields"
						}
					}
				},
				{
					"name": "Document Fields Put Template Document Fields",
					"value": "Document Fields Put Template Document Fields",
					"action": "Updates existing custom document fields in an existing template document.",
					"description": "Updates existing custom document fields in an existing template document.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/fields"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Delete Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Delete Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Delete Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Delete Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "Document Fields",
			"name": "documentFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n",
			"routing": {
				"send": {
					"property": "documentFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Delete Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Get Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Get Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Get Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Get Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Post Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Post Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Post Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Post Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "Document Fields",
			"name": "documentFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n",
			"routing": {
				"send": {
					"property": "documentFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Post Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Put Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Put Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Put Template Document Fields"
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
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Put Template Document Fields"
					]
				}
			}
		},
		{
			"displayName": "Document Fields",
			"name": "documentFields",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n",
			"routing": {
				"send": {
					"property": "documentFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Fields"
					],
					"operation": [
						"Document Fields Put Template Document Fields"
					]
				}
			}
		},
];
