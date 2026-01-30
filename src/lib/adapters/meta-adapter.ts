
import { SaasProvider, AuthManager, createHttpClient, HttpClient } from '@promactinfo/moa-cli';
import * as inquirer from '@inquirer/prompts';

export class MetaAdapter implements SaasProvider {
    name = 'meta';
    private httpClient: HttpClient | null = null;
    private authManager: AuthManager;
    private apiVersion = 'v19.0';
    private baseUrl = 'https://graph.facebook.com';

    constructor() {
        this.authManager = new AuthManager();
    }

    async authenticate(): Promise<void> {
        console.log('To get a Meta Access Token, visit the Graph API Explorer: https://developers.facebook.com/tools/explorer/');

        const token = await inquirer.password({
            message: 'Enter your Meta User Access Token:',
        });

        // Verify token
        try {
            const client = createHttpClient({
                baseURL: this.baseUrl,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Check /me endpoint
            await client.get(`/${this.apiVersion}/me?fields=id,name`);

            await this.authManager.setCredentials(this.name, {
                token,
                tokenType: 'bearer'
            });

            console.log('✅ Successfully authenticated with Meta!');
        } catch (error: any) {
            throw new Error(`Authentication failed: ${error.message}`);
        }
    }

    private async getClient(): Promise<HttpClient> {
        if (this.httpClient) return this.httpClient;

        const token = await this.authManager.getToken(this.name);
        if (!token) {
            throw new Error('Not authenticated. Please run "moa meta:auth" first.');
        }

        this.httpClient = createHttpClient({
            baseURL: this.baseUrl,
            provider: this.name,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        return this.httpClient;
    }

    async getEntity(entityType: string, id: string): Promise<any> {
        const client = await this.getClient();

        switch (entityType.toLowerCase()) {
            case 'campaign':
            case 'campaigns':
                const response = await client.get(`/${this.apiVersion}/${id}?fields=id,name,status,objective`);
                return response.data;
            case 'adset':
            case 'adsets':
                const adset = await client.get(`/${this.apiVersion}/${id}?fields=id,name,status,daily_budget`);
                return adset.data;
            case 'ad':
            case 'ads':
                const ad = await client.get(`/${this.apiVersion}/${id}?fields=id,name,status,creative`);
                return ad.data;
            default:
                throw new Error(`Unsupported entity type: ${entityType}`);
        }
    }

    async listEntities(entityType: string, filters: any = {}): Promise<any[]> {
        const client = await this.getClient();
        // For Meta, we typically list objects belonging to an Ad Account. 
        // We need an Ad Account ID. If not provided, we might try to fetch the first one from /me/adaccounts

        let accountId = filters.accountId;
        if (!accountId) {
            // Fetch first ad account
            const me = await client.get(`/${this.apiVersion}/me?fields=adaccounts{id,name}`);
            const accounts = me.data.adaccounts?.data;
            if (!accounts || accounts.length === 0) {
                throw new Error('No Ad Accounts found for this user.');
            }
            accountId = accounts[0].id; // e.g., act_12345678
            // console.log(`Using default Ad Account: ${accounts[0].name} (${accountId})`);
        }

        const limit = filters.limit || 25;

        switch (entityType.toLowerCase()) {
            case 'campaign':
            case 'campaigns':
                const campaigns = await client.get(`/${this.apiVersion}/${accountId}/campaigns`, {
                    params: {
                        fields: 'id,name,status,objective',
                        limit
                    }
                });
                return campaigns.data.data;
            case 'adset':
            case 'adsets':
                const adsets = await client.get(`/${this.apiVersion}/${accountId}/adsets`, {
                    params: {
                        fields: 'id,name,status,daily_budget',
                        limit
                    }
                });
                return adsets.data.data;
            case 'ad':
            case 'ads':
                const ads = await client.get(`/${this.apiVersion}/${accountId}/ads`, {
                    params: {
                        fields: 'id,name,status',
                        limit
                    }
                });
                return ads.data.data;
            default:
                throw new Error(`Unsupported entity type: ${entityType}`);
        }
    }
}
