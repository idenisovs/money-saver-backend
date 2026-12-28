# Money Saver

This repository contains the source code and supporting materials for the backend of **Money Saver**, an open-source expense tracking application.

## Prerequisites

- [Node.js and NPM](https://nodejs.org/en)
- [Memcached](https://memcached.org/) *(optional)*

## Get the Code

This repository and its submodules use GitHub SSH URLs. Make sure your GitHub SSH access is configured before cloning or updating.

### Clone

```bash
git clone --recurse-submodules git@github.com:idenisovs/money-saver-backend.git
cd money-saver-backend
```

### Update

From the repository root, run:

```bash
git pull --recurse-submodules
```

## Setup

1. Run `npm run setup`
2. Navigate to `target` directory and set the values within `.env` file:
    - `PORT` — e.g. `9001`;
    - `DATABASE` — path to the **SQLite3** database file, e.g. `/var/databases/money_saver.db`
    - `LOGLEVEL` — one of the log levels supported by [log4js](https://github.com/log4js-node/log4js-node), such as `INFO`, `DEBUG`, or `TRACE`
    - `MEMCACHED` — set to **false** if you want just try and launch the Money Saver
    - `SESSION_KEY` - secret key used to sign the session ID cookie
    - `MEMCACHED_KEY` — secret key for **Memcached** session storage (if in use)

Each key (`SESSION_KEY` and `MEMCACHED_KEY`) must be at least 8 characters long and contain at least 2 uppercase letters, 2 lowercase letters, 2 digits, and 2 special characters. 

Example only: `dfNxQh-Cxsir-WvVNRDJg8A9D85R0Gf5m9lsHy1C21E`. Generate a different key for each setting.

That is a minimal set to run. See the [Configuration](#configuration) section for details

## Run

Start the backend server with:

```bash
npm run start
```

By default, the server will run on the port specified in your `.env` file (e.g. http://localhost:9001).

## Frontend

To use **Money Saver** with a graphical interface, run the [Money Saver Frontend](https://github.com/idenisovs/money-saver-frontend) project.

## Configuration

The backend is configured through the `.env` file. The `.env` file should be placed in same directory where the `daemon.js` file lives, typically, it is the `target/` directory. For example see the [.env.example](.env.example) file.

The `.env` file supports following options:

- `TZ` — timezone for the application, e.g. `UTC`
- `PORT` — port the server listens on, e.g. `9001`
- `HOST` — host the server binds to, e.g. `localhost` (default: `localhost`)
- `DATABASE` — path to the **SQLite3** database file, e.g. `/var/databases/finance.db`
- `LOGLEVEL` — one of the log levels supported by [log4js](https://github.com/log4js-node/log4js-node), such as `INFO`, `DEBUG`, or `TRACE`
- `SESSION_KEY` — secret key for user session storage
    - This is the secret used to sign the session ID cookie
    - Using a secret that cannot be guessed will reduce the ability to hijack a session
    - Good example - `Iwb1Dq91RWT1w8EY*p$6`
- `MEMCACHED` — set to `true` to enable **Memcached** support in Money Saver.
    - It is allowing to store user sessions between reboots of **daemon**
- `MEMCACHED_KEY` — secret key for **Memcached** session storage
    - Enforced by [kruptein](https://www.npmjs.com/package/kruptein) (used internally by `connect-memcached`)
    - The secret must meet the following: at least 8 characters long, 2 uppercase letters, 2 lowercase letters, 2 digits, 2 special characters
    - Good example - `3i55jo3FlB^f!kpdiaUw`

## Command Line Options

Some options can additionally be passed through the command line. A command line option, when passed, **overrides** the corresponding value from the `.env` file. This is intended mostly for development purposes.

The following options are available:

- `--port`, `-p` — port the server listens on (overrides `PORT`)
- `--host` — host the server binds to (overrides `HOST`)
- `--database`, `-b` — path to the **SQLite3** database file (overrides `DATABASE`)
- `--memcached`, `-m` — enable **Memcached** support (overrides `MEMCACHED`)
- `--verbose`, `-v` — run in verbose mode, sets the log level to `INFO`
- `--debug`, `-d` — set the log level to `DEBUG`
- `--trace`, `-t` — set the log level to `TRACE`, extra verbosity level
- `--testable` — run the daemon in testable mode

For example:

```bash
npm run start -- --port 9005 --debug
```

## Authentication

Described in [Authentication](./authentication.md) file.
