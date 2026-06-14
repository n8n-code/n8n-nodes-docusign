import type { INodeProperties } from 'n8n-workflow';

export const templateDocumentResponsiveHtmlPreviewDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					]
				}
			},
			"options": [
				{
					"name": "Responsive HTML Post Template Document Responsive HTML Preview",
					"value": "Responsive HTML Post Template Document Responsive HTML Preview",
					"action": "Creates a preview of the responsive version of a template document.",
					"description": "Creates a preview of the\n[responsive](/docs/esign-rest-api/esign101/concepts/responsive/),\nHTML version of a specific template document. This\nmethod enables you to preview a PDF document\nconversion to responsive HTML across device types\nprior to sending.\n\nThe request body is a `documentHtmlDefinition`\nobject, which holds the responsive signing\nparameters that define how to generate the HTML\nversion of the signing document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/responsive_html_preview"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/responsive_html_preview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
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
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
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
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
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
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Display Anchor Prefix",
			"name": "displayAnchorPrefix",
			"type": "string",
			"default": "",
			"description": "Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.",
			"routing": {
				"send": {
					"property": "displayAnchorPrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Display Anchors",
			"name": "displayAnchors",
			"type": "json",
			"default": "[\n  {\n    \"displaySettings\": {\n      \"collapsibleSettings\": {}\n    }\n  }\n]",
			"description": "An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)",
			"routing": {
				"send": {
					"property": "displayAnchors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Display Order",
			"name": "displayOrder",
			"type": "string",
			"default": "",
			"description": "The position on the page where the display section appears.",
			"routing": {
				"send": {
					"property": "displayOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Display Page Number",
			"name": "displayPageNumber",
			"type": "string",
			"default": "",
			"description": "The number of the page on which the display section appears.",
			"routing": {
				"send": {
					"property": "displayPageNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Document Guid",
			"name": "documentGuid",
			"type": "string",
			"default": "",
			"description": "The GUID of the document.",
			"routing": {
				"send": {
					"property": "documentGuid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"type": "string",
			"default": "",
			"description": "Specifies the document ID number that the tab is placed on. This must refer to an existing Document's ID attribute.",
			"routing": {
				"send": {
					"property": "documentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Header Label",
			"name": "headerLabel",
			"type": "string",
			"default": "",
			"description": "Header text or an HTML tag to place above the responsive HTML block.",
			"routing": {
				"send": {
					"property": "headerLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Max Screen Width",
			"name": "maxScreenWidth",
			"type": "string",
			"default": "",
			"description": "If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n",
			"routing": {
				"send": {
					"property": "maxScreenWidth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Remove Empty Tags",
			"name": "removeEmptyTags",
			"type": "string",
			"default": "",
			"description": "Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).",
			"routing": {
				"send": {
					"property": "removeEmptyTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Show Mobile Optimized Toggle",
			"name": "showMobileOptimizedToggle",
			"type": "string",
			"default": "",
			"description": "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
			"routing": {
				"send": {
					"property": "showMobileOptimizedToggle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: \"<html> ... <body><p>hello world</p></body></html>\"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: \"document\"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Responsive HTML Preview"
					],
					"operation": [
						"Responsive HTML Post Template Document Responsive HTML Preview"
					]
				}
			}
		},
];
