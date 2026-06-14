import type { INodeProperties } from 'n8n-workflow';

export const userSignaturesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					]
				}
			},
			"options": [
				{
					"name": "User Signatures Get User Signatures",
					"value": "User Signatures Get User Signatures",
					"action": "Retrieves a list of signature definitions for a user.",
					"description": "This method retrieves the signature definitions for the user that you specify.\n\nThe `userId` parameter specified in the endpoint must match the authenticated user's user ID, and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example, encode \"Bob Smith\" as \"Bob%20Smith\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures"
						}
					}
				},
				{
					"name": "User Signatures Post User Signatures",
					"value": "User Signatures Post User Signatures",
					"action": "Adds user Signature and initials images to a Signature.",
					"description": "Adds a user signature image and/or user initials image to the specified user. \n\nThe userId property specified in the endpoint must match the authenticated user's `userId` and the user must be a member of the account.\n\nThe rules and processes associated with this are:\n\n* If `Content-Type` is set to `application/json`, then the default behavior for creating a default signature image, based on the name and a DocuSign font, is used.\n* If `Content-Type` is set to `multipart/form-data`, then the request must contain a first part with the user signature information, followed by parts that contain the images.\n\nFor each Image part, the Content-Disposition header has a \"filename\" value that is used to map to the `signatureName` and/or `signatureInitials` properties in the JSON to the image. \n\nFor example: \n`Content-Disposition: file; filename=\"Ron Test20121127083900\"`\n\nIf no matching image (by filename value) is found, then the image is not set. One, both, or neither of the signature and initials images can be set with this call.\n\nThe Content-Transfer-Encoding: base64 header, set in the header for the part containing the image, can be set to indicate that the images are formatted as base64 instead of as binary.\n\nIf successful, 200-OK is returned, and a JSON structure containing the signature information is provided, note that the signatureId can change with each API POST, PUT, or DELETE since the changes to the signature structure cause the current signature to be closed, and a new signature record to be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures"
						}
					}
				},
				{
					"name": "User Signatures Put User Signature",
					"value": "User Signatures Put User Signature",
					"action": "Adds/updates a user signature.",
					"description": "Adds/updates a user signature.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures"
						}
					}
				},
				{
					"name": "User Signatures Delete User Signature",
					"value": "User Signatures Delete User Signature",
					"action": "Removes removes signature information for the specified user.",
					"description": "Removes the signature information for the user.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "User Signatures Get User Signature",
					"value": "User Signatures Get User Signature",
					"action": "Gets the user signature information for the specified user.",
					"description": "Retrieves the structure of a single signature with a known signature name.\n\nThe userId specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "User Signatures Put User Signature By ID",
					"value": "User Signatures Put User Signature By ID",
					"action": "Updates the user signature for a specified user.",
					"description": "Creates, or updates, the signature font and initials for the specified user. When creating a signature, you use this resource to create the signature name and then add the signature and initials images into the signature.\n\n**Note:** This will also create a default signature for the user when one does not exist.\n\nThe userId property specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint.\n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}"
						}
					}
				},
				{
					"name": "User Signatures Delete User Signature Image",
					"value": "User Signatures Delete User Signature Image",
					"action": "Deletes the user initials image or the  user signature image for the specified user.",
					"description": "Deletes the specified initials image or signature image for the specified user.\n\nThe function deletes one or the other of the image types, to delete both the initials image and signature image you must call the endpoint twice.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				},
				{
					"name": "User Signatures Get User Signature Image",
					"value": "User Signatures Get User Signature Image",
					"action": "Retrieves the user initials image or the  user signature image for the specified user.",
					"description": "Retrieves the specified initials image or signature image for the specified user. The image is returned in the same format in which it was uploaded. In the request you can specify if the chrome (the added line and identifier around the initial image) is returned with the image.\n\nThe userId property specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint.\n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".\n\n**Note:** Older envelopes might only have chromed images. If getting the non-chromed image fails, try getting the chromed image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				},
				{
					"name": "User Signatures Put User Signature Image",
					"value": "User Signatures Put User Signature Image",
					"action": "Updates the user signature image or user initials image for the specified user.",
					"description": "Updates the user signature image or user initials image for the specified user. The supported image formats for this file are: gif, png, jpeg, and bmp. The file must be less than 200K.\n\nThe userId property specified in the endpoint must match the authenticated user's user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode \"Bob Smith\" as \"Bob%20Smith\".\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/users/{{$parameter[\"userId\"]}}/signatures/{{$parameter[\"signatureId\"]}}/{{$parameter[\"imageType\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signatures"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signatures"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signatures"
					]
				}
			}
		},
		{
			"displayName": "Stamp Type",
			"name": "stamp_type",
			"description": "The type of stamps to return. Valid values are:\n\n- `signature`: Returns information about signature images only. This is the default value.\n- `stamp`: Returns information about eHanko and custom stamps only.\n- null",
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signatures"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/users/{userId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Post User Signatures"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Post User Signatures"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Post User Signatures"
					]
				}
			}
		},
		{
			"displayName": "User Signatures",
			"name": "userSignatures",
			"type": "json",
			"default": "[\n  {\n    \"dateStampProperties\": {},\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of  `userSignature` objects.",
			"routing": {
				"send": {
					"property": "userSignatures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Post User Signatures"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/signatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature"
					]
				}
			}
		},
		{
			"displayName": "User Signatures",
			"name": "userSignatures",
			"type": "json",
			"default": "[\n  {\n    \"dateStampProperties\": {},\n    \"errorDetails\": {}\n  }\n]",
			"description": "An array of  `userSignature` objects.",
			"routing": {
				"send": {
					"property": "userSignatures",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature By ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Delete User Signature Image"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Get User Signature Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/users/{userId}/signatures/{signatureId}/{imageType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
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
						"User Signatures"
					],
					"operation": [
						"User Signatures Put User Signature Image"
					]
				}
			}
		},
];
