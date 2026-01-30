
import { Command } from '@oclif/core'
import { MetaAdapter } from '../../lib/adapters/meta-adapter.js'

export default class MetaAuth extends Command {
    static description = 'Authenticate with Meta (Facebook/Instagram)'

    static examples = [
        '<%= config.bin %> <%= command.id %>',
    ]

    public async run(): Promise<void> {
        const adapter = new MetaAdapter()
        try {
            await adapter.authenticate()
            this.log('Authentication setup complete.')
        } catch (error: any) {
            this.error(error.message)
        }
    }
}
