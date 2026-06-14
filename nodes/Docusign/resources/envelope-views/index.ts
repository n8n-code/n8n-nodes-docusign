import type { INodeProperties } from 'n8n-workflow';

export const envelopeViewsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					]
				}
			},
			"options": [
				{
					"name": "Views Delete Envelope Correct View",
					"value": "Views Delete Envelope Correct View",
					"action": "Revokes the correction view URL to the Envelope UI.",
					"description": "Revokes the correction view URL to the Envelope UI.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/correct"
						}
					}
				},
				{
					"name": "Views Post Envelope Correct View",
					"value": "Views Post Envelope Correct View",
					"action": "Returns a URL to the envelope correction UI.",
					"description": "Returns a URL that allows you to embed the envelope correction view of the DocuSign UI. To customize the appearance of the correction view, you can add special query parameters to the returned URL when you use it in your application.\n\nYou can revoke this URL by calling the [deleteEnvelopeCorrectView](/docs/esign-rest-api/reference/envelopes/envelopeviews/deleteenvelopecorrectview/) endpoint.\n\n## Best practices\n\nThe returned URL expires after 10 minutes and can only be used once. Therefore, request the URL immediately before you redirect your user to it.\n\nDue to screen space issues, do not use an `<iframe>` for embedded operations on mobile devices. For iOS devices, DocuSign recommends using a WebView.\n\n## Customizing the correction view\n\nTo customize the appearance of the correction view, you can add query parameters **to the URL that is returned by this endpoint and used in your application.** Do not add these query parameters to the URL of the endpoint itself.\n\nFor example, adding the following query parameters to the URL returned by this method causes the sending view to:\n\n- start in the tagging screen\n- hide the Edit Pages command\n- hide all of the options under the Actions dropdown except Save, Close, and Discard\n\n```\nhttps://demo.docusign.net/Member/StartInSession.aspx?StartConsole=1&t=dd3b7c4c-xxxx-xxxx-xxxx-50cd195a3401&DocuEnvelope=f37489d3-xxxx-xxxx-xxxx-4de057063d0e&\\\n        advcorrect=1&\\\n        showEditPages=false&\\\n        showHeaderActions=false\n```\n\n\nThe default value reflects what happens\nif you omit the customization query parameter.\nYou can use the interactive\n[Embedded Sending Demo tool](https://dsdemos.esigndemos.com/embeddedsending/v3/embeddedsending.aspx)\nto see the effect of using different query parameters.\n\n\n\n| Query Parameter             | Default Value                                                                                                    | Alternate Value                                                                                                                                                                                                                                   |\n| :-------------------------- | :--------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| sendButtonAction            | `send`<br><br>The Send button operates normally.                                                                 | `redirect`<br><br>The text of the button changes to Continue. Clicking it redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection). |\n| backButtonAction            | `previousPage`<br><br>The back arrow and back button operate normally.                                           | `redirect`<br><br>Clicking the back arrow and back button redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection).                 |\n| showBackButton              | `true` <br><br> Shows the back arrow and the back button.                                                        | `false`<br><br>Hides the back arrow and the back button.                                                                                                                                                                                          |\n| showEditRecipients          | `true` <br><br> Shows the Edit Recipients command in the action menu and in the Conditional Recipients settings. | `false`<br><br>Hides the Edit Recipients command.                                                                                                                                                                                                 |\n| showEditDocuments           | `true` <br><br> Shows the Edit Documents command in the action menu and removes the Documents Gear icon.         | `false`<br><br>Hides the Edit Documents command.                                                                                                                                                                                                  |\n| showEditDocumentVisibility  | `true` <br><br> Shows the Documents Gear icon where the sender can edit document visibility.                     | `false`<br><br>Hides the Documents Gear icon.                                                                                                                                                                                                     |\n| showEditPages               | `true` <br><br> Shows the Edit Pages command under the document thumbnail.                                       | `false`<br><br>Hides the Edit Pages command.                                                                                                                                                                                                      |\n| showMatchingTemplatesPrompt | `true` <br><br> Shows the matching template prompt.                                                              | `false`<br><br>Hides the matching template prompt.                                                                                                                                                                                                |\n| showHeaderActions           | `true` <br><br> Shows all options under the Actions dropdown.                                                    | `false`<br><br>Hides all options under the Actions dropdown except Save, Close, and Discard.                                                                                                                                                      |\n| showDiscardAction           | `true` <br><br> Shows the Discard command under the Actions dropdown.                                            | `false`<br><br>Hides the Discard command.                                                                                                                                                                                                         |\n| advcorrect                  | `1`    <br><br> Starts the signer in the tagging screen.                                                         | `0`<br><br>Starts the signer in the prepare screen.                                                                                                                                                                                               |\n| tabPaletteType              | `standard` <br><br> Displays the standard tab palette.                                                           | `custom`<br>`merge`<br>`notary`<br>`seals`<br>`smartcontracts`<br>`annotations`<br>`smartSections`<br><br>Displays the specified tab palette before the standard palette.                                                                         |\n\n\n##  Modifying the envelope after redirection\n\nIf you use `sendButtonAction=redirect` or `backButtonAction=redirect`, and you intend to modify the envelope after redirection, you will need to lock the envelope and add an extra query parameter:\n\n1.  [Create a lock token][createLock] for the envelope.\n2.  Add the new lock token to the URL with the `lockToken` query parameter.<br>\n    `...&sendButtonAction=redirect&lockToken=MDgxZxabUVBiMWUzZWYz`<br>\n    **Note:** The `lockToken` query parameter is case-sensitive.\n\n\nAfter clicking Continue,\nyour user is redirected back to your integration.\nYou can then [delete the lock token][deleteLock].\n\n[createLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/create/\n[deleteLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/delete/\n\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft\nenvelope before it is sent or make other changes, take one of the\nfollowing steps:\n\n- Configure each sender to have their own individual user account\n  to use this API method.\n- Enhance your API integration so that this method is not needed.\n  Your integration can create the tabs, recipients,\n  and other envelope settings as needed.\n\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n- [Introducing customizable embedded sending](https://www.docusign.com/blog/developers/introducing-customizable-embedded-sending)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/correct"
						}
					}
				},
				{
					"name": "Views Post Envelope Edit View",
					"value": "Views Post Envelope Edit View",
					"action": "Returns a URL to the edit view UI.",
					"description": "Returns a URL that enables you to embed the edit view of the DocuSign UI in your applications. This is a one-time use login token that allows the user to be placed into the DocuSign editing view.  Upon sending completion, the user is returned to the return URL provided by the API application.\n\nSee [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\nto learn more about embedding.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft envelope before it is sent or make other changes, take one of the following steps:\n\n- Configure each sender to have their own individual user account to use this API method.</li>\n- Enhance your API integration so that this method is not needed. Your integration can create the tabs, recipients, and other envelope settings as needed.</li>\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/edit"
						}
					}
				},
				{
					"name": "Views Post Envelope Recipient View",
					"value": "Views Post Envelope Recipient View",
					"action": "Returns a URL to the recipient view UI.",
					"description": "Returns a URL that enables you to\n[embed the recipient view](/docs/esign-rest-api/esign101/concepts/embedding/)\nof the\nDocuSign UI in your applications. If the recipient is a signer,\nthen the view will provide the signing ceremony.\n\nThis method is only used with envelopes in the `sent` status.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n\n## Authentication\n\nYour application is responsible for authenticating the identity\nof the recipient or signer when you use this method. Use the\nfollowing parameters to record how the recipient\nwas authenticated.\n\n- `assertionId`\n- `authenticationInstant`\n- `authenticationMethod`\n- `clientUserId`\n- `securityDomain`\n\nAt a minimum, `authenticationMethod` and `clientUserId` are\nrequired. The information that you provide is included in the\nenvelope's certificate of completion.\n\n## Redirects\nAfter the signer completes or ends the signing ceremony, DocuSign\nredirects the user's browser back to your app via the\n`returnUrl` that you supply.\n\n**Note:** The user may be redirected through various DocuSign\nsubdomains, depending on the region of the account sending the\nenvelope. Please consult the **Allowlists for DocuSign eSignature service**\nsection in [Security for DocuSign eSignature](https://www.docusign.com/trust/security/esignature)\nwhen setting up your allowlists.\n\n### The event status parameter\nDocuSign appends an `event` query parameter to the `returnUrl` with the\noutcome of the signing ceremony. Your app can use this event\nparameter to determine the next step for the envelope.\nDo not fetch the envelope status by using\n[Envelopes: get](/docs/esign-rest-api/reference/envelopes/envelopes/get/)\nor a similar method because doing so could break\nthe DocuSign rule against polling.\n\n**Note:** Because a user can cancel redirection, close their\nbrowser after signing, or spoof the landing URL, the\n`returnUrl` should not be the single source of truth for envelope\nstatus for your integration.\n\n## The URL is time-limited\n\nThe URL returned in this method's response is valid for one use,\nand you must use or display it within a couple of minutes after\nit is generated. After the recipient is redirected to the\nrecipient view, they must interact with the DocuSign system\nperiodically or their session will time out.\n\nBecause the URL is time-limited, it should not be stored or sent\nthrough email. After you receive it, immediately redirect the\nuser's browser to the URL.\n\nIf you want to invite someone to an embedded signing session via\nemail, the email invitation's URL must be to your application.\nWhen invoked, your app should request a `recipientView` URL from\nDocuSign and then redirect the signer to that URL.\n\n## Maintaining State\nAfter the recipient completes the recipient view (or signing\nceremony), they are redirected to your application. Your\napplication can recover state information about the transaction\nby storing information in a cookie, or by including query\nparameters in the `returnUrl` field. For example.\n`https://myapp.example.com/docusign_return?myState=12345` When the\nuser is redirected to your app, the `event` query parameter will\nbe appended. In this example, prevent spoofing by not using a\nguessable value as the state value.\n\n\n## How to specify the default language\n\nThe language for the recipient view\nfollows this order or precedence:\n\n- The language specified by the sender for the recipient.\n- The `locale` parameter appended to the URL.\n- The account language if the signer has a DocuSign account.\n- The language used in a previous signing if the signer is return signer.\n- The browser language.\n\nYou can append the `locale`\nquery parameter\nto the URL returned by this method\nto specify a language.\nFor example, to set the default language\nto Canadian French, you would set\nit like this:\n\n```\n...?locale=fr_CA\n```\n\n## Sending to a remote signer\n\nYou can request a signing session for a remote recipient\nwho has a DocuSign account.\n\nAuthenticate the request using the recipient's\ncredentials, and do not specify a  `clientUserId`.\nThis differs from the typical behavior where the\nrequest is authenticated using the sender's credentials,\nand the recipient has a `clientUserId` defined.\n\n\n\n\n### Related topics\n\n- [How to request a signature by email](/docs/esign-rest-api/how-to/request-signature-email-remote/)\n- [How to request a signature through your app](/docs/esign-rest-api/how-to/request-signature-in-app-embedded/)\n- [How to request a signature using a composite template](/docs/esign-rest-api/how-to/request-signature-composite-template-embedded/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to set envelope tab values](/docs/esign-rest-api/how-to/set-envelope-tab-values/)\n- [How to set tab values in a template](/docs/esign-rest-api/how-to/set-template-tab-values/)\n\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/recipient"
						}
					}
				},
				{
					"name": "Views Post Envelope Sender View",
					"value": "Views Post Envelope Sender View",
					"action": "Returns a URL to the sender view UI.",
					"description": "Returns a URL that enables you to embed the sender view\nof the DocuSign UI in your applications.\n\nSee [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\nto learn more about embedding.\n\nThe returned URL can only be redirected to immediately after it\nis generated. It can only be used once. Therefore, request the\nURL immediately before you redirect your user to it.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\nAfter the user has completed the sending view, the browser is\nredirected to the `returnUrl` supplied.\n\nBy default, if the envelope already contains one or more\ndocuments, DocuSign will initially show the document tagging view\nwhen you redirect to the URL.\n\nTo start with the envelope's recipients and documents view\ninstead, examine the URL in the method's response. Then change\nthe query parameter from `send=1` to `send=0` to start with the\nrecipients/documents view.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n\n\n## Customizing the sending view\n\nYou can add query parameters\nto customize the appearance of the sending view.\nFor example, adding the following query parameters\nto the URL returned by this method\ncauses the sending view to:\n\n- start in the tagging screen\n- hide the Edit Pages command\n- hide all of the options under the Actions dropdown except Save, Close, and Discard\n\n```\nhttps://demo.docusign.net/Member/StartInSession.aspx?StartConsole=1&t=dd3b7c4c-xxxx-xxxx-xxxx-50cd195a3401&DocuEnvelope=f37489d3-xxxx-xxxx-xxxx-4de057063d0e&\\\n        send=1&\\\n        showEditPages=false&\\\n        showHeaderActions=false\n```\n\n\nThe default value reflects what happens\nif you omit the customization query parameter.\nYou can use the interactive\n[Embedded Sending Demo tool](https://dsdemos.esigndemos.com/embeddedsending/v3/embeddedsending.aspx)\nto see the effect of using different query parameters.\n\n| Query Parameter             | Default Value                                                                                                    | Alternate Value                                                                                                                                                                                                                                   |\n| :-------------------------- | :--------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| sendButtonAction            | `send`<br><br>The Send button operates normally.                                                                 | `redirect`<br><br>The text of the button changes to Continue. Clicking it redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection). |\n| backButtonAction            | `previousPage`<br><br>The back arrow and back button operate normally.                                           | `redirect`<br><br>Clicking the back arrow and back button redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection).                 |\n| showBackButton              | `true` <br><br> Shows the back arrow and the back button.                                                        | `false`<br><br>Hides the back arrow and the back button.                                                                                                                                                                                          |\n| showEditRecipients          | `true` <br><br> Shows the Edit Recipients command in the action menu and in the Conditional Recipients settings. | `false`<br><br>Hides the Edit Recipients command.                                                                                                                                                                                                 |\n| showEditDocuments           | `true` <br><br> Shows the Edit Documents command in the action menu and removes the Documents Gear icon.         | `false`<br><br>Hides the Edit Documents command.                                                                                                                                                                                                  |\n| showEditDocumentVisibility  | `true` <br><br> Shows the Documents Gear icon where the sender can edit document visibility.                     | `false`<br><br>Hides the Documents Gear icon.                                                                                                                                                                                                     |\n| showEditPages               | `true` <br><br> Shows the Edit Pages command under the document thumbnail.                                       | `false`<br><br>Hides the Edit Pages command.                                                                                                                                                                                                      |\n| showMatchingTemplatesPrompt | `true` <br><br> Shows the matching template prompt.                                                              | `false`<br><br>Hides the matching template prompt.                                                                                                                                                                                                |\n| showHeaderActions           | `true` <br><br> Shows all options under the Actions dropdown.                                                    | `false`<br><br>Hides all options under the Actions dropdown except Save, Close, and Discard.                                                                                                                                                      |\n| showDiscardAction           | `true` <br><br> Shows the Discard command under the Actions dropdown.                                            | `false`<br><br>Hides the Discard command.                                                                                                                                                                                                         |\n| send                        | `1`    <br><br> Starts the signer in the tagging screen.                                                         | `0`<br><br>Starts the signer in the prepare screen.                                                                                                                                                                                               |\n| tabPaletteType              | `standard` <br><br> Displays the standard tab palette.                                                           | `custom`<br>`merge`<br>`notary`<br>`seals`<br>`smartcontracts`<br>`annotations`<br>`smartSections`<br><br>Displays the specified tab palette before the standard palette.                                                                         |\n\n##  Modifying the envelope after redirection\n\nIf you use `sendButtonAction=redirect`\nor\n`backButtonAction=redirect`,\nand\nyou intend to modify the envelope after redirection,\nyou will need to lock the envelope\nand\nadd an extra query parameter:\n\n1.  [Create a lock token][createLock] for the envelope.\n2.  Add the new lock token to the URL with the `lockToken` query parameter.<br>\n    `...&sendButtonAction=redirect&lockToken=MDgxZxabUVBiMWUzZWYz`<br>\n    **Note:** The `lockToken` query parameter is case-sensitive.\n\n\nAfter clicking Continue,\nyour user is redirected back to your integration.\nYou can then [delete the lock token][deleteLock].\n\n[createLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/create/\n[deleteLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/delete/\n\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft\nenvelope before it is sent or make other changes, take one of the\nfollowing steps:\n\n- Configure each sender to have their own individual user account\n  to use this API method.\n- Enhance your API integration so that this method is not needed.\n  Your integration can create the tabs, recipients,\n  and other envelope settings as needed.\n\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n- [Introducing customizable embedded sending](https://www.docusign.com/blog/developers/introducing-customizable-embedded-sending)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/sender"
						}
					}
				},
				{
					"name": "Views Post Envelope Recipient Shared View",
					"value": "Views Post Envelope Recipient Shared View",
					"action": "Returns a URL to the shared recipient view UI for an envelope.",
					"description": "Returns a URL that enables you to embed the DocuSign UI recipient view of a [shared envelope](https://support.docusign.com/en/guides/ndse-admin-guide-share-envelopes) in your applications. This is the view that a user sees of an envelope that a recipient on the same account has shared with them.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/views/shared"
						}
					}
				},
				{
					"name": "Views Post Account Console View",
					"value": "Views Post Account Console View",
					"action": "Returns a URL to the DocuSign UI.",
					"description": "Returns a URL that enables you to embed the DocuSign UI in your applications. To view a specific envelope, set the `envelopeId` property in the request body.\n\n### Revoking the URL\n\nYou can revoke this URL by making a HTTP DELETE request to the URL with no request body.\n\n## Information security notice\n\nThis method provides full access to the sending account.\n\n### Related topics\n\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/views/console"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/correct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Begin On Tagger",
			"name": "beginOnTagger",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "beginOnTagger",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Suppress Navigation",
			"name": "suppressNavigation",
			"type": "string",
			"default": "",
			"description": "Specifies whether the window is displayed with or without dressing.",
			"routing": {
				"send": {
					"property": "suppressNavigation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "View URL",
			"name": "viewUrl",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "viewUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Delete Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/correct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Begin On Tagger",
			"name": "beginOnTagger",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "beginOnTagger",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "Suppress Navigation",
			"name": "suppressNavigation",
			"type": "string",
			"default": "",
			"description": "Specifies whether the window is displayed with or without dressing.",
			"routing": {
				"send": {
					"property": "suppressNavigation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "View URL",
			"name": "viewUrl",
			"type": "string",
			"default": "",
			"description": "",
			"routing": {
				"send": {
					"property": "viewUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Correct View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/edit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Edit View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Edit View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Edit View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Edit View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/recipient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The ID of the draft envelope or template to preview.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Assertion ID",
			"name": "assertionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier of the authentication event executed by the client application.",
			"routing": {
				"send": {
					"property": "assertionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Authentication Instant",
			"name": "authenticationInstant",
			"type": "string",
			"default": "",
			"description": "A sender-generated value that indicates the date and time that the signer was authenticated.",
			"routing": {
				"send": {
					"property": "authenticationInstant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Authentication Method",
			"name": "authenticationMethod",
			"type": "string",
			"default": "",
			"description": "Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.",
			"routing": {
				"send": {
					"property": "authenticationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Client UR Ls",
			"name": "clientURLs",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "clientURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Client User ID",
			"name": "clientUserId",
			"type": "string",
			"default": "",
			"description": "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
			"routing": {
				"send": {
					"property": "clientUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Frame Ancestors",
			"name": "frameAncestors",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "frameAncestors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Message Origins",
			"name": "messageOrigins",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "messageOrigins",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Ping Frequency",
			"name": "pingFrequency",
			"type": "string",
			"default": "",
			"description": "Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.",
			"routing": {
				"send": {
					"property": "pingFrequency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Ping URL",
			"name": "pingUrl",
			"type": "string",
			"default": "",
			"description": "The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.",
			"routing": {
				"send": {
					"property": "pingUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipientId",
			"type": "string",
			"default": "",
			"description": "Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.",
			"routing": {
				"send": {
					"property": "recipientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "Security Domain",
			"name": "securityDomain",
			"type": "string",
			"default": "",
			"description": "The domain in which the user authenticated.",
			"routing": {
				"send": {
					"property": "securityDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"description": "The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "X Frame Options",
			"name": "xFrameOptions",
			"type": "string",
			"default": "",
			"description": "Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.",
			"routing": {
				"send": {
					"property": "xFrameOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "X Frame Options Allow From URL",
			"name": "xFrameOptionsAllowFromUrl",
			"type": "string",
			"default": "",
			"description": "When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.",
			"routing": {
				"send": {
					"property": "xFrameOptionsAllowFromUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/sender",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Sender View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Sender View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Sender View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Sender View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/views/shared",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"required": true,
			"description": "The envelope's GUID. \n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Assertion ID",
			"name": "assertionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier of the authentication event executed by the client application.",
			"routing": {
				"send": {
					"property": "assertionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Authentication Instant",
			"name": "authenticationInstant",
			"type": "string",
			"default": "",
			"description": "A sender-generated value that indicates the date and time that the signer was authenticated.",
			"routing": {
				"send": {
					"property": "authenticationInstant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Authentication Method",
			"name": "authenticationMethod",
			"type": "string",
			"default": "",
			"description": "Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.",
			"routing": {
				"send": {
					"property": "authenticationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Client UR Ls",
			"name": "clientURLs",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "clientURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Client User ID",
			"name": "clientUserId",
			"type": "string",
			"default": "",
			"description": "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
			"routing": {
				"send": {
					"property": "clientUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Frame Ancestors",
			"name": "frameAncestors",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "frameAncestors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Message Origins",
			"name": "messageOrigins",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "messageOrigins",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Ping Frequency",
			"name": "pingFrequency",
			"type": "string",
			"default": "",
			"description": "Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.",
			"routing": {
				"send": {
					"property": "pingFrequency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Ping URL",
			"name": "pingUrl",
			"type": "string",
			"default": "",
			"description": "The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.",
			"routing": {
				"send": {
					"property": "pingUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Recipient ID",
			"name": "recipientId",
			"type": "string",
			"default": "",
			"description": "Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.",
			"routing": {
				"send": {
					"property": "recipientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "Security Domain",
			"name": "securityDomain",
			"type": "string",
			"default": "",
			"description": "The domain in which the user authenticated.",
			"routing": {
				"send": {
					"property": "securityDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"description": "The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"type": "string",
			"default": "",
			"description": "The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.",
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "X Frame Options",
			"name": "xFrameOptions",
			"type": "string",
			"default": "",
			"description": "Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.",
			"routing": {
				"send": {
					"property": "xFrameOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "X Frame Options Allow From URL",
			"name": "xFrameOptionsAllowFromUrl",
			"type": "string",
			"default": "",
			"description": "When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.",
			"routing": {
				"send": {
					"property": "xFrameOptionsAllowFromUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Envelope Recipient Shared View"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/views/console",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Account Console View"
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
						"Envelope Views"
					],
					"operation": [
						"Views Post Account Console View"
					]
				}
			}
		},
		{
			"displayName": "Envelope ID",
			"name": "envelopeId",
			"type": "string",
			"default": "",
			"description": "The ID of an envelope. If the envelope has been sent, the endpoint returns a URL for a view of the documents. If the envelope has not yet been sent, the endpoint returns a URL for the sender view.\n\nThis property is optional. If no value is provided, the endpoint returns a URL for the front page of the demo UI.",
			"routing": {
				"send": {
					"property": "envelopeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Account Console View"
					]
				}
			}
		},
		{
			"displayName": "Return URL",
			"name": "returnUrl",
			"type": "string",
			"default": "",
			"description": "The URL to which the user should be redirected. This is only used when the `envelopeId` is specified as a draft envelope. In this case, the endpoint returns a URL for the sender view. When the user exits the sender view, they will be redirected to the `returnUrl` value. If no value is provided, there is no option to leave the sender view.\n\nIn other cases, the user is not redirected out of the console view.",
			"routing": {
				"send": {
					"property": "returnUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Views"
					],
					"operation": [
						"Views Post Account Console View"
					]
				}
			}
		},
];
