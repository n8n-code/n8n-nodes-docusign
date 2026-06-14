import type { INodeProperties } from 'n8n-workflow';

export const userProfilesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					]
				}
			},
			"options": [
				{
					"name": "User Profile Get Profile",
					"value": "User Profile Get Profile",
					"action": "Retrieves the user profile for a specified user.",
					"description": "Retrieves the user profile information, the privacy settings and personal information (address, phone number, etc.) for the specified user.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/profile"
						}
					}
				},
				{
					"name": "User Profile Put Profile",
					"value": "User Profile Put Profile",
					"action": "Updates the user profile information for the specified user.",
					"description": "Updates the user's detail information, profile information, privacy settings, and personal information in the user ID card.\n\nYou can also change a user's name by changing the information in the `userDetails` property. When changing a user's name, you can either change the information in the `userName` property OR change the information in `firstName`, `middleName`, `lastName, suffixName`, and `title` properties. Changes to `firstName`, `middleName`, `lastName`, `suffixName`, and `title` properties take precedence over changes to the `userName` property.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/profile"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Get Profile"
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
						"User Profiles"
					],
					"operation": [
						"User Profile Get Profile"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Get Profile"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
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
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Address",
			"name": "address",
			"type": "json",
			"default": "{}",
			"description": "Contains address information.",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Authentication Methods",
			"name": "authenticationMethods",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Indicates the authentication methods that the user uses. These properties cannot be modified by the PUT operation. ",
			"routing": {
				"send": {
					"property": "authenticationMethods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Company Name",
			"name": "companyName",
			"type": "string",
			"default": "",
			"description": "The name of the user's company.",
			"routing": {
				"send": {
					"property": "companyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Display Organization Info",
			"name": "displayOrganizationInfo",
			"type": "string",
			"default": "",
			"description": " When **true,** the user's company and title information display on the ID card. ",
			"routing": {
				"send": {
					"property": "displayOrganizationInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Display Personal Info",
			"name": "displayPersonalInfo",
			"type": "string",
			"default": "",
			"description": "When **true,** the user's address and phone number display on the ID card.",
			"routing": {
				"send": {
					"property": "displayPersonalInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Display Profile",
			"name": "displayProfile",
			"type": "string",
			"default": "",
			"description": "When **true,** the user's ID card can be viewed from signed documents and envelope history.",
			"routing": {
				"send": {
					"property": "displayProfile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Display Usage History",
			"name": "displayUsageHistory",
			"type": "string",
			"default": "",
			"description": "When **true,** the user's usage information displays on the ID card.",
			"routing": {
				"send": {
					"property": "displayUsageHistory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Profile Image Uri",
			"name": "profileImageUri",
			"type": "string",
			"default": "",
			"description": "The URL for retrieving the user's profile image.",
			"routing": {
				"send": {
					"property": "profileImageUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The title of the user.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "Usage History",
			"name": "usageHistory",
			"type": "json",
			"default": "{}",
			"description": "A complex element consisting of: \n\n* lastSentDateTime - the date and time the user last sent an envelope. \n* lastSignedDateTime - the date and time the user last signed an envelope.\n* sentCount - the number of envelopes the user has sent.\n* signedCount - the number of envelopes the user has signed.",
			"routing": {
				"send": {
					"property": "usageHistory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "User Details",
			"name": "userDetails",
			"type": "json",
			"default": "{\n  \"connectConfigurations\": [\n    {\n      \"senderSearchableItems\": [\n        null\n      ]\n    }\n  ],\n  \"customSettings\": [\n    {\n      \"errorDetails\": {}\n    }\n  ],\n  \"errorDetails\": {},\n  \"forgottenPasswordInfo\": {},\n  \"groupList\": [\n    {\n      \"errorDetails\": {},\n      \"users\": [\n        {\n          \"errorDetails\": {}\n        }\n      ]\n    }\n  ],\n  \"homeAddress\": {},\n  \"userSettings\": {\n    \"accountManagementGranular\": {\n      \"canManageAccountSecuritySettingsMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"canManageAccountSettingsMetadata\": {},\n      \"canManageAdminsMetadata\": {},\n      \"canManageConnectMetadata\": {},\n      \"canManageDocumentRetentionMetadata\": {},\n      \"canManageEnvelopeTransferMetadata\": {},\n      \"canManageGroupsButNotUsersMetadata\": {},\n      \"canManageJointAgreementsMetadata\": {},\n      \"canManageReportingMetadata\": {},\n      \"canManageSharingMetadata\": {},\n      \"canManageSigningGroupsMetadata\": {},\n      \"canManageStampsMetadata\": {},\n      \"canManageUsersMetadata\": {}\n    },\n    \"adminOnlyMetadata\": {},\n    \"allowEnvelopeTransferToMetadata\": {},\n    \"allowEsealRecipientsMetadata\": {},\n    \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n    \"allowRecipientLanguageSelectionMetadata\": {},\n    \"allowSendOnBehalfOfMetadata\": {},\n    \"allowSupplementalDocumentsMetadata\": {},\n    \"apiAccountWideAccessMetadata\": {},\n    \"apiCanExportACMetadata\": {},\n    \"bulkSendMetadata\": {},\n    \"canChargeAccountMetadata\": {},\n    \"canEditSharedAddressbookMetadata\": {},\n    \"canLockEnvelopesMetadata\": {},\n    \"canManageAccountMetadata\": {},\n    \"canManageDistributorMetadata\": {},\n    \"canManageTemplatesMetadata\": {},\n    \"canSendAPIRequestsMetadata\": {},\n    \"canSendEnvelopeMetadata\": {},\n    \"canSendEnvelopesViaSMSMetadata\": {},\n    \"canSignEnvelopeMetadata\": {},\n    \"canUseScratchpadMetadata\": {},\n    \"canUseSmartContractsMetadata\": {},\n    \"disableDocumentUploadMetadata\": {},\n    \"disableOtherActionsMetadata\": {},\n    \"enableDSProMetadata\": {},\n    \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n    \"enableSequentialSigningAPIMetadata\": {},\n    \"enableSequentialSigningUIMetadata\": {},\n    \"enableSignOnPaperOverrideMetadata\": {},\n    \"enableSignerAttachmentsMetadata\": {},\n    \"enableTransactionPointMetadata\": {},\n    \"enableVaultingMetadata\": {},\n    \"localeMetadata\": {},\n    \"localePolicy\": {\n      \"addressFormatMetadata\": {},\n      \"calendarTypeMetadata\": {},\n      \"cultureNameMetadata\": {},\n      \"currencyCodeMetadata\": {},\n      \"currencyNegativeFormatMetadata\": {},\n      \"currencyPositiveFormatMetadata\": {},\n      \"dateFormatMetadata\": {},\n      \"initialFormatMetadata\": {},\n      \"nameFormatMetadata\": {},\n      \"signDateFormatMetadata\": {},\n      \"signTimeFormatMetadata\": {},\n      \"timeFormatMetadata\": {},\n      \"timeZoneMetadata\": {}\n    },\n    \"manageClickwrapsModeMetadata\": {},\n    \"modifiedByMetadata\": {},\n    \"modifiedDateMetadata\": {},\n    \"modifiedPageMetadata\": {},\n    \"newSendUIMetadata\": {},\n    \"powerFormModeMetadata\": {},\n    \"recipientViewedNotificationMetadata\": {},\n    \"sealIdentifiers\": [\n      {}\n    ],\n    \"selfSignedRecipientEmailDocumentMetadata\": {},\n    \"senderEmailNotifications\": {},\n    \"signerEmailNotifications\": {},\n    \"supplementalDocumentsMustAcceptMetadata\": {},\n    \"supplementalDocumentsMustReadMetadata\": {},\n    \"supplementalDocumentsMustViewMetadata\": {},\n    \"templateActiveCreationMetadata\": {},\n    \"templateApplyNotifyMetadata\": {},\n    \"templateAutoMatchingMetadata\": {},\n    \"templateMatchingSensitivityMetadata\": {},\n    \"templatePageLevelMatchingMetadata\": {},\n    \"timezoneDSTMetadata\": {},\n    \"timezoneMaskMetadata\": {},\n    \"timezoneOffsetMetadata\": {},\n    \"timezoneSendingPrefMetadata\": {},\n    \"timezoneSigningPrefMetadata\": {},\n    \"transactionPointSiteNameURLMetadata\": {},\n    \"transactionPointUserNameMetadata\": {},\n    \"vaultingModeMetadata\": {},\n    \"webFormsMetadata\": {}\n  },\n  \"workAddress\": {}\n}",
			"description": "User information.",
			"routing": {
				"send": {
					"property": "userDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
		{
			"displayName": "User Profile Last Modified Date",
			"name": "userProfileLastModifiedDate",
			"type": "string",
			"default": "",
			"description": "The date and time that the user's profile was last modified.",
			"routing": {
				"send": {
					"property": "userProfileLastModifiedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Profiles"
					],
					"operation": [
						"User Profile Put Profile"
					]
				}
			}
		},
];
