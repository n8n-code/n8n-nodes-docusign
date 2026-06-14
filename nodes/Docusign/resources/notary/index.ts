import type { INodeProperties } from 'n8n-workflow';

export const notaryDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					]
				}
			},
			"options": [
				{
					"name": "Notary Get Notary",
					"value": "Notary Get Notary",
					"action": "Gets settings for a  notary user.",
					"description": "Gets settings for a notary user.\nThe current user must be a notary.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/current_user/notary"
						}
					}
				},
				{
					"name": "Notary Post Notary",
					"value": "Notary Post Notary",
					"action": "Registers the current user as a notary.",
					"description": "Registers the current user as a notary.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/current_user/notary"
						}
					}
				},
				{
					"name": "Notary Put Notary",
					"value": "Notary Put Notary",
					"action": "Updates notary information for the current user.",
					"description": "Updates notary information for the current user.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/current_user/notary"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/current_user/notary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Get Notary"
					]
				}
			}
		},
		{
			"displayName": "Include Jurisdictions",
			"name": "include_jurisdictions",
			"description": "When **true,** the response will include a `jurisdiction` property that contains an array of all supported jurisdictions for the current user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_jurisdictions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Get Notary"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/current_user/notary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Post Notary"
					]
				}
			}
		},
		{
			"displayName": "Created Date",
			"name": "createdDate",
			"type": "string",
			"default": "",
			"description": "The creation date of the account in UTC timedate format.",
			"routing": {
				"send": {
					"property": "createdDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Post Notary"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "string",
			"default": "",
			"description": "The date the this object was created.",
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
						"Notary"
					],
					"operation": [
						"Notary Post Notary"
					]
				}
			}
		},
		{
			"displayName": "Searchable",
			"name": "searchable",
			"type": "string",
			"default": "",
			"description": "When **true,** this notary is searchable.",
			"routing": {
				"send": {
					"property": "searchable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Post Notary"
					]
				}
			}
		},
		{
			"displayName": "User Info",
			"name": "userInfo",
			"type": "json",
			"default": "{\n  \"connectConfigurations\": [\n    {\n      \"senderSearchableItems\": [\n        null\n      ]\n    }\n  ],\n  \"customSettings\": [\n    {\n      \"errorDetails\": {}\n    }\n  ],\n  \"errorDetails\": {},\n  \"forgottenPasswordInfo\": {},\n  \"groupList\": [\n    {\n      \"errorDetails\": {},\n      \"users\": [\n        {\n          \"errorDetails\": {}\n        }\n      ]\n    }\n  ],\n  \"homeAddress\": {},\n  \"userSettings\": {\n    \"accountManagementGranular\": {\n      \"canManageAccountSecuritySettingsMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"canManageAccountSettingsMetadata\": {},\n      \"canManageAdminsMetadata\": {},\n      \"canManageConnectMetadata\": {},\n      \"canManageDocumentRetentionMetadata\": {},\n      \"canManageEnvelopeTransferMetadata\": {},\n      \"canManageGroupsButNotUsersMetadata\": {},\n      \"canManageJointAgreementsMetadata\": {},\n      \"canManageReportingMetadata\": {},\n      \"canManageSharingMetadata\": {},\n      \"canManageSigningGroupsMetadata\": {},\n      \"canManageStampsMetadata\": {},\n      \"canManageUsersMetadata\": {}\n    },\n    \"adminOnlyMetadata\": {},\n    \"allowEnvelopeTransferToMetadata\": {},\n    \"allowEsealRecipientsMetadata\": {},\n    \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n    \"allowRecipientLanguageSelectionMetadata\": {},\n    \"allowSendOnBehalfOfMetadata\": {},\n    \"allowSupplementalDocumentsMetadata\": {},\n    \"apiAccountWideAccessMetadata\": {},\n    \"apiCanExportACMetadata\": {},\n    \"bulkSendMetadata\": {},\n    \"canChargeAccountMetadata\": {},\n    \"canEditSharedAddressbookMetadata\": {},\n    \"canLockEnvelopesMetadata\": {},\n    \"canManageAccountMetadata\": {},\n    \"canManageDistributorMetadata\": {},\n    \"canManageTemplatesMetadata\": {},\n    \"canSendAPIRequestsMetadata\": {},\n    \"canSendEnvelopeMetadata\": {},\n    \"canSendEnvelopesViaSMSMetadata\": {},\n    \"canSignEnvelopeMetadata\": {},\n    \"canUseScratchpadMetadata\": {},\n    \"canUseSmartContractsMetadata\": {},\n    \"disableDocumentUploadMetadata\": {},\n    \"disableOtherActionsMetadata\": {},\n    \"enableDSProMetadata\": {},\n    \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n    \"enableSequentialSigningAPIMetadata\": {},\n    \"enableSequentialSigningUIMetadata\": {},\n    \"enableSignOnPaperOverrideMetadata\": {},\n    \"enableSignerAttachmentsMetadata\": {},\n    \"enableTransactionPointMetadata\": {},\n    \"enableVaultingMetadata\": {},\n    \"localeMetadata\": {},\n    \"localePolicy\": {\n      \"addressFormatMetadata\": {},\n      \"calendarTypeMetadata\": {},\n      \"cultureNameMetadata\": {},\n      \"currencyCodeMetadata\": {},\n      \"currencyNegativeFormatMetadata\": {},\n      \"currencyPositiveFormatMetadata\": {},\n      \"dateFormatMetadata\": {},\n      \"initialFormatMetadata\": {},\n      \"nameFormatMetadata\": {},\n      \"signDateFormatMetadata\": {},\n      \"signTimeFormatMetadata\": {},\n      \"timeFormatMetadata\": {},\n      \"timeZoneMetadata\": {}\n    },\n    \"manageClickwrapsModeMetadata\": {},\n    \"modifiedByMetadata\": {},\n    \"modifiedDateMetadata\": {},\n    \"modifiedPageMetadata\": {},\n    \"newSendUIMetadata\": {},\n    \"powerFormModeMetadata\": {},\n    \"recipientViewedNotificationMetadata\": {},\n    \"sealIdentifiers\": [\n      {}\n    ],\n    \"selfSignedRecipientEmailDocumentMetadata\": {},\n    \"senderEmailNotifications\": {},\n    \"signerEmailNotifications\": {},\n    \"supplementalDocumentsMustAcceptMetadata\": {},\n    \"supplementalDocumentsMustReadMetadata\": {},\n    \"supplementalDocumentsMustViewMetadata\": {},\n    \"templateActiveCreationMetadata\": {},\n    \"templateApplyNotifyMetadata\": {},\n    \"templateAutoMatchingMetadata\": {},\n    \"templateMatchingSensitivityMetadata\": {},\n    \"templatePageLevelMatchingMetadata\": {},\n    \"timezoneDSTMetadata\": {},\n    \"timezoneMaskMetadata\": {},\n    \"timezoneOffsetMetadata\": {},\n    \"timezoneSendingPrefMetadata\": {},\n    \"timezoneSigningPrefMetadata\": {},\n    \"transactionPointSiteNameURLMetadata\": {},\n    \"transactionPointUserNameMetadata\": {},\n    \"vaultingModeMetadata\": {},\n    \"webFormsMetadata\": {}\n  },\n  \"workAddress\": {}\n}",
			"description": "User information.",
			"routing": {
				"send": {
					"property": "userInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Post Notary"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/current_user/notary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Put Notary"
					]
				}
			}
		},
		{
			"displayName": "Created Date",
			"name": "createdDate",
			"type": "string",
			"default": "",
			"description": "The creation date of the account in UTC timedate format.",
			"routing": {
				"send": {
					"property": "createdDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Put Notary"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "string",
			"default": "",
			"description": "The date the this object was created.",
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
						"Notary"
					],
					"operation": [
						"Notary Put Notary"
					]
				}
			}
		},
		{
			"displayName": "Searchable",
			"name": "searchable",
			"type": "string",
			"default": "",
			"description": "When **true,** this notary is searchable.",
			"routing": {
				"send": {
					"property": "searchable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Put Notary"
					]
				}
			}
		},
		{
			"displayName": "User Info",
			"name": "userInfo",
			"type": "json",
			"default": "{\n  \"connectConfigurations\": [\n    {\n      \"senderSearchableItems\": [\n        null\n      ]\n    }\n  ],\n  \"customSettings\": [\n    {\n      \"errorDetails\": {}\n    }\n  ],\n  \"errorDetails\": {},\n  \"forgottenPasswordInfo\": {},\n  \"groupList\": [\n    {\n      \"errorDetails\": {},\n      \"users\": [\n        {\n          \"errorDetails\": {}\n        }\n      ]\n    }\n  ],\n  \"homeAddress\": {},\n  \"userSettings\": {\n    \"accountManagementGranular\": {\n      \"canManageAccountSecuritySettingsMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"canManageAccountSettingsMetadata\": {},\n      \"canManageAdminsMetadata\": {},\n      \"canManageConnectMetadata\": {},\n      \"canManageDocumentRetentionMetadata\": {},\n      \"canManageEnvelopeTransferMetadata\": {},\n      \"canManageGroupsButNotUsersMetadata\": {},\n      \"canManageJointAgreementsMetadata\": {},\n      \"canManageReportingMetadata\": {},\n      \"canManageSharingMetadata\": {},\n      \"canManageSigningGroupsMetadata\": {},\n      \"canManageStampsMetadata\": {},\n      \"canManageUsersMetadata\": {}\n    },\n    \"adminOnlyMetadata\": {},\n    \"allowEnvelopeTransferToMetadata\": {},\n    \"allowEsealRecipientsMetadata\": {},\n    \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n    \"allowRecipientLanguageSelectionMetadata\": {},\n    \"allowSendOnBehalfOfMetadata\": {},\n    \"allowSupplementalDocumentsMetadata\": {},\n    \"apiAccountWideAccessMetadata\": {},\n    \"apiCanExportACMetadata\": {},\n    \"bulkSendMetadata\": {},\n    \"canChargeAccountMetadata\": {},\n    \"canEditSharedAddressbookMetadata\": {},\n    \"canLockEnvelopesMetadata\": {},\n    \"canManageAccountMetadata\": {},\n    \"canManageDistributorMetadata\": {},\n    \"canManageTemplatesMetadata\": {},\n    \"canSendAPIRequestsMetadata\": {},\n    \"canSendEnvelopeMetadata\": {},\n    \"canSendEnvelopesViaSMSMetadata\": {},\n    \"canSignEnvelopeMetadata\": {},\n    \"canUseScratchpadMetadata\": {},\n    \"canUseSmartContractsMetadata\": {},\n    \"disableDocumentUploadMetadata\": {},\n    \"disableOtherActionsMetadata\": {},\n    \"enableDSProMetadata\": {},\n    \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n    \"enableSequentialSigningAPIMetadata\": {},\n    \"enableSequentialSigningUIMetadata\": {},\n    \"enableSignOnPaperOverrideMetadata\": {},\n    \"enableSignerAttachmentsMetadata\": {},\n    \"enableTransactionPointMetadata\": {},\n    \"enableVaultingMetadata\": {},\n    \"localeMetadata\": {},\n    \"localePolicy\": {\n      \"addressFormatMetadata\": {},\n      \"calendarTypeMetadata\": {},\n      \"cultureNameMetadata\": {},\n      \"currencyCodeMetadata\": {},\n      \"currencyNegativeFormatMetadata\": {},\n      \"currencyPositiveFormatMetadata\": {},\n      \"dateFormatMetadata\": {},\n      \"initialFormatMetadata\": {},\n      \"nameFormatMetadata\": {},\n      \"signDateFormatMetadata\": {},\n      \"signTimeFormatMetadata\": {},\n      \"timeFormatMetadata\": {},\n      \"timeZoneMetadata\": {}\n    },\n    \"manageClickwrapsModeMetadata\": {},\n    \"modifiedByMetadata\": {},\n    \"modifiedDateMetadata\": {},\n    \"modifiedPageMetadata\": {},\n    \"newSendUIMetadata\": {},\n    \"powerFormModeMetadata\": {},\n    \"recipientViewedNotificationMetadata\": {},\n    \"sealIdentifiers\": [\n      {}\n    ],\n    \"selfSignedRecipientEmailDocumentMetadata\": {},\n    \"senderEmailNotifications\": {},\n    \"signerEmailNotifications\": {},\n    \"supplementalDocumentsMustAcceptMetadata\": {},\n    \"supplementalDocumentsMustReadMetadata\": {},\n    \"supplementalDocumentsMustViewMetadata\": {},\n    \"templateActiveCreationMetadata\": {},\n    \"templateApplyNotifyMetadata\": {},\n    \"templateAutoMatchingMetadata\": {},\n    \"templateMatchingSensitivityMetadata\": {},\n    \"templatePageLevelMatchingMetadata\": {},\n    \"timezoneDSTMetadata\": {},\n    \"timezoneMaskMetadata\": {},\n    \"timezoneOffsetMetadata\": {},\n    \"timezoneSendingPrefMetadata\": {},\n    \"timezoneSigningPrefMetadata\": {},\n    \"transactionPointSiteNameURLMetadata\": {},\n    \"transactionPointUserNameMetadata\": {},\n    \"vaultingModeMetadata\": {},\n    \"webFormsMetadata\": {}\n  },\n  \"workAddress\": {}\n}",
			"description": "User information.",
			"routing": {
				"send": {
					"property": "userInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary"
					],
					"operation": [
						"Notary Put Notary"
					]
				}
			}
		},
];
