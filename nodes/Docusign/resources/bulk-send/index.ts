import type { INodeProperties } from 'n8n-workflow';

export const bulkSendDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					]
				}
			},
			"options": [
				{
					"name": "Bulk Send v2 Batch Get Bulk Send Batches",
					"value": "Bulk Send v2 Batch Get Bulk Send Batches",
					"action": "Returns a list of bulk send batch summaries. ",
					"description": "Returns a summary of bulk send batches.\n\nUse the `batch_ids` query parameter to narrow the list of batches.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_batch"
						}
					}
				},
				{
					"name": "Bulk Send v2 Batch Get Bulk Send Batch Status",
					"value": "Bulk Send v2 Batch Get Bulk Send Batch Status",
					"action": "Gets the status of a specific bulk send batch.",
					"description": "Gets the general status of a specific bulk send batch such as:\n\n- number of successes\n- number pending\n- number of errors\n\nThe `bulkErrors` property of the response object contains more information about the errors.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_batch/{{$parameter[\"bulkSendBatchId\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 Batch Put Bulk Send Batch Status",
					"value": "Bulk Send v2 Batch Put Bulk Send Batch Status",
					"action": "Updates the name of a bulk send batch.",
					"description": "Updates the name of a bulk send batch.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_batch/{{$parameter[\"bulkSendBatchId\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes",
					"value": "Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes",
					"action": "Gets envelopes from a specific bulk send batch.",
					"description": "This method returns a list of envelopes in a specified bulk batch. Use the query parameters to filter and sort the envelopes by different attributes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_batch/{{$parameter[\"bulkSendBatchId\"]}}/envelopes"
						}
					}
				},
				{
					"name": "Bulk Send v2 Batch Put Bulk Send Batch Action",
					"value": "Bulk Send v2 Batch Put Bulk Send Batch Action",
					"action": "Applies a bulk action to all envelopes from a specified bulk send.",
					"description": "Use this endpoint to resend, correct, or void all envelopes from a specified bulk send.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_batch/{{$parameter[\"bulkSendBatchId\"]}}/{{$parameter[\"bulkAction\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 CRUD Get Bulk Send Lists",
					"value": "Bulk Send v2 CRUD Get Bulk Send Lists",
					"action": "Gets bulk send lists.",
					"description": "This method returns a list of bulk send lists belonging to the current user, as well as basic information about each list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists"
						}
					}
				},
				{
					"name": "Bulk Send v2 CRUD Post Bulk Send List",
					"value": "Bulk Send v2 CRUD Post Bulk Send List",
					"action": "Creates a bulk send list.",
					"description": "This method creates a bulk send list that you can use to send an envelope to up to 1,000 recipients at once.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n\n### Errors\n\n| Error code                                              | Description                                                                                                                                                                                                                                                                              |\n| :------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| BULK_SEND_MAX_COPIES_EXCEEDED                           | A bulk sending list cannot specify more than XXX copies in the mailing list. Call the settings API endpoint to find the maximum number of copies in a batch allowed for your account. In almost all cases, the default limit is 1000.                                                    |\n| BULK_SEND_RECIPIENT_IDS_MUST_BE_UNIQUE                  | No two recipientIds can be same within a bulkCopy. Same restriction as a regular envelope applies. Specify unique recipient IDs for each recipient within a bulkCopy (model for envelope in mailing list).                                                                               |\n| BULK_SEND_RECIPIENT_ID_REQUIRED                         | If no RoleName is present, recipientID is required in mailing list's bulkCopy. Add a roleName (that coalesces with template/envelope) or a recipientID.                                                                                                                                  |\n| BULK_SEND_RECIPIENT_NAME_REQUIRED                       | Recipient {0} has no name. Specify a name for the recipient.                                                                                                                                                                                                                             |\n| BULK_SEND_EMAIL_ADDRESS_REQUIRED_FOR_EMAIL_RECIPIENT    | Recipient {0} is an email recipient with no email address. Specify an email for the email recipient.                                                                                                                                                                                     |\n| BULK_SEND_FAX_NUMBER_REQUIRED_FOR_FAX_RECIPIENT         | Recipient {0} is a fax recipient with no fax number. Specify a fax number for the fax recipient.                                                                                                                                                                                         |\n| BULK_SEND_FAX_NUMBER_NOT_VALID                          | Recipient {0} specifies fax number {1}, which is not valid. Specify a valid fax number for the fax recipient.                                                                                                                                                                            |\n| BULK_SEND_EMAIL_ADDRESS_NOT_VALID                       | Recipient {0} specifies email address {1}, which is not a valid email address.  Specify a valid email address for the recipient.                                                                                                                                                         |\n| BULK_SEND_PHONE_NUMBER_REQURED_FOR_SMS_AUTH             | Recipient {0} specifies SMS auth, but no number was provided. Specify a phone number for the SMS auth recipient.                                                                                                                                                                         |\n| BULK_SEND_PHONE_NUMBER_INVALID_FOR_SMS_AUTH             | Recipient {0} specifies phone number {1} for SMS auth, which is not valid. Specify a valid phone number for the SMS auth recipient.                                                                                                                                                      |\n| BULK_SEND_ROLE_NAMES_MUST_BE_UNIQUE                     | Recipient role names cannot be duplicated; role {duplicateRecipientRole} appears multiple times. Use unique roleNames for recipients.                                                                                                                                                    |\n| BULK_SEND_CANNOT_USE_BOTH_ROLE_AND_ID_ON_SAME_RECIPIENT | Recipients cannot have both ID and Role; {0} has both. Specify a roleName or recipientId, but not both for the same recipient.                                                                                                                                                           |\n| BULK_SEND_CANNOT_USE_BOTH_ROLE_AND_ID_IN_SAME_LIST      | Cannot use both recipient role and ID in the same list. Specify a roleName or recipientId, but not both in the same list.                                                                                                                                                                |\n| BULK_SEND_INVALID_ID_CHECK_CONFIGURATION                | Recipient {0} specified SMS authentication, but no SMS auth settings were provided. Provide an SMS auth setting (proper ID configuration) if SMS auth is specified.                                                                                                                      |\n| BULK_SEND_INVALID_SBS_INPUT_CONFIGURATION               | Recipient {0} has more than one signature provider specified. Or signingProviderName is not specified. Or Signature provider : {0} is either unknown or not an available pen for this account. One or more SBS configuration is missing or invalid. The error details provide specifics. |\n| BULK_SEND_TAB_LABELS_MUST_BE_UNIQUE                     | Tab label {0} is duplicated. Needs to be unique. Use a unique tab label.                                                                                                                                                                                                                 |\n| BULK_SEND_TAB_LABEL_REQUIRED                            | Tab label is required. Specify a tab label.                                                                                                                                                                                                                                              |\n| BULK_SEND_TAB_VALUE_REQUIRED                            | Tab Label value is required. Specify a value for the tab label.                                                                                                                                                                                                                          |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_MUST_BE_UNIQUE     | Custom fields must have distinct names. The field {0} appears more than once in a copy. Use unique names for custom fields.                                                                                                                                                              |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_REQUIRED           | All custom fields must have names. Specify a name for the custom field.                                                                                                                                                                                                                  |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_VALUE_REQUIRED          | Custom field {0} has no value. A custom field can have an empty value, but it cannot have a null value. Specify a value for the custom field.                                                                                                                                            |",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists"
						}
					}
				},
				{
					"name": "Bulk Send v2 CRUD Delete Bulk Send List",
					"value": "Bulk Send v2 CRUD Delete Bulk Send List",
					"action": "Deletes a bulk send list.",
					"description": "This method deletes a bulk send list.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists/{{$parameter[\"bulkSendListId\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 CRUD Get Bulk Send List",
					"value": "Bulk Send v2 CRUD Get Bulk Send List",
					"action": "Gets a specific bulk send list.",
					"description": "This method returns all of the details associated with a specific bulk send list that belongs to the current user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists/{{$parameter[\"bulkSendListId\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 CRUD Put Bulk Send List",
					"value": "Bulk Send v2 CRUD Put Bulk Send List",
					"action": "Updates a bulk send list.",
					"description": "This method replaces the definition of an existing bulk send list.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists/{{$parameter[\"bulkSendListId\"]}}"
						}
					}
				},
				{
					"name": "Bulk Send v2 Send Post Bulk Send Request",
					"value": "Bulk Send v2 Send Post Bulk Send Request",
					"action": "Creates a bulk send request.",
					"description": "This method initiates the bulk send process. It generates a bulk send request based on an [existing bulk send list][create_list] and an envelope or template.\n\nConsider using the [BulkSend::createBulkSendTestRequest][create_test] method to test your bulk send list for compatibility with the envelope or template that you want to send first. To learn about the complete bulk send flow, see the [Bulk Send overview][BulkSendOverview].\n\nIf the envelopes were successfully queued for asynchronous processing, the response contains a `batchId` that you can use to get the status of the batch. If a failure occurs, the API returns an error message.\n\n**Note:** Partial success or failure generally does not occur. Only the entire batch is queued for asynchronous processing.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n\n\n### Errors\n\nThis method returns the following errors:\n\n| Error code                                                 | Description                                                                                                                                                                                                                                                                                            |\n| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| BULK_SEND_ENVELOPE_NOT_IN_SENDABLE_STATE                   | Envelope {0} is not in a sendable state. The envelope is not complete. Make sure it has a sendable status, such as `created`.                                                                                                                                                                          |\n| BULK_SEND_ENVELOPE_LIST_CONTAINS_NO_COPIES                 | Cannot send an envelope with a bulk sending list which contains no copies.  The list you're trying to bulk send is empty. Make sure the bulk sending list you're using contains recipients.                                                                                                            |\n| BULK_SEND_ENVELOPE_LIST_CONTAINS_TOO_MANY_COPIES           | Bulk sending list contains more than {0} copies. The list you're trying to bulk send will cause your account to exceed the 1,000-copy limit imposed for all accounts. Try sending two or more separate lists.                                                                                          |\n| BULK_SEND_ENVELOPE_CANNOT_BE_NULL                          | Cannot send a bulk list without an envelope. Specify the envelope ID or template ID for the envelope you want to bulk send.                                                                                                                                                                            |\n| BULK_SEND_BLOB_STORE_ERROR                                 | Could not save copy of bulk sending list. An error writing to the database occurred. Try again. If the error persists, contact DocuSign Support.                                                                                                                                                       |\n| BULK_SEND_ACCOUNT_HAS_TOO_MANY_QUEUED_ENVELOPES            | Cannot send this bulk sending list because doing so would exceed the maximum of {maxCopies} in-flight envelopes. This account currently has {unprocessedEnvelopes} envelopes waiting to be processed. Please try again later.\" .Try again later, or contact DocuSign Support to request a higher tier. |\n| BULK_SEND_ENVELOPE_NOT_FOUND                               | Envelope {envelopeOrTemplateId} does not exist or you do not have permission to access it. The envelopeId or templateId specified could not be found. Specify a valid value.                                                                                                                           |\n| BULK_SEND_LIST_NOT_FOUND                                   | Bulk Sending list {listId} does not exist or you do not have permission to access it. The mailingListId specified could not be found. Specify a valid value.                                                                                                                                           |\n| BULK_SEND_ENVELOPE_HAS_NO_RECIPIENTS                       | Bulk sending copy contains recipients, but the specified envelope does not. The recipients on the envelope and the bulk send list do not match. Make sure the envelope and list are compatible for sending.                                                                                            |\n| BULK_SEND_RECIPIENT_ID_DOES_NOT_EXIST_IN_ENVELOPE          | Recipient {0} does not exist in the envelope. Add the missing recipient to the envelope.                                                                                                                                                                                                               |\n| BULK_SEND_RECIPIENT_ID_DOES_NOT_MATCH                      | Recipient ID {envelopeMember.ID} does not match. Make sure the recipient information in the list and the envelope match up.                                                                                                                                                                            |\n| BULK_SEND_ENVELOPE_HAS_BULK_RECIPIENT                      | Recipient {0} is a bulk recipient.  This is not supported. No legacy 'bulk recipient' allowed. In v2.1 of the eSignature API, you must use a bulk send list instead of a bulk recipient. See the API documentation for details.                                                                        |\n| BULK_SEND_RECIPIENT_ROLE_DOES_NOT_MATCH                    | Recipient Role {envelopeMember.RoleName} does not match. Make sure the recipient information in the list and the envelope is compatible.                                                                                                                                                               |\n| BULK_SEND_DUPLICATE_RECIPIENT_DETECTED                     | Duplicate recipients ({0}) not allowed, unless recipients have unique routing order specified on envelope.                                                                                                                                                                                             |\n| BULK_SEND_ENVELOPE_HAS_NO_TABS                             | Bulk sending copy contains tabs, but the specified envelope does not. List and envelope tabs cannot be coalesced. Make sure they are compatible for sending.                                                                                                                                           |\n| BULK_SEND_TAB_LABEL_DOES_NOT_EXIST_IN_ENVELOPE             | Tab with label {0} does not exist in envelope. Add the tab label to the envelope, remove the label from the list, or make sure you're specifying the correct list and envelope.                                                                                                                        |\n| BULK_SEND_TAB_DOES_NOT_MATCH                               | Tab {0} does not match {0} in envelope. A tab exists on the list that does not match or is missing on the envelope. Make sure the tabs on the list and the envelope match.                                                                                                                             |\n| BULK_SEND_ENVELOPE_HAS_NO_ENVELOPE_CUSTOM_FIELDS           | Bulk sending copy contains custom fields, but the specified envelope does not. There are custom fields on the list that the envelope does not have. Make sure that any custom fields on the list and the envelope match.                                                                               |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_DOES_NOT_EXIST_IN_ENVELOPE | Custom field {0} does not exist in the envelope. Either add the custom field on the list to the envelope, remove the custom field from the list, or make sure you're specifying the correct list and envelope.                                                                                         |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_DOES_NOT_MATCH        | Custom field names must match. {0} and {1} do not match. The custom field names on the list and the envelope do not match. Use identical names for both.                                                                                                                                               |\n\n[create_list]:      /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendlist/\n[create_test]:      /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendtestrequest/\n[BulkSendOverview]: /docs/esign-rest-api/reference/bulkenvelopes/bulksend/\n\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists/{{$parameter[\"bulkSendListId\"]}}/send"
						}
					}
				},
				{
					"name": "Bulk Send v2 Test Post Bulk Send Test Request",
					"value": "Bulk Send v2 Test Post Bulk Send Test Request",
					"action": "Creates a bulk send test.",
					"description": "This method tests a bulk send list for compatibility with the envelope or template that you want to send. For example, a template that has three roles is not compatible with a bulk send list that has only two recipients. For this reason, you might want to test compatibility first.\n\nA successful test result returns `true` for the `canBeSent` property. An unsuccessful test returns a JSON response that contains information about the errors that occurred.\n\nIf the test is successful, you can then send the envelope or template by using the [BulkSend::createBulkSendRequest][BulkSendRequest] method.\n\n## Envelope Compatibility Checks\n\nThis section describes the envelope compatibility checks that the system performs.\n\n**Top-Level Issues**\n\n- Envelopes must be in a sendable state.\n- The bulk send list must contain at least one copy (instance of an envelope), and no more than the maximum number of copies allowed for the account.\n- The envelope must not be null and must be visible to the current user.\n- The account cannot have more queued envelopes than the maximum number configured for the account.\n- The bulk send list must exist.\n\n**Recipients**\n\n- The envelope must have recipients.\n- If you are using an envelope, all of the recipients defined in the bulk send list must have corresponding recipient IDs in the envelope definition. If you are using a template, you must either match the recipient IDs or role IDs.\n- The envelope cannot contain a bulk recipient (an artifact of the legacy version of DocuSign's bulk send\n  functionality).\n\n**Recipient Tabs**\n\n- Every `recipient ID, tab label` pair in the bulk send list must correspond to a tab in the envelope.\n\n**Custom Fields**\n\n- Each envelope-level custom field in the bulk send list must correspond to the name of a `customField` in the\n  envelope definition. You do not have to match the recipient-level custom fields.\n\n[BulkSendRequest]:  /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendrequest/\n\n\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/bulk_send_lists/{{$parameter[\"bulkSendListId\"]}}/test"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/bulk_send_batch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "Batch Ids",
			"name": "batch_ids",
			"description": "A comma-separated list of batch IDs to query.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "batch_ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nValid values: `1` to `100`<br>\nDefault: `100`",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "From Date",
			"name": "from_date",
			"description": "The start date for a date range in UTC DateTime format.\n\n**Note:** If this property is null, no date filtering is applied.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Use this parameter to search for specific text.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search_text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "The kind of results to collect. Must be one of:\n\n- all\n- failed\n- sent\n- queued",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "To Date",
			"name": "to_date",
			"description": "The end of a search date range in UTC DateTime format. When you use this parameter, only templates created up to this date and time are returned.\n\n**Note:** If this property is null, the value defaults to the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "user_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batches"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/bulk_send_batch/{bulkSendBatchId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batch Status"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batch Status"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Batch ID",
			"name": "bulkSendBatchId",
			"required": true,
			"description": "The batch ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Get Bulk Send Batch Status"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/bulk_send_batch/{bulkSendBatchId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Status"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Status"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Batch ID",
			"name": "bulkSendBatchId",
			"required": true,
			"description": "The batch ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Status"
					]
				}
			}
		},
		{
			"displayName": "Batch Name",
			"name": "batchName",
			"type": "string",
			"default": "",
			"description": "The new name of the bulk send batch.\n\nThis property is required. The maximum length of the string is 500 characters.",
			"routing": {
				"send": {
					"property": "batchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/bulk_send_batch/{bulkSendBatchId}/envelopes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Batch ID",
			"name": "bulkSendBatchId",
			"required": true,
			"description": "The batch ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nValid values: `1` to `1000`\n",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "When `recipients`, only envelopes with recipient nodes will be included in the response.",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The order in which to sort the results. Valid values are:\n\n- Descending order: `desc` (default)\n- Ascending order: `asc`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "order_by",
			"description": "The envelope attribute used to sort the results. Valid values are:\n\n- `created` (default)\n- `completed`\n- `last_modified`\n- `sent`\n- `status`\n- `subject`\n- `status_changed`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order_by",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Use this parameter to search for specific text.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search_text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Comma-separated list of envelope statuses.\n\nNote that `any` should not be included with other statuses. In other words, `any` is a valid parameter value, but `any,sent` is not.\n\nUse the value `deliveryfailure` to get all envelopes with `AuthFailed` and `AutoResponded` status. This value is specific to bulk sending.",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Envelopes Get Bulk Send Batch Envelopes"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/bulk_send_batch/{bulkSendBatchId}/{bulkAction}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "Bulk Action",
			"name": "bulkAction",
			"required": true,
			"description": "The action to apply. Valid values:\n* `resend`\n* `correct`\n* `void`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Batch ID",
			"name": "bulkSendBatchId",
			"required": true,
			"description": "The batch ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "string",
			"default": "",
			"description": "The action to apply. Valid values:\n\n* `Resend`\n* `Correct`\n* `Void`\n\nThis property is required and case-sensitive. The value must correspond to the `bulkAction` query parameter.\n",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"expirations\": {},\n  \"reminders\": {}\n}",
			"description": "A complex element that specifies the notification settings for the envelope.",
			"routing": {
				"send": {
					"property": "notification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "Void Reason",
			"name": "voidReason",
			"type": "string",
			"default": "",
			"description": "A string explaining why the envelope is voided. This value is shown in a message to the recipients.\n\nThis property is required if `action` is `Void`.\n",
			"routing": {
				"send": {
					"property": "voidReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Batch Put Bulk Send Batch Action"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/bulk_send_lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Get Bulk Send Lists"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Get Bulk Send Lists"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/bulk_send_lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Post Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "The ID of the account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Post Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Bulk Copies",
			"name": "bulkCopies",
			"type": "json",
			"default": "[\n  {\n    \"customFields\": [\n      {}\n    ],\n    \"docGenFormFields\": [\n      {}\n    ],\n    \"recipients\": [\n      {\n        \"customFields\": [\n          null\n        ],\n        \"emailNotification\": {\n          \"emailBodyMetadata\": {\n            \"options\": [\n              null\n            ]\n          },\n          \"emailSubjectMetadata\": {},\n          \"supportedLanguageMetadata\": {}\n        },\n        \"idCheckInformationInput\": {\n          \"addressInformationInput\": {\n            \"addressInformation\": {}\n          },\n          \"dobInformationInput\": {},\n          \"ssn4InformationInput\": {},\n          \"ssn9InformationInput\": {}\n        },\n        \"identityVerification\": {\n          \"inputOptions\": [\n            {\n              \"phoneNumberList\": [\n                {\n                  \"countryCodeMetadata\": {},\n                  \"extensionMetadata\": {},\n                  \"numberMetadata\": {}\n                }\n              ]\n            }\n          ],\n          \"workflowIdMetadata\": {}\n        },\n        \"phoneAuthentication\": {\n          \"recipMayProvideNumberMetadata\": {},\n          \"recordVoicePrintMetadata\": {},\n          \"senderProvidedNumbers\": [\n            null\n          ],\n          \"senderProvidedNumbersMetadata\": {},\n          \"validateRecipProvidedNumberMetadata\": {}\n        },\n        \"recipientSignatureProviders\": [\n          {\n            \"signatureProviderNameMetadata\": {},\n            \"signatureProviderOptions\": {\n              \"cpfNumberMetadata\": {},\n              \"oneTimePasswordMetadata\": {},\n              \"signerRoleMetadata\": {},\n              \"smsMetadata\": {}\n            }\n          }\n        ],\n        \"smsAuthentication\": {\n          \"senderProvidedNumbers\": [\n            null\n          ],\n          \"senderProvidedNumbersMetadata\": {}\n        },\n        \"socialAuthentications\": [\n          {}\n        ],\n        \"tabs\": [\n          {}\n        ]\n      }\n    ]\n  }\n]",
			"description": "An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.",
			"routing": {
				"send": {
					"property": "bulkCopies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Post Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "List ID",
			"name": "listId",
			"type": "string",
			"default": "",
			"description": "The GUID of the bulk send list.",
			"routing": {
				"send": {
					"property": "listId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Post Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the bulk send list.",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Post Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/bulk_send_lists/{bulkSendListId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Delete Bulk Send List"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Delete Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send List ID",
			"name": "bulkSendListId",
			"required": true,
			"description": "The GUID of the bulk send list. This property is created after you post a new bulk send list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Delete Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/bulk_send_lists/{bulkSendListId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Get Bulk Send List"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Get Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send List ID",
			"name": "bulkSendListId",
			"required": true,
			"description": "The GUID of the bulk send list. This property is created after you post a new bulk send list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Get Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/bulk_send_lists/{bulkSendListId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send List ID",
			"name": "bulkSendListId",
			"required": true,
			"description": "The GUID of the bulk send list. This property is created after you post a new bulk send list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Bulk Copies",
			"name": "bulkCopies",
			"type": "json",
			"default": "[\n  {\n    \"customFields\": [\n      {}\n    ],\n    \"docGenFormFields\": [\n      {}\n    ],\n    \"recipients\": [\n      {\n        \"customFields\": [\n          null\n        ],\n        \"emailNotification\": {\n          \"emailBodyMetadata\": {\n            \"options\": [\n              null\n            ]\n          },\n          \"emailSubjectMetadata\": {},\n          \"supportedLanguageMetadata\": {}\n        },\n        \"idCheckInformationInput\": {\n          \"addressInformationInput\": {\n            \"addressInformation\": {}\n          },\n          \"dobInformationInput\": {},\n          \"ssn4InformationInput\": {},\n          \"ssn9InformationInput\": {}\n        },\n        \"identityVerification\": {\n          \"inputOptions\": [\n            {\n              \"phoneNumberList\": [\n                {\n                  \"countryCodeMetadata\": {},\n                  \"extensionMetadata\": {},\n                  \"numberMetadata\": {}\n                }\n              ]\n            }\n          ],\n          \"workflowIdMetadata\": {}\n        },\n        \"phoneAuthentication\": {\n          \"recipMayProvideNumberMetadata\": {},\n          \"recordVoicePrintMetadata\": {},\n          \"senderProvidedNumbers\": [\n            null\n          ],\n          \"senderProvidedNumbersMetadata\": {},\n          \"validateRecipProvidedNumberMetadata\": {}\n        },\n        \"recipientSignatureProviders\": [\n          {\n            \"signatureProviderNameMetadata\": {},\n            \"signatureProviderOptions\": {\n              \"cpfNumberMetadata\": {},\n              \"oneTimePasswordMetadata\": {},\n              \"signerRoleMetadata\": {},\n              \"smsMetadata\": {}\n            }\n          }\n        ],\n        \"smsAuthentication\": {\n          \"senderProvidedNumbers\": [\n            null\n          ],\n          \"senderProvidedNumbersMetadata\": {}\n        },\n        \"socialAuthentications\": [\n          {}\n        ],\n        \"tabs\": [\n          {}\n        ]\n      }\n    ]\n  }\n]",
			"description": "An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.",
			"routing": {
				"send": {
					"property": "bulkCopies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "List ID",
			"name": "listId",
			"type": "string",
			"default": "",
			"description": "The GUID of the bulk send list.",
			"routing": {
				"send": {
					"property": "listId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the bulk send list.",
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 CRUD Put Bulk Send List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/bulk_send_lists/{bulkSendListId}/send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Send Post Bulk Send Request"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Send Post Bulk Send Request"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send List ID",
			"name": "bulkSendListId",
			"required": true,
			"description": "The GUID of the bulk send list. This property is created after you post a new bulk send list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Send Post Bulk Send Request"
					]
				}
			}
		},
		{
			"displayName": "Batch Name",
			"name": "batchName",
			"type": "string",
			"default": "",
			"description": "The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n",
			"routing": {
				"send": {
					"property": "batchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Send Post Bulk Send Request"
					]
				}
			}
		},
		{
			"displayName": "Envelope Or Template ID",
			"name": "envelopeOrTemplateId",
			"type": "string",
			"default": "",
			"description": "The GUID of the envelope or template that you want to send in bulk.",
			"routing": {
				"send": {
					"property": "envelopeOrTemplateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Send Post Bulk Send Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/bulk_send_lists/{bulkSendListId}/test",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Test Post Bulk Send Test Request"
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
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Test Post Bulk Send Test Request"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send List ID",
			"name": "bulkSendListId",
			"required": true,
			"description": "The GUID of the bulk send list. This property is created after you post a new bulk send list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Test Post Bulk Send Test Request"
					]
				}
			}
		},
		{
			"displayName": "Batch Name",
			"name": "batchName",
			"type": "string",
			"default": "",
			"description": "The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n",
			"routing": {
				"send": {
					"property": "batchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Test Post Bulk Send Test Request"
					]
				}
			}
		},
		{
			"displayName": "Envelope Or Template ID",
			"name": "envelopeOrTemplateId",
			"type": "string",
			"default": "",
			"description": "The GUID of the envelope or template that you want to send in bulk.",
			"routing": {
				"send": {
					"property": "envelopeOrTemplateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bulk Send"
					],
					"operation": [
						"Bulk Send v2 Test Post Bulk Send Test Request"
					]
				}
			}
		},
];
