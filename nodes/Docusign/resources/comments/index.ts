import type { INodeProperties } from 'n8n-workflow';

export const commentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Comments"
					]
				}
			},
			"options": [
				{
					"name": "Comments Get Comments Transcript",
					"value": "Comments Get Comments Transcript",
					"action": "Gets a PDF transcript of all of the comments in an envelope.",
					"description": "Retrieves a PDF file containing all of the comments that senders and recipients have added to the documents in an envelope.\n\nThe response body of this method is the PDF file as a byte\nstream.\n\n\n**Note:** Comments are disabled by default. To use the comments feature, an account administrator must enable comments on the account (in the `accountSettingsInformation` object, set the `enableSigningExtensionComments` property to **true**). ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/comments/transcript"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/comments/transcript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Comments"
					],
					"operation": [
						"Comments Get Comments Transcript"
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
						"Comments"
					],
					"operation": [
						"Comments Get Comments Transcript"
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
						"Comments"
					],
					"operation": [
						"Comments Get Comments Transcript"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"description": "(Optional) The encoding to use for the file.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "encoding",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Comments"
					],
					"operation": [
						"Comments Get Comments Transcript"
					]
				}
			}
		},
];
