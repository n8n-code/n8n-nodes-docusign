import type { INodeProperties } from 'n8n-workflow';

export const envelopeAttachmentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					]
				}
			},
			"options": [
				{
					"name": "Attachments Delete Attachments",
					"value": "Attachments Delete Attachments",
					"action": "Deletes one or more attachments from a draft envelope.",
					"description": "Deletes one or more attachments from a draft envelope.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Attachments Get Attachments",
					"value": "Attachments Get Attachments",
					"action": "Returns a list of attachments associated with a specified envelope",
					"description": "Returns a list of attachments associated with a specified envelope.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Attachments Put Attachments",
					"value": "Attachments Put Attachments",
					"action": "Adds one or more attachments to a draft or in-process envelope.",
					"description": "Adds one or more attachments to a draft or in-process envelope.\n\nEnvelope attachments are files that an application can include in an envelope. They are not converted to PDF. Envelope attachments are available only through the API. There is no user interface in the DocuSign web application for them.\n\nFor a list of supported file formats, see [Supported File Formats](https://support.docusign.com/guides/ndse-user-guide-supported-file-formats).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Attachments Get Attachment",
					"value": "Attachments Get Attachment",
					"action": "Retrieves an attachment from an envelope.",
					"description": "Retrieves an attachment from an envelope.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}"
						}
					}
				},
				{
					"name": "Attachments Put Attachment",
					"value": "Attachments Put Attachment",
					"action": "Adds an attachment to a draft or in-process envelope.",
					"description": "Adds an attachment to a draft or in-process envelope.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Delete Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Delete Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Delete Attachments"
					]
				}
			}
		},
		{
			"displayName": "Attachments",
			"name": "attachments",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "An object that contains information about the attachment.",
			"routing": {
				"send": {
					"property": "attachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Delete Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachments"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachments"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachments"
					]
				}
			}
		},
		{
			"displayName": "Attachments",
			"name": "attachments",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "An object that contains information about the attachment.",
			"routing": {
				"send": {
					"property": "attachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/attachments/{attachmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachment"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "The unique identifier for the attachment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachment"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Get Attachment"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/attachments/{attachmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "The unique identifier for the attachment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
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
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Access Control",
			"name": "accessControl",
			"type": "string",
			"default": "",
			"description": "Valid values are `sender` and `senderAndAllRecipients`.",
			"routing": {
				"send": {
					"property": "accessControl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the attachment.",
			"routing": {
				"send": {
					"property": "attachmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment Type",
			"name": "attachmentType",
			"type": "string",
			"default": "",
			"description": "Specifies the type of the attachment for the recipient.",
			"routing": {
				"send": {
					"property": "attachmentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "A Base64-encoded representation of the attachment that is used to upload and download the file. File attachments may be up to 50 MB in size.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"description": "A label for the attachment. Potential values include: \n\n- `guidedForm`: [Guided forms](https://www.docusign.com/products/guided-forms) provide a step-by-step, mobile-ready experience to help signers easily complete long or complex forms.\n- `eventNotifications`: A list of envelope-level event statuses that trigger Connect to send updates to the endpoint specified in the `url` property. \n",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the attachment.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
		{
			"displayName": "Remote URL",
			"name": "remoteUrl",
			"type": "string",
			"default": "",
			"description": "The URL of a previously staged chunked upload. Using a chunked upload enables you to stage a large, chunkable temp file. You then use the `remoteUrl` property to reference the chunked upload as the content in attachment and document-related requests. The `remoteUrl` property cannot be used for downloads.",
			"routing": {
				"send": {
					"property": "remoteUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Attachments"
					],
					"operation": [
						"Attachments Put Attachment"
					]
				}
			}
		},
];
