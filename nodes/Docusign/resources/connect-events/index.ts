import type { INodeProperties } from 'n8n-workflow';

export const connectEventsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					]
				}
			},
			"options": [
				{
					"name": "Connect Publish Put Connect Retry",
					"value": "Connect Publish Put Connect Retry",
					"action": "Republishes Connect information for multiple envelopes.",
					"description": "Republishes Connect information for the  specified set of envelopes. The primary use is to republish Connect post failures by including envelope IDs for the envelopes that failed to post in the request. The list of envelope IDs that failed to post correctly can be retrieved by calling to [Connect::listEventLogs](/docs/esign-rest-api/reference/connect/connectevents/list/) retrieve the failure log.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/envelopes/retry_queue"
						}
					}
				},
				{
					"name": "Connect Publish Put Connect Retry By Envelope",
					"value": "Connect Publish Put Connect Retry By Envelope",
					"action": "Republishes Connect information for the specified envelope.",
					"description": "Republishes Connect information for the specified envelope.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/envelopes/{{$parameter[\"envelopeId\"]}}/retry_queue"
						}
					}
				},
				{
					"name": "Connect Failures Get Connect Logs",
					"value": "Connect Failures Get Connect Logs",
					"action": "Gets the Connect failure log information.",
					"description": "Retrieves the Connect failure log information. You can use this log to determine which envelopes failed to post, in order to create a republish request.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/failures"
						}
					}
				},
				{
					"name": "Connect Failures Delete Connect Failure Log",
					"value": "Connect Failures Delete Connect Failure Log",
					"action": "Deletes a Connect failure log entry.",
					"description": "Deletes the Connect failure log information for the specified entry.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/failures/{{$parameter[\"failureId\"]}}"
						}
					}
				},
				{
					"name": "Connect Log Delete Connect Logs",
					"value": "Connect Log Delete Connect Logs",
					"action": "Deletes a list of Connect log entries.",
					"description": "Deletes a list of Connect log entries for your account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/logs"
						}
					}
				},
				{
					"name": "Connect Log Get Connect Logs",
					"value": "Connect Log Get Connect Logs",
					"action": "Gets the Connect log.",
					"description": "Retrieves a list of the 100 most recent connect log entries for your account.\n\nThe `enableLog` setting in the Connect configuration must be set to **true** to enable logging.\nIf logging is not enabled, then no log entries are recorded.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/logs"
						}
					}
				},
				{
					"name": "Connect Log Delete Connect Log",
					"value": "Connect Log Delete Connect Log",
					"action": "Deletes a specified Connect log entry.",
					"description": "Deletes a specified entry from the Connect Log.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/logs/{{$parameter[\"logId\"]}}"
						}
					}
				},
				{
					"name": "Connect Log Get Connect Log",
					"value": "Connect Log Get Connect Log",
					"action": "Gets a Connect log entry.",
					"description": "Retrieves the specified Connect log entry for your account.\n\nThe `enableLog` setting in the Connect configuration must be set to **true** to enable logging.\nIf logging is not enabled, then no log entries are recorded.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/connect/logs/{{$parameter[\"logId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/connect/envelopes/retry_queue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry"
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
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry"
					]
				}
			}
		},
		{
			"displayName": "Envelope Ids",
			"name": "envelopeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of envelope GUIDs.\n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"routing": {
				"send": {
					"property": "envelopeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry"
					]
				}
			}
		},
		{
			"displayName": "Synchronous",
			"name": "synchronous",
			"type": "string",
			"default": "",
			"description": "Must be **false.** Setting this property to any other value will result in errors.",
			"routing": {
				"send": {
					"property": "synchronous",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/connect/envelopes/{envelopeId}/retry_queue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry By Envelope"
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
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry By Envelope"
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
						"Connect Events"
					],
					"operation": [
						"Connect Publish Put Connect Retry By Envelope"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/failures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Failures Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Failures Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Failures Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Failures Get Connect Logs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/connect/failures/{failureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Failures Delete Connect Failure Log"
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
						"Connect Events"
					],
					"operation": [
						"Connect Failures Delete Connect Failure Log"
					]
				}
			}
		},
		{
			"displayName": "Failure ID",
			"name": "failureId",
			"required": true,
			"description": "The ID of the Connect post failure. Use `all` to delete all failures for the account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Failures Delete Connect Failure Log"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/connect/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Delete Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Delete Connect Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Logs"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Logs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/connect/logs/{logId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Delete Connect Log"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Delete Connect Log"
					]
				}
			}
		},
		{
			"displayName": "Log ID",
			"name": "logId",
			"required": true,
			"description": "The ID of the Connect log entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Delete Connect Log"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/connect/logs/{logId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Log"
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
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Log"
					]
				}
			}
		},
		{
			"displayName": "Log ID",
			"name": "logId",
			"required": true,
			"description": "The ID of the Connect log entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Log"
					]
				}
			}
		},
		{
			"displayName": "Additional Info",
			"name": "additional_info",
			"description": "When **true,** the response includes the `connectDebugLog` information.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "additional_info",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect Events"
					],
					"operation": [
						"Connect Log Get Connect Log"
					]
				}
			}
		},
];
