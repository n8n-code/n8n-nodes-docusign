import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DocusignApi implements ICredentialType {
        name = 'N8nDevDocusignApi';

        displayName = 'Docusign API';

        icon: Icon = { light: 'file:../nodes/Docusign/docusign.png', dark: 'file:../nodes/Docusign/docusign.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://www.docusign.net/restapi',
                        required: true,
                        placeholder: 'https://www.docusign.net/restapi',
                        description: 'The base URL of your Docusign API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
