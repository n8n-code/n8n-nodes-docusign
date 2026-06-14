import type { INodeProperties } from 'n8n-workflow';

export const accountTabSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					]
				}
			},
			"options": [
				{
					"name": "Tab Settings Get Tab Settings",
					"value": "Tab Settings Get Tab Settings",
					"action": "Returns tab settings list for specified account",
					"description": "This method returns information about the tab types and tab functionality that is currently enabled for an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/tabs"
						}
					}
				},
				{
					"name": "Tab Settings Put Settings",
					"value": "Tab Settings Put Settings",
					"action": "Modifies tab settings for specified account",
					"description": "This method modifies the tab types and tab functionality that is enabled for an account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/tabs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Get Tab Settings"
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
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Get Tab Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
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
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Tab Order",
			"name": "allowTabOrder",
			"type": "string",
			"default": "",
			"description": "When **true,** account users can set a tab order for the signing process.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowTabOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Tab Order Metadata",
			"name": "allowTabOrderMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowTabOrderMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Approve Decline Tabs Enabled",
			"name": "approveDeclineTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** approve and decline tabs are enabled.",
			"routing": {
				"send": {
					"property": "approveDeclineTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Approve Decline Tabs Metadata",
			"name": "approveDeclineTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "approveDeclineTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Calculated Fields Enabled",
			"name": "calculatedFieldsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** [calculated fields](https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields) are enabled for tabs.",
			"routing": {
				"send": {
					"property": "calculatedFieldsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Calculated Fields Metadata",
			"name": "calculatedFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "calculatedFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Check Box Tabs Metadata",
			"name": "checkBoxTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "checkBoxTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Checkbox Tabs Enabled",
			"name": "checkboxTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** checkbox tabs are enabled.",
			"routing": {
				"send": {
					"property": "checkboxTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Currency Tabs Enabled",
			"name": "currencyTabsEnabled",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "currencyTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Currency Tabs Metadata",
			"name": "currencyTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "currencyTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Field Regex Enabled",
			"name": "dataFieldRegexEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** regular expressions are enabled for tabs that contain data fields.",
			"routing": {
				"send": {
					"property": "dataFieldRegexEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Field Regex Metadata",
			"name": "dataFieldRegexMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "dataFieldRegexMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Field Size Enabled",
			"name": "dataFieldSizeEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** setting character limits for input fields is enabled.",
			"routing": {
				"send": {
					"property": "dataFieldSizeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Field Size Metadata",
			"name": "dataFieldSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "dataFieldSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Draw Tabs Enabled",
			"name": "drawTabsEnabled",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "drawTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Draw Tabs Metadata",
			"name": "drawTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "drawTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "First Last Email Tabs Enabled",
			"name": "firstLastEmailTabsEnabled",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "firstLastEmailTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "First Last Email Tabs Metadata",
			"name": "firstLastEmailTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "firstLastEmailTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "List Tabs Enabled",
			"name": "listTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** list tabs are enabled.",
			"routing": {
				"send": {
					"property": "listTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "List Tabs Metadata",
			"name": "listTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "listTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Note Tabs Enabled",
			"name": "noteTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** note tabs are enabled.",
			"routing": {
				"send": {
					"property": "noteTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Note Tabs Metadata",
			"name": "noteTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "noteTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Prefill Tabs Enabled",
			"name": "prefillTabsEnabled",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "prefillTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Prefill Tabs Metadata",
			"name": "prefillTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "prefillTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Radio Tabs Enabled",
			"name": "radioTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** radio button tabs are enabled.",
			"routing": {
				"send": {
					"property": "radioTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Radio Tabs Metadata",
			"name": "radioTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "radioTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Saving Custom Tabs Enabled",
			"name": "savingCustomTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** saving custom tabs is enabled.",
			"routing": {
				"send": {
					"property": "savingCustomTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Saving Custom Tabs Metadata",
			"name": "savingCustomTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "savingCustomTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender To Change Tab Assignments Enabled",
			"name": "senderToChangeTabAssignmentsEnabled",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "senderToChangeTabAssignmentsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender To Change Tab Assignments Metadata",
			"name": "senderToChangeTabAssignmentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "senderToChangeTabAssignmentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Shared Custom Tabs Enabled",
			"name": "sharedCustomTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** shared custom tabs are enabled.",
			"routing": {
				"send": {
					"property": "sharedCustomTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Shared Custom Tabs Metadata",
			"name": "sharedCustomTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sharedCustomTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Data Label Enabled",
			"name": "tabDataLabelEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** [data\nlabels](https://support.docusign.com/en/videos/Data-Labels) are enabled.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "tabDataLabelEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Data Label Metadata",
			"name": "tabDataLabelMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "tabDataLabelMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Location Enabled",
			"name": "tabLocationEnabled",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "tabLocationEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Location Metadata",
			"name": "tabLocationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "tabLocationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Locking Enabled",
			"name": "tabLockingEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** tab locking is enabled.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "tabLockingEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Locking Metadata",
			"name": "tabLockingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "tabLockingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Scale Enabled",
			"name": "tabScaleEnabled",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "tabScaleEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Scale Metadata",
			"name": "tabScaleMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "tabScaleMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Text Formatting Enabled",
			"name": "tabTextFormattingEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** text formatting (such as font type, font size,\nfont color, bold, italic, and underline) is enabled for tabs that\nsupport formatting.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "tabTextFormattingEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Text Formatting Metadata",
			"name": "tabTextFormattingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "tabTextFormattingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Text Tabs Enabled",
			"name": "textTabsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** text tabs are enabled.",
			"routing": {
				"send": {
					"property": "textTabsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Text Tabs Metadata",
			"name": "textTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "textTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Tab Settings"
					],
					"operation": [
						"Tab Settings Put Settings"
					]
				}
			}
		},
];
