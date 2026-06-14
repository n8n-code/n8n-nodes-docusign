import type { INodeProperties } from 'n8n-workflow';

export const accountsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					]
				}
			},
			"options": [
				{
					"name": "Accounts Post Accounts",
					"value": "Accounts Post Accounts",
					"action": "Creates new accounts.",
					"description": "Creates new DocuSign accounts.\nYou can use this method to create\na single account\nor up to 100 accounts at a time.\n\n**Note:**  This method is restricted to partner integrations.\nYou must work with DocuSign Professional Services\nor DocuSign Business Development,\nwho will provide you with the Distributor Code\nand Distributor Password\nthat you need to include in the request body.\n\n\nWhen creating a single account,\nthe body of the request is a\n[`newAccountRequest`][newAccountRequest]\nobject.\n\nExample:\n\n```\n{\n  \"newAccountRequest\": [\n    {\n      \"accountName\":\"Test Account\",\n      \"distributorCode\":\"MY_DIST_CODE\",\n      \"distributorPassword\":\"MY_DIST_PWD\",\n      \"initialUser\":{\n        \"email\":\"user@emaildomain.com\",\n        \"firstName\":\"John\",\n        \"middleName\": \"Harry\",\n        \"lastName\":\"Doe\",\n        \"suffixName\": \"\",\n        \"userName\": \"John Doe\",\n        \"jobTitle\": \"Engineer\",\n        \"company\": \"Test Company\"\n      },\n      \"addressInformation\":{\n        \"address1\": \"1234 Main Street\",\n        \"address2\": \"Suite 100\",\n        \"city\": \"Seattle\",\n        \"state\": \"WA\",\n        \"postalCode\": \"98101\",\n        \"country\": \"US\",\n        \"phone\": \"1234567890\",\n        \"fax\": \"1234567891\"\n      },\n      \"planInformation\":{\n        \"planId\":\"37085696-xxxx-xxxx-xxxx-7ea067752959\"\n      },\n      \"referralInformation\":{\n        \"includedSeats\": \"1\",\n        \"referralCode\": \"code\",\n        \"referrerName\": \"name\"\n      }\n    }\n  ]\n}\n\n```\nIf the request succeeds,\nit returns a\n201 (Created) HTTP response code.\nThe response returns the new account ID, password, and the default user\ninformation for each newly created account.\n\n\nWhen creating multiple accounts,\nthe body of the request is a\n`newAccountRequests`\nobject,\nwhich contains one or more\n[`newAccountDefinition`][newAccountDefinition]\nobjects.\nYou can create up to 100 new accounts\nat a time this way.\n\nThe body for a multi-account\ncreation request\nlooks like this in JSON:\n\n```\n{\n  \"newAccountRequests\": [\n    {\n      \"accountName\": \"accountone\",\n      . . .\n    },\n    {\n      \"accountName\": \"accounttwo\",\n      . . .\n    }\n  ]\n}\n```\n\nA multi-account request\nlooks like this in XML:\n\n```\n<newAccountsDefinition xmlns:i=\"http://www.w3.org/2001/XMLSchema-instance\" xmlns=\"http://www.docusign.com/restapi\">\n  <newAccountRequests>\n    <newAccountDefinition>\n      . . .\n    </newAccountDefinition>\n    <newAccountDefinition>\n      . . .\n    </newAccountDefinition>\n  </newAccountRequests>\n</newAccountsDefinition>\n```\n\nA multi-account creation request\nmay succeed (report a 201 code)\neven if some accounts could not be created.\nIn this case, the `errorDetails` property\nin the response contains specific information\nabout the failure.\n\n\n\n[newAccountDefinition]: #/definitions/newAccountDefinition\n[nameValue]: #/definitions/nameValue\n[newAccountRequest]: #/definitions/newAccountRequest\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts"
						}
					}
				},
				{
					"name": "Accounts Get Provisioning",
					"value": "Accounts Get Provisioning",
					"action": "Retrieves the account provisioning information for the account.",
					"description": "Retrieves the account provisioning information for the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/provisioning"
						}
					}
				},
				{
					"name": "Accounts Delete Account",
					"value": "Accounts Delete Account",
					"action": "Deletes the specified account.",
					"description": "This closes the specified account. You must be an account admin to close your account. Once closed, an account must be reopened by DocuSign.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}"
						}
					}
				},
				{
					"name": "Accounts Get Account",
					"value": "Accounts Get Account",
					"action": "Retrieves the account information for the specified account.",
					"description": "Retrieves the account information for the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}"
						}
					}
				},
				{
					"name": "Billing Charges Get Account Billing Charges",
					"value": "Billing Charges Get Account Billing Charges",
					"action": "Gets list of recurring and usage charges for the account.",
					"description": "Retrieves the list of recurring and usage charges for the account. This can be used to determine the charge structure and usage of charge plan items. \n\nPrivileges required: account administrator ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_charges"
						}
					}
				},
				{
					"name": "Captive Recipients Delete Captive Recipients Part",
					"value": "Captive Recipients Delete Captive Recipients Part",
					"action": "Deletes the signature for one or more captive recipient records.",
					"description": "This method deletes the signature for one or more captive recipient records. It is primarily used for testing. This functionality provides a way to reset the signature associated with a client user ID so that a new signature can be created the next time the client user ID is used.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/captive_recipients/{{$parameter[\"recipientPart\"]}}"
						}
					}
				},
				{
					"name": "Recipient Names Get Recipient Names",
					"value": "Recipient Names Get Recipient Names",
					"action": "Gets the recipient names associated with an email address.",
					"description": "Retrieves a list of all of the names associated with the email address that you pass in. This list can include variants of a single recipient's name that are used for signing, as well as the names of multiple different recipients.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/recipient_names"
						}
					}
				},
				{
					"name": "Settings Get Settings",
					"value": "Settings Get Settings",
					"action": "Gets account settings information.",
					"description": "Retrieves the account settings information for the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings"
						}
					}
				},
				{
					"name": "Settings Put Settings",
					"value": "Settings Put Settings",
					"action": "Updates the account settings for an account.",
					"description": "Updates the account settings for the specified account.\n\nAlthough the request body for this method\nis a complete\n`accountSettingsInformation` object,\nyou only need to provide\nthe properties that\nyou are updating.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings"
						}
					}
				},
				{
					"name": "Envelope Purge Configuration Get Envelope Purge Configuration",
					"value": "Envelope Purge Configuration Get Envelope Purge Configuration",
					"action": "Gets the envelope purge configuration for an account.",
					"description": "An envelope purge configuration enables account administrators to permanently remove documents and their field data from completed and voided envelopes after a specified retention period (`retentionDays`). This method retrieves the current envelope purge configuration for your account.\n\n**Note:** To use this method, you must be an account administrator.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/envelope_purge_configuration"
						}
					}
				},
				{
					"name": "Envelope Purge Configuration Put Envelope Purge Configuration",
					"value": "Envelope Purge Configuration Put Envelope Purge Configuration",
					"action": "Sets the envelope purge configuration for an account.",
					"description": "An envelope purge configuration enables account administrators to permanently remove documents and their field data from completed and voided envelopes after a specified retention period (`retentionDays`). This method sets the envelope purge configuration for your account.\n\n**Note:** To use this method, you must be an account administrator.\n\nFor more information, see [Purge Envelopes](https://support.docusign.com/en/guides/ndse-user-guide-purge-envelopes).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/envelope_purge_configuration"
						}
					}
				},
				{
					"name": "Notification Defaults Get Notification Defaults",
					"value": "Notification Defaults Get Notification Defaults",
					"action": "Gets envelope notification defaults.",
					"description": "This method returns the default settings for the email notifications that signers and senders receive about envelopes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/notification_defaults"
						}
					}
				},
				{
					"name": "Notification Defaults Put Notification Defaults",
					"value": "Notification Defaults Put Notification Defaults",
					"action": "Updates envelope notification default settings.",
					"description": "This method changes the default settings for the email notifications that signers and senders receive about envelopes.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/notification_defaults"
						}
					}
				},
				{
					"name": "Shared Access Get Shared Access",
					"value": "Shared Access Get Shared Access",
					"action": "Reserved: Gets the shared item status for one or more users.",
					"description": "Retrieves shared item status for one or more users and types of items.\n\nUsers with account administration privileges can retrieve shared access information for all account users. Users without account administrator privileges can only retrieve shared access information for themselves, and the returned information is limited to retrieving the status of the members of the account that are sharing their folders to the user. This is equivalent to setting the `shared` parameter to `shared_from`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/shared_access"
						}
					}
				},
				{
					"name": "Shared Access Put Shared Access",
					"value": "Shared Access Put Shared Access",
					"action": "Reserved: Sets the shared access information for users.",
					"description": "This sets the shared access status for one or more users or templates.\n\nWhen setting user shared access, only users with account administration privileges can set shared access status for envelopes.\n\nWhen setting template shared access, only users who own a template and have sharing permission or with account administration privileges can set shared access for templates.\n\nChanges to the shared items status are not additive. The change always replaces the current status.\n\nTo change template shared access, add the query parameter `item_type` = `templates` to the request. When this is set, the user and envelopes properties are not required.\n\n**Note:** This functionality is a newer version of the [Update Group Share](/docs/esign-rest-api/reference/templates/templates/updategroupshare/) functionality.\n\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/shared_access"
						}
					}
				},
				{
					"name": "Supported Languages Get Supported Languages",
					"value": "Supported Languages Get Supported Languages",
					"action": "Gets the supported languages for envelope recipients.",
					"description": "Retrieves a list of supported languages that you can set for an individual recipient when creating an envelope, as well as their simple type enumeration values. These are the languages that you can set for the standard email format and signing view for each recipient.\n\nFor example, in the recipient's email notification, this setting affects elements such as the standard introductory text describing the request to sign. It also determines the language used for buttons and tabs in both the email notification and the signing experience.\n\n**Note:** Setting a language for a recipient affects only the DocuSign standard text. Any custom text that you enter for the `emailBody` and `emailSubject` of the notification is not translated, and appears exactly as you enter it.\n\nFor more information, see [Set Recipient Language and Specify Custom Email Messages](https://support.docusign.com/en/guides/ndse-user-guide-recipient-language).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/supported_languages"
						}
					}
				},
				{
					"name": "Unsupported File Types Get Unsupported File Types",
					"value": "Unsupported File Types Get Unsupported File Types",
					"action": "Gets a list of unsupported file types.",
					"description": "Retrieves a list of file types (mime-types and file-extensions) that are not supported for upload through the DocuSign system.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/unsupported_file_types"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2.1/accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Account Name",
			"name": "accountName",
			"type": "string",
			"default": "",
			"description": "The account name for the new account.",
			"routing": {
				"send": {
					"property": "accountName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Account Settings",
			"name": "accountSettings",
			"type": "json",
			"default": "{\n  \"accessCodeFormat\": {\n    \"formatRequiredMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"letterRequiredMetadata\": {},\n    \"minimumLengthMetadata\": {},\n    \"numberRequiredMetadata\": {},\n    \"specialCharacterRequiredMetadata\": {}\n  },\n  \"accountDateTimeFormatMetadata\": {},\n  \"accountDefaultLanguageMetadata\": {},\n  \"accountNameMetadata\": {},\n  \"accountNotification\": {\n    \"expirations\": {},\n    \"reminders\": {}\n  },\n  \"accountUISettings\": {\n    \"adminMessage\": {},\n    \"askAnAdmin\": {},\n    \"clickwrapSchemaVersionMetadata\": {},\n    \"enableAdminMessageMetadata\": {},\n    \"enableEasySignCanUseMultiTemplateApplyMetadata\": {},\n    \"enableEasySignTemplateUploadMetadata\": {},\n    \"enableEnvelopeCopyWithDataMetadata\": {},\n    \"enableLegacySendflowLinkMetadata\": {},\n    \"hasExternalLinkedAccountsMetadata\": {},\n    \"hideSendAnEnvelopeMetadata\": {},\n    \"hideUseATemplateInPrepareMetadata\": {},\n    \"hideUseATemplateMetadata\": {},\n    \"orderBasedRecipientIdGenerationMetadata\": {},\n    \"removeEnvelopeForwardingMetadata\": {},\n    \"shouldRedactAccessCodeMetadata\": {},\n    \"uploadNewImageToSignOrInitialMetadata\": {}\n  },\n  \"adoptSigConfigMetadata\": {},\n  \"advancedCorrectMetadata\": {},\n  \"allowAccessCodeFormatMetadata\": {},\n  \"allowAccountManagementGranularMetadata\": {},\n  \"allowAccountMemberNameChangeMetadata\": {},\n  \"allowAdvancedRecipientRoutingConditionalMetadata\": {},\n  \"allowAgentNameEmailEditMetadata\": {},\n  \"allowAgreementActionsMetadata\": {},\n  \"allowAgreementOrchestrationWorkflowsMetadata\": {},\n  \"allowAutoNavSettingsMetadata\": {},\n  \"allowAutoTaggingMetadata\": {},\n  \"allowBulkSendMetadata\": {},\n  \"allowCDWithdrawMetadata\": {},\n  \"allowConnectSendFinishLaterMetadata\": {},\n  \"allowConsumerDisclosureOverrideMetadata\": {},\n  \"allowDataDownloadMetadata\": {},\n  \"allowDelayedRoutingMetadata\": {},\n  \"allowDelegatedSigningMetadata\": {},\n  \"allowDocGenDocumentsMetadata\": {},\n  \"allowDocumentDisclosuresMetadata\": {},\n  \"allowDocumentVisibilityMetadata\": {},\n  \"allowDocumentsOnSignedEnvelopesMetadata\": {},\n  \"allowEHankoStampsMetadata\": {},\n  \"allowENoteEOriginalMetadata\": {},\n  \"allowEnvelopeCorrectMetadata\": {},\n  \"allowEnvelopeCustodyTransferMetadata\": {},\n  \"allowEnvelopeCustomFieldsMetadata\": {},\n  \"allowEnvelopePublishReportingMetadata\": {},\n  \"allowEnvelopeReportingMetadata\": {},\n  \"allowExpressSignerCertificateMetadata\": {},\n  \"allowExpressionMetadata\": {},\n  \"allowExtendedSendingResourceFileMetadata\": {},\n  \"allowExternalLinkedAccountsMetadata\": {},\n  \"allowExternalSignaturePadMetadata\": {},\n  \"allowIDVForEUQualifiedSignaturesMetadata\": {},\n  \"allowIDVLevel1Metadata\": {},\n  \"allowIDVLevel2Metadata\": {},\n  \"allowIDVLevel3Metadata\": {},\n  \"allowIDVPlatformMetadata\": {},\n  \"allowInPersonElectronicNotaryMetadata\": {},\n  \"allowInPersonMetadata\": {},\n  \"allowManagedStampsMetadata\": {},\n  \"allowManagingEnvelopesOnBehalfOfOthersMetadata\": {},\n  \"allowMarkupMetadata\": {},\n  \"allowMemberTimeZoneMetadata\": {},\n  \"allowMergeFieldsMetadata\": {},\n  \"allowMultipleBrandProfilesMetadata\": {},\n  \"allowMultipleSignerAttachmentsMetadata\": {},\n  \"allowNonUSPhoneAuthMetadata\": {},\n  \"allowOcrOfEnvelopeDocumentsMetadata\": {},\n  \"allowOfflineSigningMetadata\": {},\n  \"allowOpenTrustSignerCertificateMetadata\": {},\n  \"allowOrganizationDocusignMonitorMetadata\": {},\n  \"allowOrganizationDomainUserManagementMetadata\": {},\n  \"allowOrganizationSsoManagementMetadata\": {},\n  \"allowOrganizationToUseInPersonElectronicNotaryMetadata\": {},\n  \"allowOrganizationToUseRemoteNotaryMetadata\": {},\n  \"allowOrganizationToUseThirdPartyElectronicNotaryMetadata\": {},\n  \"allowOrganizationsMetadata\": {},\n  \"allowParticipantRecipientTypeMetadata\": {},\n  \"allowPaymentProcessingMetadata\": {},\n  \"allowPerformanceAnalyticsMetadata\": {},\n  \"allowPhoneAuthOverrideMetadata\": {},\n  \"allowPhoneAuthenticationMetadata\": {},\n  \"allowPrivateSigningGroupsMetadata\": {},\n  \"allowRecipientConnectMetadata\": {},\n  \"allowRemindersMetadata\": {},\n  \"allowRemoteNotaryMetadata\": {},\n  \"allowResourceFileBrandingMetadata\": {},\n  \"allowSMSDeliveryMetadata\": {},\n  \"allowSafeBioPharmaSignerCertificateMetadata\": {},\n  \"allowScheduledSendingMetadata\": {},\n  \"allowSecurityApplianceMetadata\": {},\n  \"allowSendToCertifiedDeliveryMetadata\": {},\n  \"allowSendToIntermediaryMetadata\": {},\n  \"allowSendingEnvelopesOnBehalfOfOthersMetadata\": {},\n  \"allowServerTemplatesMetadata\": {},\n  \"allowSetEmbeddedRecipientStartURLMetadata\": {},\n  \"allowSharedTabsMetadata\": {},\n  \"allowSignDocumentFromHomePageMetadata\": {},\n  \"allowSignatureStampsMetadata\": {},\n  \"allowSignerReassignMetadata\": {},\n  \"allowSignerReassignOverrideMetadata\": {},\n  \"allowSigningExtensionsMetadata\": {},\n  \"allowSigningGroupsMetadata\": {},\n  \"allowSigningInsightsMetadata\": {},\n  \"allowSigningRadioDeselectMetadata\": {},\n  \"allowSocialIdLoginMetadata\": {},\n  \"allowSupplementalDocumentsMetadata\": {},\n  \"allowThirdPartyElectronicNotaryMetadata\": {},\n  \"allowTransactionsWorkspaceMetadata\": {},\n  \"allowUsersToAccessDirectoryMetadata\": {},\n  \"allowValueInsightsMetadata\": {},\n  \"allowWebFormsMetadata\": {},\n  \"allowWhatsAppDeliveryMetadata\": {},\n  \"anchorPopulationScopeMetadata\": {},\n  \"anchorTagVersionedPlacementMetadataEnabled\": {},\n  \"attachCompletedEnvelopeMetadata\": {},\n  \"authenticationCheckMetadata\": {},\n  \"autoNavRuleMetadata\": {},\n  \"autoProvisionSignerAccountMetadata\": {},\n  \"bccEmailArchiveMetadata\": {},\n  \"betaSwitchConfigurationMetadata\": {},\n  \"billingAddress\": {},\n  \"billingAddressMetadata\": {},\n  \"bulkSendMetadata\": {},\n  \"canSelfBrandSendMetadata\": {},\n  \"canSelfBrandSignMetadata\": {},\n  \"canUseSalesforceOAuthMetadata\": {},\n  \"captureVoiceRecordingMetadata\": {},\n  \"cfr21SimplifiedSigningEnabledMetadata\": {},\n  \"cfrUseWideImageMetadata\": {},\n  \"checkForMultipleAdminsOnAccountMetadata\": {},\n  \"chromeSignatureEnabledMetadata\": {},\n  \"commentEmailShowMessageTextMetadata\": {},\n  \"commentsAllowEnvelopeOverrideMetadata\": {},\n  \"conditionalFieldsEnabledMetadata\": {},\n  \"consumerDisclosureFrequencyMetadata\": {},\n  \"convertPdfFieldsMetadata\": {},\n  \"dataPopulationScopeMetadata\": {},\n  \"disableAutoTemplateMatchingMetadata\": {},\n  \"disableMobileAppMetadata\": {},\n  \"disableMobilePushNotificationsMetadata\": {},\n  \"disableMobileSendingMetadata\": {},\n  \"disableMultipleSessionsMetadata\": {},\n  \"disablePurgeNotificationsForSenderMetadata\": {},\n  \"disableSignerCertViewMetadata\": {},\n  \"disableSignerHistoryViewMetadata\": {},\n  \"disableStyleSignatureMetadata\": {},\n  \"disableUploadSignatureMetadata\": {},\n  \"disableUserSharingMetadata\": {},\n  \"displayBetaSwitchMetadata\": {},\n  \"documentConversionRestrictionsMetadata\": {},\n  \"documentRetentionMetadata\": {},\n  \"documentVisibilityMetadata\": {},\n  \"emailTemplateVersionMetadata\": {},\n  \"enableAccessCodeGeneratorMetadata\": {},\n  \"enableAdmHealthcareMetadata\": {},\n  \"enableAdvancedPaymentsMetadata\": {},\n  \"enableAdvancedPowerFormsMetadata\": {},\n  \"enableAgreementActionsForCLMMetadata\": {},\n  \"enableAgreementActionsForESignMetadata\": {},\n  \"enableAutoNavMetadata\": {},\n  \"enableBccDummyLinkMetadata\": {},\n  \"enableCalculatedFieldsMetadata\": {},\n  \"enableClickPlusConditionalContentMetaData\": {},\n  \"enableClickPlusCustomFieldsMetaData\": {},\n  \"enableClickPlusCustomStyleMetaData\": {},\n  \"enableClickPlusDynamicContentMetaData\": {},\n  \"enableClickPlusMetaData\": {},\n  \"enableClickwrapsMetadata\": {},\n  \"enableCommentsHistoryDownloadInSigningMetadata\": {},\n  \"enableContactSuggestionsMetadata\": {},\n  \"enableCustomerSatisfactionMetricTrackingMetadata\": {},\n  \"enableDSProMetadata\": {},\n  \"enableESignAPIHourlyLimitManagementMetadata\": {},\n  \"enableEnforceTlsEmailsSettingMetadata\": {},\n  \"enableEnvelopeStampingByAccountAdminMetadata\": {},\n  \"enableEnvelopeStampingByDSAdminMetadata\": {},\n  \"enableEsignCommunitiesMetadata\": {},\n  \"enableIDFxAccountlessSMSAuthForPart11Metadata\": {},\n  \"enableIDFxIntuitKBAMetadata\": {},\n  \"enableIDFxPhoneAuthenticationMetadata\": {},\n  \"enableIdfxPhoneAuthSignatureAuthStatusMetadata\": {},\n  \"enableInBrowserEditorMetadata\": {},\n  \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n  \"enablePDFAConversionMetadata\": {},\n  \"enableParticipantRecipientSettingMetadata\": {},\n  \"enablePaymentProcessingMetadata\": {},\n  \"enablePowerFormDirectMetadata\": {},\n  \"enablePowerFormMetadata\": {},\n  \"enableRecipientDomainValidationMetadata\": {},\n  \"enableRecipientMayProvidePhoneNumberMetadata\": {},\n  \"enableReportLinksMetadata\": {},\n  \"enableRequireSignOnPaperMetadata\": {},\n  \"enableReservedDomainMetadata\": {},\n  \"enableResponsiveSigningMetadata\": {},\n  \"enableSMSAuthenticationMetadata\": {},\n  \"enableSMSDeliveryAdditionalNotificationMetadata\": {},\n  \"enableScheduledReleaseMetadata\": {},\n  \"enableSearchMetadata\": {},\n  \"enableSearchSiteSpecificApiMetadata\": {},\n  \"enableSearchUIMetadata\": {},\n  \"enableSendToAgentMetadata\": {},\n  \"enableSendToIntermediaryMetadata\": {},\n  \"enableSendToManageMetadata\": {},\n  \"enableSendingTagsFontSettingsMetadata\": {},\n  \"enableSequentialSigningAPIMetadata\": {},\n  \"enableSequentialSigningUIMetadata\": {},\n  \"enableSignOnPaperMetadata\": {},\n  \"enableSignOnPaperOverrideMetadata\": {},\n  \"enableSignWithNotaryMetadata\": {},\n  \"enableSignerAttachmentsMetadata\": {},\n  \"enableSigningExtensionCommentsMetadata\": {},\n  \"enableSigningExtensionConversationsMetadata\": {},\n  \"enableSigningOrderSettingsForAccountMetadata\": {},\n  \"enableSmartContractsMetadata\": {},\n  \"enableSocialIdLoginMetadata\": {},\n  \"enableStrikeThroughMetadata\": {},\n  \"enableTransactionPointMetadata\": {},\n  \"enableVaultingMetadata\": {},\n  \"enableWitnessingMetadata\": {},\n  \"enforceTemplateNameUniquenessMetadata\": {},\n  \"enforceTlsEmailsMetadata\": {},\n  \"envelopeIntegrationAllowedMetadata\": {},\n  \"envelopeIntegrationEnabledMetadata\": {},\n  \"envelopeLimitsTotalDocumentSizeAllowedInMBEnabledMetadata\": {},\n  \"envelopeLimitsTotalDocumentSizeAllowedInMBMetadata\": {},\n  \"envelopeSearchModeMetadata\": {},\n  \"envelopeStampingDefaultValueMetadata\": {},\n  \"exitPromptMetadata\": {},\n  \"expressSendAllowTabsMetadata\": {},\n  \"expressSendMetadata\": {},\n  \"externalDocumentSources\": {\n    \"boxnetMetadata\": {},\n    \"dropboxMetadata\": {},\n    \"googleDriveMetadata\": {},\n    \"oneDriveMetadata\": {},\n    \"salesforceMetadata\": {}\n  },\n  \"externalSignaturePadTypeMetadata\": {},\n  \"faxOutEnabledMetadata\": {},\n  \"finishReminderMetadata\": {},\n  \"guidedFormsHtmlAllowedMetadata\": {},\n  \"guidedFormsHtmlConversionPolicyMetadata\": {},\n  \"hideAccountAddressInCoCMetadata\": {},\n  \"hidePricingMetadata\": {},\n  \"idCheckConfigurations\": [\n    {\n      \"authSteps\": [\n        {}\n      ]\n    }\n  ],\n  \"idCheckExpireDaysMetadata\": {},\n  \"idCheckExpireMetadata\": {},\n  \"idCheckExpireMinutesMetadata\": {},\n  \"idCheckRequiredMetadata\": {},\n  \"identityVerification\": [\n    {\n      \"inputOptions\": [\n        {}\n      ],\n      \"signatureProvider\": {\n        \"signatureProviderOptionsMetadata\": [\n          {}\n        ],\n        \"signatureProviderRequiredOptions\": [\n          {\n            \"requiredSignatureProviderOptionIds\": [\n              null\n            ]\n          }\n        ]\n      }\n    }\n  ],\n  \"identityVerificationMetadata\": {},\n  \"idfxKBAAuthenticationOverrideMetadata\": {},\n  \"idfxPhoneAuthenticationOverrideMetadata\": {},\n  \"ignoreErrorIfAnchorTabNotFoundMetadataEnabled\": {},\n  \"inPersonIDCheckQuestionMetadata\": {},\n  \"inPersonSigningEnabledMetadata\": {},\n  \"inSessionEnabledMetadata\": {},\n  \"inSessionSuppressEmailsMetadata\": {},\n  \"linkedExternalPrimaryAccounts\": [\n    {\n      \"recipientAuthRequirements\": {}\n    }\n  ],\n  \"maximumSigningGroupsMetadata\": {},\n  \"maximumUsersPerSigningGroupMetadata\": {},\n  \"mergeMixedModeResultsMetadata\": {},\n  \"mobileSessionTimeoutMetadata\": {},\n  \"optInMobileSigningV02Metadata\": {},\n  \"optOutAutoNavTextAndTabColorUpdatesMetadata\": {},\n  \"optOutNewPlatformSealPlatformMetadata\": {},\n  \"pdfMaxChunkedUploadPartSizeMetadata\": {},\n  \"pdfMaxChunkedUploadTotalSizeMetadata\": {},\n  \"pdfMaxIndividualUploadSizeMetadata\": {},\n  \"phoneAuthRecipientMayProvidePhoneNumberMetadata\": {},\n  \"pkiSignDownloadedPDFDocsMetadata\": {},\n  \"readOnlyModeMetadata\": {},\n  \"recipientSigningAutoNavigationControlMetadata\": {},\n  \"recipientsCanSignOfflineMetadata\": {},\n  \"require21CFRpt11ComplianceMetadata\": {},\n  \"requireDeclineReasonMetadata\": {},\n  \"requireExternalUserManagementMetadata\": {},\n  \"requireSignerCertificateTypeMetadata\": {},\n  \"selfSignedRecipientEmailDocumentMetadata\": {},\n  \"selfSignedRecipientEmailDocumentUserOverrideMetadata\": {},\n  \"sendLockoutRecipientNotificationMetadata\": {},\n  \"sendToCertifiedDeliveryEnabledMetadata\": {},\n  \"senderCanSignInEachLocationMetadata\": {},\n  \"senderMustAuthenticateSigningMetadata\": {},\n  \"sendingTagsFontColorMetadata\": {},\n  \"sendingTagsFontNameMetadata\": {},\n  \"sendingTagsFontSizeMetadata\": {},\n  \"sessionTimeoutMetadata\": {},\n  \"setRecipEmailLangMetadata\": {},\n  \"setRecipSignLangMetadata\": {},\n  \"sharedTemplateFoldersMetadata\": {},\n  \"showCompleteDialogInEmbeddedSessionMetadata\": {},\n  \"showConditionalRoutingOnSendMetadata\": {},\n  \"showInitialConditionalFieldsMetadata\": {},\n  \"showLocalizedWatermarksMetadata\": {},\n  \"showMaskedFieldsWhenDownloadingDocumentAsSenderMetadata\": {},\n  \"showTutorialsMetadata\": {},\n  \"signDateFormatMetadata\": {},\n  \"signDateTimeAccountLanguageOverrideMetadata\": {},\n  \"signDateTimeAccountTimezoneOverrideMetadata\": {},\n  \"signTimeFormatMetadata\": {},\n  \"signTimeShowAmPmMetadata\": {},\n  \"signatureProviders\": [\n    null\n  ],\n  \"signatureProvidersMetadata\": {},\n  \"signerAttachCertificateToEnvelopePDFMetadata\": {},\n  \"signerAttachConcatMetadata\": {},\n  \"signerCanCreateAccountMetadata\": {},\n  \"signerCanSignOnMobileMetadata\": {},\n  \"signerInSessionUseEnvelopeCompleteEmailMetadata\": {},\n  \"signerLoginRequirementsMetadata\": {},\n  \"signerMustHaveAccountMetadata\": {},\n  \"signerMustLoginToSignMetadata\": {},\n  \"signerShowSecureFieldInitialValuesMetadata\": {},\n  \"signingSessionTimeoutMetadata\": {},\n  \"signingUiVersionMetadata\": {},\n  \"simplifiedSendingEnabledMetadata\": {},\n  \"singleSignOnEnabledMetadata\": {},\n  \"skipAuthCompletedEnvelopesMetadata\": {},\n  \"socialIdRecipAuthMetadata\": {},\n  \"specifyDocumentVisibilityMetadata\": {},\n  \"startInAdvancedCorrectMetadata\": {},\n  \"supplementalDocumentsMustAcceptMetadata\": {},\n  \"supplementalDocumentsMustReadMetadata\": {},\n  \"supplementalDocumentsMustViewMetadata\": {},\n  \"suppressCertificateEnforcementMetadata\": {},\n  \"tabAccountSettings\": {\n    \"allowTabOrderMetadata\": {},\n    \"approveDeclineTabsMetadata\": {},\n    \"calculatedFieldsMetadata\": {},\n    \"checkBoxTabsMetadata\": {},\n    \"currencyTabsMetadata\": {},\n    \"dataFieldRegexMetadata\": {},\n    \"dataFieldSizeMetadata\": {},\n    \"drawTabsMetadata\": {},\n    \"firstLastEmailTabsMetadata\": {},\n    \"listTabsMetadata\": {},\n    \"noteTabsMetadata\": {},\n    \"prefillTabsMetadata\": {},\n    \"radioTabsMetadata\": {},\n    \"savingCustomTabsMetadata\": {},\n    \"senderToChangeTabAssignmentsMetadata\": {},\n    \"sharedCustomTabsMetadata\": {},\n    \"tabDataLabelMetadata\": {},\n    \"tabLocationMetadata\": {},\n    \"tabLockingMetadata\": {},\n    \"tabScaleMetadata\": {},\n    \"tabTextFormattingMetadata\": {},\n    \"textTabsMetadata\": {}\n  },\n  \"timezoneOffsetAPIMetadata\": {},\n  \"timezoneOffsetUIMetadata\": {},\n  \"useAccountLevelEmailMetadata\": {},\n  \"useConsumerDisclosureMetadata\": {},\n  \"useConsumerDisclosureWithinAccountMetadata\": {},\n  \"useDerivedKeysMetadata\": {},\n  \"useDocuSignExpressSignerCertificateMetadata\": {},\n  \"useEnvelopeSearchMixedModeMetadata\": {},\n  \"useMultiAppGroupsDataMetadata\": {},\n  \"useNewBlobForPdfMetadata\": {},\n  \"useNewEnvelopeSearchMetadata\": {},\n  \"useSAFESignerCertificatesMetadata\": {},\n  \"useSignatureProviderPlatformMetadata\": {},\n  \"usesAPIMetadata\": {},\n  \"validationsAllowedMetadata\": {},\n  \"validationsBrandMetadata\": {},\n  \"validationsCadenceMetadata\": {},\n  \"validationsEnabledMetadata\": {},\n  \"validationsReportMetadata\": {},\n  \"waterMarkEnabledMetadata\": {},\n  \"writeReminderToEnvelopeHistoryMetadata\": {},\n  \"wurflMinAllowableScreenSizeMetadata\": {}\n}",
			"description": "Contains account settings information. Used in requests to set property values. Used in responses to report property values.",
			"routing": {
				"send": {
					"property": "accountSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Address Information",
			"name": "addressInformation",
			"type": "json",
			"default": "{\n  \"supportedCountries\": [\n    {\n      \"provinces\": [\n        {}\n      ]\n    }\n  ]\n}",
			"description": "Contains information about the address associated with the account.",
			"routing": {
				"send": {
					"property": "addressInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Credit Card Information",
			"name": "creditCardInformation",
			"type": "json",
			"default": "{\n  \"address\": {}\n}",
			"description": "This object contains information about a credit card that is associated with an account.",
			"routing": {
				"send": {
					"property": "creditCardInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Direct Debit Processor Information",
			"name": "directDebitProcessorInformation",
			"type": "json",
			"default": "{}",
			"description": "Contains information about a bank that processes a customer's direct debit payments.",
			"routing": {
				"send": {
					"property": "directDebitProcessorInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Distributor Code",
			"name": "distributorCode",
			"type": "string",
			"default": "",
			"description": "The Distributor Code that you received from DocuSign.",
			"routing": {
				"send": {
					"property": "distributorCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Distributor Password",
			"name": "distributorPassword",
			"type": "string",
			"default": "",
			"description": "The password for the `distributorCode`.",
			"routing": {
				"send": {
					"property": "distributorPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Enable Pre Auth",
			"name": "enablePreAuth",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enablePreAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Envelope Partition ID",
			"name": "envelopePartitionId",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "envelopePartitionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Initial User",
			"name": "initialUser",
			"type": "json",
			"default": "{\n  \"connectConfigurations\": [\n    {\n      \"senderSearchableItems\": [\n        null\n      ]\n    }\n  ],\n  \"customSettings\": [\n    {\n      \"errorDetails\": {}\n    }\n  ],\n  \"errorDetails\": {},\n  \"forgottenPasswordInfo\": {},\n  \"groupList\": [\n    {\n      \"errorDetails\": {},\n      \"users\": [\n        {\n          \"errorDetails\": {}\n        }\n      ]\n    }\n  ],\n  \"homeAddress\": {},\n  \"userSettings\": {\n    \"accountManagementGranular\": {\n      \"canManageAccountSecuritySettingsMetadata\": {\n        \"options\": [\n          null\n        ]\n      },\n      \"canManageAccountSettingsMetadata\": {},\n      \"canManageAdminsMetadata\": {},\n      \"canManageConnectMetadata\": {},\n      \"canManageDocumentRetentionMetadata\": {},\n      \"canManageEnvelopeTransferMetadata\": {},\n      \"canManageGroupsButNotUsersMetadata\": {},\n      \"canManageJointAgreementsMetadata\": {},\n      \"canManageReportingMetadata\": {},\n      \"canManageSharingMetadata\": {},\n      \"canManageSigningGroupsMetadata\": {},\n      \"canManageStampsMetadata\": {},\n      \"canManageUsersMetadata\": {}\n    },\n    \"adminOnlyMetadata\": {},\n    \"allowEnvelopeTransferToMetadata\": {},\n    \"allowEsealRecipientsMetadata\": {},\n    \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n    \"allowRecipientLanguageSelectionMetadata\": {},\n    \"allowSendOnBehalfOfMetadata\": {},\n    \"allowSupplementalDocumentsMetadata\": {},\n    \"apiAccountWideAccessMetadata\": {},\n    \"apiCanExportACMetadata\": {},\n    \"bulkSendMetadata\": {},\n    \"canChargeAccountMetadata\": {},\n    \"canEditSharedAddressbookMetadata\": {},\n    \"canLockEnvelopesMetadata\": {},\n    \"canManageAccountMetadata\": {},\n    \"canManageDistributorMetadata\": {},\n    \"canManageTemplatesMetadata\": {},\n    \"canSendAPIRequestsMetadata\": {},\n    \"canSendEnvelopeMetadata\": {},\n    \"canSendEnvelopesViaSMSMetadata\": {},\n    \"canSignEnvelopeMetadata\": {},\n    \"canUseScratchpadMetadata\": {},\n    \"canUseSmartContractsMetadata\": {},\n    \"disableDocumentUploadMetadata\": {},\n    \"disableOtherActionsMetadata\": {},\n    \"enableDSProMetadata\": {},\n    \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n    \"enableSequentialSigningAPIMetadata\": {},\n    \"enableSequentialSigningUIMetadata\": {},\n    \"enableSignOnPaperOverrideMetadata\": {},\n    \"enableSignerAttachmentsMetadata\": {},\n    \"enableTransactionPointMetadata\": {},\n    \"enableVaultingMetadata\": {},\n    \"localeMetadata\": {},\n    \"localePolicy\": {\n      \"addressFormatMetadata\": {},\n      \"calendarTypeMetadata\": {},\n      \"cultureNameMetadata\": {},\n      \"currencyCodeMetadata\": {},\n      \"currencyNegativeFormatMetadata\": {},\n      \"currencyPositiveFormatMetadata\": {},\n      \"dateFormatMetadata\": {},\n      \"initialFormatMetadata\": {},\n      \"nameFormatMetadata\": {},\n      \"signDateFormatMetadata\": {},\n      \"signTimeFormatMetadata\": {},\n      \"timeFormatMetadata\": {},\n      \"timeZoneMetadata\": {}\n    },\n    \"manageClickwrapsModeMetadata\": {},\n    \"modifiedByMetadata\": {},\n    \"modifiedDateMetadata\": {},\n    \"modifiedPageMetadata\": {},\n    \"newSendUIMetadata\": {},\n    \"powerFormModeMetadata\": {},\n    \"recipientViewedNotificationMetadata\": {},\n    \"sealIdentifiers\": [\n      {}\n    ],\n    \"selfSignedRecipientEmailDocumentMetadata\": {},\n    \"senderEmailNotifications\": {},\n    \"signerEmailNotifications\": {},\n    \"supplementalDocumentsMustAcceptMetadata\": {},\n    \"supplementalDocumentsMustReadMetadata\": {},\n    \"supplementalDocumentsMustViewMetadata\": {},\n    \"templateActiveCreationMetadata\": {},\n    \"templateApplyNotifyMetadata\": {},\n    \"templateAutoMatchingMetadata\": {},\n    \"templateMatchingSensitivityMetadata\": {},\n    \"templatePageLevelMatchingMetadata\": {},\n    \"timezoneDSTMetadata\": {},\n    \"timezoneMaskMetadata\": {},\n    \"timezoneOffsetMetadata\": {},\n    \"timezoneSendingPrefMetadata\": {},\n    \"timezoneSigningPrefMetadata\": {},\n    \"transactionPointSiteNameURLMetadata\": {},\n    \"transactionPointUserNameMetadata\": {},\n    \"vaultingModeMetadata\": {},\n    \"webFormsMetadata\": {}\n  },\n  \"workAddress\": {}\n}",
			"description": "User information.",
			"routing": {
				"send": {
					"property": "initialUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Payment Method",
			"name": "paymentMethod",
			"type": "string",
			"default": "",
			"description": "The payment method used for the billing plan. Valid values are:\n\n- `NotSupported`\n- `CreditCard`\n- `PurchaseOrder`\n- `Premium`\n- `Freemium`\n- `FreeTrial`\n- `AppStore`\n- `DigitalExternal`\n- `DirectDebit`",
			"routing": {
				"send": {
					"property": "paymentMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Payment Processor",
			"name": "paymentProcessor",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "paymentProcessor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Payment Processor Information",
			"name": "paymentProcessorInformation",
			"type": "json",
			"default": "{\n  \"address\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "paymentProcessorInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Plan Information",
			"name": "planInformation",
			"type": "json",
			"default": "{\n  \"addOns\": [\n    {}\n  ],\n  \"planFeatureSets\": [\n    {\n      \"currencyFeatureSetPrices\": [\n        {}\n      ]\n    }\n  ],\n  \"recipientDomains\": [\n    {}\n  ]\n}",
			"description": "An object used to identify the features and attributes of the account being created.",
			"routing": {
				"send": {
					"property": "planInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Process Payment",
			"name": "processPayment",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "processPayment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Referral Information",
			"name": "referralInformation",
			"type": "json",
			"default": "{}",
			"description": "A complex type that contains the following information for entering referral and discount information. The following items are included in the referral information (all string content): enableSupport, includedSeats, saleDiscountPercent, saleDiscountAmount, saleDiscountFixedAmount, saleDiscountPeriods, saleDiscountSeatPriceOverride, planStartMonth, referralCode, referrerName, advertisementId, publisherId, shopperId, promoCode, groupMemberId, idType, and industry\n\n**Note:** saleDiscountPercent, saleDiscountAmount, saleDiscountFixedAmount, saleDiscountPeriods, and saleDiscountSeatPriceOverride are reserved for DocuSign use only.",
			"routing": {
				"send": {
					"property": "referralInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Social Account Information",
			"name": "socialAccountInformation",
			"type": "json",
			"default": "{\n  \"errorDetails\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "socialAccountInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "Tax Exempt ID",
			"name": "taxExemptId",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "taxExemptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Post Accounts"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/provisioning",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Get Provisioning"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Delete Account"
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
						"Accounts"
					],
					"operation": [
						"Accounts Delete Account"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Get Account"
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
						"Accounts"
					],
					"operation": [
						"Accounts Get Account"
					]
				}
			}
		},
		{
			"displayName": "Include Account Settings",
			"name": "include_account_settings",
			"description": "When **true,** includes account settings in the response. The default value is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_account_settings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Accounts Get Account"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_charges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Billing Charges Get Account Billing Charges"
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
						"Accounts"
					],
					"operation": [
						"Billing Charges Get Account Billing Charges"
					]
				}
			}
		},
		{
			"displayName": "Include Charges",
			"name": "include_charges",
			"description": "Specifies which billing charges to return.\nValid values are:\n\n* envelopes\n* seats\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_charges",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Billing Charges Get Account Billing Charges"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/captive_recipients/{recipientPart}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Captive Recipients Delete Captive Recipients Part"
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
						"Accounts"
					],
					"operation": [
						"Captive Recipients Delete Captive Recipients Part"
					]
				}
			}
		},
		{
			"displayName": "Recipient Part",
			"name": "recipientPart",
			"required": true,
			"description": "Signature is the only supported value. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Captive Recipients Delete Captive Recipients Part"
					]
				}
			}
		},
		{
			"displayName": "Captive Recipients",
			"name": "captiveRecipients",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "A complex type containing information about one or more captive recipients.",
			"routing": {
				"send": {
					"property": "captiveRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Captive Recipients Delete Captive Recipients Part"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/recipient_names",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Recipient Names Get Recipient Names"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "(Required) The external account number (int) or account ID GUID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Recipient Names Get Recipient Names"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "The email address for which you want to retrieve recipient names.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Recipient Names Get Recipient Names"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Get Settings"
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
						"Accounts"
					],
					"operation": [
						"Settings Get Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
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
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Access Code Format",
			"name": "accessCodeFormat",
			"type": "json",
			"default": "{\n  \"formatRequiredMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"letterRequiredMetadata\": {},\n  \"minimumLengthMetadata\": {},\n  \"numberRequiredMetadata\": {},\n  \"specialCharacterRequiredMetadata\": {}\n}",
			"description": "Object specifying the format of the string provided to a recipient in order to access an envelope.",
			"routing": {
				"send": {
					"property": "accessCodeFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Date Time Format",
			"name": "accountDateTimeFormat",
			"type": "string",
			"default": "",
			"description": "UTC date/time format for the account.",
			"routing": {
				"send": {
					"property": "accountDateTimeFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Date Time Format Metadata",
			"name": "accountDateTimeFormatMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "accountDateTimeFormatMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Default Language",
			"name": "accountDefaultLanguage",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "accountDefaultLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Default Language Metadata",
			"name": "accountDefaultLanguageMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "accountDefaultLanguageMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Name",
			"name": "accountName",
			"type": "string",
			"default": "",
			"description": "The name on the account.",
			"routing": {
				"send": {
					"property": "accountName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Name Metadata",
			"name": "accountNameMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "accountNameMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Notification",
			"name": "accountNotification",
			"type": "json",
			"default": "{\n  \"expirations\": {},\n  \"reminders\": {}\n}",
			"description": "A complex element that specifies notifications (expirations and reminders) for the envelope.",
			"routing": {
				"send": {
					"property": "accountNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Account UI Settings",
			"name": "accountUISettings",
			"type": "json",
			"default": "{\n  \"adminMessage\": {},\n  \"askAnAdmin\": {},\n  \"clickwrapSchemaVersionMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"enableAdminMessageMetadata\": {},\n  \"enableEasySignCanUseMultiTemplateApplyMetadata\": {},\n  \"enableEasySignTemplateUploadMetadata\": {},\n  \"enableEnvelopeCopyWithDataMetadata\": {},\n  \"enableLegacySendflowLinkMetadata\": {},\n  \"hasExternalLinkedAccountsMetadata\": {},\n  \"hideSendAnEnvelopeMetadata\": {},\n  \"hideUseATemplateInPrepareMetadata\": {},\n  \"hideUseATemplateMetadata\": {},\n  \"orderBasedRecipientIdGenerationMetadata\": {},\n  \"removeEnvelopeForwardingMetadata\": {},\n  \"shouldRedactAccessCodeMetadata\": {},\n  \"uploadNewImageToSignOrInitialMetadata\": {}\n}",
			"description": "An object that defines the options that are available to non-administrators in the UI.",
			"routing": {
				"send": {
					"property": "accountUISettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Adopt Sig Config",
			"name": "adoptSigConfig",
			"type": "string",
			"default": "",
			"description": "When **true,** [Signature Adoption Configuration](https://support.docusign.com/en/guides/ndse-admin-guide-signature-adopt-config) is enabled. \n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "adoptSigConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Adopt Sig Config Metadata",
			"name": "adoptSigConfigMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "adoptSigConfigMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Advanced Correct",
			"name": "advancedCorrect",
			"type": "string",
			"default": "",
			"description": "When **true,** the Advanced Correction feature is enabled for this account.",
			"routing": {
				"send": {
					"property": "advancedCorrect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Advanced Correct Metadata",
			"name": "advancedCorrectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "advancedCorrectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Access Code Format",
			"name": "allowAccessCodeFormat",
			"type": "string",
			"default": "",
			"description": "When **true,** the configured [Access Code Format](/docs/esign-rest-api/reference/accounts/accounts/get/#accessCodeFormat) page is enabled for account administrators.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowAccessCodeFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Access Code Format Metadata",
			"name": "allowAccessCodeFormatMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAccessCodeFormatMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Account Management Granular",
			"name": "allowAccountManagementGranular",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can be managed on a per-user basis.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowAccountManagementGranular",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Account Management Granular Metadata",
			"name": "allowAccountManagementGranularMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAccountManagementGranularMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Account Member Name Change",
			"name": "allowAccountMemberNameChange",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether member names can be changed in the account.",
			"routing": {
				"send": {
					"property": "allowAccountMemberNameChange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Account Member Name Change Metadata",
			"name": "allowAccountMemberNameChangeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAccountMemberNameChangeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Advanced Recipient Routing Conditional",
			"name": "allowAdvancedRecipientRoutingConditional",
			"type": "string",
			"default": "",
			"description": "When **true,** [Conditional Routing](https://support.docusign.com/en/guides/ndse-user-guide-conditional-recipients) is enabled for the account as part of DocuSign's Advanced Recipient Routing feature.",
			"routing": {
				"send": {
					"property": "allowAdvancedRecipientRoutingConditional",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Advanced Recipient Routing Conditional Metadata",
			"name": "allowAdvancedRecipientRoutingConditionalMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAdvancedRecipientRoutingConditionalMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agent Name Email Edit",
			"name": "allowAgentNameEmailEdit",
			"type": "string",
			"default": "",
			"description": "  When **true,** an agent recipient can change the email addresses of recipients later in the signing order.\n",
			"routing": {
				"send": {
					"property": "allowAgentNameEmailEdit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agent Name Email Edit Metadata",
			"name": "allowAgentNameEmailEditMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAgentNameEmailEditMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agreement Actions",
			"name": "allowAgreementActions",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowAgreementActions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agreement Actions Metadata",
			"name": "allowAgreementActionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAgreementActionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agreement Orchestration Workflows",
			"name": "allowAgreementOrchestrationWorkflows",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowAgreementOrchestrationWorkflows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Agreement Orchestration Workflows Metadata",
			"name": "allowAgreementOrchestrationWorkflowsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAgreementOrchestrationWorkflowsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Auto Nav Settings",
			"name": "allowAutoNavSettings",
			"type": "string",
			"default": "",
			"description": "  When **true,** auto-navigation can be enabled for this account.\n",
			"routing": {
				"send": {
					"property": "allowAutoNavSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Auto Nav Settings Metadata",
			"name": "allowAutoNavSettingsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAutoNavSettingsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Auto Tagging",
			"name": "allowAutoTagging",
			"type": "string",
			"default": "",
			"description": " When **true,** auto-tagging is enabled for the account.",
			"routing": {
				"send": {
					"property": "allowAutoTagging",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Auto Tagging Metadata",
			"name": "allowAutoTaggingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowAutoTaggingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Bulk Send",
			"name": "allowBulkSend",
			"type": "string",
			"default": "",
			"description": "When **true,** bulk send functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowBulkSend",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Bulk Send Metadata",
			"name": "allowBulkSendMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowBulkSendMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow CD Withdraw",
			"name": "allowCDWithdraw",
			"type": "string",
			"default": "",
			"description": "When **true,** indicates that the customer can withdraw their consent to the consumer disclosure when they decline to sign documents. If these recipients sign documents sent to them from your account in the future, they will be required to agree to the terms in the disclosure. The default value is **false.**\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowCDWithdraw",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow CD Withdraw Metadata",
			"name": "allowCDWithdrawMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowCDWithdrawMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Connect HTTP Listener Configs",
			"name": "allowConnectHttpListenerConfigs",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether a Connect configuration can use HTTP listeners.",
			"routing": {
				"send": {
					"property": "allowConnectHttpListenerConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Connect O Auth UI",
			"name": "allowConnectOAuthUI",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowConnectOAuthUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Connect Send Finish Later",
			"name": "allowConnectSendFinishLater",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "allowConnectSendFinishLater",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Connect Send Finish Later Metadata",
			"name": "allowConnectSendFinishLaterMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowConnectSendFinishLaterMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Connect Unified Payload UI",
			"name": "allowConnectUnifiedPayloadUI",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowConnectUnifiedPayloadUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Consumer Disclosure Override",
			"name": "allowConsumerDisclosureOverride",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account has the ability to change the\n[Consumer Disclosure](https://support.docusign.com/en/guides/ndse-admin-guide-legal-disclosure)\nsetting.\n",
			"routing": {
				"send": {
					"property": "allowConsumerDisclosureOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Consumer Disclosure Override Metadata",
			"name": "allowConsumerDisclosureOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowConsumerDisclosureOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Data Download",
			"name": "allowDataDownload",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can download form data from the envelopes that they send.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowDataDownload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Data Download Metadata",
			"name": "allowDataDownloadMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDataDownloadMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Delayed Routing",
			"name": "allowDelayedRouting",
			"type": "string",
			"default": "",
			"description": "\"true\" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, \"false\" otherwise.",
			"routing": {
				"send": {
					"property": "allowDelayedRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Delayed Routing Metadata",
			"name": "allowDelayedRoutingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDelayedRoutingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Delegated Signing",
			"name": "allowDelegatedSigning",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowDelegatedSigning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Delegated Signing Metadata",
			"name": "allowDelegatedSigningMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDelegatedSigningMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Doc Gen Documents",
			"name": "allowDocGenDocuments",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowDocGenDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Doc Gen Documents Metadata",
			"name": "allowDocGenDocumentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDocGenDocumentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Document Disclosures",
			"name": "allowDocumentDisclosures",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether disclosure documents can be included in envelopes.",
			"routing": {
				"send": {
					"property": "allowDocumentDisclosures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Document Disclosures Metadata",
			"name": "allowDocumentDisclosuresMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDocumentDisclosuresMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Document Visibility",
			"name": "allowDocumentVisibility",
			"type": "string",
			"default": "",
			"description": "When **true,** the [Document Visibility](https://support.docusign.com/guides/ndse-user-guide-document-visibility) feature is enabled for the account.\n",
			"routing": {
				"send": {
					"property": "allowDocumentVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Document Visibility Metadata",
			"name": "allowDocumentVisibilityMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDocumentVisibilityMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Documents On Signed Envelopes",
			"name": "allowDocumentsOnSignedEnvelopes",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether notifications can include the envelope's signed document.",
			"routing": {
				"send": {
					"property": "allowDocumentsOnSignedEnvelopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Documents On Signed Envelopes Metadata",
			"name": "allowDocumentsOnSignedEnvelopesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowDocumentsOnSignedEnvelopesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow E Hanko Stamps",
			"name": "allowEHankoStamps",
			"type": "string",
			"default": "",
			"description": "When **true,**\n[eHanko stamps](https://support.docusign.com/en/guides/ndse-user-guide-manage-your-stamps)\nare enabled.\n",
			"routing": {
				"send": {
					"property": "allowEHankoStamps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow E Hanko Stamps Metadata",
			"name": "allowEHankoStampsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEHankoStampsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow E Note E Original",
			"name": "allowENoteEOriginal",
			"type": "string",
			"default": "",
			"description": "Specifies whether eNote eOriginal integration is enabled.\n",
			"routing": {
				"send": {
					"property": "allowENoteEOriginal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow E Note E Original Metadata",
			"name": "allowENoteEOriginalMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowENoteEOriginalMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Correct",
			"name": "allowEnvelopeCorrect",
			"type": "string",
			"default": "",
			"description": "When **true,** the envelope correction feature is enabled.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowEnvelopeCorrect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Correct Metadata",
			"name": "allowEnvelopeCorrectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopeCorrectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Custody Transfer",
			"name": "allowEnvelopeCustodyTransfer",
			"type": "string",
			"default": "",
			"description": "Specifies whether the account is able to\nmanage rules that [transfer ownership](https://support.docusign.com/en/guides/ndse-admin-guide-custody-transfer)\nof envelopes within the same account.\n\n\n\n",
			"routing": {
				"send": {
					"property": "allowEnvelopeCustodyTransfer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Custody Transfer Metadata",
			"name": "allowEnvelopeCustodyTransferMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopeCustodyTransferMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Custom Fields",
			"name": "allowEnvelopeCustomFields",
			"type": "string",
			"default": "",
			"description": "Specifies whether\n[envelope custom fields](https://support.docusign.com/en/guides/ndse-user-guide-manage-custom-fields)\nare enabled.\n",
			"routing": {
				"send": {
					"property": "allowEnvelopeCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Custom Fields Metadata",
			"name": "allowEnvelopeCustomFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopeCustomFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Publish Reporting",
			"name": "allowEnvelopePublishReporting",
			"type": "string",
			"default": "",
			"description": "When **true,** envelope publishing reporting is enabled.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowEnvelopePublishReporting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Publish Reporting Metadata",
			"name": "allowEnvelopePublishReportingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopePublishReportingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Reporting",
			"name": "allowEnvelopeReporting",
			"type": "string",
			"default": "",
			"description": "Specifies whether the account has access to reports.\n",
			"routing": {
				"send": {
					"property": "allowEnvelopeReporting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Reporting Metadata",
			"name": "allowEnvelopeReportingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopeReportingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Express Signer Certificate",
			"name": "allowExpressSignerCertificate",
			"type": "string",
			"default": "",
			"description": "When **true,** signers are required to use Express Digital Signatures.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowExpressSignerCertificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Express Signer Certificate Metadata",
			"name": "allowExpressSignerCertificateMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowExpressSignerCertificateMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Expression",
			"name": "allowExpression",
			"type": "string",
			"default": "",
			"description": "If the account plan does not include calculated fields, this setting allows an account to use them.\n\n",
			"routing": {
				"send": {
					"property": "allowExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Expression Metadata",
			"name": "allowExpressionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowExpressionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Extended Sending Resource File",
			"name": "allowExtendedSendingResourceFile",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether resource files can be used for extended sending.",
			"routing": {
				"send": {
					"property": "allowExtendedSendingResourceFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Extended Sending Resource File Metadata",
			"name": "allowExtendedSendingResourceFileMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowExtendedSendingResourceFileMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow External Linked Accounts",
			"name": "allowExternalLinkedAccounts",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowExternalLinkedAccounts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow External Linked Accounts Metadata",
			"name": "allowExternalLinkedAccountsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowExternalLinkedAccountsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow External Signature Pad",
			"name": "allowExternalSignaturePad",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can\nconfigure and use signature pads for their recipients.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowExternalSignaturePad",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow External Signature Pad Metadata",
			"name": "allowExternalSignaturePadMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowExternalSignaturePadMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV For EU Qualified Signatures",
			"name": "allowIDVForEUQualifiedSignatures",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowIDVForEUQualifiedSignatures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV For EU Qualified Signatures Metadata",
			"name": "allowIDVForEUQualifiedSignaturesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowIDVForEUQualifiedSignaturesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 1",
			"name": "allowIDVLevel1",
			"type": "string",
			"default": "",
			"description": "When **true,** IDV Level 1 is allowed. The default value is **false.**",
			"routing": {
				"send": {
					"property": "allowIDVLevel1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 1 Metadata",
			"name": "allowIDVLevel1Metadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowIDVLevel1Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 2",
			"name": "allowIDVLevel2",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowIDVLevel2",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 2 Metadata",
			"name": "allowIDVLevel2Metadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowIDVLevel2Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 3",
			"name": "allowIDVLevel3",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowIDVLevel3",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Level 3 Metadata",
			"name": "allowIDVLevel3Metadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowIDVLevel3Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Platform",
			"name": "allowIDVPlatform",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowIDVPlatform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow IDV Platform Metadata",
			"name": "allowIDVPlatformMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowIDVPlatformMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow In Person",
			"name": "allowInPerson",
			"type": "string",
			"default": "",
			"description": "When **true,** the account administrator can enable in-person signing.\n\n**Note:** Only SysAdmin users can change this setting.\n\n",
			"routing": {
				"send": {
					"property": "allowInPerson",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow In Person Electronic Notary",
			"name": "allowInPersonElectronicNotary",
			"type": "string",
			"default": "",
			"description": "Account-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n",
			"routing": {
				"send": {
					"property": "allowInPersonElectronicNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow In Person Electronic Notary Metadata",
			"name": "allowInPersonElectronicNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowInPersonElectronicNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow In Person Metadata",
			"name": "allowInPersonMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowInPersonMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Managed Stamps",
			"name": "allowManagedStamps",
			"type": "string",
			"default": "",
			"description": "When **true,** [Managed Stamps](https://support.docusign.com/en/guides/ndse-admin-guide-managed-stamps) are enabled.",
			"routing": {
				"send": {
					"property": "allowManagedStamps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Managed Stamps Metadata",
			"name": "allowManagedStampsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowManagedStampsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Managing Envelopes On Behalf Of Others",
			"name": "allowManagingEnvelopesOnBehalfOfOthers",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowManagingEnvelopesOnBehalfOfOthers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Managing Envelopes On Behalf Of Others Metadata",
			"name": "allowManagingEnvelopesOnBehalfOfOthersMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowManagingEnvelopesOnBehalfOfOthersMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Markup",
			"name": "allowMarkup",
			"type": "string",
			"default": "",
			"description": "When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n",
			"routing": {
				"send": {
					"property": "allowMarkup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Markup Metadata",
			"name": "allowMarkupMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowMarkupMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Member Time Zone",
			"name": "allowMemberTimeZone",
			"type": "string",
			"default": "",
			"description": "When **true,** account users can set their own\n[time zone settings](https://support.docusign.com/en/articles/How-do-I-modify-time-zone-settings-for-my-account).\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowMemberTimeZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Member Time Zone Metadata",
			"name": "allowMemberTimeZoneMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowMemberTimeZoneMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Merge Fields",
			"name": "allowMergeFields",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can use\n[merge fields](https://support.docusign.com/en/guides/dfs-user-guide-merge-fields-user)\nwith DocuSign for Salesforce.\n",
			"routing": {
				"send": {
					"property": "allowMergeFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Merge Fields Metadata",
			"name": "allowMergeFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowMergeFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Multiple Brand Profiles",
			"name": "allowMultipleBrandProfiles",
			"type": "string",
			"default": "",
			"description": "Specifies whether the account supports multiple brands.\n",
			"routing": {
				"send": {
					"property": "allowMultipleBrandProfiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Multiple Brand Profiles Metadata",
			"name": "allowMultipleBrandProfilesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowMultipleBrandProfilesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Multiple Signer Attachments",
			"name": "allowMultipleSignerAttachments",
			"type": "string",
			"default": "",
			"description": "When **true,** recipients can\nupload multiple signer attachments with a single attachment.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowMultipleSignerAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Multiple Signer Attachments Metadata",
			"name": "allowMultipleSignerAttachmentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowMultipleSignerAttachmentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Non US Phone Auth",
			"name": "allowNonUSPhoneAuth",
			"type": "string",
			"default": "",
			"description": "Specifies whether users can use\ninternational numbers\nfor phone authentication.\n",
			"routing": {
				"send": {
					"property": "allowNonUSPhoneAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Non US Phone Auth Metadata",
			"name": "allowNonUSPhoneAuthMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowNonUSPhoneAuthMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Ocr Of Envelope Documents",
			"name": "allowOcrOfEnvelopeDocuments",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowOcrOfEnvelopeDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Ocr Of Envelope Documents Metadata",
			"name": "allowOcrOfEnvelopeDocumentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOcrOfEnvelopeDocumentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Offline Signing",
			"name": "allowOfflineSigning",
			"type": "string",
			"default": "",
			"description": "When **true,**\n[offline signing](https://support.docusign.com/articles/Offline-access-with-the-DocuSign-Mobile-App-for-iOS-iPad-iPhone-iPod-Touch)\nis enabled for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowOfflineSigning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Offline Signing Metadata",
			"name": "allowOfflineSigningMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOfflineSigningMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Open Trust Signer Certificate",
			"name": "allowOpenTrustSignerCertificate",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can use OpenTrust signer certificates.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowOpenTrustSignerCertificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Open Trust Signer Certificate Metadata",
			"name": "allowOpenTrustSignerCertificateMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOpenTrustSignerCertificateMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Docusign Monitor",
			"name": "allowOrganizationDocusignMonitor",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowOrganizationDocusignMonitor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Docusign Monitor Metadata",
			"name": "allowOrganizationDocusignMonitorMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationDocusignMonitorMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Domain User Management",
			"name": "allowOrganizationDomainUserManagement",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowOrganizationDomainUserManagement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Domain User Management Metadata",
			"name": "allowOrganizationDomainUserManagementMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationDomainUserManagementMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Sso Management",
			"name": "allowOrganizationSsoManagement",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowOrganizationSsoManagement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization Sso Management Metadata",
			"name": "allowOrganizationSsoManagementMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationSsoManagementMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use In Person Electronic Notary",
			"name": "allowOrganizationToUseInPersonElectronicNotary",
			"type": "string",
			"default": "",
			"description": "Organization-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseInPersonElectronicNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use In Person Electronic Notary Metadata",
			"name": "allowOrganizationToUseInPersonElectronicNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseInPersonElectronicNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use Remote Notary",
			"name": "allowOrganizationToUseRemoteNotary",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseRemoteNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use Remote Notary Metadata",
			"name": "allowOrganizationToUseRemoteNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseRemoteNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use Third Party Electronic Notary",
			"name": "allowOrganizationToUseThirdPartyElectronicNotary",
			"type": "string",
			"default": "",
			"description": "Org level flag that determines the availability to perform Third Party Notary (3PN) actions.",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseThirdPartyElectronicNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organization To Use Third Party Electronic Notary Metadata",
			"name": "allowOrganizationToUseThirdPartyElectronicNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationToUseThirdPartyElectronicNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organizations",
			"name": "allowOrganizations",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether [DocuSign Admin](/docs/admin-api/) is enabled for the account.",
			"routing": {
				"send": {
					"property": "allowOrganizations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Organizations Metadata",
			"name": "allowOrganizationsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowOrganizationsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Participant Recipient Type",
			"name": "allowParticipantRecipientType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowParticipantRecipientType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Participant Recipient Type Metadata",
			"name": "allowParticipantRecipientTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowParticipantRecipientTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Payment Processing",
			"name": "allowPaymentProcessing",
			"type": "string",
			"default": "",
			"description": "When **true,** payment processing is enabled for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowPaymentProcessing",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Payment Processing Metadata",
			"name": "allowPaymentProcessingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPaymentProcessingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Performance Analytics",
			"name": "allowPerformanceAnalytics",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowPerformanceAnalytics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Performance Analytics Metadata",
			"name": "allowPerformanceAnalyticsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPerformanceAnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Phone Auth Override",
			"name": "allowPhoneAuthOverride",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether users can override phone authentication.",
			"routing": {
				"send": {
					"property": "allowPhoneAuthOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Phone Auth Override Metadata",
			"name": "allowPhoneAuthOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPhoneAuthOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Phone Authentication",
			"name": "allowPhoneAuthentication",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether phone authentication is enabled for the account.",
			"routing": {
				"send": {
					"property": "allowPhoneAuthentication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Phone Authentication Metadata",
			"name": "allowPhoneAuthenticationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPhoneAuthenticationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Private Signing Groups",
			"name": "allowPrivateSigningGroups",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign. This property returns the value **false** when listing account settings. This property is read-only.",
			"routing": {
				"send": {
					"property": "allowPrivateSigningGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Private Signing Groups Metadata",
			"name": "allowPrivateSigningGroupsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPrivateSigningGroupsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Recipient Connect",
			"name": "allowRecipientConnect",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowRecipientConnect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Recipient Connect Metadata",
			"name": "allowRecipientConnectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowRecipientConnectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Reminders",
			"name": "allowReminders",
			"type": "string",
			"default": "",
			"description": "When **true,**\nan account administrator can to turn on reminders\nand expiration defaults for the account.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowReminders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Reminders Metadata",
			"name": "allowRemindersMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowRemindersMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Remote Notary",
			"name": "allowRemoteNotary",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowRemoteNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Remote Notary Metadata",
			"name": "allowRemoteNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowRemoteNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Resource File Branding",
			"name": "allowResourceFileBranding",
			"type": "string",
			"default": "",
			"description": "When **true,**\nresource files can be uploaded in branding.\n",
			"routing": {
				"send": {
					"property": "allowResourceFileBranding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Resource File Branding Metadata",
			"name": "allowResourceFileBrandingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowResourceFileBrandingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow SMS Delivery",
			"name": "allowSMSDelivery",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowSMSDelivery",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow SMS Delivery Metadata",
			"name": "allowSMSDeliveryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSMSDeliveryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Safe Bio Pharma Signer Certificate",
			"name": "allowSafeBioPharmaSignerCertificate",
			"type": "string",
			"default": "",
			"description": "When **true,**\naccount administrators can\nspecify that signers are\nrequired to use SAFE-BioPharma digital signatures.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowSafeBioPharmaSignerCertificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Safe Bio Pharma Signer Certificate Metadata",
			"name": "allowSafeBioPharmaSignerCertificateMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSafeBioPharmaSignerCertificateMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Scheduled Sending",
			"name": "allowScheduledSending",
			"type": "string",
			"default": "",
			"description": "\"true\" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, \"false\" otherwise.",
			"routing": {
				"send": {
					"property": "allowScheduledSending",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Scheduled Sending Metadata",
			"name": "allowScheduledSendingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowScheduledSendingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Security Appliance",
			"name": "allowSecurityAppliance",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether a DocuSign Signature Appliance can be used with the account.",
			"routing": {
				"send": {
					"property": "allowSecurityAppliance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Security Appliance Metadata",
			"name": "allowSecurityApplianceMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSecurityApplianceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send To Certified Delivery",
			"name": "allowSendToCertifiedDelivery",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account admin can enable the\nSend to Certified Delivery\nfeature on the account.\n",
			"routing": {
				"send": {
					"property": "allowSendToCertifiedDelivery",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send To Certified Delivery Metadata",
			"name": "allowSendToCertifiedDeliveryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSendToCertifiedDeliveryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send To Intermediary",
			"name": "allowSendToIntermediary",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account admin can enable the Send to Intermediary\nfeature on the account.\n",
			"routing": {
				"send": {
					"property": "allowSendToIntermediary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send To Intermediary Metadata",
			"name": "allowSendToIntermediaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSendToIntermediaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sending Envelopes On Behalf Of Others",
			"name": "allowSendingEnvelopesOnBehalfOfOthers",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowSendingEnvelopesOnBehalfOfOthers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sending Envelopes On Behalf Of Others Metadata",
			"name": "allowSendingEnvelopesOnBehalfOfOthersMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSendingEnvelopesOnBehalfOfOthersMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Server Templates",
			"name": "allowServerTemplates",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account can use templates.\n",
			"routing": {
				"send": {
					"property": "allowServerTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Server Templates Metadata",
			"name": "allowServerTemplatesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowServerTemplatesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Set Embedded Recipient Start URL",
			"name": "allowSetEmbeddedRecipientStartURL",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowSetEmbeddedRecipientStartURL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Set Embedded Recipient Start URL Metadata",
			"name": "allowSetEmbeddedRecipientStartURLMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSetEmbeddedRecipientStartURLMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Shared Tabs",
			"name": "allowSharedTabs",
			"type": "string",
			"default": "",
			"description": "When **true,**\nshared tabs are enabled for the account.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowSharedTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Shared Tabs Metadata",
			"name": "allowSharedTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSharedTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sign Document From Home Page",
			"name": "allowSignDocumentFromHomePage",
			"type": "string",
			"default": "",
			"description": "When **true,** recipients can sign documents from the home page.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowSignDocumentFromHomePage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sign Document From Home Page Metadata",
			"name": "allowSignDocumentFromHomePageMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSignDocumentFromHomePageMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sign Now",
			"name": "allowSignNow",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account administrator can enable\nthe Sign Now feature.\n",
			"routing": {
				"send": {
					"property": "allowSignNow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Sign Now Metadata",
			"name": "allowSignNowMetadata",
			"type": "string",
			"default": "",
			"description": "Metadata that indicates whether the `allowSignNow` property is editable.\n",
			"routing": {
				"send": {
					"property": "allowSignNowMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signature Stamps",
			"name": "allowSignatureStamps",
			"type": "string",
			"default": "",
			"description": "When **true,** Signature Stamps are enabled.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowSignatureStamps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signature Stamps Metadata",
			"name": "allowSignatureStampsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSignatureStampsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signer Reassign",
			"name": "allowSignerReassign",
			"type": "string",
			"default": "",
			"description": "When **true,** the recipient of an envelope sent from this account can reassign it to another person.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "allowSignerReassign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signer Reassign Metadata",
			"name": "allowSignerReassignMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSignerReassignMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signer Reassign Override",
			"name": "allowSignerReassignOverride",
			"type": "string",
			"default": "",
			"description": "When **true,** an account administrator can override the ability of an envelope recipient to reassign it to another person.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "allowSignerReassignOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signer Reassign Override Metadata",
			"name": "allowSignerReassignOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSignerReassignOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Extensions",
			"name": "allowSigningExtensions",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether Signing and App Extensions are allowed.",
			"routing": {
				"send": {
					"property": "allowSigningExtensions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Extensions Metadata",
			"name": "allowSigningExtensionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSigningExtensionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Groups",
			"name": "allowSigningGroups",
			"type": "string",
			"default": "",
			"description": "When **true,** the account allows signing groups. This setting is only shown in responses that list account settings. This property is read-only.",
			"routing": {
				"send": {
					"property": "allowSigningGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Groups Metadata",
			"name": "allowSigningGroupsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSigningGroupsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Insights",
			"name": "allowSigningInsights",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowSigningInsights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Insights Metadata",
			"name": "allowSigningInsightsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSigningInsightsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Radio Deselect",
			"name": "allowSigningRadioDeselect",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether the account supports radio buttons on tabs [Radio CustomTabType](/docs/esign-soap-api/reference/sending-group/tab/).",
			"routing": {
				"send": {
					"property": "allowSigningRadioDeselect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Signing Radio Deselect Metadata",
			"name": "allowSigningRadioDeselectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSigningRadioDeselectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Social ID Login",
			"name": "allowSocialIdLogin",
			"type": "string",
			"default": "",
			"description": "Deprecated.",
			"routing": {
				"send": {
					"property": "allowSocialIdLogin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Social ID Login Metadata",
			"name": "allowSocialIdLoginMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSocialIdLoginMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Supplemental Documents",
			"name": "allowSupplementalDocuments",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can include supplemental documents.",
			"routing": {
				"send": {
					"property": "allowSupplementalDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Supplemental Documents Metadata",
			"name": "allowSupplementalDocumentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSupplementalDocumentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Third Party Electronic Notary",
			"name": "allowThirdPartyElectronicNotary",
			"type": "string",
			"default": "",
			"description": "Account level flag that determines the availability to perform Third Party Notary (3PN) actions.",
			"routing": {
				"send": {
					"property": "allowThirdPartyElectronicNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Third Party Electronic Notary Metadata",
			"name": "allowThirdPartyElectronicNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowThirdPartyElectronicNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Transactions Workspace",
			"name": "allowTransactionsWorkspace",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowTransactionsWorkspace",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Transactions Workspace Metadata",
			"name": "allowTransactionsWorkspaceMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowTransactionsWorkspaceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Users To Access Directory",
			"name": "allowUsersToAccessDirectory",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowUsersToAccessDirectory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Users To Access Directory Metadata",
			"name": "allowUsersToAccessDirectoryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowUsersToAccessDirectoryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Value Insights",
			"name": "allowValueInsights",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowValueInsights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Value Insights Metadata",
			"name": "allowValueInsightsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowValueInsightsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Web Forms",
			"name": "allowWebForms",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowWebForms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Web Forms Metadata",
			"name": "allowWebFormsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowWebFormsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Whats App Delivery",
			"name": "allowWhatsAppDelivery",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "allowWhatsAppDelivery",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Whats App Delivery Metadata",
			"name": "allowWhatsAppDeliveryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowWhatsAppDeliveryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Anchor Population Scope",
			"name": "anchorPopulationScope",
			"type": "string",
			"default": "",
			"description": "This property determines how template anchor tabs are applied.\n\nValid values are:\n\n- `document`: Anchor tabs are applied only to the document that you specify. \n- `envelope`: Anchor tabs are applied to all of the documents in the envelope associated with the template.\n\n**Note:** When you are using the `anchorPopulationScope` property with a Composite Template, the value `document` is supported only with a single server template and a single inline template.\n\n",
			"routing": {
				"send": {
					"property": "anchorPopulationScope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Anchor Population Scope Metadata",
			"name": "anchorPopulationScopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "anchorPopulationScopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Anchor Tag Versioned Placement Enabled",
			"name": "anchorTagVersionedPlacementEnabled",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "anchorTagVersionedPlacementEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Anchor Tag Versioned Placement Metadata Enabled",
			"name": "anchorTagVersionedPlacementMetadataEnabled",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "anchorTagVersionedPlacementMetadataEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Attach Completed Envelope",
			"name": "attachCompletedEnvelope",
			"type": "string",
			"default": "",
			"description": "When **true,** envelope documents are included as a PDF file attachment to \"signing completed\" emails.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "attachCompletedEnvelope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Attach Completed Envelope Metadata",
			"name": "attachCompletedEnvelopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "attachCompletedEnvelopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Authentication Check",
			"name": "authenticationCheck",
			"type": "string",
			"default": "",
			"description": "Sets when authentication checks are applied for recipient envelope access. This setting only applies to the following ID checks: \n\n- Phone Authentication\n- SMS Authentication\n- Knowledge-Based ID\n\nThis setting takes one of the following options: \n\n- `initial_access`: The authentication check always applies the first time a recipient accesses the documents. Recipients are not asked to authenticate again when they access the documents from the same browser on the same device. If the recipient attempts to access the documents from a different browser or a different device, the recipient must pass authentication again. Once authenticated, that recipient is not challenged again on the new device or browser. The ability for a recipient to skip authentication for documents is limited to documents sent from the same sending account.\n- `each_access`: Authentication checks apply every time a recipient attempts to access the envelope. However, you can configure the Authentication Expiration setting to allow recipients to skip authentication when they have recently passed authentication by setting a variable time frame.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "authenticationCheck",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Authentication Check Metadata",
			"name": "authenticationCheckMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "authenticationCheckMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Nav Rule",
			"name": "autoNavRule",
			"type": "string",
			"default": "",
			"description": "Specifies how auto-navigation works.\nValid values are:\n\n- `off`\n- `required_fields`\n- `required_and_blank_fields`\n- `all_fields`\n- `page_then_required_fields`\n- `page_then_required_and_blank_fields`\n- `page_then_all_fields`\n",
			"routing": {
				"send": {
					"property": "autoNavRule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Nav Rule Metadata",
			"name": "autoNavRuleMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "autoNavRuleMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Provision Signer Account",
			"name": "autoProvisionSignerAccount",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to automatically provision a user membership in the account for accountless recipients. (Also known as Just-in-Time provisioning.)",
			"routing": {
				"send": {
					"property": "autoProvisionSignerAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Provision Signer Account Metadata",
			"name": "autoProvisionSignerAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "autoProvisionSignerAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bcc Email Archive",
			"name": "bccEmailArchive",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether BCC for Email Archive is enabled for the account. BCC for Email Archive allows you to set up an archive email address so that a BCC copy of an envelope is sent only to that address.",
			"routing": {
				"send": {
					"property": "bccEmailArchive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bcc Email Archive Metadata",
			"name": "bccEmailArchiveMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "bccEmailArchiveMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Beta Switch Configuration",
			"name": "betaSwitchConfiguration",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "betaSwitchConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Beta Switch Configuration Metadata",
			"name": "betaSwitchConfigurationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "betaSwitchConfigurationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Billing Address",
			"name": "billingAddress",
			"type": "json",
			"default": "{}",
			"description": "Contains address information.",
			"routing": {
				"send": {
					"property": "billingAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Billing Address Metadata",
			"name": "billingAddressMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "billingAddressMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send",
			"name": "bulkSend",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can use the bulk send feature for the account.",
			"routing": {
				"send": {
					"property": "bulkSend",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Action Resend Limit",
			"name": "bulkSendActionResendLimit",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "bulkSendActionResendLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Max Copies In Batch",
			"name": "bulkSendMaxCopiesInBatch",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "bulkSendMaxCopiesInBatch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Max Unprocessed Envelopes Count",
			"name": "bulkSendMaxUnprocessedEnvelopesCount",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "bulkSendMaxUnprocessedEnvelopesCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Bulk Send Metadata",
			"name": "bulkSendMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "bulkSendMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Self Brand Send",
			"name": "canSelfBrandSend",
			"type": "string",
			"default": "",
			"description": "When **true,** account administrators can self-brand their sending console through the DocuSign console.",
			"routing": {
				"send": {
					"property": "canSelfBrandSend",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Self Brand Send Metadata",
			"name": "canSelfBrandSendMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSelfBrandSendMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Self Brand Sign",
			"name": "canSelfBrandSign",
			"type": "string",
			"default": "",
			"description": "When **true,** account administrators can self-brand their signing console through the DocuSign console.",
			"routing": {
				"send": {
					"property": "canSelfBrandSign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Self Brand Sign Metadata",
			"name": "canSelfBrandSignMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSelfBrandSignMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Salesforce O Auth",
			"name": "canUseSalesforceOAuth",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "canUseSalesforceOAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Salesforce O Auth Metadata",
			"name": "canUseSalesforceOAuthMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canUseSalesforceOAuthMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Capture Voice Recording",
			"name": "captureVoiceRecording",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "captureVoiceRecording",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Capture Voice Recording Metadata",
			"name": "captureVoiceRecordingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "captureVoiceRecordingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Cfr 21 Simplified Signing Enabled",
			"name": "cfr21SimplifiedSigningEnabled",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "cfr21SimplifiedSigningEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Cfr 21 Simplified Signing Enabled Metadata",
			"name": "cfr21SimplifiedSigningEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "cfr21SimplifiedSigningEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Cfr Use Wide Image",
			"name": "cfrUseWideImage",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to use a shorter/wider format when generating the CFR Part 11 signature image.",
			"routing": {
				"send": {
					"property": "cfrUseWideImage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Cfr Use Wide Image Metadata",
			"name": "cfrUseWideImageMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "cfrUseWideImageMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Check For Multiple Admins On Account",
			"name": "checkForMultipleAdminsOnAccount",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "checkForMultipleAdminsOnAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Check For Multiple Admins On Account Metadata",
			"name": "checkForMultipleAdminsOnAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "checkForMultipleAdminsOnAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Chrome Signature Enabled",
			"name": "chromeSignatureEnabled",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether the signers of the envelopes from this account use a signature with a DocuSign chrome around it or not.",
			"routing": {
				"send": {
					"property": "chromeSignatureEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Chrome Signature Enabled Metadata",
			"name": "chromeSignatureEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "chromeSignatureEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Comment Email Show Message Text",
			"name": "commentEmailShowMessageText",
			"type": "string",
			"default": "",
			"description": "When **true,** the text of comments is included in email notifications when a comment is posted.\n\n**Note:**  If the envelope requires additional recipient authentication, comment text is not included.",
			"routing": {
				"send": {
					"property": "commentEmailShowMessageText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Comment Email Show Message Text Metadata",
			"name": "commentEmailShowMessageTextMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "commentEmailShowMessageTextMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Comments Allow Envelope Override",
			"name": "commentsAllowEnvelopeOverride",
			"type": "string",
			"default": "",
			"description": "When **true** and comments are enabled for the account, senders can disable comments for an envelope through the **Advanced Options** menu that appears during the sending process.",
			"routing": {
				"send": {
					"property": "commentsAllowEnvelopeOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Comments Allow Envelope Override Metadata",
			"name": "commentsAllowEnvelopeOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "commentsAllowEnvelopeOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Conditional Fields Enabled",
			"name": "conditionalFieldsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** conditional fields can be used in documents.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "conditionalFieldsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Conditional Fields Enabled Metadata",
			"name": "conditionalFieldsEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "conditionalFieldsEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Consumer Disclosure Frequency",
			"name": "consumerDisclosureFrequency",
			"type": "string",
			"default": "",
			"description": "Speficies how often to display the consumer disclosure.\n\nValid values are:\n\n- `once`: Per account, the supplemental document is displayed once only per `userId`. \n- `always`: Per envelope, the supplemental document is displayed once only per `userId`. \n- `each_access`: Per envelope, the supplemental document is displayed once only per `recipientId`.\n",
			"routing": {
				"send": {
					"property": "consumerDisclosureFrequency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Consumer Disclosure Frequency Metadata",
			"name": "consumerDisclosureFrequencyMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "consumerDisclosureFrequencyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Convert PDF Fields",
			"name": "convertPdfFields",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to enable PDF form fields to get converted to DocuSign secure fields when the document is added or uploaded to an envelope.",
			"routing": {
				"send": {
					"property": "convertPdfFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Convert PDF Fields Metadata",
			"name": "convertPdfFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "convertPdfFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Population Scope",
			"name": "dataPopulationScope",
			"type": "string",
			"default": "",
			"description": "Specifies how data is shared for tabs with the same tabLabel. Valid values are:\n\n- `document`: Tabs in a document with the same label populate with the same data.\n- `envelope`: Tabs in all documents in the envelope with the same label populate with the same data.\n\nThis setting applies to the following tab types: \n\n- Check box \n- Company\n- Data field\n- Drop-down list\n- Full name \n- Formula\n- Note\n- Title\n\n**Note:** Only Admin users can change this setting. Changing this setting affects envelopes that have been sent but not completed.                                                                                                                                                                                                                 ",
			"routing": {
				"send": {
					"property": "dataPopulationScope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Data Population Scope Metadata",
			"name": "dataPopulationScopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "dataPopulationScopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Auto Template Matching",
			"name": "disableAutoTemplateMatching",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "disableAutoTemplateMatching",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Auto Template Matching Metadata",
			"name": "disableAutoTemplateMatchingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableAutoTemplateMatchingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile App",
			"name": "disableMobileApp",
			"type": "string",
			"default": "",
			"description": "When **true,** the mobile app distributor key is prevented from connecting for account users.",
			"routing": {
				"send": {
					"property": "disableMobileApp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile App Metadata",
			"name": "disableMobileAppMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableMobileAppMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile Push Notifications",
			"name": "disableMobilePushNotifications",
			"type": "string",
			"default": "",
			"description": "When **true,** push notifications are disabled for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "disableMobilePushNotifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile Push Notifications Metadata",
			"name": "disableMobilePushNotificationsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableMobilePushNotificationsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile Sending",
			"name": "disableMobileSending",
			"type": "string",
			"default": "",
			"description": "When **true,** sending from a mobile application is disabled.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "disableMobileSending",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Mobile Sending Metadata",
			"name": "disableMobileSendingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableMobileSendingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Multiple Sessions",
			"name": "disableMultipleSessions",
			"type": "string",
			"default": "",
			"description": "When **true,** account users cannot be logged into multiple sessions at the same time.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "disableMultipleSessions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Multiple Sessions Metadata",
			"name": "disableMultipleSessionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableMultipleSessionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Purge Notifications For Sender Metadata",
			"name": "disablePurgeNotificationsForSenderMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disablePurgeNotificationsForSenderMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Signer Cert View",
			"name": "disableSignerCertView",
			"type": "string",
			"default": "",
			"description": "When **true,** signers cannot view certificates of completion.",
			"routing": {
				"send": {
					"property": "disableSignerCertView",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Signer Cert View Metadata",
			"name": "disableSignerCertViewMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableSignerCertViewMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Signer History View",
			"name": "disableSignerHistoryView",
			"type": "string",
			"default": "",
			"description": "When **true,** signers cannot view envelope history.",
			"routing": {
				"send": {
					"property": "disableSignerHistoryView",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Signer History View Metadata",
			"name": "disableSignerHistoryViewMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableSignerHistoryViewMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Style Signature",
			"name": "disableStyleSignature",
			"type": "string",
			"default": "",
			"description": "When **true,** the **Select Style** option is hidden from signers and they must draw their signature instead. ",
			"routing": {
				"send": {
					"property": "disableStyleSignature",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Style Signature Metadata",
			"name": "disableStyleSignatureMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableStyleSignatureMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Upload Signature",
			"name": "disableUploadSignature",
			"type": "string",
			"default": "",
			"description": "When **true,** signers cannot upload custom image files of their signature and initials.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "disableUploadSignature",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Upload Signature Metadata",
			"name": "disableUploadSignatureMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableUploadSignatureMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable User Sharing",
			"name": "disableUserSharing",
			"type": "string",
			"default": "",
			"description": "When **true,** the User Sharing feature is disabled for the account.",
			"routing": {
				"send": {
					"property": "disableUserSharing",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable User Sharing Metadata",
			"name": "disableUserSharingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableUserSharingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Display Beta Switch",
			"name": "displayBetaSwitch",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to display a Beta switch for your app.",
			"routing": {
				"send": {
					"property": "displayBetaSwitch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Display Beta Switch Metadata",
			"name": "displayBetaSwitchMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "displayBetaSwitchMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Conversion Restrictions",
			"name": "documentConversionRestrictions",
			"type": "string",
			"default": "",
			"description": "Sets the account document upload restriction for non-account administrators. Valid values are:\n\n- `no_restrictions`: There are no restrictions on the type of documents that can be uploaded.\n- `allow_pdf_only`: Non-administrators can only upload PDF files.\n- `no_upload`: Non-administrators cannot upload files.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "documentConversionRestrictions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Conversion Restrictions Metadata",
			"name": "documentConversionRestrictionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "documentConversionRestrictionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Retention",
			"name": "documentRetention",
			"type": "string",
			"default": "",
			"description": "Sets a document retention period, which controls the number of days that DocuSign retains documents after they have reached a completed,declined, or voided state. When document retention is enabled for the account, the default value is `356` days.",
			"routing": {
				"send": {
					"property": "documentRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Retention Metadata",
			"name": "documentRetentionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "documentRetentionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Retention Purge Tabs",
			"name": "documentRetentionPurgeTabs",
			"type": "string",
			"default": "",
			"description": "When **true** and `documentRetention` is set, document fields and metadata are also purged after the document retention period ends. The default value is **false.**\n\n**Note:** Only Admins can change this setting.",
			"routing": {
				"send": {
					"property": "documentRetentionPurgeTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Visibility",
			"name": "documentVisibility",
			"type": "string",
			"default": "",
			"description": "Configures the Document Visibility feature for the account. Valid values are:\n\n- `Off`: Document Visibility is not active for the account.\n- `MustSignToViewUnlessSenderAccount`: Document Visibility is enabled for all envelopes sent from the account. Any member of the sending account can view all of the documents in an envelope.\n- `MustSignToViewUnlessSender`: Document Visibility is enabled for all envelopes sent from the account. Only the sender can view all of the documents in an envelope.\n- `SenderCanSetMustSignToViewUnlessSenderAccount`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents within it are still visible to any member of the sending account.\nVd- `SenderCanSetMustSignToViewUnlessSender`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents in the envelope are visible only to the sender.\n\n**Note:** For this configuration to take effect, `allowDocumentVisibility` must be set to **true.**",
			"routing": {
				"send": {
					"property": "documentVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Document Visibility Metadata",
			"name": "documentVisibilityMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "documentVisibilityMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Dss SIGN 28411 Enable Leave Page Prompt Radmin Option",
			"name": "dss_SIGN_28411_EnableLeavePagePrompt_RadminOption",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "dss_SIGN_28411_EnableLeavePagePrompt_RadminOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Dss SIGN 29182 Slide Up Bar Radmin Option",
			"name": "dss_SIGN_29182_SlideUpBar_RadminOption",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "dss_SIGN_29182_SlideUpBar_RadminOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Email Template Version",
			"name": "emailTemplateVersion",
			"type": "string",
			"default": "",
			"description": "Specifies the version of the email templates used in an account. If new signing is selected in a member's Admin page, the user is updated to the newest version (1.1), the minimum version of email supported for the account.",
			"routing": {
				"send": {
					"property": "emailTemplateVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Email Template Version Metadata",
			"name": "emailTemplateVersionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "emailTemplateVersionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Access Code Generator",
			"name": "enableAccessCodeGenerator",
			"type": "string",
			"default": "",
			"description": "When **true,** enables Access Code Generator on the account.",
			"routing": {
				"send": {
					"property": "enableAccessCodeGenerator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Access Code Generator Metadata",
			"name": "enableAccessCodeGeneratorMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAccessCodeGeneratorMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Adm Healthcare",
			"name": "enableAdmHealthcare",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableAdmHealthcare",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Adm Healthcare Metadata",
			"name": "enableAdmHealthcareMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAdmHealthcareMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Advanced Payments",
			"name": "enableAdvancedPayments",
			"type": "string",
			"default": "",
			"description": "When **true,** enables Advanced Payments for the account.",
			"routing": {
				"send": {
					"property": "enableAdvancedPayments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Advanced Payments Metadata",
			"name": "enableAdvancedPaymentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAdvancedPaymentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Advanced Power Forms",
			"name": "enableAdvancedPowerForms",
			"type": "string",
			"default": "",
			"description": "When **true,** enables advanced PowerForms for the account.",
			"routing": {
				"send": {
					"property": "enableAdvancedPowerForms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Advanced Power Forms Metadata",
			"name": "enableAdvancedPowerFormsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAdvancedPowerFormsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Agreement Actions For CLM",
			"name": "enableAgreementActionsForCLM",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableAgreementActionsForCLM",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Agreement Actions For CLM Metadata",
			"name": "enableAgreementActionsForCLMMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAgreementActionsForCLMMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Agreement Actions For E Sign",
			"name": "enableAgreementActionsForESign",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableAgreementActionsForESign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Agreement Actions For E Sign Metadata",
			"name": "enableAgreementActionsForESignMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAgreementActionsForESignMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Nav",
			"name": "enableAutoNav",
			"type": "string",
			"default": "",
			"description": "When **true,** enables the account to set the AutoNav rule setting, which enables a sender to override the auto-navigation setting per envelope.\n\n**Note:** To change this setting, you must be a SysAdmin user or `EnableAutoNavByDSAdmin must be set.",
			"routing": {
				"send": {
					"property": "enableAutoNav",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Auto Nav Metadata",
			"name": "enableAutoNavMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableAutoNavMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Bcc Dummy Link",
			"name": "enableBccDummyLink",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableBccDummyLink",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Bcc Dummy Link Metadata",
			"name": "enableBccDummyLinkMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableBccDummyLinkMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Calculated Fields",
			"name": "enableCalculatedFields",
			"type": "string",
			"default": "",
			"description": "When **true,** calculated fields are enabled for the account. \n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowExpression` is set to **true.**",
			"routing": {
				"send": {
					"property": "enableCalculatedFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Calculated Fields Metadata",
			"name": "enableCalculatedFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableCalculatedFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus",
			"name": "enableClickPlus",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableClickPlus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Conditional Content",
			"name": "enableClickPlusConditionalContent",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableClickPlusConditionalContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Conditional Content Meta Data",
			"name": "enableClickPlusConditionalContentMetaData",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickPlusConditionalContentMetaData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Custom Fields",
			"name": "enableClickPlusCustomFields",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableClickPlusCustomFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Custom Fields Meta Data",
			"name": "enableClickPlusCustomFieldsMetaData",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickPlusCustomFieldsMetaData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Custom Style",
			"name": "enableClickPlusCustomStyle",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableClickPlusCustomStyle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Custom Style Meta Data",
			"name": "enableClickPlusCustomStyleMetaData",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickPlusCustomStyleMetaData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Dynamic Content",
			"name": "enableClickPlusDynamicContent",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableClickPlusDynamicContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Dynamic Content Meta Data",
			"name": "enableClickPlusDynamicContentMetaData",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickPlusDynamicContentMetaData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Click Plus Meta Data",
			"name": "enableClickPlusMetaData",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickPlusMetaData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Clickwraps",
			"name": "enableClickwraps",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether clickwraps are enabled in your app. A [clickwrap](/docs/click-api/click101/) is an iframe that you embed in your own website or app.",
			"routing": {
				"send": {
					"property": "enableClickwraps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Clickwraps Metadata",
			"name": "enableClickwrapsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableClickwrapsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Combined PDF Download For SBS",
			"name": "enableCombinedPDFDownloadForSBS",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableCombinedPDFDownloadForSBS",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Comments History Download In Signing",
			"name": "enableCommentsHistoryDownloadInSigning",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableCommentsHistoryDownloadInSigning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Comments History Download In Signing Metadata",
			"name": "enableCommentsHistoryDownloadInSigningMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableCommentsHistoryDownloadInSigningMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Contact Suggestions",
			"name": "enableContactSuggestions",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableContactSuggestions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Contact Suggestions Metadata",
			"name": "enableContactSuggestionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableContactSuggestionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Customer Satisfaction Metric Tracking",
			"name": "enableCustomerSatisfactionMetricTracking",
			"type": "string",
			"default": "",
			"description": "When **true,** enables customer satisfaction metric tracking for the account.",
			"routing": {
				"send": {
					"property": "enableCustomerSatisfactionMetricTracking",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Customer Satisfaction Metric Tracking Metadata",
			"name": "enableCustomerSatisfactionMetricTrackingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableCustomerSatisfactionMetricTrackingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable DS Pro",
			"name": "enableDSPro",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "enableDSPro",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable DS Pro Metadata",
			"name": "enableDSProMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableDSProMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable E Sign API Hourly Limit Management",
			"name": "enableESignAPIHourlyLimitManagement",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableESignAPIHourlyLimitManagement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable E Sign API Hourly Limit Management Metadata",
			"name": "enableESignAPIHourlyLimitManagementMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableESignAPIHourlyLimitManagementMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Enforce TLS Emails Setting Metadata",
			"name": "enableEnforceTlsEmailsSettingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableEnforceTlsEmailsSettingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Envelope Stamping By Account Admin",
			"name": "enableEnvelopeStampingByAccountAdmin",
			"type": "string",
			"default": "",
			"description": "When **true,** enables the account administrator\nto control envelope stamping for an account\n(stamping the `envelopeId` in the document margins).\n\n**Note:** This setting can be changed only\nby Admin users, and only if the account-level\nsetting `enableEnvelopeStampingByDSAdmin` is set to **true.**",
			"routing": {
				"send": {
					"property": "enableEnvelopeStampingByAccountAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Envelope Stamping By Account Admin Metadata",
			"name": "enableEnvelopeStampingByAccountAdminMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableEnvelopeStampingByAccountAdminMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Envelope Stamping By DS Admin",
			"name": "enableEnvelopeStampingByDSAdmin",
			"type": "string",
			"default": "",
			"description": "When **true,** enables the DocuSign administrator to control envelope stamping for an account (placement of the `envelopeId`).",
			"routing": {
				"send": {
					"property": "enableEnvelopeStampingByDSAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Envelope Stamping By DS Admin Metadata",
			"name": "enableEnvelopeStampingByDSAdminMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableEnvelopeStampingByDSAdminMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Esign Communities",
			"name": "enableEsignCommunities",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableEsignCommunities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Esign Communities Metadata",
			"name": "enableEsignCommunitiesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableEsignCommunitiesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Accountless SMS Auth For Part 11",
			"name": "enableIDFxAccountlessSMSAuthForPart11",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableIDFxAccountlessSMSAuthForPart11",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Accountless SMS Auth For Part 11 Metadata",
			"name": "enableIDFxAccountlessSMSAuthForPart11Metadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableIDFxAccountlessSMSAuthForPart11Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Intuit KBA",
			"name": "enableIDFxIntuitKBA",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableIDFxIntuitKBA",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Intuit KBA Metadata",
			"name": "enableIDFxIntuitKBAMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableIDFxIntuitKBAMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Phone Authentication",
			"name": "enableIDFxPhoneAuthentication",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableIDFxPhoneAuthentication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable ID Fx Phone Authentication Metadata",
			"name": "enableIDFxPhoneAuthenticationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableIDFxPhoneAuthenticationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Idfx Phone Auth Signature Auth Status",
			"name": "enableIdfxPhoneAuthSignatureAuthStatus",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableIdfxPhoneAuthSignatureAuthStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Idfx Phone Auth Signature Auth Status Metadata",
			"name": "enableIdfxPhoneAuthSignatureAuthStatusMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableIdfxPhoneAuthSignatureAuthStatusMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable In Browser Editor",
			"name": "enableInBrowserEditor",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableInBrowserEditor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable In Browser Editor Metadata",
			"name": "enableInBrowserEditorMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableInBrowserEditorMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Key Terms Suggestions By Document Type",
			"name": "enableKeyTermsSuggestionsByDocumentType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableKeyTermsSuggestionsByDocumentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Key Terms Suggestions By Document Type Metadata",
			"name": "enableKeyTermsSuggestionsByDocumentTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableKeyTermsSuggestionsByDocumentTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable PDFA Conversion",
			"name": "enablePDFAConversion",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enablePDFAConversion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable PDFA Conversion Metadata",
			"name": "enablePDFAConversionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enablePDFAConversionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Participant Recipient Setting Metadata",
			"name": "enableParticipantRecipientSettingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableParticipantRecipientSettingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Payment Processing",
			"name": "enablePaymentProcessing",
			"type": "string",
			"default": "",
			"description": "When **true,** payment processing is enabled for this account.\n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowPaymentProcessing` is set.",
			"routing": {
				"send": {
					"property": "enablePaymentProcessing",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Payment Processing Metadata",
			"name": "enablePaymentProcessingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enablePaymentProcessingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Power Form",
			"name": "enablePowerForm",
			"type": "string",
			"default": "",
			"description": "When **true,** enables PowerForms for the account.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "enablePowerForm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Power Form Direct",
			"name": "enablePowerFormDirect",
			"type": "string",
			"default": "",
			"description": "When **true,** enables direct PowerForms for an account. Direct PowerForms are in-session PowerForms.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "enablePowerFormDirect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Power Form Direct Metadata",
			"name": "enablePowerFormDirectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enablePowerFormDirectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Power Form Metadata",
			"name": "enablePowerFormMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enablePowerFormMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Recipient Domain Validation",
			"name": "enableRecipientDomainValidation",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "enableRecipientDomainValidation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Recipient Domain Validation Metadata",
			"name": "enableRecipientDomainValidationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableRecipientDomainValidationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Recipient May Provide Phone Number",
			"name": "enableRecipientMayProvidePhoneNumber",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableRecipientMayProvidePhoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Recipient May Provide Phone Number Metadata",
			"name": "enableRecipientMayProvidePhoneNumberMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableRecipientMayProvidePhoneNumberMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Report Links",
			"name": "enableReportLinks",
			"type": "string",
			"default": "",
			"description": "Enables direct links to envelopes in reports for administrators in the following scopes:\n- `NoEnvelopes`\n- `AllEnvelopes`\n- `OnlyOwnEnvelopes`",
			"routing": {
				"send": {
					"property": "enableReportLinks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Report Links Metadata",
			"name": "enableReportLinksMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableReportLinksMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Require Sign On Paper",
			"name": "enableRequireSignOnPaper",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can use the `requireSignOnPaper` option.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableRequireSignOnPaper",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Require Sign On Paper Metadata",
			"name": "enableRequireSignOnPaperMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableRequireSignOnPaperMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Reserved Domain",
			"name": "enableReservedDomain",
			"type": "string",
			"default": "",
			"description": "When **true,** account administrators can reserve a web domain and users. Domains are organization-specific reserved internet domains, such as `@exampledomain.com`. You can define policy settings for users of each reserved domain within your organization, export lists of domain users for audit purposes, and manage domain users.\n\n- Domains may be claimed by an organization.\n- When a domain is claimed by an organization, all users within that domain are added to the organization, even if they have trial or free accounts.\n- You can set domain controls for all users of the domain.\n- You can export information about your organization’s users that are associated with your reserved domains.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "enableReservedDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Reserved Domain Metadata",
			"name": "enableReservedDomainMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableReservedDomainMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Responsive Signing",
			"name": "enableResponsiveSigning",
			"type": "string",
			"default": "",
			"description": "When **true,** enables responsive signing.",
			"routing": {
				"send": {
					"property": "enableResponsiveSigning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Responsive Signing Metadata",
			"name": "enableResponsiveSigningMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableResponsiveSigningMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable SMS Authentication",
			"name": "enableSMSAuthentication",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can use SMS authentication.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableSMSAuthentication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable SMS Authentication Metadata",
			"name": "enableSMSAuthenticationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSMSAuthenticationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable SMS Delivery Additional Notification",
			"name": "enableSMSDeliveryAdditionalNotification",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableSMSDeliveryAdditionalNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable SMS Delivery Additional Notification Metadata",
			"name": "enableSMSDeliveryAdditionalNotificationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSMSDeliveryAdditionalNotificationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable SMS Delivery Primary",
			"name": "enableSMSDeliveryPrimary",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableSMSDeliveryPrimary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Scheduled Release",
			"name": "enableScheduledRelease",
			"type": "string",
			"default": "",
			"description": "When **true,** scheduled releases are enabled. The default value is **false.**",
			"routing": {
				"send": {
					"property": "enableScheduledRelease",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Scheduled Release Metadata",
			"name": "enableScheduledReleaseMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableScheduledReleaseMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search",
			"name": "enableSearch",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableSearch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search Metadata",
			"name": "enableSearchMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSearchMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search Site Specific API",
			"name": "enableSearchSiteSpecificApi",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableSearchSiteSpecificApi",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search Site Specific API Metadata",
			"name": "enableSearchSiteSpecificApiMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSearchSiteSpecificApiMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search UI",
			"name": "enableSearchUI",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enableSearchUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Search UI Metadata",
			"name": "enableSearchUIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSearchUIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Agent",
			"name": "enableSendToAgent",
			"type": "string",
			"default": "",
			"description": "When **true,** this account can use the Agent recipient type.\n\n**Note:** Only SysAdmin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableSendToAgent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Agent Metadata",
			"name": "enableSendToAgentMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSendToAgentMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Intermediary",
			"name": "enableSendToIntermediary",
			"type": "string",
			"default": "",
			"description": "When **true,** this account can use the Intermediary recipient type.\n\n**Note:** Only Admin users can change this setting, and only if `allowSendToIntermediary` is set.\n",
			"routing": {
				"send": {
					"property": "enableSendToIntermediary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Intermediary Metadata",
			"name": "enableSendToIntermediaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSendToIntermediaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Manage",
			"name": "enableSendToManage",
			"type": "string",
			"default": "",
			"description": "When **true,** this account can use the Editor recipient type.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableSendToManage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Send To Manage Metadata",
			"name": "enableSendToManageMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSendToManageMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sending Tags Font Settings",
			"name": "enableSendingTagsFontSettings",
			"type": "string",
			"default": "",
			"description": "When **true,** enables fonts to be set on tags for the account.",
			"routing": {
				"send": {
					"property": "enableSendingTagsFontSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sending Tags Font Settings Metadata",
			"name": "enableSendingTagsFontSettingsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSendingTagsFontSettingsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sequential Signing API",
			"name": "enableSequentialSigningAPI",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can define the routing\norder of recipients for envelopes sent by using the eSignature API.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "enableSequentialSigningAPI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sequential Signing API Metadata",
			"name": "enableSequentialSigningAPIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSequentialSigningAPIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sequential Signing UI",
			"name": "enableSequentialSigningUI",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can define the routing order\nof recipients for envelopes sent by using the DocuSign application.\n\n**Note:** Only SysAdmin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableSequentialSigningUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sequential Signing UI Metadata",
			"name": "enableSequentialSigningUIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSequentialSigningUIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign On Paper",
			"name": "enableSignOnPaper",
			"type": "string",
			"default": "",
			"description": "When **true,** a sender can allow signers to use the sign on paper option.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "enableSignOnPaper",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign On Paper Metadata",
			"name": "enableSignOnPaperMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSignOnPaperMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign On Paper Override",
			"name": "enableSignOnPaperOverride",
			"type": "string",
			"default": "",
			"description": "When **true,** a user can override the default default account setting for the Sign on Paper option, which specifies whether signers can sign documents on paper as an option to signing electronically.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "enableSignOnPaperOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign On Paper Override Metadata",
			"name": "enableSignOnPaperOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSignOnPaperOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign With Notary",
			"name": "enableSignWithNotary",
			"type": "string",
			"default": "",
			"description": "When **true,** Sign with Notary functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "enableSignWithNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Sign With Notary Metadata",
			"name": "enableSignWithNotaryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSignWithNotaryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signer Attachments",
			"name": "enableSignerAttachments",
			"type": "string",
			"default": "",
			"description": "When **true,** users can use the signing attachments feature to request attachments from signers.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "enableSignerAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signer Attachments Metadata",
			"name": "enableSignerAttachmentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSignerAttachmentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Extension Comments",
			"name": "enableSigningExtensionComments",
			"type": "string",
			"default": "",
			"description": "When **true,** enables comments for the account so that signers and recipients can make and respond to comments in documents belonging to the envelopes that they are sent.",
			"routing": {
				"send": {
					"property": "enableSigningExtensionComments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Extension Comments Metadata",
			"name": "enableSigningExtensionCommentsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSigningExtensionCommentsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Extension Conversations",
			"name": "enableSigningExtensionConversations",
			"type": "string",
			"default": "",
			"description": "When **true,** enables conversation functionality.",
			"routing": {
				"send": {
					"property": "enableSigningExtensionConversations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Extension Conversations Metadata",
			"name": "enableSigningExtensionConversationsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSigningExtensionConversationsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Order Settings For Account",
			"name": "enableSigningOrderSettingsForAccount",
			"type": "string",
			"default": "",
			"description": "When **true,** switches Signing Order to On by default for new envelopes.",
			"routing": {
				"send": {
					"property": "enableSigningOrderSettingsForAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signing Order Settings For Account Metadata",
			"name": "enableSigningOrderSettingsForAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSigningOrderSettingsForAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Smart Contracts",
			"name": "enableSmartContracts",
			"type": "string",
			"default": "",
			"description": "When **true,** blockchain-based [Smart Contracts](https://www.docusign.com/products/blockchain) are enabled. The default value is **false.**",
			"routing": {
				"send": {
					"property": "enableSmartContracts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Smart Contracts Metadata",
			"name": "enableSmartContractsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSmartContractsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Social ID Login",
			"name": "enableSocialIdLogin",
			"type": "string",
			"default": "",
			"description": "Deprecated.",
			"routing": {
				"send": {
					"property": "enableSocialIdLogin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Social ID Login Metadata",
			"name": "enableSocialIdLoginMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableSocialIdLoginMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Strike Through",
			"name": "enableStrikeThrough",
			"type": "string",
			"default": "",
			"description": "When **true,** enables strikethrough formatting in documents.",
			"routing": {
				"send": {
					"property": "enableStrikeThrough",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Strike Through Metadata",
			"name": "enableStrikeThroughMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableStrikeThroughMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Transaction Point",
			"name": "enableTransactionPoint",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "enableTransactionPoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Transaction Point Metadata",
			"name": "enableTransactionPointMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableTransactionPointMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Vaulting",
			"name": "enableVaulting",
			"type": "string",
			"default": "",
			"description": "When **true,** Vaulting is enabled for the account.",
			"routing": {
				"send": {
					"property": "enableVaulting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Vaulting Metadata",
			"name": "enableVaultingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableVaultingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Witnessing",
			"name": "enableWitnessing",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "enableWitnessing",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Witnessing Metadata",
			"name": "enableWitnessingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enableWitnessingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enforce Template Name Uniqueness",
			"name": "enforceTemplateNameUniqueness",
			"type": "string",
			"default": "",
			"description": "When **true,** the template name must be unique.",
			"routing": {
				"send": {
					"property": "enforceTemplateNameUniqueness",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enforce Template Name Uniqueness Metadata",
			"name": "enforceTemplateNameUniquenessMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enforceTemplateNameUniquenessMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enforce TLS Emails",
			"name": "enforceTlsEmails",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "enforceTlsEmails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Enforce TLS Emails Metadata",
			"name": "enforceTlsEmailsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "enforceTlsEmailsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Integration Allowed",
			"name": "envelopeIntegrationAllowed",
			"type": "string",
			"default": "",
			"description": "Shows the envelope integration rule for the account, which indicates whether custom admins can enable Connect for their accounts. Enumeration values are: \n\n- `not_allowed`\n- `full` \n\n**Note:** Only SysAdmin users can change this setting.                                                                                 ",
			"routing": {
				"send": {
					"property": "envelopeIntegrationAllowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Integration Allowed Metadata",
			"name": "envelopeIntegrationAllowedMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeIntegrationAllowedMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Integration Enabled",
			"name": "envelopeIntegrationEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** enables Connect for an account. Note that Connect integration requires additional configuration that must be set up for it to take effect; this switch is only the on/off control for the account.\n\n**Note:** Only Admin users can change this setting, and only when `envelopeIntegrationAllowed` is set.",
			"routing": {
				"send": {
					"property": "envelopeIntegrationEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Integration Enabled Metadata",
			"name": "envelopeIntegrationEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeIntegrationEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Limits Total Document Size Allowed In MB",
			"name": "envelopeLimitsTotalDocumentSizeAllowedInMB",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "envelopeLimitsTotalDocumentSizeAllowedInMB",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Limits Total Document Size Allowed In MB Enabled",
			"name": "envelopeLimitsTotalDocumentSizeAllowedInMBEnabled",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "envelopeLimitsTotalDocumentSizeAllowedInMBEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Limits Total Document Size Allowed In MB Enabled Metadata",
			"name": "envelopeLimitsTotalDocumentSizeAllowedInMBEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeLimitsTotalDocumentSizeAllowedInMBEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Limits Total Document Size Allowed In MB Metadata",
			"name": "envelopeLimitsTotalDocumentSizeAllowedInMBMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeLimitsTotalDocumentSizeAllowedInMBMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Search Mode",
			"name": "envelopeSearchMode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "envelopeSearchMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Search Mode Metadata",
			"name": "envelopeSearchModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeSearchModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Stamping Default Value",
			"name": "envelopeStampingDefaultValue",
			"type": "string",
			"default": "",
			"description": "When **true,** envelopes sent by this account automatically have the envelope ID stamped in the document margins, unless the sender selects not to have the documents stamped.",
			"routing": {
				"send": {
					"property": "envelopeStampingDefaultValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Envelope Stamping Default Value Metadata",
			"name": "envelopeStampingDefaultValueMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "envelopeStampingDefaultValueMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Exit Prompt",
			"name": "exitPrompt",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "exitPrompt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Exit Prompt Metadata",
			"name": "exitPromptMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "exitPromptMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Express Send",
			"name": "expressSend",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether a member of an account can express send (without tags) or must send with tags on documents.",
			"routing": {
				"send": {
					"property": "expressSend",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Express Send Allow Tabs",
			"name": "expressSendAllowTabs",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether a member of an account can send templates without the tags being stripped out, even when the account is configured to let its users express send only (they cannot use the tagger).",
			"routing": {
				"send": {
					"property": "expressSendAllowTabs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Express Send Allow Tabs Metadata",
			"name": "expressSendAllowTabsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "expressSendAllowTabsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Express Send Metadata",
			"name": "expressSendMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "expressSendMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "External Document Sources",
			"name": "externalDocumentSources",
			"type": "json",
			"default": "{\n  \"boxnetMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"dropboxMetadata\": {},\n  \"googleDriveMetadata\": {},\n  \"oneDriveMetadata\": {},\n  \"salesforceMetadata\": {}\n}",
			"description": "A complex object specifying the external document sources.",
			"routing": {
				"send": {
					"property": "externalDocumentSources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "External Signature Pad Type",
			"name": "externalSignaturePadType",
			"type": "string",
			"default": "",
			"description": "Specifies the signature pad type.\nValid values are:\n\n- `none`\n- `topaz`\n- `e_padv9`\n- `e_pad_integrisign`\n- `topaz_sigplusextlite`\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "externalSignaturePadType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "External Signature Pad Type Metadata",
			"name": "externalSignaturePadTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "externalSignaturePadTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Fax Out Enabled",
			"name": "faxOutEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** fax delivery to recipients is allowed for the account.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "faxOutEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Fax Out Enabled Metadata",
			"name": "faxOutEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "faxOutEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Finish Reminder",
			"name": "finishReminder",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "finishReminder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Finish Reminder Metadata",
			"name": "finishReminderMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "finishReminderMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Guided Forms HTML Allowed",
			"name": "guidedFormsHtmlAllowed",
			"type": "string",
			"default": "",
			"description": "When **true,** HTML used to implement [Guided Forms](https://www.docusign.com/products/guided-forms) is enabled for the account.",
			"routing": {
				"send": {
					"property": "guidedFormsHtmlAllowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Guided Forms HTML Allowed Metadata",
			"name": "guidedFormsHtmlAllowedMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "guidedFormsHtmlAllowedMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Guided Forms HTML Conversion Policy",
			"name": "guidedFormsHtmlConversionPolicy",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "guidedFormsHtmlConversionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Guided Forms HTML Conversion Policy Metadata",
			"name": "guidedFormsHtmlConversionPolicyMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "guidedFormsHtmlConversionPolicyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Has Recipient Connect Claimed Domain",
			"name": "hasRecipientConnectClaimedDomain",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "hasRecipientConnectClaimedDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Hide Account Address In Co C",
			"name": "hideAccountAddressInCoC",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to hide the account address in the Certificate of Completion.",
			"routing": {
				"send": {
					"property": "hideAccountAddressInCoC",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Hide Account Address In Co C Metadata",
			"name": "hideAccountAddressInCoCMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "hideAccountAddressInCoCMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Hide Pricing",
			"name": "hidePricing",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to hide the pricing functionality for an account.",
			"routing": {
				"send": {
					"property": "hidePricing",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Hide Pricing Metadata",
			"name": "hidePricingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "hidePricingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Configurations",
			"name": "idCheckConfigurations",
			"type": "json",
			"default": "[\n  {\n    \"authSteps\": [\n      {}\n    ]\n  }\n]",
			"description": "A list of ID check configuration objects.",
			"routing": {
				"send": {
					"property": "idCheckConfigurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire",
			"name": "idCheckExpire",
			"type": "string",
			"default": "",
			"description": "Determines when a user's authentication with the account expires. Valid values are:\n\n- `always`: Users are required to authenticate each time.\n- `variable`: If the authentication for a user is valid and falls within the value for the `idCheckExpireDays` property, the user is not required to authenticate again.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "idCheckExpire",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire Days",
			"name": "idCheckExpireDays",
			"type": "string",
			"default": "",
			"description": "The number of days before user authentication credentials expire. A value of `0` specifies that users must re-authenticate for each new session.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "idCheckExpireDays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire Days Metadata",
			"name": "idCheckExpireDaysMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idCheckExpireDaysMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire Metadata",
			"name": "idCheckExpireMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idCheckExpireMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire Minutes",
			"name": "idCheckExpireMinutes",
			"type": "string",
			"default": "",
			"description": "The number of minutes before user authentication credentials expire.",
			"routing": {
				"send": {
					"property": "idCheckExpireMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Expire Minutes Metadata",
			"name": "idCheckExpireMinutesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idCheckExpireMinutesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Required",
			"name": "idCheckRequired",
			"type": "string",
			"default": "",
			"description": "Indicates if authentication is configured for the account. Valid values are:\n\n- `always`: Authentication checks are performed on every envelope.\n- `never`: Authentication checks are not performed on any envelopes.\n- `optional`: Authentication is configurable per envelope.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "idCheckRequired",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "ID Check Required Metadata",
			"name": "idCheckRequiredMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idCheckRequiredMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Identity Verification",
			"name": "identityVerification",
			"type": "json",
			"default": "[\n  {\n    \"inputOptions\": [\n      {}\n    ],\n    \"signatureProvider\": {\n      \"signatureProviderOptionsMetadata\": [\n        {}\n      ],\n      \"signatureProviderRequiredOptions\": [\n        {\n          \"requiredSignatureProviderOptionIds\": [\n            null\n          ]\n        }\n      ]\n    }\n  }\n]",
			"description": "Specifies the ID Verification workflow applied on an envelope by workflow ID. <br/>See the [list](/docs/esign-rest-api/reference/accounts/identityverifications/list/) method in the [IdentityVerifications](/docs/esign-rest-api/reference/accounts/identityverifications/) resource for more information on how to retrieve workflow IDs available for an account. <br/>This can be used in addition to other [recipient authentication](https://support.docusign.com/en/guides/ndse-user-guide-recipient-authentication) methods. <br/>Note that ID Verification and ID Check are two distinct methods. ID Verification checks recipients' identity by verifying their ID while ID Check relies on data available on public records (such as current and former address).",
			"routing": {
				"send": {
					"property": "identityVerification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Identity Verification Metadata",
			"name": "identityVerificationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "identityVerificationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Idfx KBA Authentication Override",
			"name": "idfxKBAAuthenticationOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "idfxKBAAuthenticationOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Idfx KBA Authentication Override Metadata",
			"name": "idfxKBAAuthenticationOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idfxKBAAuthenticationOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Idfx Phone Authentication Override",
			"name": "idfxPhoneAuthenticationOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "idfxPhoneAuthenticationOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Idfx Phone Authentication Override Metadata",
			"name": "idfxPhoneAuthenticationOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "idfxPhoneAuthenticationOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Ignore Error If Anchor Tab Not Found",
			"name": "ignoreErrorIfAnchorTabNotFound",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "ignoreErrorIfAnchorTabNotFound",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Ignore Error If Anchor Tab Not Found Metadata Enabled",
			"name": "ignoreErrorIfAnchorTabNotFoundMetadataEnabled",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "ignoreErrorIfAnchorTabNotFoundMetadataEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Person ID Check Question",
			"name": "inPersonIDCheckQuestion",
			"type": "string",
			"default": "",
			"description": "A text field containing the question that an in-person signing host uses to collect personal information from the recipient. The recipient's response to this question is saved and can be viewed in the certificate associated with the envelope.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "inPersonIDCheckQuestion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Person ID Check Question Metadata",
			"name": "inPersonIDCheckQuestionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "inPersonIDCheckQuestionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Person Signing Enabled",
			"name": "inPersonSigningEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** in-person signing is enabled for the account.",
			"routing": {
				"send": {
					"property": "inPersonSigningEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Person Signing Enabled Metadata",
			"name": "inPersonSigningEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "inPersonSigningEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Session Enabled",
			"name": "inSessionEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** the account can send in-session (embedded) envelopes.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "inSessionEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Session Enabled Metadata",
			"name": "inSessionEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "inSessionEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Session Suppress Emails",
			"name": "inSessionSuppressEmails",
			"type": "string",
			"default": "",
			"description": "When **true,** emails are not sent to the in-session (embedded) recipients on an envelope.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "inSessionSuppressEmails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "In Session Suppress Emails Metadata",
			"name": "inSessionSuppressEmailsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "inSessionSuppressEmailsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Linked External Primary Accounts",
			"name": "linkedExternalPrimaryAccounts",
			"type": "json",
			"default": "[\n  {\n    \"recipientAuthRequirements\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "linkedExternalPrimaryAccounts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Max Number Of Custom Stamps",
			"name": "maxNumberOfCustomStamps",
			"type": "string",
			"default": "",
			"description": "The maximum number of custom stamps.",
			"routing": {
				"send": {
					"property": "maxNumberOfCustomStamps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Signing Groups",
			"name": "maximumSigningGroups",
			"type": "string",
			"default": "",
			"description": "The maximum number of signing groups allowed on the account. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "maximumSigningGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Signing Groups Metadata",
			"name": "maximumSigningGroupsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "maximumSigningGroupsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Users Per Signing Group",
			"name": "maximumUsersPerSigningGroup",
			"type": "string",
			"default": "",
			"description": "The maximum number of users per signing group. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.",
			"routing": {
				"send": {
					"property": "maximumUsersPerSigningGroup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Users Per Signing Group Metadata",
			"name": "maximumUsersPerSigningGroupMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "maximumUsersPerSigningGroupMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Merge Mixed Mode Results",
			"name": "mergeMixedModeResults",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "mergeMixedModeResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Merge Mixed Mode Results Metadata",
			"name": "mergeMixedModeResultsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "mergeMixedModeResultsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Mobile Session Timeout",
			"name": "mobileSessionTimeout",
			"type": "string",
			"default": "",
			"description": "The number of minutes of inactivity before a mobile user is automatically logged out of the system. Valid values are `1` to `120` minutes. The default value is `20` minutes.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "mobileSessionTimeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Mobile Session Timeout Metadata",
			"name": "mobileSessionTimeoutMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "mobileSessionTimeoutMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Number Of Active Custom Stamps",
			"name": "numberOfActiveCustomStamps",
			"type": "string",
			"default": "",
			"description": "The number of active custom stamps associated with the account. DocuSign calculates this number automatically. This property is only visible to the DocuSign account manager.",
			"routing": {
				"send": {
					"property": "numberOfActiveCustomStamps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt In Mobile Signing v02",
			"name": "optInMobileSigningV02",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to opt in for Signing v02 on Mobile Devices functionality.",
			"routing": {
				"send": {
					"property": "optInMobileSigningV02",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt In Mobile Signing v02 Metadata",
			"name": "optInMobileSigningV02Metadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "optInMobileSigningV02Metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt Out Auto Nav Text And Tab Color Updates",
			"name": "optOutAutoNavTextAndTabColorUpdates",
			"type": "string",
			"default": "",
			"description": "Boolean that allows envelope senders to opt out of the recipient signing auto-navigation feature and opt out of updating tab font color.",
			"routing": {
				"send": {
					"property": "optOutAutoNavTextAndTabColorUpdates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt Out Auto Nav Text And Tab Color Updates Metadata",
			"name": "optOutAutoNavTextAndTabColorUpdatesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "optOutAutoNavTextAndTabColorUpdatesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt Out New Platform Seal",
			"name": "optOutNewPlatformSeal",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether to allow envelope senders to opt out of using the new platform seal.",
			"routing": {
				"send": {
					"property": "optOutNewPlatformSeal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Opt Out New Platform Seal Platform Metadata",
			"name": "optOutNewPlatformSealPlatformMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "optOutNewPlatformSealPlatformMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Chunked Upload Part Size",
			"name": "pdfMaxChunkedUploadPartSize",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "pdfMaxChunkedUploadPartSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Chunked Upload Part Size Metadata",
			"name": "pdfMaxChunkedUploadPartSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "pdfMaxChunkedUploadPartSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Chunked Upload Total Size",
			"name": "pdfMaxChunkedUploadTotalSize",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "pdfMaxChunkedUploadTotalSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Chunked Upload Total Size Metadata",
			"name": "pdfMaxChunkedUploadTotalSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "pdfMaxChunkedUploadTotalSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Individual Upload Size",
			"name": "pdfMaxIndividualUploadSize",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "pdfMaxIndividualUploadSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "PDF Max Individual Upload Size Metadata",
			"name": "pdfMaxIndividualUploadSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "pdfMaxIndividualUploadSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Phone Auth Recipient May Provide Phone Number",
			"name": "phoneAuthRecipientMayProvidePhoneNumber",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can allow recipients to provide a phone number for the Phone Authentication process.\n\n**Note:** Only Admin users can change this setting.",
			"routing": {
				"send": {
					"property": "phoneAuthRecipientMayProvidePhoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Phone Auth Recipient May Provide Phone Number Metadata",
			"name": "phoneAuthRecipientMayProvidePhoneNumberMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "phoneAuthRecipientMayProvidePhoneNumberMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Pki Sign Downloaded PDF Docs",
			"name": "pkiSignDownloadedPDFDocs",
			"type": "string",
			"default": "",
			"description": "The policy for adding a digital certificate to downloaded, printed, and emailed documents. \n\nPossible values are: \n\n- `no_sign`\n- `no_sign_allow_user_override`\n- `yes_sign` (Specifies that PDF files downloaded from the platform are signed.)\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "pkiSignDownloadedPDFDocs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Pki Sign Downloaded PDF Docs Metadata",
			"name": "pkiSignDownloadedPDFDocsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "pkiSignDownloadedPDFDocsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Read Only Mode",
			"name": "readOnlyMode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "readOnlyMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Read Only Mode Metadata",
			"name": "readOnlyModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "readOnlyModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipient Signing Auto Navigation Control",
			"name": "recipientSigningAutoNavigationControl",
			"type": "string",
			"default": "",
			"description": "When **true,** recipients receiving envelopes from this account can override auto-navigation functionality.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "recipientSigningAutoNavigationControl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipient Signing Auto Navigation Control Metadata",
			"name": "recipientSigningAutoNavigationControlMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "recipientSigningAutoNavigationControlMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipients Can Sign Offline",
			"name": "recipientsCanSignOffline",
			"type": "string",
			"default": "",
			"description": "When **true,**\nrecipients receiving envelopes from this account\ncan sign offline.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "recipientsCanSignOffline",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipients Can Sign Offline Metadata",
			"name": "recipientsCanSignOfflineMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "recipientsCanSignOfflineMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require 21 CF Rpt 11 Compliance",
			"name": "require21CFRpt11Compliance",
			"type": "string",
			"default": "",
			"description": "When **true,**\nrecipients are required\nto use a 21 CFR part 11-compliant signing experience.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "require21CFRpt11Compliance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require 21 CF Rpt 11 Compliance Metadata",
			"name": "require21CFRpt11ComplianceMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "require21CFRpt11ComplianceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require Decline Reason",
			"name": "requireDeclineReason",
			"type": "string",
			"default": "",
			"description": "When **true,** signers who decline to sign an envelope sent from this account\nare required to provide a reason for declining.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "requireDeclineReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require Decline Reason Metadata",
			"name": "requireDeclineReasonMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "requireDeclineReasonMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require External User Management",
			"name": "requireExternalUserManagement",
			"type": "string",
			"default": "",
			"description": "When **true,** the account requires external management of users.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "requireExternalUserManagement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require External User Management Metadata",
			"name": "requireExternalUserManagementMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "requireExternalUserManagementMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require Signer Certificate Type",
			"name": "requireSignerCertificateType",
			"type": "string",
			"default": "",
			"description": "Sets the Digital Signature certificate requirements for sending envelopes.\nValid values are:\n\n- `none`: A Digital Signature certificate is not required.\n- `docusign_express`: Signers must use a DocuSign Express certificate.\n- `docusign_personal`: Signers must use a DocuSign personal certificate.\n- `safe`\n- `open_trust`: Signers must use an OpenTrust certificate.\n",
			"routing": {
				"send": {
					"property": "requireSignerCertificateType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Require Signer Certificate Type Metadata",
			"name": "requireSignerCertificateTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "requireSignerCertificateTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Rsa Verid Account Name",
			"name": "rsaVeridAccountName",
			"type": "string",
			"default": "",
			"description": "The RSA account name.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n",
			"routing": {
				"send": {
					"property": "rsaVeridAccountName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Rsa Verid Password",
			"name": "rsaVeridPassword",
			"type": "string",
			"default": "",
			"description": "The password for the RSA account.\n\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n",
			"routing": {
				"send": {
					"property": "rsaVeridPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Rsa Verid Ruleset",
			"name": "rsaVeridRuleset",
			"type": "string",
			"default": "",
			"description": "The RSA rule set used with the account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n",
			"routing": {
				"send": {
					"property": "rsaVeridRuleset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Rsa Verid User ID",
			"name": "rsaVeridUserId",
			"type": "string",
			"default": "",
			"description": "The user ID for the RSA account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n",
			"routing": {
				"send": {
					"property": "rsaVeridUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sbs Transaction Level",
			"name": "sbsTransactionLevel",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "sbsTransactionLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Self Signed Recipient Email Document",
			"name": "selfSignedRecipientEmailDocument",
			"type": "string",
			"default": "",
			"description": "Sets how self-signed documents are presented to the email recipients.\nValid values are:\n\n- `include_pdf`: A PDF of the completed document is attached to the email.\n- `include_link`: A secure link to the self-signed documents is included\n   in the email.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "selfSignedRecipientEmailDocument",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Self Signed Recipient Email Document Metadata",
			"name": "selfSignedRecipientEmailDocumentMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "selfSignedRecipientEmailDocumentMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Self Signed Recipient Email Document User Override",
			"name": "selfSignedRecipientEmailDocumentUserOverride",
			"type": "string",
			"default": "",
			"description": "When **true,** the `selfSignedRecipientEmailDocument` user setting\ncan be set for an individual user.\nThe user setting overrides the account setting.\n\n**Note:** Only Admin users can change this account setting.\n",
			"routing": {
				"send": {
					"property": "selfSignedRecipientEmailDocumentUserOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Self Signed Recipient Email Document User Override Metadata",
			"name": "selfSignedRecipientEmailDocumentUserOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "selfSignedRecipientEmailDocumentUserOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Send Lockout Recipient Notification",
			"name": "sendLockoutRecipientNotification",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "sendLockoutRecipientNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Send Lockout Recipient Notification Metadata",
			"name": "sendLockoutRecipientNotificationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sendLockoutRecipientNotificationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Send To Certified Delivery Enabled",
			"name": "sendToCertifiedDeliveryEnabled",
			"type": "string",
			"default": "",
			"description": "When true,\nthe account can use the\ncertified deliveries recipient type.\n",
			"routing": {
				"send": {
					"property": "sendToCertifiedDeliveryEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Send To Certified Delivery Enabled Metadata",
			"name": "sendToCertifiedDeliveryEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sendToCertifiedDeliveryEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender Can Sign In Each Location",
			"name": "senderCanSignInEachLocation",
			"type": "string",
			"default": "",
			"description": "When **true,** a signer can draw their signature in each\nlocation where a sign or initial tab exists. This functionality\nis typically used for mobile signing.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "senderCanSignInEachLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender Can Sign In Each Location Metadata",
			"name": "senderCanSignInEachLocationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "senderCanSignInEachLocationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender Must Authenticate Signing",
			"name": "senderMustAuthenticateSigning",
			"type": "string",
			"default": "",
			"description": "When **true,** a sender who is also a recipient of an envelope\nmust follow the authentication requirements for the envelope.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "senderMustAuthenticateSigning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender Must Authenticate Signing Metadata",
			"name": "senderMustAuthenticateSigningMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "senderMustAuthenticateSigningMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Color",
			"name": "sendingTagsFontColor",
			"type": "string",
			"default": "",
			"description": "The account-wide default font color to use for the content of the tab.\n\nValid values are:\n\n- `Black`\n- `BrightBlue`\n- `BrightRed`\n- `DarkGreen`\n- `DarkRed`\n- `Gold`\n- `Green`\n- `NavyBlue`\n- `Purple`\n- `White`\n",
			"routing": {
				"send": {
					"property": "sendingTagsFontColor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Color Metadata",
			"name": "sendingTagsFontColorMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sendingTagsFontColorMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Name",
			"name": "sendingTagsFontName",
			"type": "string",
			"default": "",
			"description": "The account-wide default font to be used for the tab value. Supported fonts include:\n\n- `Default`\n- `Arial`\n- `ArialNarrow`\n- `Calibri`\n- `CourierNew`\n- `Garamond`\n- `Georgia`\n- `Helvetica`\n- `LucidaConsole`\n- `MSGothic`\n- `MSMincho`\n- `OCR-A`\n- `Tahoma`\n- `TimesNewRoman`\n- `Trebuchet`\n- `Verdana`",
			"routing": {
				"send": {
					"property": "sendingTagsFontName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Name Metadata",
			"name": "sendingTagsFontNameMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sendingTagsFontNameMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Size",
			"name": "sendingTagsFontSize",
			"type": "string",
			"default": "",
			"description": "The account-wide default font size used for the information in the tab:\n\n- `Size7`\n- `Size8`\n- `Size9`\n- `Size10`\n- `Size11`\n- `Size12`\n- `Size14`\n- `Size16`\n- `Size18`\n- `Size20`\n- `Size22`\n- `Size24`\n- `Size26`\n- `Size28`\n- `Size36`\n- `Size48`\n- `Size72`",
			"routing": {
				"send": {
					"property": "sendingTagsFontSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sending Tags Font Size Metadata",
			"name": "sendingTagsFontSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sendingTagsFontSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Session Timeout",
			"name": "sessionTimeout",
			"type": "string",
			"default": "",
			"description": "The amount of idle activity time, in minutes, before a user is automatically logged out of the system. The minimum setting is 20 minutes and the maximum setting is 120 minutes.\n",
			"routing": {
				"send": {
					"property": "sessionTimeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Session Timeout Metadata",
			"name": "sessionTimeoutMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sessionTimeoutMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Set Recip Email Lang",
			"name": "setRecipEmailLang",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can set the email language to use for\neach recipient.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "setRecipEmailLang",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Set Recip Email Lang Metadata",
			"name": "setRecipEmailLangMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "setRecipEmailLangMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Set Recip Sign Lang",
			"name": "setRecipSignLang",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsetting a unique language for a recipient\nnot only affects the email language, but also the signing\nlanguage they are presented with. When **false,** only the email will\nbe affected when the sender specifies a unique language for a\nrecipient.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "setRecipSignLang",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Set Recip Sign Lang Metadata",
			"name": "setRecipSignLangMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "setRecipSignLangMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Shared Template Folders",
			"name": "sharedTemplateFolders",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether an account can use Shared Template Folders.",
			"routing": {
				"send": {
					"property": "sharedTemplateFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Shared Template Folders Metadata",
			"name": "sharedTemplateFoldersMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "sharedTemplateFoldersMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Complete Dialog In Embedded Session",
			"name": "showCompleteDialogInEmbeddedSession",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether complete dialogs are displayed directly within an application in embedded signing sessions.",
			"routing": {
				"send": {
					"property": "showCompleteDialogInEmbeddedSession",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Complete Dialog In Embedded Session Metadata",
			"name": "showCompleteDialogInEmbeddedSessionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showCompleteDialogInEmbeddedSessionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Conditional Routing On Send",
			"name": "showConditionalRoutingOnSend",
			"type": "string",
			"default": "",
			"description": "When **true,** Conditional Routing options display to senders during the sending experience.",
			"routing": {
				"send": {
					"property": "showConditionalRoutingOnSend",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Conditional Routing On Send Metadata",
			"name": "showConditionalRoutingOnSendMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showConditionalRoutingOnSendMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Initial Conditional Fields",
			"name": "showInitialConditionalFields",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether conditional field options are initially displayed (before a user makes entries).",
			"routing": {
				"send": {
					"property": "showInitialConditionalFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Initial Conditional Fields Metadata",
			"name": "showInitialConditionalFieldsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showInitialConditionalFieldsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Localized Watermarks",
			"name": "showLocalizedWatermarks",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether localized watermarks are displayed.",
			"routing": {
				"send": {
					"property": "showLocalizedWatermarks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Localized Watermarks Metadata",
			"name": "showLocalizedWatermarksMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showLocalizedWatermarksMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Masked Fields When Downloading Document As Sender",
			"name": "showMaskedFieldsWhenDownloadingDocumentAsSender",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "showMaskedFieldsWhenDownloadingDocumentAsSender",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Masked Fields When Downloading Document As Sender Metadata",
			"name": "showMaskedFieldsWhenDownloadingDocumentAsSenderMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showMaskedFieldsWhenDownloadingDocumentAsSenderMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Tutorials",
			"name": "showTutorials",
			"type": "string",
			"default": "",
			"description": "When **true,**\nshow tutorials.\n",
			"routing": {
				"send": {
					"property": "showTutorials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Show Tutorials Metadata",
			"name": "showTutorialsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "showTutorialsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Format",
			"name": "signDateFormat",
			"type": "string",
			"default": "",
			"description": "The format for the signature date. Valid values are:\n\n- `d/M/yyyy`\n- `dd-MM-yy`\n- `dd-MMM-yy`\n- `dd-MM-yyyy`\n- `dd.MM.yyyy`\n- `dd-MMM-yyyy`\n- `dd MMMM yyyy`\n- `M/d/yyyy`\n- `MM-dd-yyyy`\n- `MM/dd/yyyy`\n- `MM/dd/yy`\n- `MMM-dd-yyyy`\n- `MMM d, yyyy`\n- `MMMM d, yyyy`\n- `yyyy-MM-dd`\n- `yyyy-MMM-dd`\n- `yyyy/MM/dd`\n- `yyyy MMMM d`\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signDateFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Format Metadata",
			"name": "signDateFormatMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signDateFormatMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Time Account Language Override",
			"name": "signDateTimeAccountLanguageOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "signDateTimeAccountLanguageOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Time Account Language Override Metadata",
			"name": "signDateTimeAccountLanguageOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signDateTimeAccountLanguageOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Time Account Timezone Override",
			"name": "signDateTimeAccountTimezoneOverride",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "signDateTimeAccountTimezoneOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Date Time Account Timezone Override Metadata",
			"name": "signDateTimeAccountTimezoneOverrideMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signDateTimeAccountTimezoneOverrideMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Time Format",
			"name": "signTimeFormat",
			"type": "string",
			"default": "",
			"description": "The format for the signature time. Valid values are:\n\n- `none`\n- `HH:mm`\n- `h:mm`\n- `HH:mm:ss`\n- `h:mm:ss`\n",
			"routing": {
				"send": {
					"property": "signTimeFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Time Format Metadata",
			"name": "signTimeFormatMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signTimeFormatMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Time Show Am Pm",
			"name": "signTimeShowAmPm",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe time shows the AM or PM indicator.\n",
			"routing": {
				"send": {
					"property": "signTimeShowAmPm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Sign Time Show Am Pm Metadata",
			"name": "signTimeShowAmPmMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signTimeShowAmPmMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signature Providers",
			"name": "signatureProviders",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Names of electronic or digital signature providers that can be used.",
			"routing": {
				"send": {
					"property": "signatureProviders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signature Providers Metadata",
			"name": "signatureProvidersMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signatureProvidersMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Attach Certificate To Envelope PDF",
			"name": "signerAttachCertificateToEnvelopePDF",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe Certificate of Completion is included in the PDF of the envelope documents\nwhen it is downloaded.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerAttachCertificateToEnvelopePDF",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Attach Certificate To Envelope PDF Metadata",
			"name": "signerAttachCertificateToEnvelopePDFMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerAttachCertificateToEnvelopePDFMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Attach Concat",
			"name": "signerAttachConcat",
			"type": "string",
			"default": "",
			"description": "When **true,** signer attachments are added to the parent document\nthat contains the attachment.\nThe default behavior creates\na new document in the envelope for every signer attachment.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerAttachConcat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Attach Concat Metadata",
			"name": "signerAttachConcatMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerAttachConcatMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Can Create Account",
			"name": "signerCanCreateAccount",
			"type": "string",
			"default": "",
			"description": "When **true,**\na signer can create a DocuSign account\nafter signing.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerCanCreateAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Can Create Account Metadata",
			"name": "signerCanCreateAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerCanCreateAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Can Sign On Mobile",
			"name": "signerCanSignOnMobile",
			"type": "string",
			"default": "",
			"description": "When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerCanSignOnMobile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Can Sign On Mobile Metadata",
			"name": "signerCanSignOnMobileMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerCanSignOnMobileMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer In Session Use Envelope Complete Email",
			"name": "signerInSessionUseEnvelopeCompleteEmail",
			"type": "string",
			"default": "",
			"description": "When **true,** an \"envelope complete\" email is sent to an in-session\n(embedded) or offline signer after DocuSign processes the envelope\nif in-session emails are not suppressed.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerInSessionUseEnvelopeCompleteEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer In Session Use Envelope Complete Email Metadata",
			"name": "signerInSessionUseEnvelopeCompleteEmailMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerInSessionUseEnvelopeCompleteEmailMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Login Requirements",
			"name": "signerLoginRequirements",
			"type": "string",
			"default": "",
			"description": "Sets the login requirements for signers. Valid values are:\n\n- `login_not_required`: Signers are not required to log in.\n- `login_required_if_account_holder`: If the signer has a DocuSign account,\n  they must log in to sign the document.\n- `login_required_per_session`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account.\n- `login_required_per_envelope`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account, and the signer must also log in for\n  each envelope they will sign.\n\n\n**Note:** Only Admin users can change this setting. If you use Direct PowerForms\nor captive (embedded signers), the \"Account required\" settings are bypassed for\nthose signers. If your workflow requires that the signer have an account,\nyou should not use those methods.\n",
			"routing": {
				"send": {
					"property": "signerLoginRequirements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Login Requirements Metadata",
			"name": "signerLoginRequirementsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerLoginRequirementsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Must Have Account",
			"name": "signerMustHaveAccount",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can only send an envelope to a recipient\nthat has a DocuSign account.\n\n**Note:** Only Account Administrators can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerMustHaveAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Must Have Account Metadata",
			"name": "signerMustHaveAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerMustHaveAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Must Login To Sign",
			"name": "signerMustLoginToSign",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsigners must log in to the DocuSign platform to sign an envelope.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerMustLoginToSign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Must Login To Sign Metadata",
			"name": "signerMustLoginToSignMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerMustLoginToSignMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Show Secure Field Initial Values",
			"name": "signerShowSecureFieldInitialValues",
			"type": "string",
			"default": "",
			"description": "When **true,** the initial values of all SecureFields are written\nto the document when it is sent.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "signerShowSecureFieldInitialValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Show Secure Field Initial Values Metadata",
			"name": "signerShowSecureFieldInitialValuesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signerShowSecureFieldInitialValuesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signing Session Timeout",
			"name": "signingSessionTimeout",
			"type": "string",
			"default": "",
			"description": "The number of minutes\nthat a signing session stays\nalive without any activity.\n",
			"routing": {
				"send": {
					"property": "signingSessionTimeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signing Session Timeout Metadata",
			"name": "signingSessionTimeoutMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signingSessionTimeoutMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signing UI Version",
			"name": "signingUiVersion",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "signingUiVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Signing UI Version Metadata",
			"name": "signingUiVersionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "signingUiVersionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Simplified Sending Enabled",
			"name": "simplifiedSendingEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** simplified sending is enabled for the account. The default value is **false.**",
			"routing": {
				"send": {
					"property": "simplifiedSendingEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Simplified Sending Enabled Metadata",
			"name": "simplifiedSendingEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "simplifiedSendingEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Single Sign On Enabled",
			"name": "singleSignOnEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsingle sign-on (SSO) is enabled.\n",
			"routing": {
				"send": {
					"property": "singleSignOnEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Single Sign On Enabled Metadata",
			"name": "singleSignOnEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "singleSignOnEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Skip Auth Completed Envelopes",
			"name": "skipAuthCompletedEnvelopes",
			"type": "string",
			"default": "",
			"description": "When **true,**\ndo not require authentication prompt for viewing completed envelopes\n",
			"routing": {
				"send": {
					"property": "skipAuthCompletedEnvelopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Skip Auth Completed Envelopes Metadata",
			"name": "skipAuthCompletedEnvelopesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "skipAuthCompletedEnvelopesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Social ID Recip Auth",
			"name": "socialIdRecipAuth",
			"type": "string",
			"default": "",
			"description": "When **true,**\nrecipients can use\n[social ids](https://support.docusign.com/guides/signer-authentication)\nwhen signing\n",
			"routing": {
				"send": {
					"property": "socialIdRecipAuth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Social ID Recip Auth Metadata",
			"name": "socialIdRecipAuthMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "socialIdRecipAuthMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Specify Document Visibility",
			"name": "specifyDocumentVisibility",
			"type": "string",
			"default": "",
			"description": "When **true,** senders can specify the visibility of the documents in an envelope at the recipient level.\n",
			"routing": {
				"send": {
					"property": "specifyDocumentVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Specify Document Visibility Metadata",
			"name": "specifyDocumentVisibilityMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "specifyDocumentVisibilityMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Start In Advanced Correct",
			"name": "startInAdvancedCorrect",
			"type": "string",
			"default": "",
			"description": "When **true,**\nwhen initiating correction of an in-flight envelope\nthe sender starts in advanced correct mode.\n",
			"routing": {
				"send": {
					"property": "startInAdvancedCorrect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Start In Advanced Correct Metadata",
			"name": "startInAdvancedCorrectMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "startInAdvancedCorrectMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Accept",
			"name": "supplementalDocumentsMustAccept",
			"type": "string",
			"default": "",
			"description": "When **true,** account users must accept supplemental documents when signing.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustAccept",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Accept Metadata",
			"name": "supplementalDocumentsMustAcceptMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustAcceptMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Read",
			"name": "supplementalDocumentsMustRead",
			"type": "string",
			"default": "",
			"description": "When **true,** account users must both view and accept supplemental documents when signing.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustRead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Read Metadata",
			"name": "supplementalDocumentsMustReadMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustReadMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must View",
			"name": "supplementalDocumentsMustView",
			"type": "string",
			"default": "",
			"description": "When **true,** account users must view supplemental documents when signing.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustView",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must View Metadata",
			"name": "supplementalDocumentsMustViewMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "supplementalDocumentsMustViewMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Suppress Certificate Enforcement",
			"name": "suppressCertificateEnforcement",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether or not API calls require a x509 cert in the header of the call.",
			"routing": {
				"send": {
					"property": "suppressCertificateEnforcement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Suppress Certificate Enforcement Metadata",
			"name": "suppressCertificateEnforcementMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "suppressCertificateEnforcementMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Tab Account Settings",
			"name": "tabAccountSettings",
			"type": "json",
			"default": "{\n  \"allowTabOrderMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"approveDeclineTabsMetadata\": {},\n  \"calculatedFieldsMetadata\": {},\n  \"checkBoxTabsMetadata\": {},\n  \"currencyTabsMetadata\": {},\n  \"dataFieldRegexMetadata\": {},\n  \"dataFieldSizeMetadata\": {},\n  \"drawTabsMetadata\": {},\n  \"firstLastEmailTabsMetadata\": {},\n  \"listTabsMetadata\": {},\n  \"noteTabsMetadata\": {},\n  \"prefillTabsMetadata\": {},\n  \"radioTabsMetadata\": {},\n  \"savingCustomTabsMetadata\": {},\n  \"senderToChangeTabAssignmentsMetadata\": {},\n  \"sharedCustomTabsMetadata\": {},\n  \"tabDataLabelMetadata\": {},\n  \"tabLocationMetadata\": {},\n  \"tabLockingMetadata\": {},\n  \"tabScaleMetadata\": {},\n  \"tabTextFormattingMetadata\": {},\n  \"textTabsMetadata\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "tabAccountSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset API",
			"name": "timezoneOffsetAPI",
			"type": "string",
			"default": "",
			"description": "Specifies the time zone\nto use with the API.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n",
			"routing": {
				"send": {
					"property": "timezoneOffsetAPI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset API Metadata",
			"name": "timezoneOffsetAPIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneOffsetAPIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset UI",
			"name": "timezoneOffsetUI",
			"type": "string",
			"default": "",
			"description": "Specifies the time zone\nto use in the UI.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n",
			"routing": {
				"send": {
					"property": "timezoneOffsetUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset UI Metadata",
			"name": "timezoneOffsetUIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneOffsetUIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Universal Signature Opt In",
			"name": "universalSignatureOptIn",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "universalSignatureOptIn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Account Level Email",
			"name": "useAccountLevelEmail",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "useAccountLevelEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Account Level Email Metadata",
			"name": "useAccountLevelEmailMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useAccountLevelEmailMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Consumer Disclosure",
			"name": "useConsumerDisclosure",
			"type": "string",
			"default": "",
			"description": "When **true,** the account uses an Electronic Record and\nSignature Disclosure Statement.\n\n**Note:** Only Admin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "useConsumerDisclosure",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Consumer Disclosure Metadata",
			"name": "useConsumerDisclosureMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useConsumerDisclosureMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Consumer Disclosure Within Account",
			"name": "useConsumerDisclosureWithinAccount",
			"type": "string",
			"default": "",
			"description": "When **true,** specifies that recipients in the same account as the sender must agree to eSign an Electronic Record and Signature Disclosure Statement.",
			"routing": {
				"send": {
					"property": "useConsumerDisclosureWithinAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Consumer Disclosure Within Account Metadata",
			"name": "useConsumerDisclosureWithinAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useConsumerDisclosureWithinAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Derived Keys",
			"name": "useDerivedKeys",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "useDerivedKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Derived Keys Metadata",
			"name": "useDerivedKeysMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useDerivedKeysMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Docu Sign Express Signer Certificate",
			"name": "useDocuSignExpressSignerCertificate",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsigners\nare required to use Express Digital Signatures.\n",
			"routing": {
				"send": {
					"property": "useDocuSignExpressSignerCertificate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Docu Sign Express Signer Certificate Metadata",
			"name": "useDocuSignExpressSignerCertificateMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useDocuSignExpressSignerCertificateMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Envelope Search Mixed Mode",
			"name": "useEnvelopeSearchMixedMode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "useEnvelopeSearchMixedMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Envelope Search Mixed Mode Metadata",
			"name": "useEnvelopeSearchMixedModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useEnvelopeSearchMixedModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Multi App Groups Data",
			"name": "useMultiAppGroupsData",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "useMultiAppGroupsData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Multi App Groups Data Metadata",
			"name": "useMultiAppGroupsDataMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useMultiAppGroupsDataMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use New Blob For PDF",
			"name": "useNewBlobForPdf",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.\n",
			"routing": {
				"send": {
					"property": "useNewBlobForPdf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use New Blob For PDF Metadata",
			"name": "useNewBlobForPdfMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useNewBlobForPdfMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use New Envelope Search",
			"name": "useNewEnvelopeSearch",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "useNewEnvelopeSearch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use New Envelope Search Metadata",
			"name": "useNewEnvelopeSearchMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useNewEnvelopeSearchMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use SAFE Signer Certificates",
			"name": "useSAFESignerCertificates",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsigners are\nrequired to use SAFE digital signatures.\n",
			"routing": {
				"send": {
					"property": "useSAFESignerCertificates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use SAFE Signer Certificates Metadata",
			"name": "useSAFESignerCertificatesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useSAFESignerCertificatesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Signature Provider Platform",
			"name": "useSignatureProviderPlatform",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether the account uses the digital signature provider platform to eSign.",
			"routing": {
				"send": {
					"property": "useSignatureProviderPlatform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Signature Provider Platform Metadata",
			"name": "useSignatureProviderPlatformMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "useSignatureProviderPlatformMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Use Smart Contracts v1",
			"name": "useSmartContractsV1",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "useSmartContractsV1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Uses API",
			"name": "usesAPI",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe account can use the API.\n\n**Note:** Only SysAdmin users can change this setting.\n",
			"routing": {
				"send": {
					"property": "usesAPI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Uses API Metadata",
			"name": "usesAPIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "usesAPIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Allowed",
			"name": "validationsAllowed",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether validations on recipient email domains are allowed.",
			"routing": {
				"send": {
					"property": "validationsAllowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Allowed Metadata",
			"name": "validationsAllowedMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "validationsAllowedMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Brand",
			"name": "validationsBrand",
			"type": "string",
			"default": "",
			"description": "Valid values are:\n\n- `docusign`\n- `account`\n",
			"routing": {
				"send": {
					"property": "validationsBrand",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Brand Metadata",
			"name": "validationsBrandMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "validationsBrandMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Cadence",
			"name": "validationsCadence",
			"type": "string",
			"default": "",
			"description": "Valid values are:\n\n- `none`\n- `monthly`\n",
			"routing": {
				"send": {
					"property": "validationsCadence",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Cadence Metadata",
			"name": "validationsCadenceMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "validationsCadenceMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Enabled",
			"name": "validationsEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,**\nenables validations.\n",
			"routing": {
				"send": {
					"property": "validationsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Enabled Metadata",
			"name": "validationsEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "validationsEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Report",
			"name": "validationsReport",
			"type": "string",
			"default": "",
			"description": "Valid values are:\n\n- `none`\n- `life_sciences_part11`\n",
			"routing": {
				"send": {
					"property": "validationsReport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Validations Report Metadata",
			"name": "validationsReportMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "validationsReportMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Water Mark Enabled",
			"name": "waterMarkEnabled",
			"type": "string",
			"default": "",
			"description": "When **true,**\nthe\n[watermark feature](https://support.docusign.com/en/articles/How-do-I-manage-the-watermark-for-In-Process-envelopes-sent-from-my-account)\nis enabled for the account.\n",
			"routing": {
				"send": {
					"property": "waterMarkEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Water Mark Enabled Metadata",
			"name": "waterMarkEnabledMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "waterMarkEnabledMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Write Reminder To Envelope History",
			"name": "writeReminderToEnvelopeHistory",
			"type": "string",
			"default": "",
			"description": "When **true,**\nsent reminders are included in the envelope history.",
			"routing": {
				"send": {
					"property": "writeReminderToEnvelopeHistory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Write Reminder To Envelope History Metadata",
			"name": "writeReminderToEnvelopeHistoryMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "writeReminderToEnvelopeHistoryMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Wurfl Min Allowable Screen Size",
			"name": "wurflMinAllowableScreenSize",
			"type": "string",
			"default": "",
			"description": "The smallest screen allowed.",
			"routing": {
				"send": {
					"property": "wurflMinAllowableScreenSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "Wurfl Min Allowable Screen Size Metadata",
			"name": "wurflMinAllowableScreenSizeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "wurflMinAllowableScreenSizeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Settings Put Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/envelope_purge_configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Get Envelope Purge Configuration"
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
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Get Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings/envelope_purge_configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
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
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "Purge Envelopes",
			"name": "purgeEnvelopes",
			"type": "string",
			"default": "",
			"description": "When **true,** purging is enabled.",
			"routing": {
				"send": {
					"property": "purgeEnvelopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "Redact PII",
			"name": "redactPII",
			"type": "string",
			"default": "",
			"description": "When **true,** the system also redacts personally identifiable information (PII).\n\n**Note:** To redact PII, you must also set the property `removeTabsAndEnvelopeAttachments` to **true.**",
			"routing": {
				"send": {
					"property": "redactPII",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "Remove Tabs And Envelope Attachments",
			"name": "removeTabsAndEnvelopeAttachments",
			"type": "string",
			"default": "",
			"description": "When **true,** the system also purges the tabs and attachments associated with the envelopes. ",
			"routing": {
				"send": {
					"property": "removeTabsAndEnvelopeAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "Retention Days",
			"name": "retentionDays",
			"type": "string",
			"default": "",
			"description": "The number of days to retain envelope documents before purging them. This value must be a number between `0` and `999`.",
			"routing": {
				"send": {
					"property": "retentionDays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Envelope Purge Configuration Put Envelope Purge Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/notification_defaults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Notification Defaults Get Notification Defaults"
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
						"Accounts"
					],
					"operation": [
						"Notification Defaults Get Notification Defaults"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings/notification_defaults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Notification Defaults Put Notification Defaults"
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
						"Accounts"
					],
					"operation": [
						"Notification Defaults Put Notification Defaults"
					]
				}
			}
		},
		{
			"displayName": "API Email Notifications",
			"name": "apiEmailNotifications",
			"type": "json",
			"default": "{\n  \"senderEmailNotifications\": {},\n  \"signerEmailNotifications\": {}\n}",
			"description": "Contains details about the default notification settings for the envelope notifications that senders and signers receive.",
			"routing": {
				"send": {
					"property": "apiEmailNotifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Notification Defaults Put Notification Defaults"
					]
				}
			}
		},
		{
			"displayName": "Email Notifications",
			"name": "emailNotifications",
			"type": "json",
			"default": "{\n  \"senderEmailNotifications\": {},\n  \"signerEmailNotifications\": {}\n}",
			"description": "Contains details about the default notification settings for the envelope notifications that senders and signers receive.",
			"routing": {
				"send": {
					"property": "emailNotifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Notification Defaults Put Notification Defaults"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/shared_access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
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
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nDefault: `1000`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Envelopes Not Shared User Status",
			"name": "envelopes_not_shared_user_status",
			"description": "This query parameter works in conjunction with `user_ids`. When you specify one of the following user statuses, the query limits the results to only users that match the specified status:\n- `ActivationRequired`: Membership Activation required\n- `ActivationSent`: Membership activation sent to user\n- `Active`: User Membership is active\n- `Closed`: User Membership is closed\n- `Disabled`: User Membership is disabled",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "envelopes_not_shared_user_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Folder Ids",
			"name": "folder_ids",
			"description": "A comma-separated list of folder IDs for which to return shared item information. If `item_type` is set to `folders`, at least one folder ID is required.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "folder_ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Item Type",
			"name": "item_type",
			"description": "Specifies the type of shared item being requested. Valid values:\n\n- `envelopes`: Get information about envelope sharing between users.\n- `templates`: Get information about template sharing among users and groups.\n- `folders`: Get information about folder sharing among users and groups.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "item_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Search Text",
			"name": "search_text",
			"description": "Filter user names based on the specified string. The wild-card '*' (asterisk) can be used in the string.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search_text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Shared",
			"name": "shared",
			"description": "A comma-separated list of sharing filters that specifies which users appear in the response. \n\n- `not_shared`: The response lists users who do not share items of `item_type` with the current user.\n\n- `shared_to`: The response lists users in `user_list` who are sharing items to current user.\n\n- `shared_from`: The response lists users in `user_list` who are sharing items from the current user.\n\n- `shared_to_and_from`: The response lists users in `user_list` who are sharing items to and from the current user.\n\nIf the current user does not have administrative privileges, only the `shared_to` option is valid.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "shared",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "start_position",
			"description": "The zero-based index of the\nresult from which to start returning results.\n\nUse with `count` to limit the number\nof results.\n\nThe default value is `0`.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "User Ids",
			"name": "user_ids",
			"description": "A comma-separated list of user IDs for whom the shared item information is being requested.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Get Shared Access"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/shared_access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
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
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Item Type",
			"name": "item_type",
			"description": "Specifies the type of shared item being set:\n- `envelopes`: Set envelope sharing between users.\n- `templates`: Set information about template sharing among users and groups.\n- `folders`: Get information about folder sharing among users and groups.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "item_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Preserve Existing Shared Access",
			"name": "preserve_existing_shared_access",
			"description": "When **true,** preserve the existing shared access settings.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preserve_existing_shared_access",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "User Ids",
			"name": "user_ids",
			"description": "A comma-separated list of IDs for users whose shared item access is being set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The account ID associated with the envelope.",
			"routing": {
				"send": {
					"property": "accountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "End Position",
			"name": "endPosition",
			"type": "string",
			"default": "",
			"description": "The last index position in the result set. ",
			"routing": {
				"send": {
					"property": "endPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Error Details",
			"name": "errorDetails",
			"type": "json",
			"default": "{}",
			"description": "This object describes errors that occur. It is only valid for responses and ignored in requests.",
			"routing": {
				"send": {
					"property": "errorDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Next Uri",
			"name": "nextUri",
			"type": "string",
			"default": "",
			"description": "The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ",
			"routing": {
				"send": {
					"property": "nextUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Previous Uri",
			"name": "previousUri",
			"type": "string",
			"default": "",
			"description": "The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ",
			"routing": {
				"send": {
					"property": "previousUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Result Set Size",
			"name": "resultSetSize",
			"type": "string",
			"default": "",
			"description": "The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.",
			"routing": {
				"send": {
					"property": "resultSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Shared Access",
			"name": "sharedAccess",
			"type": "json",
			"default": "[\n  {\n    \"envelopes\": [\n      {\n        \"errorDetails\": {},\n        \"user\": {\n          \"errorDetails\": {}\n        }\n      }\n    ],\n    \"errorDetails\": {},\n    \"folders\": [\n      {\n        \"errorDetails\": {},\n        \"owner\": {},\n        \"sharedGroups\": [\n          {\n            \"errorDetails\": {},\n            \"group\": {\n              \"errorDetails\": {},\n              \"users\": [\n                {}\n              ]\n            }\n          }\n        ],\n        \"sharedUsers\": [\n          {\n            \"errorDetails\": {},\n            \"user\": {}\n          }\n        ],\n        \"user\": {}\n      }\n    ],\n    \"templates\": [\n      {\n        \"errorDetails\": {},\n        \"owner\": {},\n        \"sharedGroups\": [\n          {}\n        ],\n        \"sharedUsers\": [\n          {}\n        ]\n      }\n    ],\n    \"user\": {}\n  }\n]",
			"description": "A list of shared access information of envelope and templates for the users specified in the request.",
			"routing": {
				"send": {
					"property": "sharedAccess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "startPosition",
			"type": "string",
			"default": "",
			"description": "The starting index position of the current result set.",
			"routing": {
				"send": {
					"property": "startPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "Total Set Size",
			"name": "totalSetSize",
			"type": "string",
			"default": "",
			"description": "The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.",
			"routing": {
				"send": {
					"property": "totalSetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Shared Access Put Shared Access"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/supported_languages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Supported Languages Get Supported Languages"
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
						"Accounts"
					],
					"operation": [
						"Supported Languages Get Supported Languages"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/unsupported_file_types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"Unsupported File Types Get Unsupported File Types"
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
						"Accounts"
					],
					"operation": [
						"Unsupported File Types Get Unsupported File Types"
					]
				}
			}
		},
];
