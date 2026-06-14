import type { INodeProperties } from 'n8n-workflow';

export const notaryJurisdictionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					]
				}
			},
			"options": [
				{
					"name": "Notary Jurisdictions Get Notary Jurisdictions",
					"value": "Notary Jurisdictions Get Notary Jurisdictions",
					"action": "Returns a list of jurisdictions that the notary is registered in.",
					"description": "Returns a list of jurisdictions that the notary is registered in.\nThe current user must be a notary.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/current_user/notary/jurisdictions"
						}
					}
				},
				{
					"name": "Notary Jurisdictions Post Notary Jurisdictions",
					"value": "Notary Jurisdictions Post Notary Jurisdictions",
					"action": "Creates a jurisdiction object.",
					"description": "Creates a jurisdiction object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/current_user/notary/jurisdictions"
						}
					}
				},
				{
					"name": "Notary Jurisdictions Delete Notary Jurisdiction",
					"value": "Notary Jurisdictions Delete Notary Jurisdiction",
					"action": "Deletes the specified jurisdiction.",
					"description": "Deletes the specified jurisdiction.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/current_user/notary/jurisdictions/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				},
				{
					"name": "Notary Jurisdictions Get Notary Jurisdiction",
					"value": "Notary Jurisdictions Get Notary Jurisdiction",
					"action": "Gets a jurisdiction object for the current user. The user must be a notary.",
					"description": "Gets a jurisdiction object for the current user.  The following restrictions apply:\n\n- The current user must be a notary.\n- The `jurisdictionId` must be a jurisdiction that the notary is registered for.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/current_user/notary/jurisdictions/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				},
				{
					"name": "Notary Jurisdictions Put Notary Jurisdiction",
					"value": "Notary Jurisdictions Put Notary Jurisdiction",
					"action": "Updates the jurisdiction information about a notary.",
					"description": "Updates the jurisdiction information about a notary.\n\nThe following restrictions apply:\n\n- The current user must be a notary.\n- The `jurisdictionId` path parameter must be a jurisdiction that the notary is registered for.\n- The `jurisdictionId` path parameter must match the request body's `jurisdiction.jurisdictionId`.\n\nThe request body must have a full `jurisdiction` object for the jurisdiction property.\nThe best way to do this is to use `getNotaryJurisdiction` to obtain the current values and update the properties you want to change.\n\nFor example, assume `getNotaryJurisdiction` returns this:\n\n```\n{\n    \"jurisdiction\": {\n        \"jurisdictionId\": \"15\",\n        \"name\": \"Iowa\",\n        \"county\": \"\",\n        \"enabled\": \"true\",\n        \"countyInSeal\": \"false\",\n        \"commissionIdInSeal\": \"true\",\n        \"stateNameInSeal\": \"true\",\n        \"notaryPublicInSeal\": \"true\",\n        \"allowSystemCreatedSeal\": \"true\",\n        \"allowUserUploadedSeal\": \"false\"\n    },\n    \"commissionId\": \"123456\",\n    \"commissionExpiration\": \"2020-08-31T07:00:00.0000000Z\",\n    \"registeredName\": \"Bob Notary\",\n    \"county\": \"Adams\",\n    \"sealType\": \"system_created\"\n}\n```\n\nIf you want to change the name of the notary from \"Bob Notary\" to \"Robert Notary\", your request body would be:\n\n```\n{\n    \"jurisdiction\": {\n        \"jurisdictionId\": \"15\",\n        \"name\": \"Iowa\",\n        \"county\": \"\",\n        \"enabled\": \"true\",\n        \"countyInSeal\": \"false\",\n        \"commissionIdInSeal\": \"true\",\n        \"stateNameInSeal\": \"true\",\n        \"notaryPublicInSeal\": \"true\",\n        \"allowSystemCreatedSeal\": \"true\",\n        \"allowUserUploadedSeal\": \"false\"\n    },\n    \"commissionId\": \"123456\",\n    \"commissionExpiration\": \"2020-08-31T07:00:00.0000000Z\",\n    \"registeredName\": \"Robert Notary\",\n    \"county\": \"Adams\",\n    \"sealType\": \"system_created\"\n}\n```\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/current_user/notary/jurisdictions/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/current_user/notary/jurisdictions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Get Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/current_user/notary/jurisdictions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "Commission Expiration",
			"name": "commissionExpiration",
			"type": "string",
			"default": "",
			"description": "The expiration date of the notary's commission in format: `MM/DD/YYYY`.",
			"routing": {
				"send": {
					"property": "commissionExpiration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "Commission ID",
			"name": "commissionId",
			"type": "string",
			"default": "",
			"description": "The notary's commission identification. This varies from jurisdiction to jurisdiction.",
			"routing": {
				"send": {
					"property": "commissionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "County",
			"name": "county",
			"type": "string",
			"default": "",
			"description": "The county that the commission is valid in.",
			"routing": {
				"send": {
					"property": "county",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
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
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction",
			"name": "jurisdiction",
			"type": "json",
			"default": "{}",
			"description": "Describes the jurisdiction of a notary.\nThis is read-only object.",
			"routing": {
				"send": {
					"property": "jurisdiction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "Registered Name",
			"name": "registeredName",
			"type": "string",
			"default": "",
			"description": "The registered name of the notary.",
			"routing": {
				"send": {
					"property": "registeredName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "Seal Type",
			"name": "sealType",
			"type": "string",
			"default": "",
			"description": "The seal type used for this juridiction.\n\n- `not_available`\n- `system_created`\n- `user_uploaded`",
			"routing": {
				"send": {
					"property": "sealType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Post Notary Jurisdictions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/current_user/notary/jurisdictions/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Delete Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "The ID of the jurisdiction.\nThe following jurisdictions\nare supported:\n\n-  `5 - California`\n-  `6 - Colorado`\n-  `9 - Florida`\n-  `10 - Georgia`\n-  `12 - Idaho`\n-  `13 - Illinois`\n-  `14 - Indiana`\n-  `15 - Iowa`\n-  `17 - Kentucky`\n-  `23 - Minnesota`\n-  `25 - Missouri`\n-  `30 - New Jersey`\n-  `32 - New York`\n-  `33 - North Carolina`\n-  `35 - Ohio`\n-  `37 - Oregon`\n-  `38 - Pennsylvania`\n-  `40 - South Carolina`\n-  `43 - Texas`\n-  `44 - Utah`\n-  `47 - Washington`\n-  `48 - West Virginia`\n-  `49 - Wisconsin`\n-  `62 - Florida Commissioner of Deeds`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Delete Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/current_user/notary/jurisdictions/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Get Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "The ID of the jurisdiction.\nThe following jurisdictions\nare supported:\n\n-  `5 - California`\n-  `6 - Colorado`\n-  `9 - Florida`\n-  `10 - Georgia`\n-  `12 - Idaho`\n-  `13 - Illinois`\n-  `14 - Indiana`\n-  `15 - Iowa`\n-  `17 - Kentucky`\n-  `23 - Minnesota`\n-  `25 - Missouri`\n-  `30 - New Jersey`\n-  `32 - New York`\n-  `33 - North Carolina`\n-  `35 - Ohio`\n-  `37 - Oregon`\n-  `38 - Pennsylvania`\n-  `40 - South Carolina`\n-  `43 - Texas`\n-  `44 - Utah`\n-  `47 - Washington`\n-  `48 - West Virginia`\n-  `49 - Wisconsin`\n-  `62 - Florida Commissioner of Deeds`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Get Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/current_user/notary/jurisdictions/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "The ID of the jurisdiction.\nThe following jurisdictions\nare supported:\n\n-  `5 - California`\n-  `6 - Colorado`\n-  `9 - Florida`\n-  `10 - Georgia`\n-  `12 - Idaho`\n-  `13 - Illinois`\n-  `14 - Indiana`\n-  `15 - Iowa`\n-  `17 - Kentucky`\n-  `23 - Minnesota`\n-  `25 - Missouri`\n-  `30 - New Jersey`\n-  `32 - New York`\n-  `33 - North Carolina`\n-  `35 - Ohio`\n-  `37 - Oregon`\n-  `38 - Pennsylvania`\n-  `40 - South Carolina`\n-  `43 - Texas`\n-  `44 - Utah`\n-  `47 - Washington`\n-  `48 - West Virginia`\n-  `49 - Wisconsin`\n-  `62 - Florida Commissioner of Deeds`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Commission Expiration",
			"name": "commissionExpiration",
			"type": "string",
			"default": "",
			"description": "The expiration date of the notary's commission in format: `MM/DD/YYYY`.",
			"routing": {
				"send": {
					"property": "commissionExpiration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Commission ID",
			"name": "commissionId",
			"type": "string",
			"default": "",
			"description": "The notary's commission identification. This varies from jurisdiction to jurisdiction.",
			"routing": {
				"send": {
					"property": "commissionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "County",
			"name": "county",
			"type": "string",
			"default": "",
			"description": "The county that the commission is valid in.",
			"routing": {
				"send": {
					"property": "county",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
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
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction",
			"name": "jurisdiction",
			"type": "json",
			"default": "{}",
			"description": "Describes the jurisdiction of a notary.\nThis is read-only object.",
			"routing": {
				"send": {
					"property": "jurisdiction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Registered Name",
			"name": "registeredName",
			"type": "string",
			"default": "",
			"description": "The registered name of the notary.",
			"routing": {
				"send": {
					"property": "registeredName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
		{
			"displayName": "Seal Type",
			"name": "sealType",
			"type": "string",
			"default": "",
			"description": "The seal type used for this juridiction.\n\n- `not_available`\n- `system_created`\n- `user_uploaded`",
			"routing": {
				"send": {
					"property": "sealType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notary Jurisdiction"
					],
					"operation": [
						"Notary Jurisdictions Put Notary Jurisdiction"
					]
				}
			}
		},
];
