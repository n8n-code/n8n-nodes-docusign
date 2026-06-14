import type { INodeProperties } from 'n8n-workflow';

export const connectConfigurationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					]
				}
			},
			"options": [
				{
					"name": "Connect Get Connect Configs",
					"value": "Connect Get Connect Configs",
					"action": "Get Connect configuration information.",
					"description": "Retrieves all the DocuSign Custom Connect definitions for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect"
						}
					}
				},
				{
					"name": "Connect Post Connect Configuration",
					"value": "Connect Post Connect Configuration",
					"action": "Creates a Connect configuration.",
					"description": "Creates a custom Connect configuration for the specified account.\n\nConnect is a webhook service that provides updates when certain events occur in your eSignature workflows. You can use this endpoint to create:\n* Account-level Connect configurations to listen for events related to any envelopes sent by one or more account users\n* Recipient Connect configurations that are triggered when one or more of your account users receive an envelope\n\nTo set an account-level configuration, set `configurationType` to **custom.**\nTo set a Recipient Connect configuration, set `configurationType` to **customrecipient.**\n\nIf you want to listen for events on only one envelope, use the [eventNotification](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_eventnotification) object instead.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Data models\n\nThere are four possible data models for your Connect configuration. Consider:\n* Do you want the data in JSON or XML?\n* Do you want events sent individually (SIM) or in aggregate?\n\nDocuSign recommends using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/).\n\n<ds-column>\n\n<ds-step open=\"false\" hideIcon=\"true\">\n<h3>JSON SIM (Recommended)</h3>\n<div>\n\nSet `deliveryMode` to **SIM** and `eventData.version` to **restv2.1.** Use the `events` property to set the event statuses that will trigger your configuration.\n\nThe following sample request shows how to create an envelope-level configuration using JSON SIM:\n```\n{\n  \"configurationType\": \"custom\",\n  \"urlToPublishTo\": \"YOUR-WEBHOOK-URL\",\n  \"allUsers\": \"true\",\n  \"name\": \"jsonSimTest\",\n  \"deliveryMode\": \"SIM\",\n  \"allowEnvelopePublish\": \"true\",\n  \"enableLog\": \"true\",\n  \"eventData\": {\n      \"version\": \"restv2.1\"\n  },\n  \"events\": [\n      \"envelope-sent\",\n      \"envelope-delivered\",\n      \"envelope-completed\"\n  ]\n}\n```\n\nThe following sample request shows how to create a Recipient Connect configuration using JSON SIM:\n```\n{\n  \"configurationType\": \"customrecipient\",\n  \"urlToPublishTo\": \"YOUR-WEBHOOK-URL\",\n  \"allUsers\": \"true\",\n  \"name\": \"jsonSimTest\",\n  \"deliveryMode\": \"SIM\",\n  \"allowEnvelopePublish\": \"true\",\n  \"enableLog\": \"true\",\n  \"eventData\": {\n      \"version\": \"restv2.1\"\n  },\n  \"events\": [\n      \"recipient-sent\",\n      \"recipient-completed\"\n  ]\n}\n```\n\n</div></ds-step>\n\n<ds-step open=\"false\" hideIcon=\"true\">\n<h3>JSON Aggregate</h3>\n<div>\n\nSet `deliveryMode` to **aggregate** and `eventData.version` to **restv2.1.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n\n<ds-step open=\"false\" hideIcon=\"true\">\n<h3>XML Aggregate</h3>\n<div>\n\nSet `deliveryMode` to **aggregate.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n\n<ds-step open=\"false\" hideIcon=\"true\">\n<h3>XML SIM (Legacy apps only)</h3>\n<div>\n\n**Note:** This model [will be deprecated](https://www.docusign.com/blog/developers/docusign-connect-xml-sim-messaging-format-deprecated). \n\nSet `deliveryMode` to **SIM.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n</ds-column>\n\n## Troubleshooting\n\nIf your configuration is not working, check the following.\n\n* Connect must be enabled for your account to use this function.\n* If you are using `envelopeEvents` or `recipientEvents`, make sure that the event values are sentence case, not lowercase.\n* Make sure you have either set `allUsers` to **true** or set `userIds` to a non-empty array of IDs.\n* By default, this endpoint creates a disabled configuration. To enable the configuration immediately, set the body parameter `allowEnvelopePublish` to **true.** You can also enable the configuration in the UI.\n* To check if events are being emitted, set `enableLog` to **true** to view event logs in the Connect console.\n\n## Related topics\n\n* For more information about Connect, see the [DocuSign Connect guide](/platform/webhooks/connect/).\n* Use the MyAPICalls sample app to see an [example of this endpoint](https://myapicalls.sampleapps.docusign.com/scenario/6) using the JSON SIM model.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect"
						}
					}
				},
				{
					"name": "Connect Put Connect Configuration",
					"value": "Connect Put Connect Configuration",
					"action": "Updates a specified Connect configuration.",
					"description": "Updates the specified DocuSign Connect configuration in your account. To enable the configuration, set the `allowEnvelopePublish` property to **true.**\n\nAfter any updates, test your configuration to make sure it works as expected.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect"
						}
					}
				},
				{
					"name": "Connect O Auth Config Delete Connect O Auth Config",
					"value": "Connect O Auth Config Delete Connect O Auth Config",
					"action": "Delete the Connect OAuth configuration.",
					"description": "Deletes the Connect OAuth configuration for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/oauth"
						}
					}
				},
				{
					"name": "Connect O Auth Config Get Connect O Auth Config",
					"value": "Connect O Auth Config Get Connect O Auth Config",
					"action": "Retrieves the Connect OAuth information for the account.",
					"description": "Gets the Connect OAuth configuration for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/oauth"
						}
					}
				},
				{
					"name": "Connect O Auth Config Post Connect O Auth Config",
					"value": "Connect O Auth Config Post Connect O Auth Config",
					"action": "Set up Connect OAuth for the specified account.",
					"description": "Sets up Connect OAuth for the specified account using an authorization server of your choice. To use this endpoint, get the client ID and client secret from your authorization server.\n\nWhen you call this endpoint, DocuSign requests an access token from your authorization server. DocuSign will use that token in the Authorization HTTP header of your account's Connect messages. Finally, your listener will be responsible for validating the token by calling the authorization server.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/oauth"
						}
					}
				},
				{
					"name": "Connect O Auth Config Put Connect O Auth Config",
					"value": "Connect O Auth Config Put Connect O Auth Config",
					"action": "Updates the existing Connect OAuth configuration for the account.\n",
					"description": "Updates the existing Connect OAuth configuration for the account.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/oauth"
						}
					}
				},
				{
					"name": "Connect Delete Connect Config",
					"value": "Connect Delete Connect Config",
					"action": "Deletes the specified Connect configuration.",
					"description": "Deletes the specified DocuSign Connect configuration.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/{{$parameter[\"connectId\"]}}"
						}
					}
				},
				{
					"name": "Connect Get Connect Config",
					"value": "Connect Get Connect Config",
					"action": "Gets the details about a Connect configuration.",
					"description": "Retrieves the information for the specified DocuSign Connect configuration.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/{{$parameter[\"connectId\"]}}"
						}
					}
				},
				{
					"name": "Connect Get Connect All Users",
					"value": "Connect Get Connect All Users",
					"action": "Returns all users from the configured Connect service.",
					"description": "Returns all users from the configured Connect service.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/{{$parameter[\"connectId\"]}}/all/users"
						}
					}
				},
				{
					"name": "Connect Get Connect Users",
					"value": "Connect Get Connect Users",
					"action": "Returns users from the configured Connect service.",
					"description": "Returns users from the configured Connect service.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/{{$parameter[\"connectId\"]}}/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Configs"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Configs"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "All Users",
			"name": "allUsers",
			"type": "string",
			"default": "",
			"description": "When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.",
			"routing": {
				"send": {
					"property": "allUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "All Users Except",
			"name": "allUsersExcept",
			"type": "string",
			"default": "",
			"description": "This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**",
			"routing": {
				"send": {
					"property": "allUsersExcept",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Publish",
			"name": "allowEnvelopePublish",
			"type": "string",
			"default": "",
			"description": "Set this value to **true** to enable the webhook. The default property is **false.**",
			"routing": {
				"send": {
					"property": "allowEnvelopePublish",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Allow Salesforce Publish",
			"name": "allowSalesforcePublish",
			"type": "string",
			"default": "",
			"description": "When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**",
			"routing": {
				"send": {
					"property": "allowSalesforcePublish",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Configuration Type",
			"name": "configurationType",
			"type": "string",
			"default": "",
			"description": "The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "configurationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"type": "string",
			"default": "",
			"description": "The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "connectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Delivery Mode",
			"name": "deliveryMode",
			"type": "string",
			"default": "",
			"description": "The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`",
			"routing": {
				"send": {
					"property": "deliveryMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Disabled By",
			"name": "disabledBy",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "disabledBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Enable Log",
			"name": "enableLog",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.",
			"routing": {
				"send": {
					"property": "enableLog",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Envelope Events",
			"name": "envelopeEvents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.",
			"routing": {
				"send": {
					"property": "envelopeEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Event Data",
			"name": "eventData",
			"type": "json",
			"default": "{\n  \"includeData\": [\n    null\n  ]\n}",
			"description": "This object lets you choose the data format of your Connect response.",
			"routing": {
				"send": {
					"property": "eventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Events",
			"name": "events",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n",
			"routing": {
				"send": {
					"property": "events",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "External Folder ID",
			"name": "externalFolderId",
			"type": "string",
			"default": "",
			"description": "The ID of an external folder.",
			"routing": {
				"send": {
					"property": "externalFolderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "External Folder Label",
			"name": "externalFolderLabel",
			"type": "string",
			"default": "",
			"description": "The label for an external folder.",
			"routing": {
				"send": {
					"property": "externalFolderLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Group Ids",
			"name": "groupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "groupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Cert Soap Header",
			"name": "includeCertSoapHeader",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeCertSoapHeader",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Certificate Of Completion",
			"name": "includeCertificateOfCompletion",
			"type": "string",
			"default": "",
			"description": "When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ",
			"routing": {
				"send": {
					"property": "includeCertificateOfCompletion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Document Fields",
			"name": "includeDocumentFields",
			"type": "string",
			"default": "",
			"description": "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
			"routing": {
				"send": {
					"property": "includeDocumentFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Documents",
			"name": "includeDocuments",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "includeDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Envelope Void Reason",
			"name": "includeEnvelopeVoidReason",
			"type": "string",
			"default": "",
			"description": "When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ",
			"routing": {
				"send": {
					"property": "includeEnvelopeVoidReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include HMAC",
			"name": "includeHMAC",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeHMAC",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include O Auth",
			"name": "includeOAuth",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeOAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Sender Accountas Custom Field",
			"name": "includeSenderAccountasCustomField",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect will include the sender account as Custom Field in the data.",
			"routing": {
				"send": {
					"property": "includeSenderAccountasCustomField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Time Zone Information",
			"name": "includeTimeZoneInformation",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect will include the envelope time zone information.",
			"routing": {
				"send": {
					"property": "includeTimeZoneInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Integrator Managed",
			"name": "integratorManaged",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "integratorManaged",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the Connect configuration.\n\nThis property is required.",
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Recipient Events",
			"name": "recipientEvents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.",
			"routing": {
				"send": {
					"property": "recipientEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Require Mutual TLS",
			"name": "requireMutualTls",
			"type": "string",
			"default": "",
			"description": "When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.",
			"routing": {
				"send": {
					"property": "requireMutualTls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Requires Acknowledgement",
			"name": "requiresAcknowledgement",
			"type": "string",
			"default": "",
			"description": "When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n",
			"routing": {
				"send": {
					"property": "requiresAcknowledgement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce API Version",
			"name": "salesforceApiVersion",
			"type": "string",
			"default": "",
			"description": "The version of the Salesforce API that you are using.",
			"routing": {
				"send": {
					"property": "salesforceApiVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Authcode",
			"name": "salesforceAuthcode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "salesforceAuthcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Call Back URL",
			"name": "salesforceCallBackUrl",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "salesforceCallBackUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Documents As Content Files",
			"name": "salesforceDocumentsAsContentFiles",
			"type": "string",
			"default": "",
			"description": "When **true,** DocuSign can use documents in your Salesforce account for sending and signing.",
			"routing": {
				"send": {
					"property": "salesforceDocumentsAsContentFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sender Override",
			"name": "senderOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "senderOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sender Selectable Items",
			"name": "senderSelectableItems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "This property sets the items that are available for selection when adding or editing Connect objects. ",
			"routing": {
				"send": {
					"property": "senderSelectableItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sf Objects",
			"name": "sfObjects",
			"type": "json",
			"default": "[\n  {\n    \"selectFields\": [\n      {}\n    ],\n    \"updateFields\": [\n      {}\n    ]\n  }\n]",
			"description": "An array of Salesforce objects.",
			"routing": {
				"send": {
					"property": "sfObjects",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sign Message With X 509 Certificate",
			"name": "signMessageWithX509Certificate",
			"type": "string",
			"default": "",
			"description": "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
			"routing": {
				"send": {
					"property": "signMessageWithX509Certificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Soap Namespace",
			"name": "soapNamespace",
			"type": "string",
			"default": "",
			"description": "The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.",
			"routing": {
				"send": {
					"property": "soapNamespace",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "URL To Publish To",
			"name": "urlToPublishTo",
			"type": "string",
			"default": "",
			"description": "The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.",
			"routing": {
				"send": {
					"property": "urlToPublishTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Use Soap Interface",
			"name": "useSoapInterface",
			"type": "string",
			"default": "",
			"description": "When **true,** the notifications are sent to your endpoint as SOAP requests. ",
			"routing": {
				"send": {
					"property": "useSoapInterface",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "User Ids",
			"name": "userIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.",
			"routing": {
				"send": {
					"property": "userIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The name of the user.",
			"routing": {
				"send": {
					"property": "userName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Post Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "All Users",
			"name": "allUsers",
			"type": "string",
			"default": "",
			"description": "When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.",
			"routing": {
				"send": {
					"property": "allUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "All Users Except",
			"name": "allUsersExcept",
			"type": "string",
			"default": "",
			"description": "This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**",
			"routing": {
				"send": {
					"property": "allUsersExcept",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Publish",
			"name": "allowEnvelopePublish",
			"type": "string",
			"default": "",
			"description": "Set this value to **true** to enable the webhook. The default property is **false.**",
			"routing": {
				"send": {
					"property": "allowEnvelopePublish",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Allow Salesforce Publish",
			"name": "allowSalesforcePublish",
			"type": "string",
			"default": "",
			"description": "When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**",
			"routing": {
				"send": {
					"property": "allowSalesforcePublish",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Configuration Type",
			"name": "configurationType",
			"type": "string",
			"default": "",
			"description": "The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "configurationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"type": "string",
			"default": "",
			"description": "The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "connectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Delivery Mode",
			"name": "deliveryMode",
			"type": "string",
			"default": "",
			"description": "The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`",
			"routing": {
				"send": {
					"property": "deliveryMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Disabled By",
			"name": "disabledBy",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "disabledBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Enable Log",
			"name": "enableLog",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.",
			"routing": {
				"send": {
					"property": "enableLog",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Envelope Events",
			"name": "envelopeEvents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.",
			"routing": {
				"send": {
					"property": "envelopeEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Event Data",
			"name": "eventData",
			"type": "json",
			"default": "{\n  \"includeData\": [\n    null\n  ]\n}",
			"description": "This object lets you choose the data format of your Connect response.",
			"routing": {
				"send": {
					"property": "eventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Events",
			"name": "events",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n",
			"routing": {
				"send": {
					"property": "events",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "External Folder ID",
			"name": "externalFolderId",
			"type": "string",
			"default": "",
			"description": "The ID of an external folder.",
			"routing": {
				"send": {
					"property": "externalFolderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "External Folder Label",
			"name": "externalFolderLabel",
			"type": "string",
			"default": "",
			"description": "The label for an external folder.",
			"routing": {
				"send": {
					"property": "externalFolderLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Group Ids",
			"name": "groupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "groupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Cert Soap Header",
			"name": "includeCertSoapHeader",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeCertSoapHeader",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Certificate Of Completion",
			"name": "includeCertificateOfCompletion",
			"type": "string",
			"default": "",
			"description": "When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ",
			"routing": {
				"send": {
					"property": "includeCertificateOfCompletion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Document Fields",
			"name": "includeDocumentFields",
			"type": "string",
			"default": "",
			"description": "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
			"routing": {
				"send": {
					"property": "includeDocumentFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Documents",
			"name": "includeDocuments",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "includeDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Envelope Void Reason",
			"name": "includeEnvelopeVoidReason",
			"type": "string",
			"default": "",
			"description": "When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ",
			"routing": {
				"send": {
					"property": "includeEnvelopeVoidReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include HMAC",
			"name": "includeHMAC",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeHMAC",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include O Auth",
			"name": "includeOAuth",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "includeOAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Sender Accountas Custom Field",
			"name": "includeSenderAccountasCustomField",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect will include the sender account as Custom Field in the data.",
			"routing": {
				"send": {
					"property": "includeSenderAccountasCustomField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Include Time Zone Information",
			"name": "includeTimeZoneInformation",
			"type": "string",
			"default": "",
			"description": "When **true,** Connect will include the envelope time zone information.",
			"routing": {
				"send": {
					"property": "includeTimeZoneInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Integrator Managed",
			"name": "integratorManaged",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "integratorManaged",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the Connect configuration.\n\nThis property is required.",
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Recipient Events",
			"name": "recipientEvents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.",
			"routing": {
				"send": {
					"property": "recipientEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Require Mutual TLS",
			"name": "requireMutualTls",
			"type": "string",
			"default": "",
			"description": "When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.",
			"routing": {
				"send": {
					"property": "requireMutualTls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Requires Acknowledgement",
			"name": "requiresAcknowledgement",
			"type": "string",
			"default": "",
			"description": "When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n",
			"routing": {
				"send": {
					"property": "requiresAcknowledgement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce API Version",
			"name": "salesforceApiVersion",
			"type": "string",
			"default": "",
			"description": "The version of the Salesforce API that you are using.",
			"routing": {
				"send": {
					"property": "salesforceApiVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Authcode",
			"name": "salesforceAuthcode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "salesforceAuthcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Call Back URL",
			"name": "salesforceCallBackUrl",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "salesforceCallBackUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Salesforce Documents As Content Files",
			"name": "salesforceDocumentsAsContentFiles",
			"type": "string",
			"default": "",
			"description": "When **true,** DocuSign can use documents in your Salesforce account for sending and signing.",
			"routing": {
				"send": {
					"property": "salesforceDocumentsAsContentFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sender Override",
			"name": "senderOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "senderOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sender Selectable Items",
			"name": "senderSelectableItems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "This property sets the items that are available for selection when adding or editing Connect objects. ",
			"routing": {
				"send": {
					"property": "senderSelectableItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sf Objects",
			"name": "sfObjects",
			"type": "json",
			"default": "[\n  {\n    \"selectFields\": [\n      {}\n    ],\n    \"updateFields\": [\n      {}\n    ]\n  }\n]",
			"description": "An array of Salesforce objects.",
			"routing": {
				"send": {
					"property": "sfObjects",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Sign Message With X 509 Certificate",
			"name": "signMessageWithX509Certificate",
			"type": "string",
			"default": "",
			"description": "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
			"routing": {
				"send": {
					"property": "signMessageWithX509Certificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Soap Namespace",
			"name": "soapNamespace",
			"type": "string",
			"default": "",
			"description": "The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.",
			"routing": {
				"send": {
					"property": "soapNamespace",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "URL To Publish To",
			"name": "urlToPublishTo",
			"type": "string",
			"default": "",
			"description": "The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.",
			"routing": {
				"send": {
					"property": "urlToPublishTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "Use Soap Interface",
			"name": "useSoapInterface",
			"type": "string",
			"default": "",
			"description": "When **true,** the notifications are sent to your endpoint as SOAP requests. ",
			"routing": {
				"send": {
					"property": "useSoapInterface",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "User Ids",
			"name": "userIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.",
			"routing": {
				"send": {
					"property": "userIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The name of the user.",
			"routing": {
				"send": {
					"property": "userName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Put Connect Configuration"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/connect/oauth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Delete Connect O Auth Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Delete Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/oauth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Get Connect O Auth Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Get Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/connect/oauth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Authorization Server URL",
			"name": "authorizationServerUrl",
			"type": "string",
			"default": "",
			"description": "The token URL for your authorization server or OAuth service.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "authorizationServerUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "clientId",
			"type": "string",
			"default": "",
			"description": "The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "clientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Client Secret",
			"name": "clientSecret",
			"type": "string",
			"default": "",
			"description": "The secret value provided by your authorization server.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "clientSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Custom Parameters",
			"name": "customParameters",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "customParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"type": "string",
			"default": "",
			"description": "The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`",
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Post Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/connect/oauth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Authorization Server URL",
			"name": "authorizationServerUrl",
			"type": "string",
			"default": "",
			"description": "The token URL for your authorization server or OAuth service.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "authorizationServerUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "clientId",
			"type": "string",
			"default": "",
			"description": "The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "clientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Client Secret",
			"name": "clientSecret",
			"type": "string",
			"default": "",
			"description": "The secret value provided by your authorization server.\n\nThis property is required.",
			"routing": {
				"send": {
					"property": "clientSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Custom Parameters",
			"name": "customParameters",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "customParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"type": "string",
			"default": "",
			"description": "The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`",
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect O Auth Config Put Connect O Auth Config"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/connect/{connectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Delete Connect Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Delete Connect Config"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"required": true,
			"description": "The ID of the custom Connect configuration being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Delete Connect Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/{connectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Config"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Config"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"required": true,
			"description": "The ID of the custom Connect configuration being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/{connectId}/all/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"required": true,
			"description": "The ID of the custom Connect configuration being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Domain Users Only",
			"name": "domain_users_only",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domain_users_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Email Substring",
			"name": "email_substring",
			"description": "Filters returned user records by full email address or a substring of email address.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "start_position",
			"description": "The position within the total result set from which to start returning values. The value **thumbnail** may be used to return the page image.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "The status of the item.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "User Name Substring",
			"name": "user_name_substring",
			"description": "Filters results based on a full or partial user name.\n\n**Note:** When you enter a partial user name, you do not use a wildcard character.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect All Users"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/{connectId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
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
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "Connect ID",
			"name": "connectId",
			"required": true,
			"description": "The ID of the custom Connect configuration being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "Email Substring",
			"name": "email_substring",
			"description": "Filters returned user records by full email address or a substring of email address.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "List Included Users",
			"name": "list_included_users",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "list_included_users",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "start_position",
			"description": "The zero-based index of the\nresult from which to start returning results.\n\nUse with `count` to limit the number\nof results.\n\nThe default value is `0`.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filters the results by user status.\nYou can specify a comma-separated\nlist of the following statuses:\n\n* ActivationRequired \n* ActivationSent \n* Active\n* Closed \n* Disabled\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
		{
			"displayName": "User Name Substring",
			"name": "user_name_substring",
			"description": "Filters results based on a full or partial user name.\n\n**Note:** When you enter a partial user name, you do not use a wildcard character.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Configurations"
					],
					"operation": [
						"Connect Get Connect Users"
					]
				}
			}
		},
];
