import type { INodeProperties } from 'n8n-workflow';

export const templateBulkRecipientsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Bulk Recipients"
					]
				}
			},
			"options": [
				{
					"name": "Recipients Delete Template Bulk Recipients File",
					"value": "Recipients Delete Template Bulk Recipients File",
					"action": "Deletes the bulk recipient list on a template.",
					"description": "Deletes the bulk recipient list on a template.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/recipients/{{$parameter[\"recipientId\"]}}/bulk_recipients"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/recipients/{recipientId}/bulk_recipients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Bulk Recipients"
					],
					"operation": [
						"Recipients Delete Template Bulk Recipients File"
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
						"Template Bulk Recipients"
					],
					"operation": [
						"Recipients Delete Template Bulk Recipients File"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipientId",
			"required": true,
			"description": "A local reference that senders use to map recipients to other objects, such as specific document tabs. Within an envelope, each `recipientId` must be unique, but there is no uniqueness requirement across envelopes. For example, many envelopes assign the first recipient a `recipientId` of `1`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Bulk Recipients"
					],
					"operation": [
						"Recipients Delete Template Bulk Recipients File"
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
						"Template Bulk Recipients"
					],
					"operation": [
						"Recipients Delete Template Bulk Recipients File"
					]
				}
			}
		},
];
