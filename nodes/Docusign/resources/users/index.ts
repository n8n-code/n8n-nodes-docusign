import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					]
				}
			},
			"options": [
				{
					"name": "Users Delete Users",
					"value": "Users Delete Users",
					"action": "Closes one or more users in the account.",
					"description": "Closes one or more users in the account,\npreventing them from accessing account features.\nUsers are not permanently deleted.\n\nThe request body requires only\nthe IDs of the users to close:\n\n```json\n{\n    \"users\": [\n        { \"userId\": \"6b67a1ee-xxxx-xxxx-xxxx-385763624163\" },\n        { \"userId\": \"b6c74c52-xxxx-xxxx-xxxx-457a81d88926\" },\n        { \"userId\": \"464f7988-xxxx-xxxx-xxxx-781ee556ab7a\" }\n    ]\n}\n```\n\nYou can use [`Users:update`](/docs/esign-rest-api/reference/users/users/update/)\nto re-open a closed user.\n\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users"
						}
					}
				},
				{
					"name": "Users Get Users",
					"value": "Users Get Users",
					"action": "Retrieves the list of users for the specified account.",
					"description": "Retrieves the list of users for the specified account.\n\nThe response returns the list of users for the account, with information about the result set. If the `additional_info` query is added to the endpoint and set to **true,** full user information is returned for each user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users"
						}
					}
				},
				{
					"name": "Users Post Users",
					"value": "Users Post Users",
					"action": "Adds new users to the specified account.",
					"description": "Adds new users to an account. \n\nThe body of this request is an array of `newUsers` objects. For each new user, you must provide at least the `userName` and `email` properties. The maximum number of users you can create in one request is 500 users. \n\nThe `userSettings` property specifies the actions users can perform. In the example below, Tal Mason will be able to send envelopes, and the activation email will be in French because the `locale` is set to `fr`.\n\n\n```\nPOST /restapi/v2.1/accounts/{accountId}/users\nContent-Type: application/json\n```\n```\n{\n  \"newUsers\": [\n    {\n      \"userName\": \"Claire Horace\",\n      \"email\": \"claire@example.com\"\n    },\n    {\n      \"userName\": \"Tal Mason\",\n      \"email\": \"talmason@example.com\",\n      \"company\": \"TeleSel\",\n      \"userSettings\": {\n        \"locale\": \"fr\",\n        \"canSendEnvelope\": true\n      }\n    }\n  ]\n}\n```\n\nA successful response is a `newUsers` array with information about the newly created users. If there was a problem in creating a user, that user entry will contain an `errorDetails` property that describes what went wrong.\n\n```json\n{\n  \"newUsers\": [\n    {\n      \"userId\": \"18f3be12-xxxx-xxxx-xxxx-883d8f9b8ade\",\n      \"uri\": \"/users/18f3be12-xxxx-xxxx-xxxx-883d8f9b8ade\",\n      \"email\": \"claire@example.com\",\n      \"userName\": \"Claire Horace\",\n      \"createdDateTime\": \"0001-01-01T08:00:00.0000000Z\",\n      \"errorDetails\": {\n        \"errorCode\": \"USER_ALREADY_EXISTS_IN_ACCOUNT\",\n        \"message\": \"Username and email combination already exists for this account.\"\n      }\n    },\n    {\n      \"userId\": \"be9899a3-xxxx-xxxx-xxxx-2c8dd7156e33\",\n      \"uri\": \"/users/be9899a3-xxxx-xxxx-xxxx-2c8dd7156e33\",\n      \"email\": \"talmason@example.com\",\n      \"userName\": \"Tal Mason\",\n      \"userStatus\": \"ActivationSent\",\n      \"createdDateTime\": \"2020-05-26T23:25:30.7330000Z\"\n    }\n  ]\n}\n```\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users"
						}
					}
				},
				{
					"name": "Users Put Users",
					"value": "Users Put Users",
					"action": "Changes one or more users in the specified account.",
					"description": "This method updates the information about one or more account users.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users"
						}
					}
				},
				{
					"name": "User Get User",
					"value": "User Get User",
					"action": "Gets the user information for a specified user.",
					"description": "Retrieves the user information for the specified user.  For example:\n\n```json\n{\n  \"userName\": \"Tania Morales\",\n  \"userId\": \"6b67a1ee-xxxx-xxxx-xxxx-385763624163\",\n  \"userType\": \"CompanyUser\",\n  \"isAdmin\": \"False\",\n  \"isNAREnabled\": \"false\",\n  \"userStatus\": \"Active\",\n  \"uri\": \"/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163\",\n  \"email\": \"examplename42@orobia.net\",\n  \"createdDateTime\": \"2019-04-01T22:11:56.4570000Z\",\n  \"userAddedToAccountDateTime\": \"0001-01-01T08:00:00.0000000Z\",\n  \"firstName\": \"Tania\",\n  \"lastName\": \"Morales\",\n  \"jobTitle\": \"\",\n  \"company\": \"Company\",\n  \"permissionProfileId\": \"12345678\",\n  \"permissionProfileName\": \"DocuSign Viewer\",\n  \"userSettings\": {. . .},\n  \"sendActivationOnInvalidLogin\": \"false\",\n  \"enableConnectForUser\": \"false\",\n  \"groupList\": [. . .],\n  \"workAddress\": {. . .},\n  \"homeAddress\": {. . .},\n  \"signatureImageUri\": \"/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163/signatures/0304c47b-xxxx-xxxx-xxxx-c9673963bb50/signature_image\",\n  \"initialsImageUri\": \"/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163/signatures/0304c47b-xxxx-xxxx-xxxx-c9673963bb50/initials_image\",\n  \"defaultAccountId\": \"f636f297-xxxx-xxxx-xxxx-8e7a14715950\"\n}\n```\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "User Put User",
					"value": "User Put User",
					"action": "Updates user information for the specified user.",
					"description": "To update user information for a specific user, submit a [Users](#Users) object with updated field values in the request body of this operation.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "User Profile Image Delete User Profile Image",
					"value": "User Profile Image Delete User Profile Image",
					"action": "Deletes the user profile image for the specified user.",
					"description": "Deletes the user profile image from the  specified user's profile.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the specified account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/profile/image"
						}
					}
				},
				{
					"name": "User Profile Image Get User Profile Image",
					"value": "User Profile Image Get User Profile Image",
					"action": "Retrieves the user profile image for the specified user.",
					"description": "Retrieves the user profile picture for the specified user.\n\nThe `userId` path parameter must match the authenticated user's user ID,\nand the user must be a member of the specified account.\n\n| Return value      | Meaning                                                                        |\n| :---------------- | :----------------------------------------------------------------------------- |\n| `200 OK`          | The response contains the profile image in the same format as it was uploaded. |\n| `404 Not found`   | The user does not have a profile image.                                        |\n| `400 Bad request` | There was an error in the request. The response has more information.          |\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/profile/image"
						}
					}
				},
				{
					"name": "User Profile Image Put User Profile Image",
					"value": "User Profile Image Put User Profile Image",
					"action": "Updates the user profile image for a specified user.",
					"description": "Updates the user profile image by uploading an image to the user profile.\n\nThe supported image formats are: gif, png, jpeg, and bmp. The file must be less than 200K. For best viewing results, DocuSign recommends that the image is no more than 79 pixels wide and high.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/profile/image"
						}
					}
				},
				{
					"name": "User Settings Get User Settings",
					"value": "User Settings Get User Settings",
					"action": "Gets the user account settings for a specified user.",
					"description": "Retrieves a list of the account settings and email\nnotification information for the specified user.\n\nThe response returns the account setting\nname/value information and the email notification\nsettings for the specified user. For more\ninformation, see\n[Users:create](/docs/esign-rest-api/reference/users/users/create/).\n\n\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/settings"
						}
					}
				},
				{
					"name": "User Settings Put User Settings",
					"value": "User Settings Put User Settings",
					"action": "Updates the user account settings for a specified user.",
					"description": "Updates the account settings list and email notification types for the specified user.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Delete Users"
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
						"Users"
					],
					"operation": [
						"Users Delete Users"
					]
				}
			}
		},
		{
			"displayName": "Delete",
			"name": "delete",
			"description": "A list of groups to remove the user from.\nA comma-separated list of the following:\n\n- `Groups`\n- `PermissionSet`\n- `SigningGroupsEmail`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "delete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Delete Users"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of `userInfo` objects containing information about the users in the group.",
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
						"Users"
					],
					"operation": [
						"Users Delete Users"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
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
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Additional Info",
			"name": "additional_info",
			"description": "When **true,** the custom settings information is returned for each user in the account. If this parameter is omitted, the default behavior is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "additional_info",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Alternate Admins Only",
			"name": "alternate_admins_only",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternate_admins_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The maximum number of results to return.\n\nUse `start_position` to specify the number of results to skip.\n\nValid values: `1` to `100`\n",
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
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Domain Users Only",
			"name": "domain_users_only",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domain_users_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "Filters results based on the email address associated with the user that you want to return.\n\n**Note:** You can use either this parameter or the `email_substring` parameter, but not both. For older accounts, this parameter might return multiple users who are associated with a single email address. ",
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
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Email Substring",
			"name": "email_substring",
			"description": "Filters results based on a fragment of an email address. For example, you could enter `gmail` to return all users who have Gmail addresses.\n\n**Note:** You do not use a wildcard character with this parameter. You can use either this parameter or the `email` parameter, but not both. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "group_id",
			"description": "Filters results based on one or more group IDs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Include Usersettings For CSV",
			"name": "include_usersettings_for_csv",
			"description": "When **true,** the response includes the `userSettings` object data in CSV format.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_usersettings_for_csv",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Login Status",
			"name": "login_status",
			"description": "When **true,** the response includes the login status of each user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "login_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Not Group ID",
			"name": "not_group_id",
			"description": "Return user records excluding the specified group IDs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "not_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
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
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filters results by user account status.\nA comma-separated list of any of the following:\n\n* `ActivationRequired`\n* `ActivationSent`\n* `Active`\n* `Closed`\n* `Disabled`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "User Name Substring",
			"name": "user_name_substring",
			"description": "Filters results based on a full or partial user name.\n\n**Note:** When you enter a partial user name, you do not use a wildcard character.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name_substring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Get Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Post Users"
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
						"Users"
					],
					"operation": [
						"Users Post Users"
					]
				}
			}
		},
		{
			"displayName": "New Users",
			"name": "newUsers",
			"type": "json",
			"default": "[\n  {\n    \"connectConfigurations\": [\n      {\n        \"senderSearchableItems\": [\n          null\n        ]\n      }\n    ],\n    \"customSettings\": [\n      {\n        \"errorDetails\": {}\n      }\n    ],\n    \"errorDetails\": {},\n    \"forgottenPasswordInfo\": {},\n    \"groupList\": [\n      {\n        \"errorDetails\": {},\n        \"users\": [\n          {\n            \"errorDetails\": {}\n          }\n        ]\n      }\n    ],\n    \"homeAddress\": {},\n    \"userSettings\": {\n      \"accountManagementGranular\": {\n        \"canManageAccountSecuritySettingsMetadata\": {\n          \"options\": [\n            null\n          ]\n        },\n        \"canManageAccountSettingsMetadata\": {},\n        \"canManageAdminsMetadata\": {},\n        \"canManageConnectMetadata\": {},\n        \"canManageDocumentRetentionMetadata\": {},\n        \"canManageEnvelopeTransferMetadata\": {},\n        \"canManageGroupsButNotUsersMetadata\": {},\n        \"canManageJointAgreementsMetadata\": {},\n        \"canManageReportingMetadata\": {},\n        \"canManageSharingMetadata\": {},\n        \"canManageSigningGroupsMetadata\": {},\n        \"canManageStampsMetadata\": {},\n        \"canManageUsersMetadata\": {}\n      },\n      \"adminOnlyMetadata\": {},\n      \"allowEnvelopeTransferToMetadata\": {},\n      \"allowEsealRecipientsMetadata\": {},\n      \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n      \"allowRecipientLanguageSelectionMetadata\": {},\n      \"allowSendOnBehalfOfMetadata\": {},\n      \"allowSupplementalDocumentsMetadata\": {},\n      \"apiAccountWideAccessMetadata\": {},\n      \"apiCanExportACMetadata\": {},\n      \"bulkSendMetadata\": {},\n      \"canChargeAccountMetadata\": {},\n      \"canEditSharedAddressbookMetadata\": {},\n      \"canLockEnvelopesMetadata\": {},\n      \"canManageAccountMetadata\": {},\n      \"canManageDistributorMetadata\": {},\n      \"canManageTemplatesMetadata\": {},\n      \"canSendAPIRequestsMetadata\": {},\n      \"canSendEnvelopeMetadata\": {},\n      \"canSendEnvelopesViaSMSMetadata\": {},\n      \"canSignEnvelopeMetadata\": {},\n      \"canUseScratchpadMetadata\": {},\n      \"canUseSmartContractsMetadata\": {},\n      \"disableDocumentUploadMetadata\": {},\n      \"disableOtherActionsMetadata\": {},\n      \"enableDSProMetadata\": {},\n      \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n      \"enableSequentialSigningAPIMetadata\": {},\n      \"enableSequentialSigningUIMetadata\": {},\n      \"enableSignOnPaperOverrideMetadata\": {},\n      \"enableSignerAttachmentsMetadata\": {},\n      \"enableTransactionPointMetadata\": {},\n      \"enableVaultingMetadata\": {},\n      \"localeMetadata\": {},\n      \"localePolicy\": {\n        \"addressFormatMetadata\": {},\n        \"calendarTypeMetadata\": {},\n        \"cultureNameMetadata\": {},\n        \"currencyCodeMetadata\": {},\n        \"currencyNegativeFormatMetadata\": {},\n        \"currencyPositiveFormatMetadata\": {},\n        \"dateFormatMetadata\": {},\n        \"initialFormatMetadata\": {},\n        \"nameFormatMetadata\": {},\n        \"signDateFormatMetadata\": {},\n        \"signTimeFormatMetadata\": {},\n        \"timeFormatMetadata\": {},\n        \"timeZoneMetadata\": {}\n      },\n      \"manageClickwrapsModeMetadata\": {},\n      \"modifiedByMetadata\": {},\n      \"modifiedDateMetadata\": {},\n      \"modifiedPageMetadata\": {},\n      \"newSendUIMetadata\": {},\n      \"powerFormModeMetadata\": {},\n      \"recipientViewedNotificationMetadata\": {},\n      \"sealIdentifiers\": [\n        {}\n      ],\n      \"selfSignedRecipientEmailDocumentMetadata\": {},\n      \"senderEmailNotifications\": {},\n      \"signerEmailNotifications\": {},\n      \"supplementalDocumentsMustAcceptMetadata\": {},\n      \"supplementalDocumentsMustReadMetadata\": {},\n      \"supplementalDocumentsMustViewMetadata\": {},\n      \"templateActiveCreationMetadata\": {},\n      \"templateApplyNotifyMetadata\": {},\n      \"templateAutoMatchingMetadata\": {},\n      \"templateMatchingSensitivityMetadata\": {},\n      \"templatePageLevelMatchingMetadata\": {},\n      \"timezoneDSTMetadata\": {},\n      \"timezoneMaskMetadata\": {},\n      \"timezoneOffsetMetadata\": {},\n      \"timezoneSendingPrefMetadata\": {},\n      \"timezoneSigningPrefMetadata\": {},\n      \"transactionPointSiteNameURLMetadata\": {},\n      \"transactionPointUserNameMetadata\": {},\n      \"vaultingModeMetadata\": {},\n      \"webFormsMetadata\": {}\n    },\n    \"workAddress\": {}\n  }\n]",
			"description": "A list of one or more new users.",
			"routing": {
				"send": {
					"property": "newUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Post Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
					]
				}
			}
		},
		{
			"displayName": "Allow All Languages",
			"name": "allow_all_languages",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "allow_all_languages",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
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
						"Users"
					],
					"operation": [
						"Users Put Users"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"connectConfigurations\": [\n      {\n        \"senderSearchableItems\": [\n          null\n        ]\n      }\n    ],\n    \"customSettings\": [\n      {\n        \"errorDetails\": {}\n      }\n    ],\n    \"errorDetails\": {},\n    \"forgottenPasswordInfo\": {},\n    \"groupList\": [\n      {\n        \"errorDetails\": {},\n        \"users\": [\n          {\n            \"errorDetails\": {}\n          }\n        ]\n      }\n    ],\n    \"homeAddress\": {},\n    \"userSettings\": {\n      \"accountManagementGranular\": {\n        \"canManageAccountSecuritySettingsMetadata\": {\n          \"options\": [\n            null\n          ]\n        },\n        \"canManageAccountSettingsMetadata\": {},\n        \"canManageAdminsMetadata\": {},\n        \"canManageConnectMetadata\": {},\n        \"canManageDocumentRetentionMetadata\": {},\n        \"canManageEnvelopeTransferMetadata\": {},\n        \"canManageGroupsButNotUsersMetadata\": {},\n        \"canManageJointAgreementsMetadata\": {},\n        \"canManageReportingMetadata\": {},\n        \"canManageSharingMetadata\": {},\n        \"canManageSigningGroupsMetadata\": {},\n        \"canManageStampsMetadata\": {},\n        \"canManageUsersMetadata\": {}\n      },\n      \"adminOnlyMetadata\": {},\n      \"allowEnvelopeTransferToMetadata\": {},\n      \"allowEsealRecipientsMetadata\": {},\n      \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n      \"allowRecipientLanguageSelectionMetadata\": {},\n      \"allowSendOnBehalfOfMetadata\": {},\n      \"allowSupplementalDocumentsMetadata\": {},\n      \"apiAccountWideAccessMetadata\": {},\n      \"apiCanExportACMetadata\": {},\n      \"bulkSendMetadata\": {},\n      \"canChargeAccountMetadata\": {},\n      \"canEditSharedAddressbookMetadata\": {},\n      \"canLockEnvelopesMetadata\": {},\n      \"canManageAccountMetadata\": {},\n      \"canManageDistributorMetadata\": {},\n      \"canManageTemplatesMetadata\": {},\n      \"canSendAPIRequestsMetadata\": {},\n      \"canSendEnvelopeMetadata\": {},\n      \"canSendEnvelopesViaSMSMetadata\": {},\n      \"canSignEnvelopeMetadata\": {},\n      \"canUseScratchpadMetadata\": {},\n      \"canUseSmartContractsMetadata\": {},\n      \"disableDocumentUploadMetadata\": {},\n      \"disableOtherActionsMetadata\": {},\n      \"enableDSProMetadata\": {},\n      \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n      \"enableSequentialSigningAPIMetadata\": {},\n      \"enableSequentialSigningUIMetadata\": {},\n      \"enableSignOnPaperOverrideMetadata\": {},\n      \"enableSignerAttachmentsMetadata\": {},\n      \"enableTransactionPointMetadata\": {},\n      \"enableVaultingMetadata\": {},\n      \"localeMetadata\": {},\n      \"localePolicy\": {\n        \"addressFormatMetadata\": {},\n        \"calendarTypeMetadata\": {},\n        \"cultureNameMetadata\": {},\n        \"currencyCodeMetadata\": {},\n        \"currencyNegativeFormatMetadata\": {},\n        \"currencyPositiveFormatMetadata\": {},\n        \"dateFormatMetadata\": {},\n        \"initialFormatMetadata\": {},\n        \"nameFormatMetadata\": {},\n        \"signDateFormatMetadata\": {},\n        \"signTimeFormatMetadata\": {},\n        \"timeFormatMetadata\": {},\n        \"timeZoneMetadata\": {}\n      },\n      \"manageClickwrapsModeMetadata\": {},\n      \"modifiedByMetadata\": {},\n      \"modifiedDateMetadata\": {},\n      \"modifiedPageMetadata\": {},\n      \"newSendUIMetadata\": {},\n      \"powerFormModeMetadata\": {},\n      \"recipientViewedNotificationMetadata\": {},\n      \"sealIdentifiers\": [\n        {}\n      ],\n      \"selfSignedRecipientEmailDocumentMetadata\": {},\n      \"senderEmailNotifications\": {},\n      \"signerEmailNotifications\": {},\n      \"supplementalDocumentsMustAcceptMetadata\": {},\n      \"supplementalDocumentsMustReadMetadata\": {},\n      \"supplementalDocumentsMustViewMetadata\": {},\n      \"templateActiveCreationMetadata\": {},\n      \"templateApplyNotifyMetadata\": {},\n      \"templateAutoMatchingMetadata\": {},\n      \"templateMatchingSensitivityMetadata\": {},\n      \"templatePageLevelMatchingMetadata\": {},\n      \"timezoneDSTMetadata\": {},\n      \"timezoneMaskMetadata\": {},\n      \"timezoneOffsetMetadata\": {},\n      \"timezoneSendingPrefMetadata\": {},\n      \"timezoneSigningPrefMetadata\": {},\n      \"transactionPointSiteNameURLMetadata\": {},\n      \"transactionPointUserNameMetadata\": {},\n      \"vaultingModeMetadata\": {},\n      \"webFormsMetadata\": {}\n    },\n    \"workAddress\": {}\n  }\n]",
			"description": "User management information.",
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
						"Users"
					],
					"operation": [
						"Users Put Users"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Get User"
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
						"Users"
					],
					"operation": [
						"User Get User"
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
						"Users"
					],
					"operation": [
						"User Get User"
					]
				}
			}
		},
		{
			"displayName": "Additional Info",
			"name": "additional_info",
			"description": "Setting this parameter has no effect in this operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "additional_info",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Get User"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "Setting this parameter has no effect in this operation.",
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
						"Users"
					],
					"operation": [
						"User Get User"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Allow All Languages",
			"name": "allow_all_languages",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "allow_all_languages",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Activation Access Code",
			"name": "activationAccessCode",
			"type": "string",
			"default": "",
			"description": "Access code provided to the user to activate the account.",
			"routing": {
				"send": {
					"property": "activationAccessCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Company",
			"name": "company",
			"type": "string",
			"default": "",
			"description": "The name of the user's company.",
			"routing": {
				"send": {
					"property": "company",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Connect Configurations",
			"name": "connectConfigurations",
			"type": "json",
			"default": "[\n  {\n    \"senderSearchableItems\": [\n      null\n    ]\n  }\n]",
			"description": "Object representing the user's custom Connect configuration.",
			"routing": {
				"send": {
					"property": "connectConfigurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"type": "string",
			"default": "",
			"description": "The three-letter code for the user's country.",
			"routing": {
				"send": {
					"property": "countryCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Created Date Time",
			"name": "createdDateTime",
			"type": "string",
			"default": "",
			"description": "The UTC DateTime when the item was created.",
			"routing": {
				"send": {
					"property": "createdDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Custom Settings",
			"name": "customSettings",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "The name/value pair information for the user custom setting.",
			"routing": {
				"send": {
					"property": "customSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Default Account ID",
			"name": "defaultAccountId",
			"type": "string",
			"default": "",
			"description": "The default account ID associated with the user.",
			"routing": {
				"send": {
					"property": "defaultAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The user's email address.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Enable Connect For User",
			"name": "enableConnectForUser",
			"type": "string",
			"default": "",
			"description": "Boolean value that specifies whether the user is enabled for updates from DocuSign Connect.",
			"routing": {
				"send": {
					"property": "enableConnectForUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "",
			"description": "The user's first name. \nMaximum Length: 50 characters.",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Forgotten Password Info",
			"name": "forgottenPasswordInfo",
			"type": "json",
			"default": "{}",
			"description": "A complex element that has up to four Question/Answer pairs for forgotten password information.",
			"routing": {
				"send": {
					"property": "forgottenPasswordInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Group List",
			"name": "groupList",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {},\n    \"users\": [\n      {\n        \"errorDetails\": {}\n      }\n    ]\n  }\n]",
			"description": "A list of the group information for groups to add the user to.\nUse [UserGroups: listGroups](/docs/esign-rest-api/reference/usergroups/groups/list/) to get information about groups.\n\nWhen setting a user's group, only the `groupId` is required.\n",
			"routing": {
				"send": {
					"property": "groupList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Has Remote Notary",
			"name": "hasRemoteNotary",
			"type": "boolean",
			"default": true,
			"description": "",
			"routing": {
				"send": {
					"property": "hasRemoteNotary",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Home Address",
			"name": "homeAddress",
			"type": "json",
			"default": "{}",
			"description": "Contains address information.",
			"routing": {
				"send": {
					"property": "homeAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Initials Image Uri",
			"name": "initialsImageUri",
			"type": "string",
			"default": "",
			"description": "The URI for retrieving the image of the user's initials.",
			"routing": {
				"send": {
					"property": "initialsImageUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Is Admin",
			"name": "isAdmin",
			"type": "string",
			"default": "",
			"description": "Determines if the feature set is actively set as part of the plan.",
			"routing": {
				"send": {
					"property": "isAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Is Alternate Admin",
			"name": "isAlternateAdmin",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "isAlternateAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Is NAR Enabled",
			"name": "isNAREnabled",
			"type": "string",
			"default": "",
			"description": "When **true,** National Association of Realtors (NAR) signature logos are enabled for the user.",
			"routing": {
				"send": {
					"property": "isNAREnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Job Title",
			"name": "jobTitle",
			"type": "string",
			"default": "",
			"description": "The user's job title.",
			"routing": {
				"send": {
					"property": "jobTitle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Last Login",
			"name": "lastLogin",
			"type": "string",
			"default": "",
			"description": "The date and time when the user last logged in to the system.",
			"routing": {
				"send": {
					"property": "lastLogin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "",
			"description": "The user's last name. \nMaximum Length: 50 characters.",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Login Status",
			"name": "loginStatus",
			"type": "string",
			"default": "",
			"description": "Boolean value that indicates whether the user is currently logged in or not.",
			"routing": {
				"send": {
					"property": "loginStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Middle Name",
			"name": "middleName",
			"type": "string",
			"default": "",
			"description": "The user's middle name. \nLimit: 50 characters.",
			"routing": {
				"send": {
					"property": "middleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The user's encrypted password hash.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Password Expiration",
			"name": "passwordExpiration",
			"type": "string",
			"default": "",
			"description": "If password expiration is enabled, the date-time when the user's password expires.",
			"routing": {
				"send": {
					"property": "passwordExpiration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Send Activation Email",
			"name": "sendActivationEmail",
			"type": "string",
			"default": "",
			"description": "This field is no longer supported for most accounts. To create an eSignature user without sending an activation email, use the Admin API by following [these steps](/docs/admin-api/how-to/create-active-user/).",
			"routing": {
				"send": {
					"property": "sendActivationEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Send Activation On Invalid Login",
			"name": "sendActivationOnInvalidLogin",
			"type": "string",
			"default": "",
			"description": "When **true,** specifies that an additional activation email be sent if user's log on fails before the account is activated.",
			"routing": {
				"send": {
					"property": "sendActivationOnInvalidLogin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Signature Image Uri",
			"name": "signatureImageUri",
			"type": "string",
			"default": "",
			"description": "An endpoint URI that you can use to retrieve the user's signature image.",
			"routing": {
				"send": {
					"property": "signatureImageUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Subscribe",
			"name": "subscribe",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "subscribe",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Suffix Name",
			"name": "suffixName",
			"type": "string",
			"default": "",
			"description": "The suffix for the user's name, such as Jr, IV, PhD, etc.\n\nLimit: 50 characters. ",
			"routing": {
				"send": {
					"property": "suffixName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "A URI containing the user ID.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User Added To Account Date Time",
			"name": "userAddedToAccountDateTime",
			"type": "string",
			"default": "",
			"description": "The date and time that the user was added to the account.",
			"routing": {
				"send": {
					"property": "userAddedToAccountDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"description": "The ID of the user to access.\n\n**Note:** Users can only access their own information. A user, even one with Admin rights, cannot access another user's settings.",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The name of the user.",
			"routing": {
				"send": {
					"property": "userName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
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
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User Settings",
			"name": "userSettings",
			"type": "json",
			"default": "{\n  \"accountManagementGranular\": {\n    \"canManageAccountSecuritySettingsMetadata\": {\n      \"options\": [\n        null\n      ]\n    },\n    \"canManageAccountSettingsMetadata\": {},\n    \"canManageAdminsMetadata\": {},\n    \"canManageConnectMetadata\": {},\n    \"canManageDocumentRetentionMetadata\": {},\n    \"canManageEnvelopeTransferMetadata\": {},\n    \"canManageGroupsButNotUsersMetadata\": {},\n    \"canManageJointAgreementsMetadata\": {},\n    \"canManageReportingMetadata\": {},\n    \"canManageSharingMetadata\": {},\n    \"canManageSigningGroupsMetadata\": {},\n    \"canManageStampsMetadata\": {},\n    \"canManageUsersMetadata\": {}\n  },\n  \"adminOnlyMetadata\": {},\n  \"allowEnvelopeTransferToMetadata\": {},\n  \"allowEsealRecipientsMetadata\": {},\n  \"allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata\": {},\n  \"allowRecipientLanguageSelectionMetadata\": {},\n  \"allowSendOnBehalfOfMetadata\": {},\n  \"allowSupplementalDocumentsMetadata\": {},\n  \"apiAccountWideAccessMetadata\": {},\n  \"apiCanExportACMetadata\": {},\n  \"bulkSendMetadata\": {},\n  \"canChargeAccountMetadata\": {},\n  \"canEditSharedAddressbookMetadata\": {},\n  \"canLockEnvelopesMetadata\": {},\n  \"canManageAccountMetadata\": {},\n  \"canManageDistributorMetadata\": {},\n  \"canManageTemplatesMetadata\": {},\n  \"canSendAPIRequestsMetadata\": {},\n  \"canSendEnvelopeMetadata\": {},\n  \"canSendEnvelopesViaSMSMetadata\": {},\n  \"canSignEnvelopeMetadata\": {},\n  \"canUseScratchpadMetadata\": {},\n  \"canUseSmartContractsMetadata\": {},\n  \"disableDocumentUploadMetadata\": {},\n  \"disableOtherActionsMetadata\": {},\n  \"enableDSProMetadata\": {},\n  \"enableKeyTermsSuggestionsByDocumentTypeMetadata\": {},\n  \"enableSequentialSigningAPIMetadata\": {},\n  \"enableSequentialSigningUIMetadata\": {},\n  \"enableSignOnPaperOverrideMetadata\": {},\n  \"enableSignerAttachmentsMetadata\": {},\n  \"enableTransactionPointMetadata\": {},\n  \"enableVaultingMetadata\": {},\n  \"localeMetadata\": {},\n  \"localePolicy\": {\n    \"addressFormatMetadata\": {},\n    \"calendarTypeMetadata\": {},\n    \"cultureNameMetadata\": {},\n    \"currencyCodeMetadata\": {},\n    \"currencyNegativeFormatMetadata\": {},\n    \"currencyPositiveFormatMetadata\": {},\n    \"dateFormatMetadata\": {},\n    \"initialFormatMetadata\": {},\n    \"nameFormatMetadata\": {},\n    \"signDateFormatMetadata\": {},\n    \"signTimeFormatMetadata\": {},\n    \"timeFormatMetadata\": {},\n    \"timeZoneMetadata\": {}\n  },\n  \"manageClickwrapsModeMetadata\": {},\n  \"modifiedByMetadata\": {},\n  \"modifiedDateMetadata\": {},\n  \"modifiedPageMetadata\": {},\n  \"newSendUIMetadata\": {},\n  \"powerFormModeMetadata\": {},\n  \"recipientViewedNotificationMetadata\": {},\n  \"sealIdentifiers\": [\n    {}\n  ],\n  \"selfSignedRecipientEmailDocumentMetadata\": {},\n  \"senderEmailNotifications\": {},\n  \"signerEmailNotifications\": {},\n  \"supplementalDocumentsMustAcceptMetadata\": {},\n  \"supplementalDocumentsMustReadMetadata\": {},\n  \"supplementalDocumentsMustViewMetadata\": {},\n  \"templateActiveCreationMetadata\": {},\n  \"templateApplyNotifyMetadata\": {},\n  \"templateAutoMatchingMetadata\": {},\n  \"templateMatchingSensitivityMetadata\": {},\n  \"templatePageLevelMatchingMetadata\": {},\n  \"timezoneDSTMetadata\": {},\n  \"timezoneMaskMetadata\": {},\n  \"timezoneOffsetMetadata\": {},\n  \"timezoneSendingPrefMetadata\": {},\n  \"timezoneSigningPrefMetadata\": {},\n  \"transactionPointSiteNameURLMetadata\": {},\n  \"transactionPointUserNameMetadata\": {},\n  \"vaultingModeMetadata\": {},\n  \"webFormsMetadata\": {}\n}",
			"description": "Properties that configure the settings for a user. Some elements of this object have a `metadata` property, which includes the following:\n- `rights`: The calling users permissions to edit this setting (can be `editable` or `read_only`)\n- `uiHint`: Internally used to build UIs (can be `available` or `hidden`)\n- `options`: The values supported for this setting (not all settings have this element)",
			"routing": {
				"send": {
					"property": "userSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User Status",
			"name": "userStatus",
			"type": "string",
			"default": "",
			"description": "Status of the user's account. One of:\n\n- `ActivationRequired`\n- `ActivationSent`\n- `Active`\n- `Closed`\n- `Disabled`\n",
			"routing": {
				"send": {
					"property": "userStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "User Type",
			"name": "userType",
			"type": "string",
			"default": "",
			"description": "The type of user, for example `CompanyUser`.",
			"routing": {
				"send": {
					"property": "userType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "Work Address",
			"name": "workAddress",
			"type": "json",
			"default": "{}",
			"description": "Contains address information.",
			"routing": {
				"send": {
					"property": "workAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Put User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/profile/image",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Profile Image Delete User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Delete User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Delete User Profile Image"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/profile/image",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Profile Image Get User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Get User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Get User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Get User Profile Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/profile/image",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Profile Image Put User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Put User Profile Image"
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
						"Users"
					],
					"operation": [
						"User Profile Image Put User Profile Image"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Get User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Get User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Get User Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow All Languages",
			"name": "allow_all_languages",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "allow_all_languages",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Account Management Granular",
			"name": "accountManagementGranular",
			"type": "json",
			"default": "{\n  \"canManageAccountSecuritySettingsMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"canManageAccountSettingsMetadata\": {},\n  \"canManageAdminsMetadata\": {},\n  \"canManageConnectMetadata\": {},\n  \"canManageDocumentRetentionMetadata\": {},\n  \"canManageEnvelopeTransferMetadata\": {},\n  \"canManageGroupsButNotUsersMetadata\": {},\n  \"canManageJointAgreementsMetadata\": {},\n  \"canManageReportingMetadata\": {},\n  \"canManageSharingMetadata\": {},\n  \"canManageSigningGroupsMetadata\": {},\n  \"canManageStampsMetadata\": {},\n  \"canManageUsersMetadata\": {}\n}",
			"description": "Describes which account management capabilities a user has.",
			"routing": {
				"send": {
					"property": "accountManagementGranular",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Admin Only",
			"name": "adminOnly",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "adminOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Admin Only Metadata",
			"name": "adminOnlyMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "adminOnlyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Auto Tagging",
			"name": "allowAutoTagging",
			"type": "string",
			"default": "",
			"description": "When **true,** the API returns suggested tabs for documents for this user.",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Transfer To",
			"name": "allowEnvelopeTransferTo",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can participate in envelope transfers on the account.",
			"routing": {
				"send": {
					"property": "allowEnvelopeTransferTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Envelope Transfer To Metadata",
			"name": "allowEnvelopeTransferToMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEnvelopeTransferToMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Eseal Recipients",
			"name": "allowEsealRecipients",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can create [electronic seal recipients][eseal].\n\n[eseal]: /docs/esign-rest-api/reference/envelopes/enveloperecipients/#seal-recipient",
			"routing": {
				"send": {
					"property": "allowEsealRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Eseal Recipients Metadata",
			"name": "allowEsealRecipientsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowEsealRecipientsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Power Forms Admin To Access All Power Form Envelope",
			"name": "allowPowerFormsAdminToAccessAllPowerFormEnvelope",
			"type": "string",
			"default": "",
			"description": "When **true** and this user is an administrator, they can view all of the envelopes generated from PowerForms. The default value is **false.**",
			"routing": {
				"send": {
					"property": "allowPowerFormsAdminToAccessAllPowerFormEnvelope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Power Forms Admin To Access All Power Form Envelope Metadata",
			"name": "allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Recipient Language Selection",
			"name": "allowRecipientLanguageSelection",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can set the language used in the standard email format for a recipient when creating an envelope.",
			"routing": {
				"send": {
					"property": "allowRecipientLanguageSelection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Recipient Language Selection Metadata",
			"name": "allowRecipientLanguageSelectionMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowRecipientLanguageSelectionMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send On Behalf Of",
			"name": "allowSendOnBehalfOf",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can send envelopes \"on behalf of\" other users through the API.",
			"routing": {
				"send": {
					"property": "allowSendOnBehalfOf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Allow Send On Behalf Of Metadata",
			"name": "allowSendOnBehalfOfMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "allowSendOnBehalfOfMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "API Account Wide Access",
			"name": "apiAccountWideAccess",
			"type": "string",
			"default": "",
			"description": "When **true,** indicates that this user can send envelope-specific API requests on the account.",
			"routing": {
				"send": {
					"property": "apiAccountWideAccess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "API Account Wide Access Metadata",
			"name": "apiAccountWideAccessMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "apiAccountWideAccessMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "API Can Export AC",
			"name": "apiCanExportAC",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can export authoritative copy for the account.",
			"routing": {
				"send": {
					"property": "apiCanExportAC",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "API Can Export AC Metadata",
			"name": "apiCanExportACMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "apiCanExportACMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Charge Account",
			"name": "canChargeAccount",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "canChargeAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Charge Account Metadata",
			"name": "canChargeAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canChargeAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Edit Shared Addressbook",
			"name": "canEditSharedAddressbook",
			"type": "string",
			"default": "",
			"description": "When true, this user can edit the shared address book for the account.",
			"routing": {
				"send": {
					"property": "canEditSharedAddressbook",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Edit Shared Addressbook Metadata",
			"name": "canEditSharedAddressbookMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canEditSharedAddressbookMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Lock Envelopes",
			"name": "canLockEnvelopes",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "canLockEnvelopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Lock Envelopes Metadata",
			"name": "canLockEnvelopesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canLockEnvelopesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Account",
			"name": "canManageAccount",
			"type": "string",
			"default": "",
			"description": "When **true,** this user is an administrator for the account.",
			"routing": {
				"send": {
					"property": "canManageAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Account Metadata",
			"name": "canManageAccountMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canManageAccountMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Distributor",
			"name": "canManageDistributor",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "canManageDistributor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Distributor Metadata",
			"name": "canManageDistributorMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canManageDistributorMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Templates",
			"name": "canManageTemplates",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can manage templates for the account.",
			"routing": {
				"send": {
					"property": "canManageTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Manage Templates Metadata",
			"name": "canManageTemplatesMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canManageTemplatesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send API Requests",
			"name": "canSendAPIRequests",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can send API requests on the account.",
			"routing": {
				"send": {
					"property": "canSendAPIRequests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send API Requests Metadata",
			"name": "canSendAPIRequestsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSendAPIRequestsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send Envelope",
			"name": "canSendEnvelope",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can send envelopes on the account.",
			"routing": {
				"send": {
					"property": "canSendEnvelope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send Envelope Metadata",
			"name": "canSendEnvelopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSendEnvelopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send Envelopes Via SMS",
			"name": "canSendEnvelopesViaSMS",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "canSendEnvelopesViaSMS",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Send Envelopes Via SMS Metadata",
			"name": "canSendEnvelopesViaSMSMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSendEnvelopesViaSMSMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Sign Envelope",
			"name": "canSignEnvelope",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can sign envelopes.",
			"routing": {
				"send": {
					"property": "canSignEnvelope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Sign Envelope Metadata",
			"name": "canSignEnvelopeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canSignEnvelopeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Scratchpad",
			"name": "canUseScratchpad",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can use a scratchpad to edit information.",
			"routing": {
				"send": {
					"property": "canUseScratchpad",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Scratchpad Metadata",
			"name": "canUseScratchpadMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canUseScratchpadMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Smart Contracts",
			"name": "canUseSmartContracts",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "canUseSmartContracts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Can Use Smart Contracts Metadata",
			"name": "canUseSmartContractsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "canUseSmartContractsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Document Upload",
			"name": "disableDocumentUpload",
			"type": "string",
			"default": "",
			"description": "When **true,** this user is prohibited from uploading documents during sending.",
			"routing": {
				"send": {
					"property": "disableDocumentUpload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Document Upload Metadata",
			"name": "disableDocumentUploadMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableDocumentUploadMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Other Actions",
			"name": "disableOtherActions",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can access the **Other Actions** menu.",
			"routing": {
				"send": {
					"property": "disableOtherActions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Disable Other Actions Metadata",
			"name": "disableOtherActionsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "disableOtherActionsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Enable Signer Attachments",
			"name": "enableSignerAttachments",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can use the signing attachments feature.",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Express Send Only",
			"name": "expressSendOnly",
			"type": "string",
			"default": "",
			"description": "When **false,** this user can apply tabs to documents during the sending experience.",
			"routing": {
				"send": {
					"property": "expressSendOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"type": "string",
			"default": "",
			"description": "The user's locale code. Valid values are:\n- `zh_CN`\n- `zh_TW`\n- `nl`\n- `en`\n- `fr`\n- `de`\n- `it`\n- `ja`\n- `ko`\n- `pt`\n- `pt_BR`\n- `ru`\n- `es`",
			"routing": {
				"send": {
					"property": "locale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Locale Metadata",
			"name": "localeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "localeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Locale Policy",
			"name": "localePolicy",
			"type": "json",
			"default": "{\n  \"addressFormatMetadata\": {\n    \"options\": [\n      null\n    ]\n  },\n  \"calendarTypeMetadata\": {},\n  \"cultureNameMetadata\": {},\n  \"currencyCodeMetadata\": {},\n  \"currencyNegativeFormatMetadata\": {},\n  \"currencyPositiveFormatMetadata\": {},\n  \"dateFormatMetadata\": {},\n  \"initialFormatMetadata\": {},\n  \"nameFormatMetadata\": {},\n  \"signDateFormatMetadata\": {},\n  \"signTimeFormatMetadata\": {},\n  \"timeFormatMetadata\": {},\n  \"timeZoneMetadata\": {}\n}",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Manage Clickwraps Mode",
			"name": "manageClickwrapsMode",
			"type": "string",
			"default": "",
			"description": "When **true,** this user can create and manage [Clickwraps](/docs/click-api/).",
			"routing": {
				"send": {
					"property": "manageClickwrapsMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Manage Clickwraps Mode Metadata",
			"name": "manageClickwrapsModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "manageClickwrapsModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified By",
			"name": "modifiedBy",
			"type": "string",
			"default": "",
			"description": "The user ID (GUID) of the user who last modified this user record. This property is read-only.",
			"routing": {
				"send": {
					"property": "modifiedBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified By Metadata",
			"name": "modifiedByMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "modifiedByMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified Date",
			"name": "modifiedDate",
			"type": "string",
			"default": "",
			"description": "The date on which this user record was last modified.",
			"routing": {
				"send": {
					"property": "modifiedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified Date Metadata",
			"name": "modifiedDateMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "modifiedDateMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified Page",
			"name": "modifiedPage",
			"type": "string",
			"default": "",
			"description": "Note referencing the page that modified this user record.",
			"routing": {
				"send": {
					"property": "modifiedPage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Modified Page Metadata",
			"name": "modifiedPageMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "modifiedPageMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "New Send UI",
			"name": "newSendUI",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "newSendUI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "New Send UI Metadata",
			"name": "newSendUIMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "newSendUIMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Power Form Mode",
			"name": "powerFormMode",
			"type": "string",
			"default": "",
			"description": "Indicates the Power Form mode setting for the user:\n- `none`\n- `admin`\n- `user`",
			"routing": {
				"send": {
					"property": "powerFormMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Power Form Mode Metadata",
			"name": "powerFormModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "powerFormModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipient Viewed Notification",
			"name": "recipientViewedNotification",
			"type": "string",
			"default": "",
			"description": "When **true,** this user receives notifications when envelopes are viewed.",
			"routing": {
				"send": {
					"property": "recipientViewedNotification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Recipient Viewed Notification Metadata",
			"name": "recipientViewedNotificationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "recipientViewedNotificationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Seal Identifiers",
			"name": "sealIdentifiers",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Information about the seals associated with this user.",
			"routing": {
				"send": {
					"property": "sealIdentifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Sender Email Notifications",
			"name": "senderEmailNotifications",
			"type": "json",
			"default": "{}",
			"description": "Contains the settings for the email notifications that senders receive about the envelopes that they send.",
			"routing": {
				"send": {
					"property": "senderEmailNotifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Signer Email Notifications",
			"name": "signerEmailNotifications",
			"type": "json",
			"default": "{}",
			"description": "An array of email notifications that specifies the email the user receives when they are a recipient. When the specific email notification is set to true, the user receives those types of email notifications from DocuSign. The user inherits the default account email notification settings when the user is created.\n",
			"routing": {
				"send": {
					"property": "signerEmailNotifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Document Include In Download",
			"name": "supplementalDocumentIncludeInDownload",
			"type": "string",
			"default": "",
			"description": "When **true,** this user gets supplemental documents when downloading documents.",
			"routing": {
				"send": {
					"property": "supplementalDocumentIncludeInDownload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Accept",
			"name": "supplementalDocumentsMustAccept",
			"type": "string",
			"default": "",
			"description": "When **true,** this user must accept supplemental documents.",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must Read",
			"name": "supplementalDocumentsMustRead",
			"type": "string",
			"default": "",
			"description": "When **true,** this user must both view and accept supplemental documents.",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Supplemental Documents Must View",
			"name": "supplementalDocumentsMustView",
			"type": "string",
			"default": "",
			"description": "When **true,** this user must view supplemental documents.",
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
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
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Active Creation",
			"name": "templateActiveCreation",
			"type": "string",
			"default": "",
			"description": "When **true,** a new template is created each time the user sends an envelope.",
			"routing": {
				"send": {
					"property": "templateActiveCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Active Creation Metadata",
			"name": "templateActiveCreationMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "templateActiveCreationMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Apply Notify",
			"name": "templateApplyNotify",
			"type": "string",
			"default": "",
			"description": "When **true,** the system notifies this user before applying a matching template.",
			"routing": {
				"send": {
					"property": "templateApplyNotify",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Apply Notify Metadata",
			"name": "templateApplyNotifyMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "templateApplyNotifyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Auto Matching",
			"name": "templateAutoMatching",
			"type": "string",
			"default": "",
			"description": "When **true,** the system automatically applies a matching template to a document if only one template matches. If there are multiple matches, it displays a list of matches to select from.",
			"routing": {
				"send": {
					"property": "templateAutoMatching",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Auto Matching Metadata",
			"name": "templateAutoMatchingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "templateAutoMatchingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Matching Sensitivity",
			"name": "templateMatchingSensitivity",
			"type": "string",
			"default": "",
			"description": "Percentage used when matching templates.",
			"routing": {
				"send": {
					"property": "templateMatchingSensitivity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Matching Sensitivity Metadata",
			"name": "templateMatchingSensitivityMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "templateMatchingSensitivityMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Page Level Matching",
			"name": "templatePageLevelMatching",
			"type": "string",
			"default": "",
			"description": "When **true,** users see template matching functionality.",
			"routing": {
				"send": {
					"property": "templatePageLevelMatching",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Page Level Matching Metadata",
			"name": "templatePageLevelMatchingMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "templatePageLevelMatchingMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone DST",
			"name": "timezoneDST",
			"type": "string",
			"default": "",
			"description": "When true, daylight savings time is in effect for this user's time zone.",
			"routing": {
				"send": {
					"property": "timezoneDST",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone DST Metadata",
			"name": "timezoneDSTMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneDSTMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Mask",
			"name": "timezoneMask",
			"type": "string",
			"default": "",
			"description": "The custom DateTime format setting for this user.",
			"routing": {
				"send": {
					"property": "timezoneMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Mask Metadata",
			"name": "timezoneMaskMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneMaskMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset",
			"name": "timezoneOffset",
			"type": "string",
			"default": "",
			"description": "The timezone offset for the user. Valid values:\n- `tz_01_afghanistan`\n- `tz_02_alaskan`\n- `tz_03_arab`\n- `tz_04_arabian`\n- `tz_05_arabic`\n- `tz_06_argentina`\n- `tz_07_atlantic`\n- `tz_08_aus_central`\n- `tz_09_aus_eastern`\n- `tz_10_azerbaijan`\n- `tz_11_azores`\n- `tz_12_bangladesh`\n- `tz_13_canada_central`\n- `tz_14_cape_verde`\n- `tz_15_caucasus`\n- `tz_16_central_australia`\n- `tz_17_central_america`\n- `tz_18_central_asia`\n- `tz_19_central_brazilian`\n- `tz_20_central_europe`\n- `tz_21_central_european`\n- `tz_22_central_pacific`\n- `tz_23_central`\n- `tz_24_central_mexico`\n- `tz_25_china`\n- `tz_26_dateline`\n- `tz_27_east_africa`\n- `tz_28_east_australia`\n- `tz_29_east_europe`\n- `tz_30_east_south_america`\n- `tz_31_eastern`\n- `tz_32_egypt`\n- `tz_33_ekaterinburg`\n- `tz_34_fiji`\n- `tz_35_fli`\n- `tz_36_georgian`\n- `tz_37_gmt`\n- `tz_38_greenland`\n- `tz_39_greenwich`\n- `tz_40_gtb`\n- `tz_41_hawaiian`\n- `tz_42_india`\n- `tz_43_iran`\n- `tz_44_israel`\n- `tz_45_jordan`\n- `tz_46_kaliningrad`\n- `tz_47_kamchatka`\n- `tz_48_korea`\n- `tz_49_magadan`\n- `tz_50_mauritius`\n- `tz_51_mid_atlantic`\n- `tz_52_middle_east`\n- `tz_53_montevideo`\n- `tz_54_morocco`\n- `tz_55_mountain`\n- `tz_56_mountain_mexico`\n- `tz_57_myanmar`\n- `tz_58_north_central_asia`\n- `tz_59_namibia`\n- `tz_60_nepal`\n- `tz_61_new_zealand`\n- `tz_62_new_foundland`\n- `tz_63_north_asia_east`\n- `tz_64_north_asia`\n- `tz_65_pacific_sa`\n- `tz_66_pacific`\n- `tz_67_pacific_mexico`\n- `tz_68_pakistan`\n- `tz_69_paraguay`\n- `tz_70_romance`\n- `tz_71_russian`\n- `tz_72_sa_eastern`\n- `tz_73_sa_pacific`\n- `tz_74_sa_western`\n- `tz_75_samoa`\n- `tz_76_se_asia`\n- `tz_77_singapore`\n- `tz_78_south_africa`\n- `tz_79_sriLanka`\n- `tz_80_syria`\n- `tz_81_taipei`\n- `tz_82_tasmania`\n- `tz_83_tokyo`\n- `tz_84_tonga`\n- `tz_85_turkey`\n- `tz_86_ulaanbaatar`\n- `tz_87_us_eastern`\n- `tz_88_us_mountain`\n- `tz_89_venezuela`\n- `tz_90_vladivostok`\n- `tz_91_west_australia`\n- `tz_92_west_central_africa`\n- `tz_93_west_europe`\n- `tz_94_west_asia`\n- `tz_95_west_pacific`\n- `tz_96_yakutsk`",
			"routing": {
				"send": {
					"property": "timezoneOffset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Offset Metadata",
			"name": "timezoneOffsetMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneOffsetMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Sending Pref",
			"name": "timezoneSendingPref",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "timezoneSendingPref",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Sending Pref Metadata",
			"name": "timezoneSendingPrefMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneSendingPrefMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Signing Pref",
			"name": "timezoneSigningPref",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "timezoneSigningPref",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Timezone Signing Pref Metadata",
			"name": "timezoneSigningPrefMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "timezoneSigningPrefMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Transaction Point Site Name URL",
			"name": "transactionPointSiteNameURL",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "transactionPointSiteNameURL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Transaction Point Site Name URL Metadata",
			"name": "transactionPointSiteNameURLMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "transactionPointSiteNameURLMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Transaction Point User Name",
			"name": "transactionPointUserName",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "transactionPointUserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Transaction Point User Name Metadata",
			"name": "transactionPointUserNameMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "transactionPointUserNameMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Vaulting Mode",
			"name": "vaultingMode",
			"type": "string",
			"default": "",
			"description": "Indicates the specified Vaulting mode:\n- `none`\n- `estored`\n- `electronic_original`",
			"routing": {
				"send": {
					"property": "vaultingMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Vaulting Mode Metadata",
			"name": "vaultingModeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "vaultingModeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Web Forms",
			"name": "webForms",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "webForms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
		{
			"displayName": "Web Forms Metadata",
			"name": "webFormsMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "Metadata that indicates whether a property is editable and describes setting-specific options.",
			"routing": {
				"send": {
					"property": "webFormsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"User Settings Put User Settings"
					]
				}
			}
		},
];
