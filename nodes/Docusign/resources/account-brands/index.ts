import type { INodeProperties } from 'n8n-workflow';

export const accountBrandsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					]
				}
			},
			"options": [
				{
					"name": "Brands Delete Brands",
					"value": "Brands Delete Brands",
					"action": "Deletes one or more brand profiles.",
					"description": "This method deletes one or more brand profiles from an account, based on the brand IDs that you include in the `brandsRequest`.\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands"
						}
					}
				},
				{
					"name": "Brands Get Brands",
					"value": "Brands Get Brands",
					"action": "Gets a list of brands.",
					"description": "This method returns details about all of the brands associated with an account,\nincluding the default brand profiles.\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands"
						}
					}
				},
				{
					"name": "Brands Post Brands",
					"value": "Brands Post Brands",
					"action": "Creates one or more brand profiles for an account.",
					"description": "This method creates one or more brand profile files for an account.\n\nTo specify logos for the brand,\nuse the\n[AccountBrands: updateLogo](/docs/esign-rest-api/reference/accounts/accountbrands/updatelogo/)\nmethod\nafter you create the brand.\n\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands"
						}
					}
				},
				{
					"name": "Brand Delete Brand",
					"value": "Brand Delete Brand",
					"action": "Deletes a brand.",
					"description": "This method deletes a brand from an account.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}"
						}
					}
				},
				{
					"name": "Brand Get Brand",
					"value": "Brand Get Brand",
					"action": "Gets information about a brand.",
					"description": "This method returns details about an account brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}"
						}
					}
				},
				{
					"name": "Brand Put Brand",
					"value": "Brand Put Brand",
					"action": "Updates an existing brand.",
					"description": "This method updates an account brand. \n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}"
						}
					}
				},
				{
					"name": "Brand Export Get Brand Export File",
					"value": "Brand Export Get Brand Export File",
					"action": "Exports a brand.",
					"description": "This method exports information about a brand to an XML file.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/file"
						}
					}
				},
				{
					"name": "Brand Logo Delete Brand Logo",
					"value": "Brand Logo Delete Brand Logo",
					"action": "Deletes a brand logo.",
					"description": "This method deletes a single logo from an account brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/logos/{{$parameter[\"logoType\"]}}"
						}
					}
				},
				{
					"name": "Brand Logo Get Brand Logo",
					"value": "Brand Logo Get Brand Logo",
					"action": "Gets a brand logo.",
					"description": "This method returns a specific logo that is used in a brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/logos/{{$parameter[\"logoType\"]}}"
						}
					}
				},
				{
					"name": "Brand Logo Put Brand Logo",
					"value": "Brand Logo Put Brand Logo",
					"action": "Updates a brand logo.",
					"description": "This method updates a single brand logo.\n\nYou pass in the new version of the resource in the `Content-Disposition` header. Example:\n\n`Content-Disposition: form-data; name=\"file\"; filename=\"logo.jpg\"`\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/logos/{{$parameter[\"logoType\"]}}"
						}
					}
				},
				{
					"name": "Brand Resources Get Brand Resources List",
					"value": "Brand Resources Get Brand Resources List",
					"action": "Returns metadata about the branding resources for an account.",
					"description": "This method returns metadata about the branding resources that are associated with an account.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/resources"
						}
					}
				},
				{
					"name": "Brand Resources Get Brand Resources",
					"value": "Brand Resources Get Brand Resources",
					"action": "Returns a branding resource file.",
					"description": "This method returns a specific branding resource file.\n\nA brand uses a set of brand resource files to control the sending, signing, email message, and captive (embedded) signing experiences.  You can modify the default email messages and formats in these files and upload them to your brand to customize the user experience.\n\n**Important:** When you upload a modified resource file, only the elements that differ from the master resource file are saved as your resource file. Similarly, when you download your resource files, only the modified elements are included in the file. \n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/resources/{{$parameter[\"resourceContentType\"]}}"
						}
					}
				},
				{
					"name": "Brand Resources Put Brand Resources",
					"value": "Brand Resources Put Brand Resources",
					"action": "Updates a branding resource file.",
					"description": "This method updates a branding resource file.\n\nYou pass in the new version of the resource file in the `Content-Disposition` header. Example:\n\n`Content-Disposition: form-data; name=\"file\"; filename=\"DocuSign_SigningResource_4328673.xml\"`\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).\n\n**Important:** Customizing resource files is an advanced branding configuration option which can significantly impact your account, and should be done only by someone with expertise in XML and HTML. The master resource files are subject to change without notice. If you customize your resource files, after each release, DocuSign recommends you review any changes and update your custom files as needed.\n\nWhen you upload a modified resource file, only the elements that differ from the master resource file are saved as your resource file. Similarly, when you download your resource files, only the modified elements are included in the file.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/brands/{{$parameter[\"brandId\"]}}/resources/{{$parameter[\"resourceContentType\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Delete Brands"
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
						"Account Brands"
					],
					"operation": [
						"Brands Delete Brands"
					]
				}
			}
		},
		{
			"displayName": "Brands",
			"name": "brands",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of brands.",
			"routing": {
				"send": {
					"property": "brands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Delete Brands"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Get Brands"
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
						"Account Brands"
					],
					"operation": [
						"Brands Get Brands"
					]
				}
			}
		},
		{
			"displayName": "Exclude Distributor Brand",
			"name": "exclude_distributor_brand",
			"description": "When **true,** excludes distributor brand information from the response set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "exclude_distributor_brand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Get Brands"
					]
				}
			}
		},
		{
			"displayName": "Include Logos",
			"name": "include_logos",
			"description": "When **true,** returns the logos associated with the brand.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_logos",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Get Brands"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/brands",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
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
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Brand Company",
			"name": "brandCompany",
			"type": "string",
			"default": "",
			"description": "The name of the company associated with the brand.",
			"routing": {
				"send": {
					"property": "brandCompany",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"type": "string",
			"default": "",
			"description": "The ID used to identify a specific brand in API calls.",
			"routing": {
				"send": {
					"property": "brandId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Brand Languages",
			"name": "brandLanguages",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)",
			"routing": {
				"send": {
					"property": "brandLanguages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Brand Name",
			"name": "brandName",
			"type": "string",
			"default": "",
			"description": "The name of the brand.",
			"routing": {
				"send": {
					"property": "brandName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Colors",
			"name": "colors",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text",
			"routing": {
				"send": {
					"property": "colors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Default Brand Language",
			"name": "defaultBrandLanguage",
			"type": "string",
			"default": "",
			"description": "The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)",
			"routing": {
				"send": {
					"property": "defaultBrandLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Email Content",
			"name": "emailContent",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Deprecated.",
			"routing": {
				"send": {
					"property": "emailContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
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
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Is Overriding Company Name",
			"name": "isOverridingCompanyName",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the `brandCompany` property is overriding the name of the company in the account settings.",
			"routing": {
				"send": {
					"property": "isOverridingCompanyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Is Sending Default",
			"name": "isSendingDefault",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the sending brand is the default brand for sending new envelopes.",
			"routing": {
				"send": {
					"property": "isSendingDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Is Signing Default",
			"name": "isSigningDefault",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the siging brand is the default brand for the signing experience.",
			"routing": {
				"send": {
					"property": "isSigningDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Landing Pages",
			"name": "landingPages",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.",
			"routing": {
				"send": {
					"property": "landingPages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "An array of `brandLink` objects that contain information about the links that the brand uses.",
			"routing": {
				"send": {
					"property": "links",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Logos",
			"name": "logos",
			"type": "json",
			"default": "{}",
			"description": "The URIs for retrieving the logos that are associated with the brand.\n\nThese are read-only properties that provide a URI to logos in use.\nTo update a logo use\n[AccountBrands: updateLogo](/docs/esign-rest-api/reference/accounts/accountbrands/updatelogo/).\n",
			"routing": {
				"send": {
					"property": "logos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "resources",
			"type": "json",
			"default": "{}",
			"description": "Brands use resource files to style the following experiences: \n\n- Email\n- Sending\n- Signing\n- Captive (embedded) signing \n\nYou can modify these resource files to customize these experiences.",
			"routing": {
				"send": {
					"property": "resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brands Post Brands"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/brands/{brandId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Delete Brand"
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
						"Account Brands"
					],
					"operation": [
						"Brand Delete Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Delete Brand"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands/{brandId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Get Brand"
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
						"Account Brands"
					],
					"operation": [
						"Brand Get Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Get Brand"
					]
				}
			}
		},
		{
			"displayName": "Include External References",
			"name": "include_external_references",
			"description": "When **true,** the landing pages and links associated with the brand are included in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_external_references",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Get Brand"
					]
				}
			}
		},
		{
			"displayName": "Include Logos",
			"name": "include_logos",
			"description": "When **true,** the URIs for the logos associated with the brand are included in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_logos",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Get Brand"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/brands/{brandId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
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
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Replace Brand",
			"name": "replace_brand",
			"description": "When **true,** replaces the brand instead of updating it. The only unchanged value is the brand ID. The request body must be XML. The default value is **false.**",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "replace_brand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand Company",
			"name": "brandCompany",
			"type": "string",
			"default": "",
			"description": "The name of the company associated with the brand.",
			"routing": {
				"send": {
					"property": "brandCompany",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"type": "string",
			"default": "",
			"description": "The ID used to identify a specific brand in API calls.",
			"routing": {
				"send": {
					"property": "brandId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand Languages",
			"name": "brandLanguages",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)",
			"routing": {
				"send": {
					"property": "brandLanguages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Brand Name",
			"name": "brandName",
			"type": "string",
			"default": "",
			"description": "The name of the brand.",
			"routing": {
				"send": {
					"property": "brandName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Colors",
			"name": "colors",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text",
			"routing": {
				"send": {
					"property": "colors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Default Brand Language",
			"name": "defaultBrandLanguage",
			"type": "string",
			"default": "",
			"description": "The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)",
			"routing": {
				"send": {
					"property": "defaultBrandLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Email Content",
			"name": "emailContent",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Deprecated.",
			"routing": {
				"send": {
					"property": "emailContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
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
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Is Overriding Company Name",
			"name": "isOverridingCompanyName",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the `brandCompany` property is overriding the name of the company in the account settings.",
			"routing": {
				"send": {
					"property": "isOverridingCompanyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Is Sending Default",
			"name": "isSendingDefault",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the sending brand is the default brand for sending new envelopes.",
			"routing": {
				"send": {
					"property": "isSendingDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Is Signing Default",
			"name": "isSigningDefault",
			"type": "boolean",
			"default": true,
			"description": "When **true,** the siging brand is the default brand for the signing experience.",
			"routing": {
				"send": {
					"property": "isSigningDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Landing Pages",
			"name": "landingPages",
			"type": "json",
			"default": "[\n  {\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.",
			"routing": {
				"send": {
					"property": "landingPages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "An array of `brandLink` objects that contain information about the links that the brand uses.",
			"routing": {
				"send": {
					"property": "links",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Logos",
			"name": "logos",
			"type": "json",
			"default": "{}",
			"description": "The URIs for retrieving the logos that are associated with the brand.\n\nThese are read-only properties that provide a URI to logos in use.\nTo update a logo use\n[AccountBrands: updateLogo](/docs/esign-rest-api/reference/accounts/accountbrands/updatelogo/).\n",
			"routing": {
				"send": {
					"property": "logos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "resources",
			"type": "json",
			"default": "{}",
			"description": "Brands use resource files to style the following experiences: \n\n- Email\n- Sending\n- Signing\n- Captive (embedded) signing \n\nYou can modify these resource files to customize these experiences.",
			"routing": {
				"send": {
					"property": "resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Put Brand"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands/{brandId}/file",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Export Get Brand Export File"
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
						"Account Brands"
					],
					"operation": [
						"Brand Export Get Brand Export File"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Export Get Brand Export File"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/brands/{brandId}/logos/{logoType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Delete Brand Logo"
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
						"Account Brands"
					],
					"operation": [
						"Brand Logo Delete Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Delete Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Logo Type",
			"name": "logoType",
			"required": true,
			"description": "The type of logo. Valid values are:\n\n- `primary` \n- `secondary` \n- `email`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Delete Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands/{brandId}/logos/{logoType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Get Brand Logo"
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
						"Account Brands"
					],
					"operation": [
						"Brand Logo Get Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Get Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Logo Type",
			"name": "logoType",
			"required": true,
			"description": "The type of logo. Valid values are:\n\n- `primary` \n- `secondary` \n- `email`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Get Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/brands/{brandId}/logos/{logoType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Put Brand Logo"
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
						"Account Brands"
					],
					"operation": [
						"Brand Logo Put Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Put Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "Logo Type",
			"name": "logoType",
			"required": true,
			"description": "The type of logo. Valid values are:\n\n- `primary` \n- `secondary` \n- `email`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Put Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/brands/{brandId}/logos/{logoType}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Logo Put Brand Logo"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands/{brandId}/resources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources List"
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
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources List"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/brands/{brandId}/resources/{resourceContentType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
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
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Resource Content Type",
			"name": "resourceContentType",
			"required": true,
			"description": "The type of brand resource file to return. Valid values are:\n\n- `sending`\n- `signing`\n- `email`\n- `signing_captive`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Langcode",
			"name": "langcode",
			"description": "The ISO 3166-1 alpha-2 codes for the languages that the brand supports.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "langcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Return Master",
			"name": "return_master",
			"description": "Specifies which resource file data to return. When **true,** only the master resource file is returned. When **false,** only the elements that you modified are returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "return_master",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Get Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/brands/{brandId}/resources/{resourceContentType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Put Brand Resources"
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
						"Account Brands"
					],
					"operation": [
						"Brand Resources Put Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Brand ID",
			"name": "brandId",
			"required": true,
			"description": "The ID of the brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Put Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "Resource Content Type",
			"name": "resourceContentType",
			"required": true,
			"description": "The type of brand resource file that you are updating. Valid values are:\n\n- `sending`\n- `signing`\n- `email`\n- `signing_captive`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Put Brand Resources"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/brands/{brandId}/resources/{resourceContentType}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Brands"
					],
					"operation": [
						"Brand Resources Put Brand Resources"
					]
				}
			}
		},
];
