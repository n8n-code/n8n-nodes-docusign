import type { INodeProperties } from 'n8n-workflow';

export const envelopePublishDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Publish"
					]
				}
			},
			"options": [
				{
					"name": "Historical Envelope Publish Post Historical Envelope Publish Transaction",
					"value": "Historical Envelope Publish Post Historical Envelope Publish Transaction",
					"action": "Submits a batch of historical envelopes for republish to a webhook.",
					"description": "This endpoint submits a batch of existing envelopes to a webhook of your choice. Set the webhook address with the `urlToPublishTo` request body parameter.\n\nThis endpoint does not call an existing Connect configuration or create a new Connect listener to monitor new activity. It simply uses an ad hoc configuration to submit existing envelopes. You must include all the configuration data in the request body.\n\nThe envelope data will always be transmitted in JSON format. XML, Salesforce, and eOriginal configuration types are not supported.\n\nYour request should match the following format:\n\n```\n{\n    \"envelopes\": [\"4280f274-xxxx-xxxx-xxxx-b218b7eeda08\", \"8373a938-xxxx-xxxx-xxxx-e992a2abae01\"],\n    \"config\": {\n        \"configurationType\":\"custom\",\n        \"name\": \"Test\",\n        \"urlToPublishTo\":\"YOUR-WEBHOOK-URL\",\n        \"allowEnvelopePublish\": \"true\",\n        \"enableLog\": \"true\",\n        \"requiresAcknowledgement\": \"true\",\n        \"IncludeHMAC\": \"true\",\n        \"SignMessageWithX509Cert\": \"true\",\n        \"deliveryMode\": \"SIM\",\n        \"eventData\": {\n            \"version\": \"restv2.1\",\n            \"format\": \"json\",\n            \"includedata\": [\"tabs\",\"payment_tabs\",\"custom_fields\",\"powerform\",\"recipients\",\"folde rs\",\"extensions\",\"attachments\", \"prefill_tabs\", \"documents\"]\n        }\n    }\n}\n```\n\nIf the request succeeds, it returns a 201 (Created) HTTP response code and the response body property `processingStatus` will be set to `processing`. You can then view the status of each historical republish request in the [Bulk Actions Log](https://support.docusign.com/s/document-item?language=en_US&bundleId=pik1583277475390&topicId=nvf1648497452396.html&_LANG=enus).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/envelopes/publish/historical"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/connect/envelopes/publish/historical",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Publish"
					],
					"operation": [
						"Historical Envelope Publish Post Historical Envelope Publish Transaction"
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
						"Envelope Publish"
					],
					"operation": [
						"Historical Envelope Publish Post Historical Envelope Publish Transaction"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "json",
			"default": "{\n  \"envelopeEvents\": [\n    null\n  ],\n  \"eventData\": {\n    \"includeData\": [\n      null\n    ]\n  },\n  \"events\": [\n    null\n  ],\n  \"groupIds\": [\n    null\n  ],\n  \"recipientEvents\": [\n    null\n  ],\n  \"senderSelectableItems\": [\n    null\n  ],\n  \"sfObjects\": [\n    {\n      \"selectFields\": [\n        {}\n      ],\n      \"updateFields\": [\n        {}\n      ]\n    }\n  ],\n  \"userIds\": [\n    null\n  ]\n}",
			"description": "The `connectCustomConfiguration` object describes a Connect configuration for your account.",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Publish"
					],
					"operation": [
						"Historical Envelope Publish Post Historical Envelope Publish Transaction"
					]
				}
			}
		},
		{
			"displayName": "Envelopes",
			"name": "envelopes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of envelope IDs as comma-separated strings. This property is required.\n\nFor example: `[\"4280f274-xxxx-xxxx-xxxx-b218b7eeda08\",\"9586h293-xxxx-xxxx-xxxx-m923b8opre71\",\"2347w948-xxxx-xxxx-xxxx-t096b8krno89\"]`",
			"routing": {
				"send": {
					"property": "envelopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Publish"
					],
					"operation": [
						"Historical Envelope Publish Post Historical Envelope Publish Transaction"
					]
				}
			}
		},
];
