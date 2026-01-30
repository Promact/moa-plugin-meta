
import { Args, Command, Flags } from '@oclif/core'
import { MetaAdapter } from '../../lib/adapters/meta-adapter.js'

export default class MetaList extends Command {
    static description = 'List Meta entities (campaigns, adsets, ads)'

    static examples = [
        '<%= config.bin %> <%= command.id %> campaigns',
        '<%= config.bin %> <%= command.id %> adsets --account-id=act_12345678',
    ]

    static args = {
        entity: Args.string({ description: 'Entity type to list (campaigns, adsets, ads)', required: true }),
    }

    static flags = {
        'account-id': Flags.string({ char: 'a', description: 'Ad Account ID (e.g., act_12345678)' }),
        limit: Flags.integer({ char: 'l', description: 'Number of results to return', default: 25 }),
    }

    public async run(): Promise<void> {
        const { args, flags } = await this.parse(MetaList)

        const adapter = new MetaAdapter()
        try {
            const results = await adapter.listEntities(args.entity, {
                accountId: flags['account-id'],
                limit: flags.limit,
            })

            if (results.length === 0) {
                this.log('No results found.')
                return
            }

            console.table(results)
        } catch (error: any) {
            this.error(error.message)
        }
    }
}
