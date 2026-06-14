import type { INodeProperties } from 'n8n-workflow';

export const billingPlansDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					]
				}
			},
			"options": [
				{
					"name": "Billing Plan Get Billing Plan",
					"value": "Billing Plan Get Billing Plan",
					"action": "Get Account Billing Plan",
					"description": "Retrieves the billing plan information for the specified account, including the current billing plan, successor plans, billing address, and billing credit card.\n\nBy default the successor plan and credit card information is included in the response. You can exclude this information from the response by adding the appropriate optional query string and setting it to **false.**\n\nResponse\n\nThe response returns the billing plan information, including the currency code, for the plan. The `billingPlan` and `succesorPlans` property values are the same as those shown in the [Billing: getBillingPlan](/docs/esign-rest-api/reference/billing/billingplans/get/) reference. the `billingAddress` and `creditCardInformation` property values are the same as those shown in the [Billing: updatePlan](/docs/esign-rest-api/reference/billing/billingplans/update/) reference.\n\n**Note:** When credit card number information displays, a mask is applied to the response so that only the last 4 digits of the card number are visible.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan"
						}
					}
				},
				{
					"name": "Billing Plan Put Billing Plan",
					"value": "Billing Plan Put Billing Plan",
					"action": "Updates an account billing plan.",
					"description": "Updates the billing plan information, billing address, and credit card information for the specified account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan"
						}
					}
				},
				{
					"name": "Billing Plan Get Credit Card Info",
					"value": "Billing Plan Get Credit Card Info",
					"action": "Get credit card information",
					"description": "This method returns information about a credit card associated with an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan/credit_card"
						}
					}
				},
				{
					"name": "Billing Plan Get Downgrade Request Billing Info",
					"value": "Billing Plan Get Downgrade Request Billing Info",
					"action": "Returns downgrade plan information for the specified account.",
					"description": "Returns downgrade plan information for the specified account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan/downgrade"
						}
					}
				},
				{
					"name": "Billing Plan Put Downgrade Account Billing Plan",
					"value": "Billing Plan Put Downgrade Account Billing Plan",
					"action": "Queues downgrade billing plan request for an account.",
					"description": "Queues downgrade billing plan request for an account.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan/downgrade"
						}
					}
				},
				{
					"name": "Purchased Envelopes Put Purchased Envelopes",
					"value": "Purchased Envelopes Put Purchased Envelopes",
					"action": "Reserved: Purchase additional envelopes.",
					"description": "Reserved: At this time, this endpoint is limited to DocuSign internal use only. Completes the purchase of envelopes for your account. The actual purchase is done as part of an internal workflow interaction with an envelope vendor.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/billing_plan/purchased_envelopes"
						}
					}
				},
				{
					"name": "Billing Plans Get Billing Plans",
					"value": "Billing Plans Get Billing Plans",
					"action": "Gets a list of available billing plans.",
					"description": "Retrieves a list of the billing plans associated with a distributor.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/billing_plans"
						}
					}
				},
				{
					"name": "Billing Plans Get Billing Plan",
					"value": "Billing Plans Get Billing Plan",
					"action": "Gets billing plan details.",
					"description": "Retrieves the billing plan details for the specified billing plan ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/billing_plans/{{$parameter[\"billingPlanId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_plan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Include Credit Card Information",
			"name": "include_credit_card_information",
			"description": "When **true,** payment information including credit card information will show in the return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_credit_card_information",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Include Downgrade Information",
			"name": "include_downgrade_information",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_downgrade_information",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Include Metadata",
			"name": "include_metadata",
			"description": "When **true,** the `canUpgrade` and `renewalStatus` properties are included the response and an array of `supportedCountries` is added to the `billingAddress` information. ",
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Include Successor Plans",
			"name": "include_successor_plans",
			"description": "When **true,** excludes successor information from the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_successor_plans",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Include Tax Exempt ID",
			"name": "include_tax_exempt_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_tax_exempt_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/billing_plan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Preview Billing Plan",
			"name": "preview_billing_plan",
			"description": "When **true,** updates the account using a preview billing plan.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preview_billing_plan",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "App Store Receipt",
			"name": "appStoreReceipt",
			"type": "json",
			"default": "{}",
			"description": "Contains information about an APP store receipt.",
			"routing": {
				"send": {
					"property": "appStoreReceipt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Billing Address",
			"name": "billingAddress",
			"type": "json",
			"default": "{\n  \"supportedCountries\": [\n    {\n      \"provinces\": [\n        {}\n      ]\n    }\n  ]\n}",
			"description": "Contains information about the address associated with the account.",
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Downgrade Reason",
			"name": "downgradeReason",
			"type": "string",
			"default": "",
			"description": "(Optional) The user's reason for downgrading their billing plan.",
			"routing": {
				"send": {
					"property": "downgradeReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Enable Support",
			"name": "enableSupport",
			"type": "string",
			"default": "",
			"description": "When **true,** customer support is provided as part of the account plan.",
			"routing": {
				"send": {
					"property": "enableSupport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Included Seats",
			"name": "includedSeats",
			"type": "string",
			"default": "",
			"description": "The number of seats (users) included in the plan.",
			"routing": {
				"send": {
					"property": "includedSeats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Incremental Seats",
			"name": "incrementalSeats",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "incrementalSeats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Renewal Status",
			"name": "renewalStatus",
			"type": "string",
			"default": "",
			"description": "The renewal status of the account. Possible values are:\n\n- `auto`: The account automatically renews. \n- `queued_for_close`: The account will be closed at the billingPeriodEndDate. \n- queued_for_downgrade`: The account will be downgraded at the `billingPeriodEndDate`.",
			"routing": {
				"send": {
					"property": "renewalStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Amount",
			"name": "saleDiscountAmount",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountAmount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Fixed Amount",
			"name": "saleDiscountFixedAmount",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountFixedAmount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Percent",
			"name": "saleDiscountPercent",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Periods",
			"name": "saleDiscountPeriods",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountPeriods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Seat Price Override",
			"name": "saleDiscountSeatPriceOverride",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountSeatPriceOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_plan/credit_card",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Credit Card Info"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Credit Card Info"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/billing_plan/downgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Downgrade Request Billing Info"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Get Downgrade Request Billing Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/billing_plan/downgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Downgrade Event Type",
			"name": "downgradeEventType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "downgradeEventType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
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
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Promo Code",
			"name": "promoCode",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "promoCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount",
			"name": "saleDiscount",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "saleDiscount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Periods",
			"name": "saleDiscountPeriods",
			"type": "string",
			"default": "",
			"description": "Reserved for DocuSign.",
			"routing": {
				"send": {
					"property": "saleDiscountPeriods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Sale Discount Type",
			"name": "saleDiscountType",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "saleDiscountType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plan Put Downgrade Account Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/billing_plan/purchased_envelopes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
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
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Amount",
			"name": "amount",
			"type": "string",
			"default": "",
			"description": "The total amount of the purchase.",
			"routing": {
				"send": {
					"property": "amount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "appName",
			"type": "string",
			"default": "",
			"description": "The AppName of the client application.",
			"routing": {
				"send": {
					"property": "appName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Currency Code",
			"name": "currencyCode",
			"type": "string",
			"default": "",
			"description": "Specifies the ISO currency code of the purchase. This is based on the ISO 4217 currency code information.",
			"routing": {
				"send": {
					"property": "currencyCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "string",
			"default": "",
			"description": "The Platform of the client application",
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"type": "string",
			"default": "",
			"description": "The Product ID from the AppStore.",
			"routing": {
				"send": {
					"property": "productId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Quantity",
			"name": "quantity",
			"type": "string",
			"default": "",
			"description": "The quantity of envelopes to add to the account.",
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Receipt Data",
			"name": "receiptData",
			"type": "string",
			"default": "",
			"description": "The encrypted Base64 encoded receipt data.",
			"routing": {
				"send": {
					"property": "receiptData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "storeName",
			"type": "string",
			"default": "",
			"description": "The name of the AppStore.",
			"routing": {
				"send": {
					"property": "storeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "transactionId",
			"type": "string",
			"default": "",
			"description": "Specifies the Transaction ID from the AppStore.",
			"routing": {
				"send": {
					"property": "transactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Purchased Envelopes Put Purchased Envelopes"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/billing_plans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plans Get Billing Plans"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/billing_plans/{billingPlanId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plans Get Billing Plan"
					]
				}
			}
		},
		{
			"displayName": "Billing Plan ID",
			"name": "billingPlanId",
			"required": true,
			"description": "The ID of the billing plan being accessed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing Plans"
					],
					"operation": [
						"Billing Plans Get Billing Plan"
					]
				}
			}
		},
];
