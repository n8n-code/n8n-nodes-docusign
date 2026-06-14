import type { INodeProperties } from 'n8n-workflow';

export const customTabsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					]
				}
			},
			"options": [
				{
					"name": "Tabs Get Tab Definitions",
					"value": "Tabs Get Tab Definitions",
					"action": "Gets a list of all account tabs.",
					"description": "Retrieves a list of all tabs associated with the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/tab_definitions"
						}
					}
				},
				{
					"name": "Tabs Post Tab Definitions",
					"value": "Tabs Post Tab Definitions",
					"action": "Creates a custom tab.",
					"description": "Creates a tab with pre-defined properties, such as a text tab with a certain font type and validation pattern. Users can access the custom tabs when sending documents through the DocuSign web application.\n\nCustom tabs can be created for approve, checkbox, company, date, date signed, decline, email, email address, envelope ID, first name, formula, full name, initial here, last name, list, note, number, radio, sign here, signer attachment, SSN, text, title, and zip tabs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/tab_definitions"
						}
					}
				},
				{
					"name": "Tab Delete Custom Tab",
					"value": "Tab Delete Custom Tab",
					"action": "Deletes custom tab information.",
					"description": "Deletes the custom from the specified account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/tab_definitions/{{$parameter[\"customTabId\"]}}"
						}
					}
				},
				{
					"name": "Tab Get Custom Tab",
					"value": "Tab Get Custom Tab",
					"action": "Gets custom tab information.",
					"description": "Retrieves information about the requested custom tab on the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/tab_definitions/{{$parameter[\"customTabId\"]}}"
						}
					}
				},
				{
					"name": "Tab Put Custom Tab",
					"value": "Tab Put Custom Tab",
					"action": "Updates custom tab information.\n\n",
					"description": "Updates the information in a custom tab for the specified account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/tab_definitions/{{$parameter[\"customTabId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/tab_definitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Get Tab Definitions"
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Get Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab Only",
			"name": "custom_tab_only",
			"description": "When **true,** only custom tabs are returned in the response. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "custom_tab_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Get Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/tab_definitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor",
			"name": "anchor",
			"type": "string",
			"default": "",
			"description": "An optional string that is used to auto-match tabs to strings located in the documents of an envelope.",
			"routing": {
				"send": {
					"property": "anchor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Case Sensitive",
			"name": "anchorCaseSensitive",
			"type": "string",
			"default": "",
			"description": "This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/",
			"routing": {
				"send": {
					"property": "anchorCaseSensitive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Horizontal Alignment",
			"name": "anchorHorizontalAlignment",
			"type": "string",
			"default": "",
			"description": "This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n",
			"routing": {
				"send": {
					"property": "anchorHorizontalAlignment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Ignore If Not Present",
			"name": "anchorIgnoreIfNotPresent",
			"type": "string",
			"default": "",
			"description": "When **true,** this tab is ignored if the `anchorString` is not found in the document.",
			"routing": {
				"send": {
					"property": "anchorIgnoreIfNotPresent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Match Whole Word",
			"name": "anchorMatchWholeWord",
			"type": "string",
			"default": "",
			"description": "When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n",
			"routing": {
				"send": {
					"property": "anchorMatchWholeWord",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Units",
			"name": "anchorUnits",
			"type": "string",
			"default": "",
			"description": "Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n",
			"routing": {
				"send": {
					"property": "anchorUnits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor X Offset",
			"name": "anchorXOffset",
			"type": "string",
			"default": "",
			"description": "Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n",
			"routing": {
				"send": {
					"property": "anchorXOffset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Anchor Y Offset",
			"name": "anchorYOffset",
			"type": "string",
			"default": "",
			"description": "Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n",
			"routing": {
				"send": {
					"property": "anchorYOffset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Bold",
			"name": "bold",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is bold.",
			"routing": {
				"send": {
					"property": "bold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Collaborative",
			"name": "collaborative",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "collaborative",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Conceal Value On Document",
			"name": "concealValueOnDocument",
			"type": "string",
			"default": "",
			"description": "When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.",
			"routing": {
				"send": {
					"property": "concealValueOnDocument",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Created By Display Name",
			"name": "createdByDisplayName",
			"type": "string",
			"default": "",
			"description": "The user name of the DocuSign user who created this object.",
			"routing": {
				"send": {
					"property": "createdByDisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Created By User ID",
			"name": "createdByUserId",
			"type": "string",
			"default": "",
			"description": "The userId of the DocuSign user who created this object.",
			"routing": {
				"send": {
					"property": "createdByUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab ID",
			"name": "customTabId",
			"type": "string",
			"default": "",
			"description": "The DocuSign generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.",
			"routing": {
				"send": {
					"property": "customTabId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Disable Auto Size",
			"name": "disableAutoSize",
			"type": "string",
			"default": "",
			"description": "When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.",
			"routing": {
				"send": {
					"property": "disableAutoSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Editable",
			"name": "editable",
			"type": "string",
			"default": "",
			"description": "When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.",
			"routing": {
				"send": {
					"property": "editable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Font",
			"name": "font",
			"type": "string",
			"default": "",
			"description": "The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n",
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Font Color",
			"name": "fontColor",
			"type": "string",
			"default": "",
			"description": "The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n",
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Font Size",
			"name": "fontSize",
			"type": "string",
			"default": "",
			"description": "The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72",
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Height",
			"name": "height",
			"type": "string",
			"default": "",
			"description": "The height of the tab in pixels.",
			"routing": {
				"send": {
					"property": "height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Included In Email",
			"name": "includedInEmail",
			"type": "string",
			"default": "",
			"description": "When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.",
			"routing": {
				"send": {
					"property": "includedInEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Initial Value",
			"name": "initialValue",
			"type": "string",
			"default": "",
			"description": "The original value of the tab.",
			"routing": {
				"send": {
					"property": "initialValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Italic",
			"name": "italic",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is italic.",
			"routing": {
				"send": {
					"property": "italic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If the tab is a list, this represents the values that are possible for the tab.",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime this object was last modified. This is in ISO 8601 format.",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By Display Name",
			"name": "lastModifiedByDisplayName",
			"type": "string",
			"default": "",
			"description": "The User Name of the DocuSign user who last modified this object.",
			"routing": {
				"send": {
					"property": "lastModifiedByDisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By User ID",
			"name": "lastModifiedByUserId",
			"type": "string",
			"default": "",
			"description": "The userId of the DocuSign user who last modified this object.",
			"routing": {
				"send": {
					"property": "lastModifiedByUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Locale Policy",
			"name": "localePolicy",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "localePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Locked",
			"name": "locked",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer cannot change the data of the custom tab.",
			"routing": {
				"send": {
					"property": "locked",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Max Numerical Value",
			"name": "maxNumericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "maxNumericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Maximum Length",
			"name": "maximumLength",
			"type": "string",
			"default": "",
			"description": "The maximum number of entry characters supported by the custom tab.",
			"routing": {
				"send": {
					"property": "maximumLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Merge Field",
			"name": "mergeField",
			"type": "json",
			"default": "{\n  \"allowSenderToEditMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"configurationTypeMetadata\": {},\n  \"pathExtended\": [\n    {}\n  ],\n  \"pathExtendedMetadata\": {},\n  \"pathMetadata\": {},\n  \"rowMetadata\": {},\n  \"writeBackMetadata\": {}\n}",
			"description": "Contains information for transferring values between Salesforce data fields and DocuSign tabs.\n",
			"routing": {
				"send": {
					"property": "mergeField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Min Numerical Value",
			"name": "minNumericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "minNumericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "",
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
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Numerical Value",
			"name": "numericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "numericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Code",
			"name": "paymentItemCode",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.",
			"routing": {
				"send": {
					"property": "paymentItemCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Description",
			"name": "paymentItemDescription",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.",
			"routing": {
				"send": {
					"property": "paymentItemDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Name",
			"name": "paymentItemName",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`",
			"routing": {
				"send": {
					"property": "paymentItemName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Require All",
			"name": "requireAll",
			"type": "string",
			"default": "",
			"description": "When **true** and shared is true, information must be entered in this field to complete the envelope. ",
			"routing": {
				"send": {
					"property": "requireAll",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Require Initial On Shared Change",
			"name": "requireInitialOnSharedChange",
			"type": "string",
			"default": "",
			"description": "Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.",
			"routing": {
				"send": {
					"property": "requireInitialOnSharedChange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Required",
			"name": "required",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer is required to fill out this tab.",
			"routing": {
				"send": {
					"property": "required",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Scale Value",
			"name": "scaleValue",
			"type": "string",
			"default": "",
			"description": "Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.",
			"routing": {
				"send": {
					"property": "scaleValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Selected",
			"name": "selected",
			"type": "string",
			"default": "",
			"description": "When **true,** the radio button is selected.",
			"routing": {
				"send": {
					"property": "selected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Shared",
			"name": "shared",
			"type": "string",
			"default": "",
			"description": "When **true,** this custom tab is shared.",
			"routing": {
				"send": {
					"property": "shared",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Signature Provider ID",
			"name": "signatureProviderId",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "signatureProviderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type",
			"name": "stampType",
			"type": "string",
			"default": "",
			"description": "The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null",
			"routing": {
				"send": {
					"property": "stampType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type Metadata",
			"name": "stampTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata about a property.",
			"routing": {
				"send": {
					"property": "stampTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Tab Label",
			"name": "tabLabel",
			"type": "string",
			"default": "",
			"description": "The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n",
			"routing": {
				"send": {
					"property": "tabLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Underline",
			"name": "underline",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is underlined.",
			"routing": {
				"send": {
					"property": "underline",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Validation Message",
			"name": "validationMessage",
			"type": "string",
			"default": "",
			"description": "The message displayed if the custom tab fails input validation (either custom of embedded).",
			"routing": {
				"send": {
					"property": "validationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Validation Pattern",
			"name": "validationPattern",
			"type": "string",
			"default": "",
			"description": "A regular expression used to validate input for the tab.",
			"routing": {
				"send": {
					"property": "validationPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Validation Type",
			"name": "validationType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "validationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "Width",
			"name": "width",
			"type": "string",
			"default": "",
			"description": "The width of the tab in pixels.",
			"routing": {
				"send": {
					"property": "width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tabs Post Tab Definitions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/tab_definitions/{customTabId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Delete Custom Tab"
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Delete Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab ID",
			"name": "customTabId",
			"required": true,
			"description": "The DocuSign-generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Delete Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/tab_definitions/{customTabId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Get Custom Tab"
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Get Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab ID",
			"name": "customTabId",
			"required": true,
			"description": "The DocuSign-generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Get Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/tab_definitions/{customTabId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab ID",
			"name": "customTabId",
			"required": true,
			"description": "The DocuSign-generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor",
			"name": "anchor",
			"type": "string",
			"default": "",
			"description": "An optional string that is used to auto-match tabs to strings located in the documents of an envelope.",
			"routing": {
				"send": {
					"property": "anchor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Case Sensitive",
			"name": "anchorCaseSensitive",
			"type": "string",
			"default": "",
			"description": "This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/",
			"routing": {
				"send": {
					"property": "anchorCaseSensitive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Horizontal Alignment",
			"name": "anchorHorizontalAlignment",
			"type": "string",
			"default": "",
			"description": "This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n",
			"routing": {
				"send": {
					"property": "anchorHorizontalAlignment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Ignore If Not Present",
			"name": "anchorIgnoreIfNotPresent",
			"type": "string",
			"default": "",
			"description": "When **true,** this tab is ignored if the `anchorString` is not found in the document.",
			"routing": {
				"send": {
					"property": "anchorIgnoreIfNotPresent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Match Whole Word",
			"name": "anchorMatchWholeWord",
			"type": "string",
			"default": "",
			"description": "When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n",
			"routing": {
				"send": {
					"property": "anchorMatchWholeWord",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Units",
			"name": "anchorUnits",
			"type": "string",
			"default": "",
			"description": "Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n",
			"routing": {
				"send": {
					"property": "anchorUnits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor X Offset",
			"name": "anchorXOffset",
			"type": "string",
			"default": "",
			"description": "Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n",
			"routing": {
				"send": {
					"property": "anchorXOffset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Anchor Y Offset",
			"name": "anchorYOffset",
			"type": "string",
			"default": "",
			"description": "Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n",
			"routing": {
				"send": {
					"property": "anchorYOffset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Bold",
			"name": "bold",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is bold.",
			"routing": {
				"send": {
					"property": "bold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Collaborative",
			"name": "collaborative",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "collaborative",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Conceal Value On Document",
			"name": "concealValueOnDocument",
			"type": "string",
			"default": "",
			"description": "When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.",
			"routing": {
				"send": {
					"property": "concealValueOnDocument",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Created By Display Name",
			"name": "createdByDisplayName",
			"type": "string",
			"default": "",
			"description": "The user name of the DocuSign user who created this object.",
			"routing": {
				"send": {
					"property": "createdByDisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Created By User ID",
			"name": "createdByUserId",
			"type": "string",
			"default": "",
			"description": "The userId of the DocuSign user who created this object.",
			"routing": {
				"send": {
					"property": "createdByUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Custom Tab ID",
			"name": "customTabId",
			"type": "string",
			"default": "",
			"description": "The DocuSign generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.",
			"routing": {
				"send": {
					"property": "customTabId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Disable Auto Size",
			"name": "disableAutoSize",
			"type": "string",
			"default": "",
			"description": "When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.",
			"routing": {
				"send": {
					"property": "disableAutoSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Editable",
			"name": "editable",
			"type": "string",
			"default": "",
			"description": "When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.",
			"routing": {
				"send": {
					"property": "editable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Font",
			"name": "font",
			"type": "string",
			"default": "",
			"description": "The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n",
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Font Color",
			"name": "fontColor",
			"type": "string",
			"default": "",
			"description": "The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n",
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Font Size",
			"name": "fontSize",
			"type": "string",
			"default": "",
			"description": "The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72",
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Height",
			"name": "height",
			"type": "string",
			"default": "",
			"description": "The height of the tab in pixels.",
			"routing": {
				"send": {
					"property": "height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Included In Email",
			"name": "includedInEmail",
			"type": "string",
			"default": "",
			"description": "When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.",
			"routing": {
				"send": {
					"property": "includedInEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Initial Value",
			"name": "initialValue",
			"type": "string",
			"default": "",
			"description": "The original value of the tab.",
			"routing": {
				"send": {
					"property": "initialValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Italic",
			"name": "italic",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is italic.",
			"routing": {
				"send": {
					"property": "italic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If the tab is a list, this represents the values that are possible for the tab.",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime this object was last modified. This is in ISO 8601 format.",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By Display Name",
			"name": "lastModifiedByDisplayName",
			"type": "string",
			"default": "",
			"description": "The User Name of the DocuSign user who last modified this object.",
			"routing": {
				"send": {
					"property": "lastModifiedByDisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Last Modified By User ID",
			"name": "lastModifiedByUserId",
			"type": "string",
			"default": "",
			"description": "The userId of the DocuSign user who last modified this object.",
			"routing": {
				"send": {
					"property": "lastModifiedByUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Locale Policy",
			"name": "localePolicy",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "localePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Locked",
			"name": "locked",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer cannot change the data of the custom tab.",
			"routing": {
				"send": {
					"property": "locked",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Max Numerical Value",
			"name": "maxNumericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "maxNumericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Maximum Length",
			"name": "maximumLength",
			"type": "string",
			"default": "",
			"description": "The maximum number of entry characters supported by the custom tab.",
			"routing": {
				"send": {
					"property": "maximumLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Merge Field",
			"name": "mergeField",
			"type": "json",
			"default": "{\n  \"allowSenderToEditMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"configurationTypeMetadata\": {},\n  \"pathExtended\": [\n    {}\n  ],\n  \"pathExtendedMetadata\": {},\n  \"pathMetadata\": {},\n  \"rowMetadata\": {},\n  \"writeBackMetadata\": {}\n}",
			"description": "Contains information for transferring values between Salesforce data fields and DocuSign tabs.\n",
			"routing": {
				"send": {
					"property": "mergeField",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Min Numerical Value",
			"name": "minNumericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "minNumericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "",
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
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Numerical Value",
			"name": "numericalValue",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "numericalValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Code",
			"name": "paymentItemCode",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.",
			"routing": {
				"send": {
					"property": "paymentItemCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Description",
			"name": "paymentItemDescription",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.",
			"routing": {
				"send": {
					"property": "paymentItemDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Payment Item Name",
			"name": "paymentItemName",
			"type": "string",
			"default": "",
			"description": "If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`",
			"routing": {
				"send": {
					"property": "paymentItemName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Require All",
			"name": "requireAll",
			"type": "string",
			"default": "",
			"description": "When **true** and shared is true, information must be entered in this field to complete the envelope. ",
			"routing": {
				"send": {
					"property": "requireAll",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Require Initial On Shared Change",
			"name": "requireInitialOnSharedChange",
			"type": "string",
			"default": "",
			"description": "Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.",
			"routing": {
				"send": {
					"property": "requireInitialOnSharedChange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Required",
			"name": "required",
			"type": "string",
			"default": "",
			"description": "When **true,** the signer is required to fill out this tab.",
			"routing": {
				"send": {
					"property": "required",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Scale Value",
			"name": "scaleValue",
			"type": "string",
			"default": "",
			"description": "Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.",
			"routing": {
				"send": {
					"property": "scaleValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Selected",
			"name": "selected",
			"type": "string",
			"default": "",
			"description": "When **true,** the radio button is selected.",
			"routing": {
				"send": {
					"property": "selected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Shared",
			"name": "shared",
			"type": "string",
			"default": "",
			"description": "When **true,** this custom tab is shared.",
			"routing": {
				"send": {
					"property": "shared",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Signature Provider ID",
			"name": "signatureProviderId",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "signatureProviderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type",
			"name": "stampType",
			"type": "string",
			"default": "",
			"description": "The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null",
			"routing": {
				"send": {
					"property": "stampType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type Metadata",
			"name": "stampTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata about a property.",
			"routing": {
				"send": {
					"property": "stampTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Tab Label",
			"name": "tabLabel",
			"type": "string",
			"default": "",
			"description": "The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n",
			"routing": {
				"send": {
					"property": "tabLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Underline",
			"name": "underline",
			"type": "string",
			"default": "",
			"description": "When **true,** the information in the tab is underlined.",
			"routing": {
				"send": {
					"property": "underline",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Validation Message",
			"name": "validationMessage",
			"type": "string",
			"default": "",
			"description": "The message displayed if the custom tab fails input validation (either custom of embedded).",
			"routing": {
				"send": {
					"property": "validationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Validation Pattern",
			"name": "validationPattern",
			"type": "string",
			"default": "",
			"description": "A regular expression used to validate input for the tab.",
			"routing": {
				"send": {
					"property": "validationPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Validation Type",
			"name": "validationType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "validationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
		{
			"displayName": "Width",
			"name": "width",
			"type": "string",
			"default": "",
			"description": "The width of the tab in pixels.",
			"routing": {
				"send": {
					"property": "width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Tabs"
					],
					"operation": [
						"Tab Put Custom Tab"
					]
				}
			}
		},
];
