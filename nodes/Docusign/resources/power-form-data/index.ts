import type { INodeProperties } from 'n8n-workflow';

export const powerFormDataDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Power Form Data"
					]
				}
			},
			"options": [
				{
					"name": "Power Forms Get Power Form Form Data",
					"value": "Power Forms Get Power Form Form Data",
					"action": "Returns the data that users entered in a PowerForm.",
					"description": "This method enables Powerform Administrators or the sender of a PowerForm to download the data that recipients have entered into a PowerForm.\n\nYou specify the format in which you want to retrieve the data in the `Accept` header. This header accepts the following values:\n\n\n- `application/json`: JSON format\n- `application/xml`: XML format\n- `text/csv`: Comma-separated value (CSV) format\n\n**Note:** Only PowerForm Administrators or the PowerForm Sender can download the data associated with a PowerForm.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/powerforms/{{$parameter[\"powerFormId\"]}}/form_data"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/powerforms/{powerFormId}/form_data",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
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
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
					]
				}
			}
		},
		{
			"displayName": "Power Form ID",
			"name": "powerFormId",
			"required": true,
			"description": "The ID of the PowerForm.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
					]
				}
			}
		},
		{
			"displayName": "Data Layout",
			"name": "data_layout",
			"description": "The layout in which to return the PowerForm data. Valid values are:\n\n- `Native`\n- `Csv_Classic`\n- `Csv_One_Envelope_Per_Line`\n- `Xml_Classic`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "data_layout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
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
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
					]
				}
			}
		},
		{
			"displayName": "To Date",
			"name": "to_date",
			"description": "The end date of a date range in UTC DateTime format. The default value is `UtcNow`.",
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
						"Power Form Data"
					],
					"operation": [
						"Power Forms Get Power Form Form Data"
					]
				}
			}
		},
];
