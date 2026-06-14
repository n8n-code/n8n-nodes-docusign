import type { INodeProperties } from 'n8n-workflow';

export const accountPermissionProfilesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					]
				}
			},
			"options": [
				{
					"name": "Permission Profiles Get Permission Profiles",
					"value": "Permission Profiles Get Permission Profiles",
					"action": "Gets a list of permission profiles.",
					"description": "This method returns a list of permission profiles that are associated with an account.\n\nExample:\n\n```json\n{\n  \"permissionProfiles\": [\n    {\n      \"permissionProfileId\": \"1665536\",\n      \"permissionProfileName\": \"Account Administrator\",\n      \"modifiedDateTime\": \"2018-03-26T03:54:40.4470000Z\",\n      \"modifiedByUsername\": \"\"\n    },\n    {\n      \"permissionProfileId\": \"1665537\",\n      \"permissionProfileName\": \"DocuSign Sender\",\n      \"modifiedDateTime\": \"2018-03-26T03:54:40.4470000Z\",\n      \"modifiedByUsername\": \"\"\n    },\n    {\n      \"permissionProfileId\": \"1665538\",\n      \"permissionProfileName\": \"DocuSign Viewer\",\n      \"modifiedDateTime\": \"2016-06-02T01:53:15.6830000Z\",\n      \"modifiedByUsername\": \"\"\n    },\n    {\n      \"permissionProfileId\": \"10325926\",\n      \"permissionProfileName\": \"DS Manage Company Member Accounts\",\n      \"modifiedDateTime\": \"2020-05-15T00:28:36.8230000Z\",\n      \"modifiedByUsername\": \"Nat Irving\"\n    }\n  ]\n}\n```",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/permission_profiles"
						}
					}
				},
				{
					"name": "Permission Profiles Post Permission Profiles",
					"value": "Permission Profiles Post Permission Profiles",
					"action": "Creates a new permission profile for an account.",
					"description": "This method creates a new permission profile for an account.\n\n### Related topics\n\n- [How to create a permission profile](/docs/esign-rest-api/how-to/permission-profile-creating/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/permission_profiles"
						}
					}
				},
				{
					"name": "Permission Profiles Delete Permission Profiles",
					"value": "Permission Profiles Delete Permission Profiles",
					"action": "Deletes a permission profile from an account.",
					"description": "This method deletes a permission profile from an account.\n\nTo delete a permission profile, it must not have any users associated with it. When you use this method to delete a permission profile, you can reassign the users associated with it to a new permission profile at the same time by using the `move_users_to` query parameter.\n\n\n### Related topics\n\n- [How to delete a permission profile](/docs/esign-rest-api/how-to/permission-profile-deleting/)",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/permission_profiles/{{$parameter[\"permissionProfileId\"]}}"
						}
					}
				},
				{
					"name": "Permission Profiles Get Permission Profile",
					"value": "Permission Profiles Get Permission Profile",
					"action": "Returns a permission profile for an account.",
					"description": "This method returns information about a specific permission profile that is associated with an account.\n\n### Related topics\n\n- [How to set a permission profile](/docs/esign-rest-api/how-to/permission-profile-setting/)\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/permission_profiles/{{$parameter[\"permissionProfileId\"]}}"
						}
					}
				},
				{
					"name": "Permission Profiles Put Permission Profiles",
					"value": "Permission Profiles Put Permission Profiles",
					"action": "Updates a permission profile.",
					"description": "This method updates an account permission profile.\n\n### Related topics\n\n- [How to update individual permission settings](/docs/esign-rest-api/how-to/permission-profile-updating/)\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/permission_profiles/{{$parameter[\"permissionProfileId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/permission_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profiles"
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "A comma-separated list of additional properties to return in the response. Valid values are:\n\n- `user_count`: The total number of users associated with the permission profile.\n- `closed_users`: Includes closed users in the `user_count`.\n- `account_management`: The account management settings.\n- `metadata`: Metadata indicating whether the properties associated with the account permission profile are editable.\n\nExample: `user_count,closed_users`\n",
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/permission_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "A comma-separated list of additional properties to return in the response. The only valid value for this request is `metadata`, which returns metadata indicating whether the properties associated with the account permission profile are editable.",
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Modified By Username",
			"name": "modifiedByUsername",
			"type": "string",
			"default": "",
			"description": "The username of the user who last modified the permission profile.",
			"routing": {
				"send": {
					"property": "modifiedByUsername",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Modified Date Time",
			"name": "modifiedDateTime",
			"type": "string",
			"default": "",
			"description": "The date and time when the permission profile was last modified.",
			"routing": {
				"send": {
					"property": "modifiedDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile ID",
			"name": "permissionProfileId",
			"type": "string",
			"default": "",
			"description": "The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n",
			"routing": {
				"send": {
					"property": "permissionProfileId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile Name",
			"name": "permissionProfileName",
			"type": "string",
			"default": "",
			"description": "The name of the account permission profile. \n\nExample: `Account Administrator`",
			"routing": {
				"send": {
					"property": "permissionProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"allowAccountManagementMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"allowApiAccessMetadata\": {},\n  \"allowApiAccessToAccountMetadata\": {},\n  \"allowApiSendingOnBehalfOfOthersMetadata\": {},\n  \"allowApiSequentialSigningMetadata\": {},\n  \"allowAutoTaggingMetadata\": {},\n  \"allowBulkSendingMetadata\": {},\n  \"allowDocuSignDesktopClientMetadata\": {},\n  \"allowESealRecipientsMetadata\": {},\n  \"allowEnvelopeSendingMetadata\": {},\n  \"allowPowerFormsAdminToAccessAllPowerFormEnvelopesMetadata\": {},\n  \"allowSendersToSetRecipientEmailLanguageMetadata\": {},\n  \"allowSignerAttachmentsMetadata\": {},\n  \"allowSupplementalDocumentsMetadata\": {},\n  \"allowTaggingInSendAndCorrectMetadata\": {},\n  \"allowVaultingMetadata\": {},\n  \"allowWetSigningOverrideMetadata\": {},\n  \"allowedAddressBookAccessMetadata\": {},\n  \"allowedClickwrapsAccessMetadata\": {},\n  \"allowedTemplateAccessMetadata\": {},\n  \"allowedToBeEnvelopeTransferRecipientMetadata\": {},\n  \"canCreateWorkspacesMetadata\": {},\n  \"canSendEnvelopesViaSMSMetadata\": {},\n  \"disableDocumentUploadMetadata\": {},\n  \"disableOtherActionsMetadata\": {},\n  \"enableApiRequestLoggingMetadata\": {},\n  \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n  \"enableRecipientViewingNotificationsMetadata\": {},\n  \"enableSequentialSigningInterfaceMetadata\": {},\n  \"enableTransactionPointIntegrationMetadata\": {},\n  \"powerFormRoleMetadata\": {},\n  \"receiveCompletedSelfSignedDocumentsAsEmailLinksMetadata\": {},\n  \"signingUiVersionMetadata\": {},\n  \"supplementalDocumentsMustAcceptMetadata\": {},\n  \"supplementalDocumentsMustReadMetadata\": {},\n  \"supplementalDocumentsMustViewMetadata\": {},\n  \"useNewDocuSignExperienceInterfaceMetadata\": {},\n  \"useNewSendingInterfaceMetadata\": {},\n  \"vaultingModeMetadata\": {},\n  \"webFormsMetadata\": {}\n}",
			"description": "This object defines account permissions for users who are associated with the account permission profile. ",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "User Count",
			"name": "userCount",
			"type": "string",
			"default": "",
			"description": "The total number of users in the group associated with the account permission profile.",
			"routing": {
				"send": {
					"property": "userCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"connectConfigurations\": [\n      {\n        \"senderSearchableItems\": [\n          null\n        ]\n      }\n    ],\n    \"customSettings\": [\n      {\n        \"errorDetails\": {}\n      }\n    ],\n    \"errorDetails\": {},\n    \"forgottenPasswordInfo\": {},\n    \"groupList\": [\n      {\n        \"errorDetails\": {},\n        \"users\": [\n          {\n            \"errorDetails\": {}\n          }\n        ]\n      }\n    ],\n    \"homeAddress\": {},\n    \"userSettings\": {\n      \"accountManagementGranular\": {\n        \"canManageAccountSecuritySettingsMetadata\": {\n          \"options\": [\n            null\n          ]\n        },\n        \"canManageAccountSettingsMetadata\": {},\n        \"canManageAdminsMetadata\": {},\n        \"canManageConnectMetadata\": {},\n        \"canManageDocumentRetentionMetadata\": {},\n        \"canManageEnvelopeTransferMetadata\": {},\n        \"canManageGroupsButNotUsersMetadata\": {},\n        \"canManageJointAgreementsMetadata\": {},\n        \"canManageReportingMetadata\": {},\n        \"canManageSharingMetadata\": {},\n        \"canManageSigningGroupsMetadata\": {},\n        \"canManageStampsMetadata\": {},\n        \"canManageUsersMetadata\": {}\n      },\n      \"adminOnlyMetadata\": {},\n      \"allowEnvelopeTransferToMetadata\": {},\n      \"allowEsealRecipientsMetadata\": {},\n      \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n      \"allowRecipientLanguageSelectionMetadata\": {},\n      \"allowSendOnBehalfOfMetadata\": {},\n      \"allowSupplementalDocumentsMetadata\": {},\n      \"apiAccountWideAccessMetadata\": {},\n      \"apiCanExportACMetadata\": {},\n      \"bulkSendMetadata\": {},\n      \"canChargeAccountMetadata\": {},\n      \"canEditSharedAddressbookMetadata\": {},\n      \"canLockEnvelopesMetadata\": {},\n      \"canManageAccountMetadata\": {},\n      \"canManageDistributorMetadata\": {},\n      \"canManageTemplatesMetadata\": {},\n      \"canSendAPIRequestsMetadata\": {},\n      \"canSendEnvelopeMetadata\": {},\n      \"canSendEnvelopesViaSMSMetadata\": {},\n      \"canSignEnvelopeMetadata\": {},\n      \"canUseScratchpadMetadata\": {},\n      \"canUseSmartContractsMetadata\": {},\n      \"disableDocumentUploadMetadata\": {},\n      \"disableOtherActionsMetadata\": {},\n      \"enableDSProMetadata\": {},\n      \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n      \"enableSequentialSigningAPIMetadata\": {},\n      \"enableSequentialSigningUIMetadata\": {},\n      \"enableSignOnPaperOverrideMetadata\": {},\n      \"enableSignerAttachmentsMetadata\": {},\n      \"enableTransactionPointMetadata\": {},\n      \"enableVaultingMetadata\": {},\n      \"localeMetadata\": {},\n      \"localePolicy\": {\n        \"addressFormatMetadata\": {},\n        \"calendarTypeMetadata\": {},\n        \"cultureNameMetadata\": {},\n        \"currencyCodeMetadata\": {},\n        \"currencyNegativeFormatMetadata\": {},\n        \"currencyPositiveFormatMetadata\": {},\n        \"dateFormatMetadata\": {},\n        \"initialFormatMetadata\": {},\n        \"nameFormatMetadata\": {},\n        \"signDateFormatMetadata\": {},\n        \"signTimeFormatMetadata\": {},\n        \"timeFormatMetadata\": {},\n        \"timeZoneMetadata\": {}\n      },\n      \"manageClickwrapsModeMetadata\": {},\n      \"modifiedByMetadata\": {},\n      \"modifiedDateMetadata\": {},\n      \"modifiedPageMetadata\": {},\n      \"newSendUIMetadata\": {},\n      \"powerFormModeMetadata\": {},\n      \"recipientViewedNotificationMetadata\": {},\n      \"sealIdentifiers\": [\n        {}\n      ],\n      \"selfSignedRecipientEmailDocumentMetadata\": {},\n      \"senderEmailNotifications\": {},\n      \"signerEmailNotifications\": {},\n      \"supplementalDocumentsMustAcceptMetadata\": {},\n      \"supplementalDocumentsMustReadMetadata\": {},\n      \"supplementalDocumentsMustViewMetadata\": {},\n      \"templateActiveCreationMetadata\": {},\n      \"templateApplyNotifyMetadata\": {},\n      \"templateAutoMatchingMetadata\": {},\n      \"templateMatchingSensitivityMetadata\": {},\n      \"templatePageLevelMatchingMetadata\": {},\n      \"timezoneDSTMetadata\": {},\n      \"timezoneMaskMetadata\": {},\n      \"timezoneOffsetMetadata\": {},\n      \"timezoneSendingPrefMetadata\": {},\n      \"timezoneSigningPrefMetadata\": {},\n      \"transactionPointSiteNameURLMetadata\": {},\n      \"transactionPointUserNameMetadata\": {},\n      \"vaultingModeMetadata\": {},\n      \"webFormsMetadata\": {}\n    },\n    \"workAddress\": {}\n  }\n]",
			"description": "A list of user objects containing information about the users who are associated with the account permission profile.",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Post Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/permission_profiles/{permissionProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Delete Permission Profiles"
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Delete Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile ID",
			"name": "permissionProfileId",
			"required": true,
			"description": "The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Delete Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Move Users To",
			"name": "move_users_to",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "move_users_to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Delete Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/permission_profiles/{permissionProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profile"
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profile"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile ID",
			"name": "permissionProfileId",
			"required": true,
			"description": "The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profile"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "A comma-separated list of additional properties to return in the response. The only valid value for this request is `metadata`, which returns metadata indicating whether the properties associated with the account permission profile are editable.",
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Get Permission Profile"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/permission_profiles/{permissionProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile ID",
			"name": "permissionProfileId",
			"required": true,
			"description": "The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "A comma-separated list of additional properties to return in the response. The only valid value for this request is `metadata`, which returns metadata indicating whether the properties associated with the account permission profile are editable.",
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
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Modified By Username",
			"name": "modifiedByUsername",
			"type": "string",
			"default": "",
			"description": "The username of the user who last modified the permission profile.",
			"routing": {
				"send": {
					"property": "modifiedByUsername",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Modified Date Time",
			"name": "modifiedDateTime",
			"type": "string",
			"default": "",
			"description": "The date and time when the permission profile was last modified.",
			"routing": {
				"send": {
					"property": "modifiedDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile ID",
			"name": "permissionProfileId",
			"type": "string",
			"default": "",
			"description": "The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n",
			"routing": {
				"send": {
					"property": "permissionProfileId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Permission Profile Name",
			"name": "permissionProfileName",
			"type": "string",
			"default": "",
			"description": "The name of the account permission profile. \n\nExample: `Account Administrator`",
			"routing": {
				"send": {
					"property": "permissionProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"allowAccountManagementMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"allowApiAccessMetadata\": {},\n  \"allowApiAccessToAccountMetadata\": {},\n  \"allowApiSendingOnBehalfOfOthersMetadata\": {},\n  \"allowApiSequentialSigningMetadata\": {},\n  \"allowAutoTaggingMetadata\": {},\n  \"allowBulkSendingMetadata\": {},\n  \"allowDocuSignDesktopClientMetadata\": {},\n  \"allowESealRecipientsMetadata\": {},\n  \"allowEnvelopeSendingMetadata\": {},\n  \"allowPowerFormsAdminToAccessAllPowerFormEnvelopesMetadata\": {},\n  \"allowSendersToSetRecipientEmailLanguageMetadata\": {},\n  \"allowSignerAttachmentsMetadata\": {},\n  \"allowSupplementalDocumentsMetadata\": {},\n  \"allowTaggingInSendAndCorrectMetadata\": {},\n  \"allowVaultingMetadata\": {},\n  \"allowWetSigningOverrideMetadata\": {},\n  \"allowedAddressBookAccessMetadata\": {},\n  \"allowedClickwrapsAccessMetadata\": {},\n  \"allowedTemplateAccessMetadata\": {},\n  \"allowedToBeEnvelopeTransferRecipientMetadata\": {},\n  \"canCreateWorkspacesMetadata\": {},\n  \"canSendEnvelopesViaSMSMetadata\": {},\n  \"disableDocumentUploadMetadata\": {},\n  \"disableOtherActionsMetadata\": {},\n  \"enableApiRequestLoggingMetadata\": {},\n  \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n  \"enableRecipientViewingNotificationsMetadata\": {},\n  \"enableSequentialSigningInterfaceMetadata\": {},\n  \"enableTransactionPointIntegrationMetadata\": {},\n  \"powerFormRoleMetadata\": {},\n  \"receiveCompletedSelfSignedDocumentsAsEmailLinksMetadata\": {},\n  \"signingUiVersionMetadata\": {},\n  \"supplementalDocumentsMustAcceptMetadata\": {},\n  \"supplementalDocumentsMustReadMetadata\": {},\n  \"supplementalDocumentsMustViewMetadata\": {},\n  \"useNewDocuSignExperienceInterfaceMetadata\": {},\n  \"useNewSendingInterfaceMetadata\": {},\n  \"vaultingModeMetadata\": {},\n  \"webFormsMetadata\": {}\n}",
			"description": "This object defines account permissions for users who are associated with the account permission profile. ",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "User Count",
			"name": "userCount",
			"type": "string",
			"default": "",
			"description": "The total number of users in the group associated with the account permission profile.",
			"routing": {
				"send": {
					"property": "userCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"connectConfigurations\": [\n      {\n        \"senderSearchableItems\": [\n          null\n        ]\n      }\n    ],\n    \"customSettings\": [\n      {\n        \"errorDetails\": {}\n      }\n    ],\n    \"errorDetails\": {},\n    \"forgottenPasswordInfo\": {},\n    \"groupList\": [\n      {\n        \"errorDetails\": {},\n        \"users\": [\n          {\n            \"errorDetails\": {}\n          }\n        ]\n      }\n    ],\n    \"homeAddress\": {},\n    \"userSettings\": {\n      \"accountManagementGranular\": {\n        \"canManageAccountSecuritySettingsMetadata\": {\n          \"options\": [\n            null\n          ]\n        },\n        \"canManageAccountSettingsMetadata\": {},\n        \"canManageAdminsMetadata\": {},\n        \"canManageConnectMetadata\": {},\n        \"canManageDocumentRetentionMetadata\": {},\n        \"canManageEnvelopeTransferMetadata\": {},\n        \"canManageGroupsButNotUsersMetadata\": {},\n        \"canManageJointAgreementsMetadata\": {},\n        \"canManageReportingMetadata\": {},\n        \"canManageSharingMetadata\": {},\n        \"canManageSigningGroupsMetadata\": {},\n        \"canManageStampsMetadata\": {},\n        \"canManageUsersMetadata\": {}\n      },\n      \"adminOnlyMetadata\": {},\n      \"allowEnvelopeTransferToMetadata\": {},\n      \"allowEsealRecipientsMetadata\": {},\n      \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n      \"allowRecipientLanguageSelectionMetadata\": {},\n      \"allowSendOnBehalfOfMetadata\": {},\n      \"allowSupplementalDocumentsMetadata\": {},\n      \"apiAccountWideAccessMetadata\": {},\n      \"apiCanExportACMetadata\": {},\n      \"bulkSendMetadata\": {},\n      \"canChargeAccountMetadata\": {},\n      \"canEditSharedAddressbookMetadata\": {},\n      \"canLockEnvelopesMetadata\": {},\n      \"canManageAccountMetadata\": {},\n      \"canManageDistributorMetadata\": {},\n      \"canManageTemplatesMetadata\": {},\n      \"canSendAPIRequestsMetadata\": {},\n      \"canSendEnvelopeMetadata\": {},\n      \"canSendEnvelopesViaSMSMetadata\": {},\n      \"canSignEnvelopeMetadata\": {},\n      \"canUseScratchpadMetadata\": {},\n      \"canUseSmartContractsMetadata\": {},\n      \"disableDocumentUploadMetadata\": {},\n      \"disableOtherActionsMetadata\": {},\n      \"enableDSProMetadata\": {},\n      \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n      \"enableSequentialSigningAPIMetadata\": {},\n      \"enableSequentialSigningUIMetadata\": {},\n      \"enableSignOnPaperOverrideMetadata\": {},\n      \"enableSignerAttachmentsMetadata\": {},\n      \"enableTransactionPointMetadata\": {},\n      \"enableVaultingMetadata\": {},\n      \"localeMetadata\": {},\n      \"localePolicy\": {\n        \"addressFormatMetadata\": {},\n        \"calendarTypeMetadata\": {},\n        \"cultureNameMetadata\": {},\n        \"currencyCodeMetadata\": {},\n        \"currencyNegativeFormatMetadata\": {},\n        \"currencyPositiveFormatMetadata\": {},\n        \"dateFormatMetadata\": {},\n        \"initialFormatMetadata\": {},\n        \"nameFormatMetadata\": {},\n        \"signDateFormatMetadata\": {},\n        \"signTimeFormatMetadata\": {},\n        \"timeFormatMetadata\": {},\n        \"timeZoneMetadata\": {}\n      },\n      \"manageClickwrapsModeMetadata\": {},\n      \"modifiedByMetadata\": {},\n      \"modifiedDateMetadata\": {},\n      \"modifiedPageMetadata\": {},\n      \"newSendUIMetadata\": {},\n      \"powerFormModeMetadata\": {},\n      \"recipientViewedNotificationMetadata\": {},\n      \"sealIdentifiers\": [\n        {}\n      ],\n      \"selfSignedRecipientEmailDocumentMetadata\": {},\n      \"senderEmailNotifications\": {},\n      \"signerEmailNotifications\": {},\n      \"supplementalDocumentsMustAcceptMetadata\": {},\n      \"supplementalDocumentsMustReadMetadata\": {},\n      \"supplementalDocumentsMustViewMetadata\": {},\n      \"templateActiveCreationMetadata\": {},\n      \"templateApplyNotifyMetadata\": {},\n      \"templateAutoMatchingMetadata\": {},\n      \"templateMatchingSensitivityMetadata\": {},\n      \"templatePageLevelMatchingMetadata\": {},\n      \"timezoneDSTMetadata\": {},\n      \"timezoneMaskMetadata\": {},\n      \"timezoneOffsetMetadata\": {},\n      \"timezoneSendingPrefMetadata\": {},\n      \"timezoneSigningPrefMetadata\": {},\n      \"transactionPointSiteNameURLMetadata\": {},\n      \"transactionPointUserNameMetadata\": {},\n      \"vaultingModeMetadata\": {},\n      \"webFormsMetadata\": {}\n    },\n    \"workAddress\": {}\n  }\n]",
			"description": "A list of user objects containing information about the users who are associated with the account permission profile.",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Permission Profiles"
					],
					"operation": [
						"Permission Profiles Put Permission Profiles"
					]
				}
			}
		},
];
