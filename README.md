@promactinfo/moa-plugin-meta
=================

MoA plugin for Meta


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@promactinfo/moa-plugin-meta.svg)](https://npmjs.org/package/@promactinfo/moa-plugin-meta)
[![Downloads/week](https://img.shields.io/npm/dw/@promactinfo/moa-plugin-meta.svg)](https://npmjs.org/package/@promactinfo/moa-plugin-meta)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g @promactinfo/moa-plugin-meta
$ meta COMMAND
running command...
$ meta (--version)
@promactinfo/moa-plugin-meta/0.1.0 win32-x64 node-v22.21.1
$ meta --help [COMMAND]
USAGE
  $ meta COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`meta hello PERSON`](#meta-hello-person)
* [`meta hello world`](#meta-hello-world)
* [`meta help [COMMAND]`](#meta-help-command)
* [`meta meta auth`](#meta-meta-auth)
* [`meta meta list ENTITY`](#meta-meta-list-entity)
* [`meta plugins`](#meta-plugins)
* [`meta plugins add PLUGIN`](#meta-plugins-add-plugin)
* [`meta plugins:inspect PLUGIN...`](#meta-pluginsinspect-plugin)
* [`meta plugins install PLUGIN`](#meta-plugins-install-plugin)
* [`meta plugins link PATH`](#meta-plugins-link-path)
* [`meta plugins remove [PLUGIN]`](#meta-plugins-remove-plugin)
* [`meta plugins reset`](#meta-plugins-reset)
* [`meta plugins uninstall [PLUGIN]`](#meta-plugins-uninstall-plugin)
* [`meta plugins unlink [PLUGIN]`](#meta-plugins-unlink-plugin)
* [`meta plugins update`](#meta-plugins-update)

## `meta hello PERSON`

Say hello

```
USAGE
  $ meta hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ meta hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/Promact/moa-plugin-meta/blob/v0.1.0/src/commands/hello/index.ts)_

## `meta hello world`

Say hello world

```
USAGE
  $ meta hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ meta hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/Promact/moa-plugin-meta/blob/v0.1.0/src/commands/hello/world.ts)_

## `meta help [COMMAND]`

Display help for meta.

```
USAGE
  $ meta help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for meta.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v6.2.37/src/commands/help.ts)_

## `meta meta auth`

Authenticate with Meta (Facebook/Instagram)

```
USAGE
  $ meta meta auth

DESCRIPTION
  Authenticate with Meta (Facebook/Instagram)

EXAMPLES
  $ meta meta auth
```

_See code: [src/commands/meta/auth.ts](https://github.com/Promact/moa-plugin-meta/blob/v0.1.0/src/commands/meta/auth.ts)_

## `meta meta list ENTITY`

List Meta entities (campaigns, adsets, ads)

```
USAGE
  $ meta meta list ENTITY [-a <value>] [-l <value>]

ARGUMENTS
  ENTITY  Entity type to list (campaigns, adsets, ads)

FLAGS
  -a, --account-id=<value>  Ad Account ID (e.g., act_12345678)
  -l, --limit=<value>       [default: 25] Number of results to return

DESCRIPTION
  List Meta entities (campaigns, adsets, ads)

EXAMPLES
  $ meta meta list campaigns

  $ meta meta list adsets --account-id=act_12345678
```

_See code: [src/commands/meta/list.ts](https://github.com/Promact/moa-plugin-meta/blob/v0.1.0/src/commands/meta/list.ts)_

## `meta plugins`

List installed plugins.

```
USAGE
  $ meta plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ meta plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/index.ts)_

## `meta plugins add PLUGIN`

Installs a plugin into meta.

```
USAGE
  $ meta plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into meta.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the META_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the META_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ meta plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ meta plugins add myplugin

  Install a plugin from a github url.

    $ meta plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ meta plugins add someuser/someplugin
```

## `meta plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ meta plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ meta plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/inspect.ts)_

## `meta plugins install PLUGIN`

Installs a plugin into meta.

```
USAGE
  $ meta plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into meta.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the META_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the META_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ meta plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ meta plugins install myplugin

  Install a plugin from a github url.

    $ meta plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ meta plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/install.ts)_

## `meta plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ meta plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ meta plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/link.ts)_

## `meta plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ meta plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ meta plugins unlink
  $ meta plugins remove

EXAMPLES
  $ meta plugins remove myplugin
```

## `meta plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ meta plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/reset.ts)_

## `meta plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ meta plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ meta plugins unlink
  $ meta plugins remove

EXAMPLES
  $ meta plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/uninstall.ts)_

## `meta plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ meta plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ meta plugins unlink
  $ meta plugins remove

EXAMPLES
  $ meta plugins unlink myplugin
```

## `meta plugins update`

Update installed plugins.

```
USAGE
  $ meta plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v5.4.55/src/commands/plugins/update.ts)_
<!-- commandsstop -->
