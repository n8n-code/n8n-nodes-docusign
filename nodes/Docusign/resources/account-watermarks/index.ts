import type { INodeProperties } from 'n8n-workflow';

export const accountWatermarksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					]
				}
			},
			"options": [
				{
					"name": "Watermark Get Watermark",
					"value": "Watermark Get Watermark",
					"action": "Get watermark information.",
					"description": "Enables you to preview a watermark specified by the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/watermark"
						}
					}
				},
				{
					"name": "Watermark Put Watermark",
					"value": "Watermark Put Watermark",
					"action": "Update watermark information.",
					"description": "Returns information about the watermark for the account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/watermark"
						}
					}
				},
				{
					"name": "Watermark Preview Put Watermark Preview",
					"value": "Watermark Preview Put Watermark Preview",
					"action": "Get watermark preview.",
					"description": "Update the watermark for the account.\n\n**Note:** Many of the request fields must be set to specific values. If you use an invalid value for one of these fields, the endpoint may return 200 OK but set the field to a default value. See the request body for more information.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/watermark/preview"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/watermark",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Get Watermark"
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
						"Account Watermarks"
					],
					"operation": [
						"Watermark Get Watermark"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/watermark",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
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
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Display Angle",
			"name": "displayAngle",
			"type": "string",
			"default": "",
			"description": "The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)",
			"routing": {
				"send": {
					"property": "displayAngle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "string",
			"default": "",
			"description": "When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Font",
			"name": "font",
			"type": "string",
			"default": "",
			"description": "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
			"routing": {
				"send": {
					"property": "font",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Font Color",
			"name": "fontColor",
			"type": "string",
			"default": "",
			"description": "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
			"routing": {
				"send": {
					"property": "fontColor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Font Size",
			"name": "fontSize",
			"type": "string",
			"default": "",
			"description": "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
			"routing": {
				"send": {
					"property": "fontSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the watermark.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Image Base 64",
			"name": "imageBase64",
			"type": "string",
			"default": "",
			"description": "The Base64 representation of the watermark image.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "imageBase64",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Transparency",
			"name": "transparency",
			"type": "string",
			"default": "",
			"description": "The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`",
			"routing": {
				"send": {
					"property": "transparency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "Watermark Text",
			"name": "watermarkText",
			"type": "string",
			"default": "",
			"description": "The text for the watermark.",
			"routing": {
				"send": {
					"property": "watermarkText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Put Watermark"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/watermark/preview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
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
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Display Angle",
			"name": "displayAngle",
			"type": "string",
			"default": "",
			"description": "The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)",
			"routing": {
				"send": {
					"property": "displayAngle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "string",
			"default": "",
			"description": "When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Font",
			"name": "font",
			"type": "string",
			"default": "",
			"description": "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
			"routing": {
				"send": {
					"property": "font",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Font Color",
			"name": "fontColor",
			"type": "string",
			"default": "",
			"description": "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
			"routing": {
				"send": {
					"property": "fontColor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Font Size",
			"name": "fontSize",
			"type": "string",
			"default": "",
			"description": "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
			"routing": {
				"send": {
					"property": "fontSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the watermark.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Image Base 64",
			"name": "imageBase64",
			"type": "string",
			"default": "",
			"description": "The Base64 representation of the watermark image.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "imageBase64",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Transparency",
			"name": "transparency",
			"type": "string",
			"default": "",
			"description": "The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`",
			"routing": {
				"send": {
					"property": "transparency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
		{
			"displayName": "Watermark Text",
			"name": "watermarkText",
			"type": "string",
			"default": "",
			"description": "The text for the watermark.",
			"routing": {
				"send": {
					"property": "watermarkText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Watermarks"
					],
					"operation": [
						"Watermark Preview Put Watermark Preview"
					]
				}
			}
		},
];
