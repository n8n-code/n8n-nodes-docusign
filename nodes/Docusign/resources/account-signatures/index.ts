import type { INodeProperties } from 'n8n-workflow';

export const accountSignaturesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					]
				}
			},
			"options": [
				{
					"name": "Account Signatures Get Account Signatures",
					"value": "Account Signatures Get Account Signatures",
					"action": "Returns a list of stamps available in the account.",
					"description": "Returns a list of stamps available in the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures"
						}
					}
				},
				{
					"name": "Account Signatures Post Account Signatures",
					"value": "Account Signatures Post Account Signatures",
					"action": "Adds or updates one or more account stamps.",
					"description": "Adds or updates one or more account stamps.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures"
						}
					}
				},
				{
					"name": "Account Signatures Put Account Signature",
					"value": "Account Signatures Put Account Signature",
					"action": "Updates an account stamp.",
					"description": "Adds or updates one or more account stamps. This request may include images in multi-part format.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures"
						}
					}
				},
				{
					"name": "Account Signatures Delete Account Signature",
					"value": "Account Signatures Delete Account Signature",
					"action": "Deletes an account stamp.",
					"description": "Deletes a stamp specified by `signatureId`.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "Account Signatures Get Account Signature",
					"value": "Account Signatures Get Account Signature",
					"action": "Returns information about the specified stamp.",
					"description": "Returns information about the specified stamp.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "Account Signatures Put Account Signature By ID",
					"value": "Account Signatures Put Account Signature By ID",
					"action": "Updates an account stamp by ID.",
					"description": "Updates an account stamp specified by the `signatureId` query parameter.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "Account Signatures Delete Account Signature Image",
					"value": "Account Signatures Delete Account Signature Image",
					"action": "Deletes the image for a stamp.",
					"description": "Deletes the image for a stamp specified by `signatureId`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				},
				{
					"name": "Account Signatures Get Account Signature Image",
					"value": "Account Signatures Get Account Signature Image",
					"action": "Returns the image for an account stamp.",
					"description": "Returns the image for an account stamp.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				},
				{
					"name": "Account Signatures Put Account Signature Image",
					"value": "Account Signatures Put Account Signature Image",
					"action": "Sets a signature image, initials, or stamp.",
					"description": "Sets a signature image, initials, or stamp.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signatures"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "Stamp Format",
			"name": "stamp_format",
			"description": "The format of the stamp to return. Valid values:\n- `NameDateHanko`\n- `NameHanko`\n- `PlaceholderHanko`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stamp_format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "Stamp Name",
			"name": "stamp_name",
			"description": "The name associated with the stamps to return. This value can be a Japanese surname (up to 5 characters) or a purchase order ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stamp_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type",
			"name": "stamp_type",
			"description": "The type of the stamps to return. Valid values:\n- `name_stamp`\n- `stamp`\n- `signature`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stamp_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Post Account Signatures"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Post Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "Decode Only",
			"name": "decode_only",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "decode_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Post Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "Account Signatures",
			"name": "accountSignatures",
			"type": "json",
			"default": "[\n  {\n    \"dateStampProperties\": {},\n    \"errorDetails\": {},\n    \"signatureGroups\": [\n      {}\n    ],\n    \"signatureUsers\": [\n      {}\n    ]\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "accountSignatures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Post Account Signatures"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature"
					]
				}
			}
		},
		{
			"displayName": "Account Signatures",
			"name": "accountSignatures",
			"type": "json",
			"default": "[\n  {\n    \"dateStampProperties\": {},\n    \"errorDetails\": {},\n    \"signatureGroups\": [\n      {}\n    ],\n    \"signatureUsers\": [\n      {}\n    ]\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "accountSignatures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Close Existing Signature",
			"name": "close_existing_signature",
			"description": "When **true,** closes the current signature.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "close_existing_signature",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Date Stamp Properties",
			"name": "dateStampProperties",
			"type": "json",
			"default": "{}",
			"description": "Specifies the area in which a date stamp is placed. This parameter uses pixel positioning to draw a rectangle at the center of the stamp area. The stamp is superimposed on top of this central area.\n\nThis property contains the following information about the central rectangle:\n\n- `DateAreaX`: The X axis position of the top-left corner.\n- `DateAreaY`: The Y axis position of the top-left corner.\n- `DateAreaWidth`: The width of the rectangle.\n- `DateAreaHeight`: The height of the rectangle.",
			"routing": {
				"send": {
					"property": "dateStampProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Disallow User Resize Stamp",
			"name": "disallowUserResizeStamp",
			"type": "string",
			"default": "",
			"description": "When **true,** users may not resize the stamp.",
			"routing": {
				"send": {
					"property": "disallowUserResizeStamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "externalID",
			"type": "string",
			"default": "",
			"description": "Optionally specify an external identifier for the user's signature.",
			"routing": {
				"send": {
					"property": "externalID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Image Type",
			"name": "imageType",
			"type": "string",
			"default": "",
			"description": "Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`",
			"routing": {
				"send": {
					"property": "imageType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Is Default",
			"name": "isDefault",
			"type": "string",
			"default": "",
			"description": "Boolean that specifies whether the signature is the default signature for the user.",
			"routing": {
				"send": {
					"property": "isDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Nrds ID",
			"name": "nrdsId",
			"type": "string",
			"default": "",
			"description": "The National Association of Realtors (NAR) membership ID for a user who is a realtor.",
			"routing": {
				"send": {
					"property": "nrdsId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Nrds Last Name",
			"name": "nrdsLastName",
			"type": "string",
			"default": "",
			"description": "The realtor's last name.",
			"routing": {
				"send": {
					"property": "nrdsLastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Phonetic Name",
			"name": "phoneticName",
			"type": "string",
			"default": "",
			"description": "The phonetic spelling of the `signatureName`.",
			"routing": {
				"send": {
					"property": "phoneticName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Font",
			"name": "signatureFont",
			"type": "string",
			"default": "",
			"description": "The font type to use for the signature if the signature is not drawn. The following font styles  are supported. The quotes are to indicate that these values are strings, not `enums`.\n\n- `\"1_DocuSign\"`\n- `\"2_DocuSign\"`\n- `\"3_DocuSign\"`\n- `\"4_DocuSign\"`\n- `\"5_DocuSign\"`\n- `\"6_DocuSign\"`\n- `\"7_DocuSign\"`\n- `\"8_DocuSign\"`\n- `\"Mistral\"`\n- `\"Rage Italic\"`\n",
			"routing": {
				"send": {
					"property": "signatureFont",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Groups",
			"name": "signatureGroups",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "signatureGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"type": "string",
			"default": "",
			"description": "Specifies the signature ID associated with the signature name. You can use the signature ID in the URI in place of the signature name, and the value stored in the `signatureName` property in the body is used. This allows the use of special characters (such as \"&\", \"<\", \">\") in a the signature name. Note that with each update to signatures, the returned signature ID might change, so the caller will need to trigger off the signature name to get the new signature ID.",
			"routing": {
				"send": {
					"property": "signatureId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Initials",
			"name": "signatureInitials",
			"type": "string",
			"default": "",
			"description": "Specifies the user's signature in initials format.",
			"routing": {
				"send": {
					"property": "signatureInitials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Name",
			"name": "signatureName",
			"type": "string",
			"default": "",
			"description": "Specifies the user's signature name.",
			"routing": {
				"send": {
					"property": "signatureName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Type",
			"name": "signatureType",
			"type": "string",
			"default": "",
			"description": "Specifies the type of signature.",
			"routing": {
				"send": {
					"property": "signatureType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Signature Users",
			"name": "signatureUsers",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "signatureUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Stamp Format",
			"name": "stampFormat",
			"type": "string",
			"default": "",
			"description": "The format of a stamp. Valid values are:\n\n- `NameHanko`: The stamp represents only the signer's name.\n- `NameDateHanko`: The stamp represents the signer's name and the date. ",
			"routing": {
				"send": {
					"property": "stampFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "Stamp Size MM",
			"name": "stampSizeMM",
			"type": "string",
			"default": "",
			"description": "The physical height of the stamp image (in millimeters) that the stamp vendor recommends for displaying the image in PDF documents.",
			"routing": {
				"send": {
					"property": "stampSizeMM",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature Image"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Image Type",
			"name": "imageType",
			"required": true,
			"description": "Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Delete Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature Image"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Image Type",
			"name": "imageType",
			"required": true,
			"description": "Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Include Chrome",
			"name": "include_chrome",
			"description": "When **true,** the chrome (or frame containing the added line and identifier) is included with the signature image.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_chrome",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Get Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature Image"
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
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Image Type",
			"name": "imageType",
			"required": true,
			"description": "Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Signature ID",
			"name": "signatureId",
			"required": true,
			"description": "The ID of the account stamp.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature Image"
					]
				}
			}
		},
		{
			"displayName": "Transparent Png",
			"name": "transparent_png",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "transparent_png",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Signatures"
					],
					"operation": [
						"Account Signatures Put Account Signature Image"
					]
				}
			}
		},
];
