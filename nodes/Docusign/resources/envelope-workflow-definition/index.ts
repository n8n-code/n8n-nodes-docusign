import type { INodeProperties } from 'n8n-workflow';

export const envelopeWorkflowDefinitionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					]
				}
			},
			"options": [
				{
					"name": "Envelope Workflow Definition v2 Delete Envelope Workflow Definition",
					"value": "Envelope Workflow Definition v2 Delete Envelope Workflow Definition",
					"action": "Delete the workflow definition for an envelope.",
					"description": "Deletes the specified envelope's workflow definition if it has one.\n\n**Note:** If the envelope was scheduled to be sent, this endpoint will cancel the scheduled send and the envelope status will be reset to \n`created`. To resend the envelope, call the update the status to `sent` with the [Envelopes::Update](/docs/esign-rest-api/reference/envelopes/envelopes/update/) method.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Envelope Workflow Definition v2 Get Envelope Workflow Definition",
					"value": "Envelope Workflow Definition v2 Get Envelope Workflow Definition",
					"action": "Returns the workflow definition for an envelope.",
					"description": "Returns the workflow definition for the envelope specified by `envelopeId`. If the envelope does not have a workflow object, this method returns a 404.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Envelope Workflow Definition v2 Put Envelope Workflow Definition",
					"value": "Envelope Workflow Definition v2 Put Envelope Workflow Definition",
					"action": "Updates the workflow definition for an envelope.",
					"description": "Updates the specified envelope's workflow.\n\nYou can use this endpoint to add scheduled sending to a draft envelope. You can also update the scheduled sending for a sent envelope if the scheduled sending countdown is in progress. In that case, the envelope will be reset to a draft state.\n\nYou can also add delayed routing to a draft envelope or a sent envelope that has not started workflow processing.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Envelope Workflow Scheduled Sending Delete Envelope Scheduled Sending Definition",
					"value": "Envelope Workflow Scheduled Sending Delete Envelope Scheduled Sending Definition",
					"action": "Deletes the scheduled sending rules for the envelope's workflow.",
					"description": "Deletes the scheduled sending rules for an envelope's workflow. You cannot call this endpoint once the scheduled sending countdown has begun.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Envelope Workflow Scheduled Sending Get Envelope Scheduled Sending Definition",
					"value": "Envelope Workflow Scheduled Sending Get Envelope Scheduled Sending Definition",
					"action": "Returns the scheduled sending rules for an envelope's workflow definition.",
					"description": "Given a template and a workflow step, returns the scheduled sending rules for that workflow step.\n\n**Note:** If the workflow step does not have a scheduled sending object, this method returns a 404.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition",
					"value": "Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition",
					"action": "Updates the scheduled sending rules for an envelope's workflow.",
					"description": "Updates the scheduled sending rules for an envelope's workflow. The envelope must have an existing workflow object.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Envelope Workflow Step Post Envelope Workflow Step Definition",
					"value": "Envelope Workflow Step Post Envelope Workflow Step Definition",
					"action": "Adds a new step to an envelope's workflow.",
					"description": "Adds a new step to an envelope's workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps"
						}
					}
				},
				{
					"name": "Envelope Workflow Step Delete Envelope Workflow Step Definition",
					"value": "Envelope Workflow Step Delete Envelope Workflow Step Definition",
					"action": "Deletes a workflow step from an envelope's workflow definition.",
					"description": "Deletes the workflow step specified by `workflowStepId` from an envelope specified by `envelopeId`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Envelope Workflow Step Get Envelope Workflow Step Definition",
					"value": "Envelope Workflow Step Get Envelope Workflow Step Definition",
					"action": "Returns a specified workflow step for a specified template.",
					"description": "Returns a workflow step specified by `workflowStepId` for an envelope specified by `envelopeId`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Envelope Workflow Step Put Envelope Workflow Step Definition",
					"value": "Envelope Workflow Step Put Envelope Workflow Step Definition",
					"action": "Updates the specified workflow step for an envelope.",
					"description": "Updates the workflow step specified by `workflowStepId` for an envelope.\n\nYou can use this endpoint to add or update delayed routing for a draft envelope. You can add or update delayed routing for a sent envelope as long as the previous workflow step has not been completed.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition",
					"value": "Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition",
					"action": "Deletes the delayed routing rules for the specified envelope workflow step.",
					"description": "Delete the delayed routing object for an envelope's workflow step. You cannot call this endpoint once the delay is in progress. As a workaround, you can update the delay or send time to one minute in the future using the [updateEnvelopeDelayedRoutingDefinition](/docs/esign-rest-api/reference/envelopes/envelopeworkflowdefinition/updateEnvelopeDelayedRoutingDefinition/) endpoint. \n\n**Note:** After deleting the delayed routing object, the workflow step still contains the `pause_before` action. Once the workflow step is reached, you will need to [unpause the envelope](/docs/esign-rest-api/how-to/unpause-workflow/). If you want to delete the step entirely, use [deleteEnvelopeWorkflowStepDefinition](/docs/esign-rest-api/reference/envelopes/envelopeworkflowdefinition/deleteenvelopeworkflowstepdefinition/) instead.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				},
				{
					"name": "Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition",
					"value": "Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition",
					"action": "Returns the delayed routing rules for an envelope's workflow step definition.",
					"description": "Given an envelope and a workflow step, returns the delayed routing rules for that workflow step.\n\n**Note:** If the workflow step does not have a delayed routing object, this method returns a 404.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				},
				{
					"name": "Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition",
					"value": "Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition",
					"action": "Updates the delayed routing rules for an envelope's workflow step definition.",
					"description": "Updates the delayed routing rules for an envelope's workflow step definition.\n\nYou can use this endpoint to add delayed routing to a draft envelope or a sent envelope (as long as the previous workflow step has not yet been completed). You can also update the delayed routing rule for an envelope, as long as the delay is not yet complete. If you update the delayed routing rule while the delay is already in progress, the countdown will reset.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/envelopes/{{$parameter[\"envelopeId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				},
				{
					"name": "Template Workflow Definition Delete Template Workflow Definition",
					"value": "Template Workflow Definition Delete Template Workflow Definition",
					"action": "Delete the workflow definition for a template.",
					"description": "Deletes the specified template's workflow definition if it has one.\n\n**Note:** If the specified template does not have a workflow definition, this endpoint returns a 200 response.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Template Workflow Definition Get Template Workflow Definition",
					"value": "Template Workflow Definition Get Template Workflow Definition",
					"action": "Returns the workflow definition for a template.",
					"description": "Returns the workflow definition for the template specified by `templateId`. If the template does not have a workflow object, this method returns a 404.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Template Workflow Definition Put Template Workflow Definition",
					"value": "Template Workflow Definition Put Template Workflow Definition",
					"action": "Updates the workflow definition for a template.",
					"description": "Updates the specified template's workflow definition.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow"
						}
					}
				},
				{
					"name": "Template Workflow Scheduled Sending Delete Template Scheduled Sending Definition",
					"value": "Template Workflow Scheduled Sending Delete Template Scheduled Sending Definition",
					"action": "Deletes the scheduled sending rules for the template's workflow.",
					"description": "Deletes the scheduled sending rules for the template's workflow.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Template Workflow Scheduled Sending Get Template Scheduled Sending Definition",
					"value": "Template Workflow Scheduled Sending Get Template Scheduled Sending Definition",
					"action": "Returns the scheduled sending rules for a template's workflow definition.",
					"description": "Given a template specified by `templateId`, returns the scheduled sending rules for that template's workflow object.\n\n**Note:** If the template's workflow does not have a scheduled sending object, this method returns a 404.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Template Workflow Scheduled Sending Put Template Scheduled Sending Definition",
					"value": "Template Workflow Scheduled Sending Put Template Scheduled Sending Definition",
					"action": "Updates the scheduled sending rules for a template's workflow definition.",
					"description": "Updates the scheduled sending rules for a template's workflow definition.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/scheduledSending"
						}
					}
				},
				{
					"name": "Template Workflow Step Post Template Workflow Step Definition",
					"value": "Template Workflow Step Post Template Workflow Step Definition",
					"action": "Adds a new step to a template's workflow.",
					"description": "Adds a new step to a template's workflow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps"
						}
					}
				},
				{
					"name": "Template Workflow Step Delete Template Workflow Step Definition",
					"value": "Template Workflow Step Delete Template Workflow Step Definition",
					"action": "Deletes a workflow step from an template's workflow definition.",
					"description": "Deletes a workflow step from an template's workflow definition.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Template Workflow Step Get Template Workflow Step Definition",
					"value": "Template Workflow Step Get Template Workflow Step Definition",
					"action": "Returns a specified workflow step for a specified envelope.",
					"description": "Returns a workflow step specified by `workflowStepId` for a template specified by `templateId`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Template Workflow Step Put Template Workflow Step Definition",
					"value": "Template Workflow Step Put Template Workflow Step Definition",
					"action": "Updates a specified workflow step for a template.",
					"description": "Updates a specified workflow step for a template.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}"
						}
					}
				},
				{
					"name": "Template Workflow Delayed Routing Delete Template Delayed Routing Definition",
					"value": "Template Workflow Delayed Routing Delete Template Delayed Routing Definition",
					"action": "Deletes the delayed routing rules for the specified template workflow step.",
					"description": "Deletes the delayed routing rules for the specified template workflow step.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				},
				{
					"name": "Template Workflow Delayed Routing Get Template Delayed Routing Definition",
					"value": "Template Workflow Delayed Routing Get Template Delayed Routing Definition",
					"action": "Returns the delayed routing rules for a template's workflow step definition.",
					"description": "Given a template and a workflow step, returns the delayed routing rules for that workflow step.\n\n**Note:** If the workflow step does not have a delayed routing object, this method returns a 404.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				},
				{
					"name": "Template Workflow Delayed Routing Put Template Delayed Routing Definition",
					"value": "Template Workflow Delayed Routing Put Template Delayed Routing Definition",
					"action": "Updates the delayed routing rules for a template's workflow step.",
					"description": "Updates the scheduled sending rules for a template's workflow.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/templates/{{$parameter[\"templateId\"]}}/workflow/steps/{{$parameter[\"workflowStepId\"]}}/delayedRouting"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Delete Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Delete Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Delete Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Get Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Get Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Get Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Current Workflow Step ID",
			"name": "currentWorkflowStepId",
			"type": "string",
			"default": "",
			"description": "The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.",
			"routing": {
				"send": {
					"property": "currentWorkflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Sending",
			"name": "scheduledSending",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the scheduled sending settings for the envelope.",
			"routing": {
				"send": {
					"property": "scheduledSending",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Status",
			"name": "workflowStatus",
			"type": "string",
			"default": "",
			"description": "The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress",
			"routing": {
				"send": {
					"property": "workflowStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Steps",
			"name": "workflowSteps",
			"type": "json",
			"default": "[\n  {\n    \"delayedRouting\": {\n      \"rules\": [\n        {}\n      ]\n    },\n    \"recipientRouting\": {\n      \"rules\": {\n        \"conditionalRecipients\": [\n          {\n            \"conditions\": [\n              {\n                \"filters\": [\n                  {}\n                ]\n              }\n            ],\n            \"recipientGroup\": {\n              \"recipients\": [\n                {}\n              ]\n            }\n          }\n        ]\n      }\n    }\n  }\n]",
			"description": "An array of workflow steps.",
			"routing": {
				"send": {
					"property": "workflowSteps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Definition v2 Put Envelope Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Delete Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Delete Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Delete Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Get Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Get Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Get Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Bulk List ID",
			"name": "bulkListId",
			"type": "string",
			"default": "",
			"description": "The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.",
			"routing": {
				"send": {
					"property": "bulkListId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Scheduled Sending Put Envelope Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "string",
			"default": "",
			"description": "Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Completed Date",
			"name": "completedDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "completedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Delayed Routing",
			"name": "delayedRouting",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the delayed routing settings for the workflow step.",
			"routing": {
				"send": {
					"property": "delayedRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"type": "string",
			"default": "",
			"description": "The unique ID of the item being triggered.",
			"routing": {
				"send": {
					"property": "itemId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Recipient Routing",
			"name": "recipientRouting",
			"type": "json",
			"default": "{\n  \"rules\": {\n    \"conditionalRecipients\": [\n      {\n        \"conditions\": [\n          {\n            \"filters\": [\n              {}\n            ]\n          }\n        ],\n        \"recipientGroup\": {\n          \"recipients\": [\n            {}\n          ]\n        }\n      }\n    ]\n  }\n}",
			"description": "Describes the recipient routing rules.",
			"routing": {
				"send": {
					"property": "recipientRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Trigger On Item",
			"name": "triggerOnItem",
			"type": "string",
			"default": "",
			"description": "The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`",
			"routing": {
				"send": {
					"property": "triggerOnItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Triggered Date",
			"name": "triggeredDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "triggeredDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for this workflow step.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "workflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Post Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Delete Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Delete Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Delete Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Delete Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Get Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Get Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Get Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Get Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "string",
			"default": "",
			"description": "Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Completed Date",
			"name": "completedDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "completedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Delayed Routing",
			"name": "delayedRouting",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the delayed routing settings for the workflow step.",
			"routing": {
				"send": {
					"property": "delayedRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"type": "string",
			"default": "",
			"description": "The unique ID of the item being triggered.",
			"routing": {
				"send": {
					"property": "itemId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Recipient Routing",
			"name": "recipientRouting",
			"type": "json",
			"default": "{\n  \"rules\": {\n    \"conditionalRecipients\": [\n      {\n        \"conditions\": [\n          {\n            \"filters\": [\n              {}\n            ]\n          }\n        ],\n        \"recipientGroup\": {\n          \"recipients\": [\n            {}\n          ]\n        }\n      }\n    ]\n  }\n}",
			"description": "Describes the recipient routing rules.",
			"routing": {
				"send": {
					"property": "recipientRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Trigger On Item",
			"name": "triggerOnItem",
			"type": "string",
			"default": "",
			"description": "The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`",
			"routing": {
				"send": {
					"property": "triggerOnItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Triggered Date",
			"name": "triggeredDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "triggeredDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for this workflow step.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "workflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Step Put Envelope Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Delete Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Get Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/envelopes/{envelopeId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Envelope Workflow Delayed Routing Put Envelope Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Delete Template Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Delete Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Delete Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Get Template Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Get Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Get Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Current Workflow Step ID",
			"name": "currentWorkflowStepId",
			"type": "string",
			"default": "",
			"description": "The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.",
			"routing": {
				"send": {
					"property": "currentWorkflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Sending",
			"name": "scheduledSending",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the scheduled sending settings for the envelope.",
			"routing": {
				"send": {
					"property": "scheduledSending",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Status",
			"name": "workflowStatus",
			"type": "string",
			"default": "",
			"description": "The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress",
			"routing": {
				"send": {
					"property": "workflowStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Steps",
			"name": "workflowSteps",
			"type": "json",
			"default": "[\n  {\n    \"delayedRouting\": {\n      \"rules\": [\n        {}\n      ]\n    },\n    \"recipientRouting\": {\n      \"rules\": {\n        \"conditionalRecipients\": [\n          {\n            \"conditions\": [\n              {\n                \"filters\": [\n                  {}\n                ]\n              }\n            ],\n            \"recipientGroup\": {\n              \"recipients\": [\n                {}\n              ]\n            }\n          }\n        ]\n      }\n    }\n  }\n]",
			"description": "An array of workflow steps.",
			"routing": {
				"send": {
					"property": "workflowSteps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Definition Put Template Workflow Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Delete Template Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Delete Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Delete Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Get Template Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Get Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Get Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/workflow/scheduledSending",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Bulk List ID",
			"name": "bulkListId",
			"type": "string",
			"default": "",
			"description": "The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.",
			"routing": {
				"send": {
					"property": "bulkListId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Scheduled Sending Put Template Scheduled Sending Definition"
					]
				}
			}
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "string",
			"default": "",
			"description": "Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Completed Date",
			"name": "completedDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "completedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Delayed Routing",
			"name": "delayedRouting",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the delayed routing settings for the workflow step.",
			"routing": {
				"send": {
					"property": "delayedRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"type": "string",
			"default": "",
			"description": "The unique ID of the item being triggered.",
			"routing": {
				"send": {
					"property": "itemId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Recipient Routing",
			"name": "recipientRouting",
			"type": "json",
			"default": "{\n  \"rules\": {\n    \"conditionalRecipients\": [\n      {\n        \"conditions\": [\n          {\n            \"filters\": [\n              {}\n            ]\n          }\n        ],\n        \"recipientGroup\": {\n          \"recipients\": [\n            {}\n          ]\n        }\n      }\n    ]\n  }\n}",
			"description": "Describes the recipient routing rules.",
			"routing": {
				"send": {
					"property": "recipientRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Trigger On Item",
			"name": "triggerOnItem",
			"type": "string",
			"default": "",
			"description": "The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`",
			"routing": {
				"send": {
					"property": "triggerOnItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Triggered Date",
			"name": "triggeredDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "triggeredDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for this workflow step.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "workflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Post Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Delete Template Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Delete Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Delete Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Delete Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Get Template Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Get Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Get Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Get Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "string",
			"default": "",
			"description": "Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Completed Date",
			"name": "completedDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "completedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Delayed Routing",
			"name": "delayedRouting",
			"type": "json",
			"default": "{\n  \"rules\": [\n    {}\n  ]\n}",
			"description": "A complex element that specifies the delayed routing settings for the workflow step.",
			"routing": {
				"send": {
					"property": "delayedRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"type": "string",
			"default": "",
			"description": "The unique ID of the item being triggered.",
			"routing": {
				"send": {
					"property": "itemId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Recipient Routing",
			"name": "recipientRouting",
			"type": "json",
			"default": "{\n  \"rules\": {\n    \"conditionalRecipients\": [\n      {\n        \"conditions\": [\n          {\n            \"filters\": [\n              {}\n            ]\n          }\n        ],\n        \"recipientGroup\": {\n          \"recipients\": [\n            {}\n          ]\n        }\n      }\n    ]\n  }\n}",
			"description": "Describes the recipient routing rules.",
			"routing": {
				"send": {
					"property": "recipientRouting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Trigger On Item",
			"name": "triggerOnItem",
			"type": "string",
			"default": "",
			"description": "The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`",
			"routing": {
				"send": {
					"property": "triggerOnItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Triggered Date",
			"name": "triggeredDate",
			"type": "string",
			"default": "",
			"description": "The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "triggeredDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for this workflow step.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "workflowStepId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Step Put Template Workflow Step Definition"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Delete Template Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Delete Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Delete Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Delete Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Get Template Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Get Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Get Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Get Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/templates/{templateId}/workflow/steps/{workflowStepId}/delayedRouting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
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
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Workflow Step ID",
			"name": "workflowStepId",
			"required": true,
			"description": "The ID of the workflow step.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Resume Date",
			"name": "resumeDate",
			"type": "string",
			"default": "",
			"description": "The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n",
			"routing": {
				"send": {
					"property": "resumeDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Rules",
			"name": "rules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.",
			"routing": {
				"send": {
					"property": "rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Envelope Workflow Definition"
					],
					"operation": [
						"Template Workflow Delayed Routing Put Template Delayed Routing Definition"
					]
				}
			}
		},
];
