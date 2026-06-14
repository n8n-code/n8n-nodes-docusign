import type { INodeProperties } from 'n8n-workflow';

export const accountConsumerDisclosuresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					]
				}
			},
			"options": [
				{
					"name": "Consumer Disclosure Get Consumer Disclosure",
					"value": "Consumer Disclosure Get Consumer Disclosure",
					"action": "Gets the default Electronic Record and Signature Disclosure for an account.",
					"description": "Retrieves the default, HTML-formatted Electronic Record and Signature Disclosure (ERSD) associated with the account. \n\nThis is the default ERSD disclosure that DocuSign provides for the convenience of U.S.-based customers only. This default disclosure is only valid for transactions between U.S.-based parties.\n\nTo set the language of the disclosure that you want to retrieve, use the optional `langCode` query parameter.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/consumer_disclosure"
						}
					}
				},
				{
					"name": "Consumer Disclosure Get Consumer Disclosure Lang Code",
					"value": "Consumer Disclosure Get Consumer Disclosure Lang Code",
					"action": "Gets the Electronic Record and Signature Disclosure for an account.",
					"description": "Retrieves the HTML-formatted Electronic Record and Signature Disclosure (ERSD) associated with the account. \n\nTo set the language of the disclosure that you want to retrieve, use the optional `langCode` query parameter.\n\n**Note:** The text of the default disclosure is always in English, but if you are using a custom disclosure and have created versions of it in different signer languages, you can use the `langCode` parameter to specify the signer language version that you want to retrieve.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/consumer_disclosure/{{$parameter[\"langCode\"]}}"
						}
					}
				},
				{
					"name": "Consumer Disclosure Put Consumer Disclosure",
					"value": "Consumer Disclosure Put Consumer Disclosure",
					"action": "Updates the Electronic Record and Signature Disclosure for an account.",
					"description": "Account administrators can use this method to perform the following tasks:\n\n- Customize values in the default disclosure.\n- Switch to a custom disclosure that uses your own text and HTML formatting.\n- Change values in your existing consumer disclosure. \n\nTo specify the signer language version of the disclosure that you are updating, use the optional `langCode` query parameter.\n\n**Note:** Only account administrators can use this method. Each time you change the disclosure content, all unsigned recipients of outstanding documents will be required to accept a new version. \n\n## Updating the default disclosure\n\nWhen you update the default disclosure, you can edit all properties except for the following ones:\n\n- `accountEsignId`: This property is read-only.\n- `custom`: The default value is **false.** Editing this property causes the default disclosure to switch to a custom disclosure.\n- `esignAgreement`: This property is read-only.\n- `esignText`: You cannot edit this property when `custom` is set to **false.** The API returns a 200 OK HTTP response, but does not update the `esignText`.\n- Metadata properties: These properties are read-only.\n\n**Note:** The text of the default disclosure is always in English.\n\n## Switching to a custom disclosure\n\nTo switch to a custom disclosure, set the `custom` property to **true** and customize the value for the `eSignText` property. \n\nYou can also edit all of the other properties except for the following ones:\n\n- `accountEsignId`: This property is read-only.\n- `esignAgreement`: This property is read-only.\n- Metadata properties: These properties are read-only.\n\n**Note:** When you use a custom disclosure, you can create versions of it in different signer languages and se the `langCode` parameter to specify the signer language version that you are updating.\n\n**Important:**  When you switch from a default to a custom disclosure, note the following information:\n\n- You will not be able to return to using the default disclosure.\n- Only the disclosure for the currently selected signer language is saved. DocuSign will not automatically translate your custom disclosure. You must create a disclosure for each language that your signers use.\n\n## Updating a custom disclosure\n\nWhen you update a custom disclosure, you can update all of the properties except for the following ones:\n\n- `accountEsignId`: This property is read-only. \n- `esignAgreement`: This property is read-only.\n- Metadata properties: These properties are read-only.\n\n**Important:** Only the disclosure for the currently selected signer language is saved. DocuSign will not automatically translate your custom disclosure. You must create a disclosure for each language that your signers use.\n\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/consumer_disclosure/{{$parameter[\"langCode\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/consumer_disclosure",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Lang Code",
			"name": "langCode",
			"description": "The code for the signer language version of the disclosure that you want to retrieve. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`)\n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "langCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/consumer_disclosure/{langCode}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure Lang Code"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure Lang Code"
					]
				}
			}
		},
		{
			"displayName": "Lang Code",
			"name": "langCode",
			"required": true,
			"description": "The code for the signer language version of the disclosure that you want to retrieve. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`)\n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Get Consumer Disclosure Lang Code"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/consumer_disclosure/{langCode}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Lang Code",
			"name": "langCode",
			"required": true,
			"description": "The code for the signer language version of the disclosure that you want to update. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`)\n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Include Metadata",
			"name": "include_metadata",
			"description": "(Optional) When true, the response includes metadata indicating which properties are editable.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_metadata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Account Esign ID",
			"name": "accountEsignId",
			"type": "string",
			"default": "",
			"description": "The GUID of the account associated with the consumer disclosure.",
			"routing": {
				"send": {
					"property": "accountEsignId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Change Email",
			"name": "changeEmail",
			"type": "string",
			"default": "",
			"description": "If the customer needs to change their email address, this is the email address to which they should the change request.\n\nMaximum length: 100 characters.",
			"routing": {
				"send": {
					"property": "changeEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Change Email Other",
			"name": "changeEmailOther",
			"type": "string",
			"default": "",
			"description": "Other information about the requirements for the user to change their email address.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We do not require any other information from you to change your email address.`",
			"routing": {
				"send": {
					"property": "changeEmailOther",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Company Name",
			"name": "companyName",
			"type": "string",
			"default": "",
			"description": "Specifies the company name used in the disclosure. The default value is the account name.\n\nHowever, if your account uses signing brands that specify a company name, you can substitute the brand's company name by setting the `useBrand` property to **true.** Whenever an envelope is sent from the account that uses a signing brand with a specified `companyName`, that value is used in email notifications and in the signing experience.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. You must also set the value of the `useBrand` property to **true.**",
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Company Phone",
			"name": "companyPhone",
			"type": "string",
			"default": "",
			"description": "The phone number of the company associated with the consumer disclosure, as a free-formatted string.",
			"routing": {
				"send": {
					"property": "companyPhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Copy Cost Per Page",
			"name": "copyCostPerPage",
			"type": "string",
			"default": "",
			"description": "The cost per page if the customer requests paper copies.\n\nExample: \n\n`0.0000`",
			"routing": {
				"send": {
					"property": "copyCostPerPage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Copy Fee Collection Method",
			"name": "copyFeeCollectionMethod",
			"type": "string",
			"default": "",
			"description": "Specifies the fee collection method for cases in which the customer requires paper copies of the document.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We will bill you for any fees at that time, if any.`",
			"routing": {
				"send": {
					"property": "copyFeeCollectionMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Copy Request Email",
			"name": "copyRequestEmail",
			"type": "string",
			"default": "",
			"description": "The email address to which the customer should send a request for copies of a document.\n\nMaximum length: 100 characters.",
			"routing": {
				"send": {
					"property": "copyRequestEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Custom",
			"name": "custom",
			"type": "string",
			"default": "",
			"description": "When **true,** indicates that the consumer disclosure is a custom disclosure. The default is **false.**",
			"routing": {
				"send": {
					"property": "custom",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Enable Esign",
			"name": "enableEsign",
			"type": "string",
			"default": "",
			"description": "When **true** (default), indicates that eSign is enabled.",
			"routing": {
				"send": {
					"property": "enableEsign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Esign Agreement",
			"name": "esignAgreement",
			"type": "string",
			"default": "",
			"description": "The final, assembled text of the Electronic Record and Signature Disclosure that includes the appropriate `companyName` and other specifics. It also includes the HTML tags used for formatting.",
			"routing": {
				"send": {
					"property": "esignAgreement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Esign Text",
			"name": "esignText",
			"type": "string",
			"default": "",
			"description": "The template for the Electronic Record and Signature Disclosure, which contains placeholders for information such as the `companyName`. It also includes the HTML tags used for formatting.\n\n**Note:** If you are switching to or updating a custom disclosure, you can edit both the text and the HTML formatting.",
			"routing": {
				"send": {
					"property": "esignText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "The code for the language version of the disclosure. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`) \n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Must Agree To Esign",
			"name": "mustAgreeToEsign",
			"type": "string",
			"default": "",
			"description": "When **true,** the  recipient must agree to the consumer disclosure. The value of this property is read-only. It is calculated based on the account setting `consumerDisclosureFrequency` and the user's actions.",
			"routing": {
				"send": {
					"property": "mustAgreeToEsign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "PDF ID",
			"name": "pdfId",
			"type": "string",
			"default": "",
			"description": "**Deprecated.** \n\nThe `pdfId` property in the consumer_disclosure PUT request is deprecated. For security reasons going forward, any value provided in the request packet must be ignored. ",
			"routing": {
				"send": {
					"property": "pdfId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Use Brand",
			"name": "useBrand",
			"type": "string",
			"default": "",
			"description": "When **true,** specifies that the company name in the signing brand is used for the disclosure. Whenever an envelope is sent from the account that uses a signing brand with a specified company name, that value is used in email notifications and in the signing experience.  \n\nWhen **false** (default), or if the signing brand does not specify a company name, the account name is used instead.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. ",
			"routing": {
				"send": {
					"property": "useBrand",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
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
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Address Line 1",
			"name": "withdrawAddressLine1",
			"type": "string",
			"default": "",
			"description": "Contains the first address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ",
			"routing": {
				"send": {
					"property": "withdrawAddressLine1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Address Line 2",
			"name": "withdrawAddressLine2",
			"type": "string",
			"default": "",
			"description": "Contains the second address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ",
			"routing": {
				"send": {
					"property": "withdrawAddressLine2",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw By Email",
			"name": "withdrawByEmail",
			"type": "string",
			"default": "",
			"description": "When **true** (default), indicates that the customer can withdraw consent by email.",
			"routing": {
				"send": {
					"property": "withdrawByEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw By Mail",
			"name": "withdrawByMail",
			"type": "string",
			"default": "",
			"description": "When **true,** indicates that the customer can withdraw consent by postal mail. The default is **false.**",
			"routing": {
				"send": {
					"property": "withdrawByMail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw By Phone",
			"name": "withdrawByPhone",
			"type": "string",
			"default": "",
			"description": "When **true,** indicates that the customer can withdraw consent by phone. The default is **false.**",
			"routing": {
				"send": {
					"property": "withdrawByPhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw City",
			"name": "withdrawCity",
			"type": "string",
			"default": "",
			"description": "Contains the city of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 50 characters. ",
			"routing": {
				"send": {
					"property": "withdrawCity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Consequences",
			"name": "withdrawConsequences",
			"type": "string",
			"default": "",
			"description": "Text indicating the consequences of withdrawing consent.\n\nMaximum length: 255 characters.",
			"routing": {
				"send": {
					"property": "withdrawConsequences",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Email",
			"name": "withdrawEmail",
			"type": "string",
			"default": "",
			"description": "Contains the email address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ",
			"routing": {
				"send": {
					"property": "withdrawEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Other",
			"name": "withdrawOther",
			"type": "string",
			"default": "",
			"description": "Contains any other information needed to withdraw consent.\n\nMaximum length: 255 characters.\n\nExample:\n\n`We do not need any other information from you to withdraw consent.`",
			"routing": {
				"send": {
					"property": "withdrawOther",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Phone",
			"name": "withdrawPhone",
			"type": "string",
			"default": "",
			"description": "Contains the phone number that a customer can call to register consent withdrawal notification as a free-formatted string.\n\nMaximum length: 20 characters. ",
			"routing": {
				"send": {
					"property": "withdrawPhone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw Postal Code",
			"name": "withdrawPostalCode",
			"type": "string",
			"default": "",
			"description": "Contains the postal code of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 20 characters. ",
			"routing": {
				"send": {
					"property": "withdrawPostalCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
		{
			"displayName": "Withdraw State",
			"name": "withdrawState",
			"type": "string",
			"default": "",
			"description": "Contains the state of the postal address to which a customer can send a consent withdrawal notification.\n\nExample: `PA`",
			"routing": {
				"send": {
					"property": "withdrawState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Consumer Disclosures"
					],
					"operation": [
						"Consumer Disclosure Put Consumer Disclosure"
					]
				}
			}
		},
];
