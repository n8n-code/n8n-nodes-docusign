import type { INodeProperties } from 'n8n-workflow';

export const requestLogsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					]
				}
			},
			"options": [
				{
					"name": "API Request Log Delete Request Logs",
					"value": "API Request Log Delete Request Logs",
					"action": "Deletes the request log files.",
					"description": "Deletes the request log files.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/diagnostics/request_logs"
						}
					}
				},
				{
					"name": "API Request Log Get Request Logs",
					"value": "API Request Log Get Request Logs",
					"action": "Gets the API request logging log files.",
					"description": "Retrieves a list of log entries as a JSON or XML object or as a zip file containing the entries.\n\nIf the Accept header is set to `application/zip`, the response is a zip file containing individual text files, each representing an API request.\n\nIf the Accept header is set to `application/json` or `application/xml`, the response returns list of log entries in either JSON or XML. An example JSON response body is shown below. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/diagnostics/request_logs"
						}
					}
				},
				{
					"name": "API Request Log Get Request Log",
					"value": "API Request Log Get Request Log",
					"action": "Gets a request logging log file.",
					"description": "Retrieves information for a single log entry.\n\n**Request**\nThe `requestLogId` property can be retrieved by getting the list of log entries. The Content-Transfer-Encoding header can be set to base64 to retrieve the API request/response as base 64 string. Otherwise the bytes of the request/response are returned.\n\n**Response**\nIf the Content-Transfer-Encoding header was set to base64, the log is returned as a base64 string.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/diagnostics/request_logs/{{$parameter[\"requestLogId\"]}}"
						}
					}
				},
				{
					"name": "API Request Log Get Request Log Settings",
					"value": "API Request Log Get Request Log Settings",
					"action": "Gets the API request logging settings.",
					"description": "Retrieves the current API request logging setting for the user and remaining log entries.\n\n**Response**\nThe response includes the current API request logging setting for the user, along with the maximum log entries and remaining log entries.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/diagnostics/settings"
						}
					}
				},
				{
					"name": "API Request Log Put Request Log Settings",
					"value": "API Request Log Put Request Log Settings",
					"action": "Enables or disables API request logging for troubleshooting.",
					"description": "Enables or disables API request logging for troubleshooting.\n\nWhen enabled (`apiRequestLogging` is **true**),\nREST API requests and responses for the user are added to a log.\nA log can have up to 50 requests/responses\nand the current number of log entries can be determined\nby getting the settings.\nLogging is automatically disabled when the log limit of 50 is reached.\n\nYou can call\n[Diagnostics: getRequestLog](/docs/esign-rest-api/reference/diagnostics/requestlogs/get/)\nor\n[Diagnostics: listRequestLogs](/docs/esign-rest-api/reference/diagnostics/requestlogs/list/)\nto download the log files (individually or as a zip file).\nCall [Diagnostics: deleteRequestLogs](/docs/esign-rest-api/reference/diagnostics/requestlogs/delete/)\nto clear the log by deleting current entries.\n\nPrivate information, such as passwords and integration key information,\nwhich is normally located in the call header is omitted from the request/response log.\n\nAPI request logging only captures requests from the authenticated user.\nAny call that does not authenticate the user and resolve a userId is not logged.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/diagnostics/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/diagnostics/request_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Delete Request Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/diagnostics/request_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Get Request Logs"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"description": "Reserved for DocuSign.",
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
						"Request Logs"
					],
					"operation": [
						"API Request Log Get Request Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/diagnostics/request_logs/{requestLogId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Get Request Log"
					]
				}
			}
		},
		{
			"displayName": "Request Log ID",
			"name": "requestLogId",
			"required": true,
			"description": "The ID of the log entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Get Request Log"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/diagnostics/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Get Request Log Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/diagnostics/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Put Request Log Settings"
					]
				}
			}
		},
		{
			"displayName": "API Request Log Max Entries",
			"name": "apiRequestLogMaxEntries",
			"type": "string",
			"default": "",
			"description": "Specifies the maximum number of API requests to log.",
			"routing": {
				"send": {
					"property": "apiRequestLogMaxEntries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Put Request Log Settings"
					]
				}
			}
		},
		{
			"displayName": "API Request Log Remaining Entries",
			"name": "apiRequestLogRemainingEntries",
			"type": "string",
			"default": "",
			"description": "Indicates the remaining number of API requests that can be logged.",
			"routing": {
				"send": {
					"property": "apiRequestLogRemainingEntries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Put Request Log Settings"
					]
				}
			}
		},
		{
			"displayName": "API Request Logging",
			"name": "apiRequestLogging",
			"type": "string",
			"default": "",
			"description": " When **true,** enables API request logging for the user. ",
			"routing": {
				"send": {
					"property": "apiRequestLogging",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Request Logs"
					],
					"operation": [
						"API Request Log Put Request Log Settings"
					]
				}
			}
		},
];
