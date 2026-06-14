import type { INodeProperties } from 'n8n-workflow';

export const templateDocumentTabsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					]
				}
			},
			"options": [
				{
					"name": "Tabs Get Template Page Tabs",
					"value": "Tabs Get Template Page Tabs",
					"action": "Returns tabs on the specified page.",
					"description": "Returns the tabs from the page specified by `pageNumber` of the document specified by `documentId` in the\ntemplate specified by `templateId`.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/pages/{{$parameter[\"pageNumber\"]}}/tabs"
						}
					}
				},
				{
					"name": "Tabs Delete Template Document Tabs",
					"value": "Tabs Delete Template Document Tabs",
					"action": "Deletes tabs from a template.",
					"description": "Deletes tabs from the document specified by `documentId` in the\ntemplate specified by `templateId`.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/tabs"
						}
					}
				},
				{
					"name": "Tabs Get Template Document Tabs",
					"value": "Tabs Get Template Document Tabs",
					"action": "Returns tabs on a template.",
					"description": "Returns the tabs on the document specified by `documentId` in the\ntemplate specified by `templateId`.\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/tabs"
						}
					}
				},
				{
					"name": "Tabs Post Template Document Tabs",
					"value": "Tabs Post Template Document Tabs",
					"action": "Adds tabs to a document in a template.",
					"description": "Adds tabs to the document specified by `documentId` in the\ntemplate specified by `templateId`.\n\nIn the request body, you only need to specify the tabs that your\nare adding. For example, to add a text\n[prefill tab](/docs/esign-rest-api/reference/templates/templatedocumenttabs/create/#definition__templatetabs_prefilltabs),\nyour request body might look like this:\n\n```\n{\n  \"prefillTabs\": {\n    \"textTabs\": [\n      {\n        \"value\": \"a prefill text tab\",\n        \"pageNumber\": \"1\",\n        \"documentId\": \"1\",\n        \"xPosition\": 316,\n        \"yPosition\": 97\n      }\n    ]\n  }\n}\n```\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/tabs"
						}
					}
				},
				{
					"name": "Tabs Put Template Document Tabs",
					"value": "Tabs Put Template Document Tabs",
					"action": "Updates the tabs for a template.",
					"description": "Updates tabs in the document specified by `documentId` in the\ntemplate specified by `templateId`.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/documents/{{$parameter[\"documentId\"]}}/tabs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/pages/{pageNumber}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Page Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Page Tabs"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Page Tabs"
					]
				}
			}
		},
		{
			"displayName": "Page Number",
			"name": "pageNumber",
			"required": true,
			"description": "The page number being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Page Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Page Tabs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Approve Tabs",
			"name": "approveTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "approveTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Checkbox Tabs",
			"name": "checkboxTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"selectedMetadata\": {},\n    \"selectedOriginalMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "checkboxTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Comment Thread Tabs",
			"name": "commentThreadTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"comments\": [\n      {\n        \"mentions\": [\n          null\n        ],\n        \"visibleTo\": [\n          null\n        ]\n      }\n    ],\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
			"routing": {
				"send": {
					"property": "commentThreadTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission County Tabs",
			"name": "commissionCountyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionCountyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Expiration Tabs",
			"name": "commissionExpirationTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionExpirationTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Number Tabs",
			"name": "commissionNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission State Tabs",
			"name": "commissionStateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionStateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Company Tabs",
			"name": "companyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
			"routing": {
				"send": {
					"property": "companyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Currency Tabs",
			"name": "currencyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "currencyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Signed Tabs",
			"name": "dateSignedTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateSignedTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Tabs",
			"name": "dateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Decline Tabs",
			"name": "declineTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"declineReasonMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "declineTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Draw Tabs",
			"name": "drawTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.",
			"routing": {
				"send": {
					"property": "drawTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Address Tabs",
			"name": "emailAddressTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailAddressTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Tabs",
			"name": "emailTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID Tabs",
			"name": "envelopeIdTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
			"routing": {
				"send": {
					"property": "envelopeIdTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "First Name Tabs",
			"name": "firstNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
			"routing": {
				"send": {
					"property": "firstNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Formula Tabs",
			"name": "formulaTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"hiddenMetadata\": {},\n    \"isPaymentAmountMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"paymentDetails\": {\n      \"allowedPaymentMethods\": [\n        null\n      ],\n      \"currencyCodeMetadata\": {},\n      \"gatewayAccountIdMetadata\": {},\n      \"lineItems\": [\n        {}\n      ],\n      \"signerValues\": {},\n      \"total\": {}\n    },\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"roundDecimalPlacesMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "formulaTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Full Name Tabs",
			"name": "fullNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "fullNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Initial Here Tabs",
			"name": "initialHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "initialHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Last Name Tabs",
			"name": "lastNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "lastNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "List Tabs",
			"name": "listTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"listItems\": [\n      {\n        \"selectedMetadata\": {},\n        \"textMetadata\": {},\n        \"valueMetadata\": {}\n      }\n    ],\n    \"listSelectedValueMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "listTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notarize Tabs",
			"name": "notarizeTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "notarizeTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notary Seal Tabs",
			"name": "notarySealTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "notarySealTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Note Tabs",
			"name": "noteTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "noteTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Number Tabs",
			"name": "numberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "numberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Numerical Tabs",
			"name": "numericalTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "numericalTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Tabs",
			"name": "phoneNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "phoneNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Poly Line Overlay Tabs",
			"name": "polyLineOverlayTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"graphicsContext\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"polyLines\": [\n      {}\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
			"routing": {
				"send": {
					"property": "polyLineOverlayTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Prefill Tabs",
			"name": "prefillTabs",
			"type": "json",
			"default": "{\n  \"checkboxTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"lockedMetadata\": {},\n      \"mergeField\": {\n        \"allowSenderToEditMetadata\": {},\n        \"configurationTypeMetadata\": {},\n        \"pathExtended\": [\n          {}\n        ],\n        \"pathExtendedMetadata\": {},\n        \"pathMetadata\": {},\n        \"rowMetadata\": {},\n        \"writeBackMetadata\": {}\n      },\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"selectedMetadata\": {},\n      \"selectedOriginalMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"dateTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"emailTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"numberTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"radioGroupTabs\": [\n    {\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"groupNameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"radios\": [\n        {\n          \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n          \"anchorCaseSensitiveMetadata\": {},\n          \"anchorHorizontalAlignmentMetadata\": {},\n          \"anchorIgnoreIfNotPresentMetadata\": {},\n          \"anchorMatchWholeWordMetadata\": {},\n          \"anchorStringMetadata\": {},\n          \"anchorTabProcessorVersionMetadata\": {},\n          \"anchorUnitsMetadata\": {},\n          \"anchorXOffsetMetadata\": {},\n          \"anchorYOffsetMetadata\": {},\n          \"boldMetadata\": {},\n          \"captionMetadata\": {},\n          \"errorDetails\": {},\n          \"fontColorMetadata\": {},\n          \"fontMetadata\": {},\n          \"fontSizeMetadata\": {},\n          \"italicMetadata\": {},\n          \"lockedMetadata\": {},\n          \"pageNumberMetadata\": {},\n          \"requiredMetadata\": {},\n          \"selectedMetadata\": {},\n          \"statusMetadata\": {},\n          \"tabIdMetadata\": {},\n          \"tabOrderMetadata\": {},\n          \"underlineMetadata\": {},\n          \"valueMetadata\": {},\n          \"xPositionMetadata\": {},\n          \"yPositionMetadata\": {}\n        }\n      ],\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"tooltipMetadata\": {},\n      \"valueMetadata\": {}\n    }\n  ],\n  \"senderCompanyTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"senderNameTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"ssnTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"tabGroups\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"groupLabelMetadata\": {},\n      \"groupRuleMetadata\": {},\n      \"heightMetadata\": {},\n      \"maximumAllowedMetadata\": {},\n      \"mergeField\": {},\n      \"minimumRequiredMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabScopeMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"textTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"zipTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"useDash4Metadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ]\n}",
			"description": "Prefill tabs are tabs\nthat the sender can fill in\nbefore the envelope is sent.\nThey are sometimes called\nsender tags or pre-fill fields.\n\nOnly the following tab types can be\nprefill tabs:\n\n- text\n- check boxes\n- radio buttons\n\n\n\n[Pre-Fill Your Own Document Fields][app]\ndescribes how prefill tabs\nwork in the web application.\n\n\n[Customize your envelopes with pre-fill fields][catblog]\nshows how to use prefill tabs\nin your application using the eSignature\nSDKs.\n\n[app]:      https://support.docusign.com/en/guides/ndse-user-guide-prefill-fields\n[catblog]:  https://www.docusign.com/blog/developers/common-api-tasks-customize-your-envelopes-pre-fill-fields",
			"routing": {
				"send": {
					"property": "prefillTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Radio Group Tabs",
			"name": "radioGroupTabs",
			"type": "json",
			"default": "[\n  {\n    \"conditionalParentLabelMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"conditionalParentValueMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"groupNameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"radios\": [\n      {\n        \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n        \"anchorCaseSensitiveMetadata\": {},\n        \"anchorHorizontalAlignmentMetadata\": {},\n        \"anchorIgnoreIfNotPresentMetadata\": {},\n        \"anchorMatchWholeWordMetadata\": {},\n        \"anchorStringMetadata\": {},\n        \"anchorTabProcessorVersionMetadata\": {},\n        \"anchorUnitsMetadata\": {},\n        \"anchorXOffsetMetadata\": {},\n        \"anchorYOffsetMetadata\": {},\n        \"boldMetadata\": {},\n        \"captionMetadata\": {},\n        \"errorDetails\": {},\n        \"fontColorMetadata\": {},\n        \"fontMetadata\": {},\n        \"fontSizeMetadata\": {},\n        \"italicMetadata\": {},\n        \"lockedMetadata\": {},\n        \"pageNumberMetadata\": {},\n        \"requiredMetadata\": {},\n        \"selectedMetadata\": {},\n        \"statusMetadata\": {},\n        \"tabIdMetadata\": {},\n        \"tabOrderMetadata\": {},\n        \"underlineMetadata\": {},\n        \"valueMetadata\": {},\n        \"xPositionMetadata\": {},\n        \"yPositionMetadata\": {}\n      }\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"tooltipMetadata\": {},\n    \"valueMetadata\": {}\n  }\n]",
			"description": "A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "radioGroupTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Sign Here Tabs",
			"name": "signHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"stamp\": {\n      \"dateStampProperties\": {},\n      \"errorDetails\": {}\n    },\n    \"stampTypeMetadata\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Signer Attachment Tabs",
			"name": "signerAttachmentTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signerAttachmentTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Smart Section Tabs",
			"name": "smartSectionTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"displaySettings\": {\n      \"collapsibleSettings\": {}\n    },\n    \"documentIdMetadata\": {},\n    \"endPosition\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"startPosition\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.",
			"routing": {
				"send": {
					"property": "smartSectionTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Ssn Tabs",
			"name": "ssnTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "ssnTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Tab Groups",
			"name": "tabGroups",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"groupLabelMetadata\": {},\n    \"groupRuleMetadata\": {},\n    \"heightMetadata\": {},\n    \"maximumAllowedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"minimumRequiredMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabScopeMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
			"routing": {
				"send": {
					"property": "tabGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Text Tabs",
			"name": "textTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "textTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Title Tabs",
			"name": "titleTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "titleTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "View Tabs",
			"name": "viewTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "viewTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Zip Tabs",
			"name": "zipTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"useDash4Metadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "zipTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Delete Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Page Numbers",
			"name": "page_numbers",
			"description": "Filters for tabs that occur on the pages that you specify. Enter as a comma-separated list of page Guids.\n\nExample: `page_numbers=2,6`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_numbers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Get Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Approve Tabs",
			"name": "approveTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "approveTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Checkbox Tabs",
			"name": "checkboxTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"selectedMetadata\": {},\n    \"selectedOriginalMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "checkboxTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Comment Thread Tabs",
			"name": "commentThreadTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"comments\": [\n      {\n        \"mentions\": [\n          null\n        ],\n        \"visibleTo\": [\n          null\n        ]\n      }\n    ],\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
			"routing": {
				"send": {
					"property": "commentThreadTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission County Tabs",
			"name": "commissionCountyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionCountyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Expiration Tabs",
			"name": "commissionExpirationTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionExpirationTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Number Tabs",
			"name": "commissionNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission State Tabs",
			"name": "commissionStateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionStateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Company Tabs",
			"name": "companyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
			"routing": {
				"send": {
					"property": "companyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Currency Tabs",
			"name": "currencyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "currencyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Signed Tabs",
			"name": "dateSignedTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateSignedTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Tabs",
			"name": "dateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Decline Tabs",
			"name": "declineTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"declineReasonMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "declineTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Draw Tabs",
			"name": "drawTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.",
			"routing": {
				"send": {
					"property": "drawTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Address Tabs",
			"name": "emailAddressTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailAddressTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Tabs",
			"name": "emailTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID Tabs",
			"name": "envelopeIdTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
			"routing": {
				"send": {
					"property": "envelopeIdTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "First Name Tabs",
			"name": "firstNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
			"routing": {
				"send": {
					"property": "firstNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Formula Tabs",
			"name": "formulaTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"hiddenMetadata\": {},\n    \"isPaymentAmountMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"paymentDetails\": {\n      \"allowedPaymentMethods\": [\n        null\n      ],\n      \"currencyCodeMetadata\": {},\n      \"gatewayAccountIdMetadata\": {},\n      \"lineItems\": [\n        {}\n      ],\n      \"signerValues\": {},\n      \"total\": {}\n    },\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"roundDecimalPlacesMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "formulaTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Full Name Tabs",
			"name": "fullNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "fullNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Initial Here Tabs",
			"name": "initialHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "initialHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Last Name Tabs",
			"name": "lastNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "lastNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "List Tabs",
			"name": "listTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"listItems\": [\n      {\n        \"selectedMetadata\": {},\n        \"textMetadata\": {},\n        \"valueMetadata\": {}\n      }\n    ],\n    \"listSelectedValueMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "listTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notarize Tabs",
			"name": "notarizeTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "notarizeTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notary Seal Tabs",
			"name": "notarySealTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "notarySealTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Note Tabs",
			"name": "noteTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "noteTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Number Tabs",
			"name": "numberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "numberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Numerical Tabs",
			"name": "numericalTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "numericalTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Tabs",
			"name": "phoneNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "phoneNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Poly Line Overlay Tabs",
			"name": "polyLineOverlayTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"graphicsContext\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"polyLines\": [\n      {}\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
			"routing": {
				"send": {
					"property": "polyLineOverlayTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Prefill Tabs",
			"name": "prefillTabs",
			"type": "json",
			"default": "{\n  \"checkboxTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"lockedMetadata\": {},\n      \"mergeField\": {\n        \"allowSenderToEditMetadata\": {},\n        \"configurationTypeMetadata\": {},\n        \"pathExtended\": [\n          {}\n        ],\n        \"pathExtendedMetadata\": {},\n        \"pathMetadata\": {},\n        \"rowMetadata\": {},\n        \"writeBackMetadata\": {}\n      },\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"selectedMetadata\": {},\n      \"selectedOriginalMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"dateTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"emailTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"numberTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"radioGroupTabs\": [\n    {\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"groupNameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"radios\": [\n        {\n          \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n          \"anchorCaseSensitiveMetadata\": {},\n          \"anchorHorizontalAlignmentMetadata\": {},\n          \"anchorIgnoreIfNotPresentMetadata\": {},\n          \"anchorMatchWholeWordMetadata\": {},\n          \"anchorStringMetadata\": {},\n          \"anchorTabProcessorVersionMetadata\": {},\n          \"anchorUnitsMetadata\": {},\n          \"anchorXOffsetMetadata\": {},\n          \"anchorYOffsetMetadata\": {},\n          \"boldMetadata\": {},\n          \"captionMetadata\": {},\n          \"errorDetails\": {},\n          \"fontColorMetadata\": {},\n          \"fontMetadata\": {},\n          \"fontSizeMetadata\": {},\n          \"italicMetadata\": {},\n          \"lockedMetadata\": {},\n          \"pageNumberMetadata\": {},\n          \"requiredMetadata\": {},\n          \"selectedMetadata\": {},\n          \"statusMetadata\": {},\n          \"tabIdMetadata\": {},\n          \"tabOrderMetadata\": {},\n          \"underlineMetadata\": {},\n          \"valueMetadata\": {},\n          \"xPositionMetadata\": {},\n          \"yPositionMetadata\": {}\n        }\n      ],\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"tooltipMetadata\": {},\n      \"valueMetadata\": {}\n    }\n  ],\n  \"senderCompanyTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"senderNameTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"ssnTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"tabGroups\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"groupLabelMetadata\": {},\n      \"groupRuleMetadata\": {},\n      \"heightMetadata\": {},\n      \"maximumAllowedMetadata\": {},\n      \"mergeField\": {},\n      \"minimumRequiredMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabScopeMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"textTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"zipTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"useDash4Metadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ]\n}",
			"description": "Prefill tabs are tabs\nthat the sender can fill in\nbefore the envelope is sent.\nThey are sometimes called\nsender tags or pre-fill fields.\n\nOnly the following tab types can be\nprefill tabs:\n\n- text\n- check boxes\n- radio buttons\n\n\n\n[Pre-Fill Your Own Document Fields][app]\ndescribes how prefill tabs\nwork in the web application.\n\n\n[Customize your envelopes with pre-fill fields][catblog]\nshows how to use prefill tabs\nin your application using the eSignature\nSDKs.\n\n[app]:      https://support.docusign.com/en/guides/ndse-user-guide-prefill-fields\n[catblog]:  https://www.docusign.com/blog/developers/common-api-tasks-customize-your-envelopes-pre-fill-fields",
			"routing": {
				"send": {
					"property": "prefillTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Radio Group Tabs",
			"name": "radioGroupTabs",
			"type": "json",
			"default": "[\n  {\n    \"conditionalParentLabelMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"conditionalParentValueMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"groupNameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"radios\": [\n      {\n        \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n        \"anchorCaseSensitiveMetadata\": {},\n        \"anchorHorizontalAlignmentMetadata\": {},\n        \"anchorIgnoreIfNotPresentMetadata\": {},\n        \"anchorMatchWholeWordMetadata\": {},\n        \"anchorStringMetadata\": {},\n        \"anchorTabProcessorVersionMetadata\": {},\n        \"anchorUnitsMetadata\": {},\n        \"anchorXOffsetMetadata\": {},\n        \"anchorYOffsetMetadata\": {},\n        \"boldMetadata\": {},\n        \"captionMetadata\": {},\n        \"errorDetails\": {},\n        \"fontColorMetadata\": {},\n        \"fontMetadata\": {},\n        \"fontSizeMetadata\": {},\n        \"italicMetadata\": {},\n        \"lockedMetadata\": {},\n        \"pageNumberMetadata\": {},\n        \"requiredMetadata\": {},\n        \"selectedMetadata\": {},\n        \"statusMetadata\": {},\n        \"tabIdMetadata\": {},\n        \"tabOrderMetadata\": {},\n        \"underlineMetadata\": {},\n        \"valueMetadata\": {},\n        \"xPositionMetadata\": {},\n        \"yPositionMetadata\": {}\n      }\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"tooltipMetadata\": {},\n    \"valueMetadata\": {}\n  }\n]",
			"description": "A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "radioGroupTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Sign Here Tabs",
			"name": "signHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"stamp\": {\n      \"dateStampProperties\": {},\n      \"errorDetails\": {}\n    },\n    \"stampTypeMetadata\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Signer Attachment Tabs",
			"name": "signerAttachmentTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signerAttachmentTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Smart Section Tabs",
			"name": "smartSectionTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"displaySettings\": {\n      \"collapsibleSettings\": {}\n    },\n    \"documentIdMetadata\": {},\n    \"endPosition\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"startPosition\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.",
			"routing": {
				"send": {
					"property": "smartSectionTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Ssn Tabs",
			"name": "ssnTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "ssnTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Tab Groups",
			"name": "tabGroups",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"groupLabelMetadata\": {},\n    \"groupRuleMetadata\": {},\n    \"heightMetadata\": {},\n    \"maximumAllowedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"minimumRequiredMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabScopeMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
			"routing": {
				"send": {
					"property": "tabGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Text Tabs",
			"name": "textTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "textTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Title Tabs",
			"name": "titleTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "titleTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "View Tabs",
			"name": "viewTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "viewTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Zip Tabs",
			"name": "zipTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"useDash4Metadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "zipTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Post Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/documents/{documentId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Document ID",
			"name": "documentId",
			"required": true,
			"description": "The unique ID of the document within the envelope.\n\nUnlike other IDs in the eSignature API,\nyou specify the `documentId` yourself.\nTypically the first document has the ID\n`1`, the second document `2`, and so on,\nbut you can use any numbering scheme\nthat fits within a 32-bit signed integer\n(1 through 2147483647).\n\n\nTab objects have a `documentId` property\nthat specifies the document on which to place\nthe tab.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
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
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Approve Tabs",
			"name": "approveTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "approveTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Checkbox Tabs",
			"name": "checkboxTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"selectedMetadata\": {},\n    \"selectedOriginalMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "checkboxTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Comment Thread Tabs",
			"name": "commentThreadTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"comments\": [\n      {\n        \"mentions\": [\n          null\n        ],\n        \"visibleTo\": [\n          null\n        ]\n      }\n    ],\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
			"routing": {
				"send": {
					"property": "commentThreadTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission County Tabs",
			"name": "commissionCountyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionCountyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Expiration Tabs",
			"name": "commissionExpirationTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionExpirationTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission Number Tabs",
			"name": "commissionNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Commission State Tabs",
			"name": "commissionStateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "commissionStateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Company Tabs",
			"name": "companyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
			"routing": {
				"send": {
					"property": "companyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Currency Tabs",
			"name": "currencyTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "currencyTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Signed Tabs",
			"name": "dateSignedTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateSignedTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Date Tabs",
			"name": "dateTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "dateTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Decline Tabs",
			"name": "declineTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"declineReasonMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "declineTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Draw Tabs",
			"name": "drawTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.",
			"routing": {
				"send": {
					"property": "drawTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Address Tabs",
			"name": "emailAddressTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailAddressTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Email Tabs",
			"name": "emailTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "emailTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID Tabs",
			"name": "envelopeIdTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
			"routing": {
				"send": {
					"property": "envelopeIdTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "First Name Tabs",
			"name": "firstNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
			"routing": {
				"send": {
					"property": "firstNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Formula Tabs",
			"name": "formulaTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"hiddenMetadata\": {},\n    \"isPaymentAmountMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"paymentDetails\": {\n      \"allowedPaymentMethods\": [\n        null\n      ],\n      \"currencyCodeMetadata\": {},\n      \"gatewayAccountIdMetadata\": {},\n      \"lineItems\": [\n        {}\n      ],\n      \"signerValues\": {},\n      \"total\": {}\n    },\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"roundDecimalPlacesMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "formulaTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Full Name Tabs",
			"name": "fullNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "fullNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Initial Here Tabs",
			"name": "initialHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "initialHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Last Name Tabs",
			"name": "lastNameTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "lastNameTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "List Tabs",
			"name": "listTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"listItems\": [\n      {\n        \"selectedMetadata\": {},\n        \"textMetadata\": {},\n        \"valueMetadata\": {}\n      }\n    ],\n    \"listSelectedValueMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "listTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notarize Tabs",
			"name": "notarizeTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "notarizeTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Notary Seal Tabs",
			"name": "notarySealTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "notarySealTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Note Tabs",
			"name": "noteTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "noteTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Number Tabs",
			"name": "numberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "numberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Numerical Tabs",
			"name": "numericalTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "numericalTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Tabs",
			"name": "phoneNumberTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
			"routing": {
				"send": {
					"property": "phoneNumberTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Poly Line Overlay Tabs",
			"name": "polyLineOverlayTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"graphicsContext\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"polyLines\": [\n      {}\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
			"routing": {
				"send": {
					"property": "polyLineOverlayTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Prefill Tabs",
			"name": "prefillTabs",
			"type": "json",
			"default": "{\n  \"checkboxTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"lockedMetadata\": {},\n      \"mergeField\": {\n        \"allowSenderToEditMetadata\": {},\n        \"configurationTypeMetadata\": {},\n        \"pathExtended\": [\n          {}\n        ],\n        \"pathExtendedMetadata\": {},\n        \"pathMetadata\": {},\n        \"rowMetadata\": {},\n        \"writeBackMetadata\": {}\n      },\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"selectedMetadata\": {},\n      \"selectedOriginalMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"dateTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"emailTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"numberTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"radioGroupTabs\": [\n    {\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"groupNameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"radios\": [\n        {\n          \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n          \"anchorCaseSensitiveMetadata\": {},\n          \"anchorHorizontalAlignmentMetadata\": {},\n          \"anchorIgnoreIfNotPresentMetadata\": {},\n          \"anchorMatchWholeWordMetadata\": {},\n          \"anchorStringMetadata\": {},\n          \"anchorTabProcessorVersionMetadata\": {},\n          \"anchorUnitsMetadata\": {},\n          \"anchorXOffsetMetadata\": {},\n          \"anchorYOffsetMetadata\": {},\n          \"boldMetadata\": {},\n          \"captionMetadata\": {},\n          \"errorDetails\": {},\n          \"fontColorMetadata\": {},\n          \"fontMetadata\": {},\n          \"fontSizeMetadata\": {},\n          \"italicMetadata\": {},\n          \"lockedMetadata\": {},\n          \"pageNumberMetadata\": {},\n          \"requiredMetadata\": {},\n          \"selectedMetadata\": {},\n          \"statusMetadata\": {},\n          \"tabIdMetadata\": {},\n          \"tabOrderMetadata\": {},\n          \"underlineMetadata\": {},\n          \"valueMetadata\": {},\n          \"xPositionMetadata\": {},\n          \"yPositionMetadata\": {}\n        }\n      ],\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"tooltipMetadata\": {},\n      \"valueMetadata\": {}\n    }\n  ],\n  \"senderCompanyTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"senderNameTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"ssnTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"tabGroups\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"captionMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"groupLabelMetadata\": {},\n      \"groupRuleMetadata\": {},\n      \"heightMetadata\": {},\n      \"maximumAllowedMetadata\": {},\n      \"mergeField\": {},\n      \"minimumRequiredMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabScopeMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"textTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"formulaMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ],\n  \"zipTabs\": [\n    {\n      \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n      \"anchorCaseSensitiveMetadata\": {},\n      \"anchorHorizontalAlignmentMetadata\": {},\n      \"anchorIgnoreIfNotPresentMetadata\": {},\n      \"anchorMatchWholeWordMetadata\": {},\n      \"anchorStringMetadata\": {},\n      \"anchorTabProcessorVersionMetadata\": {},\n      \"anchorUnitsMetadata\": {},\n      \"anchorXOffsetMetadata\": {},\n      \"anchorYOffsetMetadata\": {},\n      \"boldMetadata\": {},\n      \"captionMetadata\": {},\n      \"concealValueOnDocumentMetadata\": {},\n      \"conditionalParentLabelMetadata\": {},\n      \"conditionalParentValueMetadata\": {},\n      \"customTabIdMetadata\": {},\n      \"disableAutoSizeMetadata\": {},\n      \"documentIdMetadata\": {},\n      \"errorDetails\": {},\n      \"fontColorMetadata\": {},\n      \"fontMetadata\": {},\n      \"fontSizeMetadata\": {},\n      \"formOrderMetadata\": {},\n      \"formPageLabelMetadata\": {},\n      \"formPageNumberMetadata\": {},\n      \"heightMetadata\": {},\n      \"italicMetadata\": {},\n      \"localePolicy\": {},\n      \"lockedMetadata\": {},\n      \"maxLengthMetadata\": {},\n      \"mergeField\": {},\n      \"nameMetadata\": {},\n      \"originalValueMetadata\": {},\n      \"pageNumberMetadata\": {},\n      \"recipientIdGuidMetadata\": {},\n      \"recipientIdMetadata\": {},\n      \"requireAllMetadata\": {},\n      \"requireInitialOnSharedChangeMetadata\": {},\n      \"requiredMetadata\": {},\n      \"senderRequiredMetadata\": {},\n      \"shareToRecipientsMetadata\": {},\n      \"sharedMetadata\": {},\n      \"smartContractInformation\": {},\n      \"statusMetadata\": {},\n      \"tabGroupLabels\": [\n        null\n      ],\n      \"tabGroupLabelsMetadata\": {},\n      \"tabIdMetadata\": {},\n      \"tabLabelMetadata\": {},\n      \"tabOrderMetadata\": {},\n      \"tabTypeMetadata\": {},\n      \"templateLockedMetadata\": {},\n      \"templateRequiredMetadata\": {},\n      \"toolTipMetadata\": {},\n      \"underlineMetadata\": {},\n      \"useDash4Metadata\": {},\n      \"validationMessageMetadata\": {},\n      \"validationPatternMetadata\": {},\n      \"valueMetadata\": {},\n      \"widthMetadata\": {},\n      \"xPositionMetadata\": {},\n      \"yPositionMetadata\": {}\n    }\n  ]\n}",
			"description": "Prefill tabs are tabs\nthat the sender can fill in\nbefore the envelope is sent.\nThey are sometimes called\nsender tags or pre-fill fields.\n\nOnly the following tab types can be\nprefill tabs:\n\n- text\n- check boxes\n- radio buttons\n\n\n\n[Pre-Fill Your Own Document Fields][app]\ndescribes how prefill tabs\nwork in the web application.\n\n\n[Customize your envelopes with pre-fill fields][catblog]\nshows how to use prefill tabs\nin your application using the eSignature\nSDKs.\n\n[app]:      https://support.docusign.com/en/guides/ndse-user-guide-prefill-fields\n[catblog]:  https://www.docusign.com/blog/developers/common-api-tasks-customize-your-envelopes-pre-fill-fields",
			"routing": {
				"send": {
					"property": "prefillTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Radio Group Tabs",
			"name": "radioGroupTabs",
			"type": "json",
			"default": "[\n  {\n    \"conditionalParentLabelMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"conditionalParentValueMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"groupNameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"radios\": [\n      {\n        \"anchorAllowWhiteSpaceInCharactersMetadata\": {},\n        \"anchorCaseSensitiveMetadata\": {},\n        \"anchorHorizontalAlignmentMetadata\": {},\n        \"anchorIgnoreIfNotPresentMetadata\": {},\n        \"anchorMatchWholeWordMetadata\": {},\n        \"anchorStringMetadata\": {},\n        \"anchorTabProcessorVersionMetadata\": {},\n        \"anchorUnitsMetadata\": {},\n        \"anchorXOffsetMetadata\": {},\n        \"anchorYOffsetMetadata\": {},\n        \"boldMetadata\": {},\n        \"captionMetadata\": {},\n        \"errorDetails\": {},\n        \"fontColorMetadata\": {},\n        \"fontMetadata\": {},\n        \"fontSizeMetadata\": {},\n        \"italicMetadata\": {},\n        \"lockedMetadata\": {},\n        \"pageNumberMetadata\": {},\n        \"requiredMetadata\": {},\n        \"selectedMetadata\": {},\n        \"statusMetadata\": {},\n        \"tabIdMetadata\": {},\n        \"tabOrderMetadata\": {},\n        \"underlineMetadata\": {},\n        \"valueMetadata\": {},\n        \"xPositionMetadata\": {},\n        \"yPositionMetadata\": {}\n      }\n    ],\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"tooltipMetadata\": {},\n    \"valueMetadata\": {}\n  }\n]",
			"description": "A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "radioGroupTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Sign Here Tabs",
			"name": "signHereTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"stamp\": {\n      \"dateStampProperties\": {},\n      \"errorDetails\": {}\n    },\n    \"stampTypeMetadata\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signHereTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Signer Attachment Tabs",
			"name": "signerAttachmentTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"optionalMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"scaleValueMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "signerAttachmentTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Smart Section Tabs",
			"name": "smartSectionTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"displaySettings\": {\n      \"collapsibleSettings\": {}\n    },\n    \"documentIdMetadata\": {},\n    \"endPosition\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"lockedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"overlayTypeMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"startPosition\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.",
			"routing": {
				"send": {
					"property": "smartSectionTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Ssn Tabs",
			"name": "ssnTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "ssnTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Tab Groups",
			"name": "tabGroups",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"groupLabelMetadata\": {},\n    \"groupRuleMetadata\": {},\n    \"heightMetadata\": {},\n    \"maximumAllowedMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"minimumRequiredMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabScopeMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
			"routing": {
				"send": {
					"property": "tabGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Text Tabs",
			"name": "textTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"formulaMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "textTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Title Tabs",
			"name": "titleTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "titleTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "View Tabs",
			"name": "viewTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"buttonTextMetadata\": {},\n    \"captionMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requiredMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "viewTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
		{
			"displayName": "Zip Tabs",
			"name": "zipTabs",
			"type": "json",
			"default": "[\n  {\n    \"anchorAllowWhiteSpaceInCharactersMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"anchorCaseSensitiveMetadata\": {},\n    \"anchorHorizontalAlignmentMetadata\": {},\n    \"anchorIgnoreIfNotPresentMetadata\": {},\n    \"anchorMatchWholeWordMetadata\": {},\n    \"anchorStringMetadata\": {},\n    \"anchorTabProcessorVersionMetadata\": {},\n    \"anchorUnitsMetadata\": {},\n    \"anchorXOffsetMetadata\": {},\n    \"anchorYOffsetMetadata\": {},\n    \"boldMetadata\": {},\n    \"captionMetadata\": {},\n    \"concealValueOnDocumentMetadata\": {},\n    \"conditionalParentLabelMetadata\": {},\n    \"conditionalParentValueMetadata\": {},\n    \"customTabIdMetadata\": {},\n    \"disableAutoSizeMetadata\": {},\n    \"documentIdMetadata\": {},\n    \"errorDetails\": {},\n    \"fontColorMetadata\": {},\n    \"fontMetadata\": {},\n    \"fontSizeMetadata\": {},\n    \"formOrderMetadata\": {},\n    \"formPageLabelMetadata\": {},\n    \"formPageNumberMetadata\": {},\n    \"heightMetadata\": {},\n    \"italicMetadata\": {},\n    \"localePolicy\": {},\n    \"lockedMetadata\": {},\n    \"maxLengthMetadata\": {},\n    \"mergeField\": {\n      \"allowSenderToEditMetadata\": {},\n      \"configurationTypeMetadata\": {},\n      \"pathExtended\": [\n        {}\n      ],\n      \"pathExtendedMetadata\": {},\n      \"pathMetadata\": {},\n      \"rowMetadata\": {},\n      \"writeBackMetadata\": {}\n    },\n    \"nameMetadata\": {},\n    \"originalValueMetadata\": {},\n    \"pageNumberMetadata\": {},\n    \"recipientIdGuidMetadata\": {},\n    \"recipientIdMetadata\": {},\n    \"requireAllMetadata\": {},\n    \"requireInitialOnSharedChangeMetadata\": {},\n    \"requiredMetadata\": {},\n    \"senderRequiredMetadata\": {},\n    \"shareToRecipientsMetadata\": {},\n    \"sharedMetadata\": {},\n    \"smartContractInformation\": {},\n    \"statusMetadata\": {},\n    \"tabGroupLabels\": [\n      null\n    ],\n    \"tabGroupLabelsMetadata\": {},\n    \"tabIdMetadata\": {},\n    \"tabLabelMetadata\": {},\n    \"tabOrderMetadata\": {},\n    \"tabTypeMetadata\": {},\n    \"templateLockedMetadata\": {},\n    \"templateRequiredMetadata\": {},\n    \"toolTipMetadata\": {},\n    \"underlineMetadata\": {},\n    \"useDash4Metadata\": {},\n    \"validationMessageMetadata\": {},\n    \"validationPatternMetadata\": {},\n    \"valueMetadata\": {},\n    \"widthMetadata\": {},\n    \"xPositionMetadata\": {},\n    \"yPositionMetadata\": {}\n  }\n]",
			"description": "A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
			"routing": {
				"send": {
					"property": "zipTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Template Document Tabs"
					],
					"operation": [
						"Tabs Put Template Document Tabs"
					]
				}
			}
		},
];
