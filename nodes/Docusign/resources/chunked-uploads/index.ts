import type { INodeProperties } from 'n8n-workflow';

export const chunkedUploadsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					]
				}
			},
			"options": [
				{
					"name": "Chunked Uploads Post Chunked Uploads",
					"value": "Chunked Uploads Post Chunked Uploads",
					"action": "Initiate a new chunked upload.",
					"description": "This method initiates a new chunked upload with the first part of the content.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/chunked_uploads"
						}
					}
				},
				{
					"name": "Chunked Uploads Delete Chunked Upload",
					"value": "Chunked Uploads Delete Chunked Upload",
					"action": "Deletes a chunked upload.",
					"description": "Deletes a chunked upload that has been committed but not yet consumed.\n\nThis method cannot be used to delete the following types of chunked uploads, which the system deletes automatically:\n\n\n- Chunked uploads that have been consumed by use in another API call.\n- Expired chunked uploads.\n\n**Note:** If you are aware of a chunked upload that can be discarded, the best practice is to explicitly delete it. If you wait for the system to automatically delete it after it expires, the chunked upload will continue to count against your quota.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/chunked_uploads/{{$parameter[\"chunkedUploadId\"]}}"
						}
					}
				},
				{
					"name": "Chunked Uploads Get Chunked Upload",
					"value": "Chunked Uploads Get Chunked Upload",
					"action": "Retrieves metadata about a chunked upload.",
					"description": "Returns the details (but not the content) about a chunked upload.\n\n**Note:** You cannot obtain details about a chunked upload that has expired, been deleted, or consumed by other actions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/chunked_uploads/{{$parameter[\"chunkedUploadId\"]}}"
						}
					}
				},
				{
					"name": "Chunked Uploads Put Chunked Uploads",
					"value": "Chunked Uploads Put Chunked Uploads",
					"action": "Commit a chunked upload.",
					"description": "This method checks the integrity of a chunked upload and then commits it. When this request is successful, the chunked upload is then ready to be referenced in other API calls.\n\nIf the request is unsuccessful, ensure that you have uploaded all of the parts by using the Update method.\n\n**Note:** After you commit a chunked upload, it no longer accepts additional parts.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/chunked_uploads/{{$parameter[\"chunkedUploadId\"]}}"
						}
					}
				},
				{
					"name": "Chunked Uploads Put Chunked Upload Part",
					"value": "Chunked Uploads Put Chunked Upload Part",
					"action": "Add a chunk to an existing chunked upload.",
					"description": "Adds a chunk or part to an existing chunked upload. After you use the Create method to initiate a new chunked upload and upload the first part, \nuse this method to upload subsequent parts.\n\nFor simplicity, DocuSign recommends that you upload the parts in their sequential order ( 1,2, 3, 4, etc.). The Create method adds the first part and assigns it the `sequence` value `0`. As a result, DocuSign recommends that you start with a `sequence` value of `1` when you use this method, and continue uploading parts contiguously until you have uploaded the entirety of the original content to DocuSign.\n\nExample:\n\n\n```\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/1\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/2\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/3\n```\n\n**Note:** You cannot replace a part that DocuSign has already received, or add parts to a chunked upload that is already successfully committed.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2.1/accounts/{{$parameter[\"accountId\"]}}/chunked_uploads/{{$parameter[\"chunkedUploadId\"]}}/{{$parameter[\"chunkedUploadPartSeq\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2.1/accounts/{accountId}/chunked_uploads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Post Chunked Uploads"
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
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Post Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"type": "string",
			"default": "",
			"description": "The ID of the chunked upload.\n\n**Note:** This property is ignored in requests, and overridden with an auto-generated value in responses.",
			"routing": {
				"send": {
					"property": "chunkedUploadId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Post Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Post Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Delete Chunked Upload"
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
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Delete Chunked Upload"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"required": true,
			"description": "The ID of the chunked upload. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Delete Chunked Upload"
					]
				}
			}
		},
		{
			"displayName": "GET /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Get Chunked Upload"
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
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Get Chunked Upload"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"required": true,
			"description": "The ID of the chunked upload. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Get Chunked Upload"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "(Optional) This parameter enables you to include additional attribute data in the response. The valid value for this method is `checksum`, which returns an SHA256 checksum of the content of the chunked upload in the response. You can use compare this checksum against your own checksum of the original content to verify that there are no missing parts before you attempt to commit the chunked upload.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "include",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Get Chunked Upload"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Uploads"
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
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"required": true,
			"description": "(Required) The ID of the chunked upload to commit.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"description": "(Required) You must use this query parameter with the value `commit`, which affirms the request to validate and prepare the chunked upload for use with other API calls.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Uploads"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/{chunkedUploadPartSeq}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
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
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"required": true,
			"description": "The ID of the chunked upload. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload Part Seq",
			"name": "chunkedUploadPartSeq",
			"required": true,
			"description": "The sequence or order of the part in the chunked upload. By default, the sequence of the first part that is uploaded as part of the Create request is `0`.\n\n**Note:** You can add parts out of order. However, the chunked upload must consist of a contiguous series of one or more parts before you can successfully commit it.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
					]
				}
			}
		},
		{
			"displayName": "Chunked Upload ID",
			"name": "chunkedUploadId",
			"type": "string",
			"default": "",
			"description": "The ID of the chunked upload.\n\n**Note:** This property is ignored in requests, and overridden with an auto-generated value in responses.",
			"routing": {
				"send": {
					"property": "chunkedUploadId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Chunked Uploads"
					],
					"operation": [
						"Chunked Uploads Put Chunked Upload Part"
					]
				}
			}
		},
];
