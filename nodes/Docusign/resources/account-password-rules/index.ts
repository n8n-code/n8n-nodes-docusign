import type { INodeProperties } from 'n8n-workflow';

export const accountPasswordRulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					]
				}
			},
			"options": [
				{
					"name": "Account Password Rules Get Account Password Rules",
					"value": "Account Password Rules Get Account Password Rules",
					"action": "Gets the password rules for an account.",
					"description": "This method retrieves the password rules for an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/password_rules"
						}
					}
				},
				{
					"name": "Account Password Rules Put Account Password Rules",
					"value": "Account Password Rules Put Account Password Rules",
					"action": "Updates the password rules for an account.",
					"description": "This method updates the password rules for an account.\n\n**Note:** To update the password rules for an account, you must be an account administrator.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/settings/password_rules"
						}
					}
				},
				{
					"name": "Password Rules Get Password Rules",
					"value": "Password Rules Get Password Rules",
					"action": "Gets membership account password rules.",
					"description": "Gets membership account password rules.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/current_user/password_rules"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/settings/password_rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Get Account Password Rules"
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
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Get Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/settings/password_rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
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
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Expire Password",
			"name": "expirePassword",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords expire. The default value is `false`.",
			"routing": {
				"send": {
					"property": "expirePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Expire Password Days",
			"name": "expirePasswordDays",
			"type": "string",
			"default": "",
			"description": "The number of days before passwords expire. To use this property, the `expirePassword` property must be set to **true.**",
			"routing": {
				"send": {
					"property": "expirePasswordDays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Expire Password Days Metadata",
			"name": "expirePasswordDaysMetadata",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "expirePasswordDaysMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Lockout Duration Minutes",
			"name": "lockoutDurationMinutes",
			"type": "string",
			"default": "",
			"description": "The number of minutes a user is locked out of the system after three failed login attempts. The default value is `2`.",
			"routing": {
				"send": {
					"property": "lockoutDurationMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Lockout Duration Minutes Metadata",
			"name": "lockoutDurationMinutesMetadata",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "lockoutDurationMinutesMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Lockout Duration Type",
			"name": "lockoutDurationType",
			"type": "string",
			"default": "",
			"description": "The interval associated with the user lockout after a failed login attempt.\n\nPossible values are:\n\n- `minutes` (default)\n- `hours`\n- `days`",
			"routing": {
				"send": {
					"property": "lockoutDurationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Lockout Duration Type Metadata",
			"name": "lockoutDurationTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    null\n  ]\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "lockoutDurationTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Minimum Password Age Days",
			"name": "minimumPasswordAgeDays",
			"type": "string",
			"default": "",
			"description": "The minimum number of days after a password is set before it can be changed. This value can be `0` or more days. The default value is `0`.",
			"routing": {
				"send": {
					"property": "minimumPasswordAgeDays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Minimum Password Age Days Metadata",
			"name": "minimumPasswordAgeDaysMetadata",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "minimumPasswordAgeDaysMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Minimum Password Length",
			"name": "minimumPasswordLength",
			"type": "string",
			"default": "",
			"description": "The minimum number of characters in the password. This value must be a number between `6` and `15`. The default value is `6`.",
			"routing": {
				"send": {
					"property": "minimumPasswordLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Minimum Password Length Metadata",
			"name": "minimumPasswordLengthMetadata",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "minimumPasswordLengthMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Include Digit",
			"name": "passwordIncludeDigit",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords must include a digit. The default value is `false`.",
			"routing": {
				"send": {
					"property": "passwordIncludeDigit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Include Digit Or Special Character",
			"name": "passwordIncludeDigitOrSpecialCharacter",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords must include either a digit or a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.",
			"routing": {
				"send": {
					"property": "passwordIncludeDigitOrSpecialCharacter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Include Lower Case",
			"name": "passwordIncludeLowerCase",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords must include a lowercase letter. The default value is `false`.",
			"routing": {
				"send": {
					"property": "passwordIncludeLowerCase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Include Special Character",
			"name": "passwordIncludeSpecialCharacter",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords must include a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.",
			"routing": {
				"send": {
					"property": "passwordIncludeSpecialCharacter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Include Upper Case",
			"name": "passwordIncludeUpperCase",
			"type": "string",
			"default": "",
			"description": "When **true,** passwords must include an uppercase letter. The default value is `false`.",
			"routing": {
				"send": {
					"property": "passwordIncludeUpperCase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Strength Type",
			"name": "passwordStrengthType",
			"type": "string",
			"default": "",
			"description": "The type of password strength. Possible values are:\n\n- `basic`: The minimum password length is 6 characters with no other password requirements.\n- `medium`: The minimum password length is 7 characters. Passwords must also have one uppercase letter, one lowercase letter, and one number or special character.\n- `strong`: The minimum password length is 9 characters. Passwords must also have one uppercase letter, one lowercase letter, one number, and one special character.\n- `custom`: This option enables you to customize password requirements, including the following properties:\n\n   - `minimumPasswordLength`\n   - `minimumPasswordAgeDays`\n   - `passwordIncludeDigit`\n   - `passwordIncludeDigitOrSpecialCharacter`\n   - `passwordIncludeLowerCase`\n   - `passwordIncludeSpecialCharacter`\n   - `passwordIncludeUpperCase`\n   - `questionsRequired`",
			"routing": {
				"send": {
					"property": "passwordStrengthType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Password Strength Type Metadata",
			"name": "passwordStrengthTypeMetadata",
			"type": "json",
			"default": "{\n  \"options\": [\n    {}\n  ]\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "passwordStrengthTypeMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Questions Required",
			"name": "questionsRequired",
			"type": "string",
			"default": "",
			"description": "The number of security questions required to confirm the user’s identity before the user can reset their password. The default value is `0`.",
			"routing": {
				"send": {
					"property": "questionsRequired",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "Questions Required Metadata",
			"name": "questionsRequiredMetadata",
			"type": "json",
			"default": "{}",
			"description": "Information about the number of password questions required (0 to 4) to confirm a user's identity when a user needs to reset their password.",
			"routing": {
				"send": {
					"property": "questionsRequiredMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Account Password Rules Put Account Password Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/current_user/password_rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Password Rules"
					],
					"operation": [
						"Password Rules Get Password Rules"
					]
				}
			}
		},
];
