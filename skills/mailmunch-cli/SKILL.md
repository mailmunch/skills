---
name: mailmunch-cli
description: Run Mailmunch email marketing from the terminal with the open-source mailmunch command (npm package @mailmunch/cli) - contacts, lists, tags, popups and forms, landing pages, emails and reports. Use when the user mentions the Mailmunch CLI, wants to script or automate Mailmunch, or asks for Mailmunch work where no Mailmunch connector is available.
---

# Mailmunch command line tool

Open source: https://github.com/mailmunch/cli. If Mailmunch connector tools (such as `list_sites`) are already available, prefer them for one-off work in chat, and this for scripts.

## Set up

1. Run `mailmunch whoami --json`. If the command doesn't exist, ask the user if you may install it, then run `npm install -g @mailmunch/cli` (needs Node 20 or newer).
2. Not logged in (exit code 3): run `mailmunch login --json`, or `mailmunch signup --json` if they have no account. Either one returns a link and exit code 6. Show the user the link, then run `mailmunch login --wait --json`. Never ask for or type their password.
3. More than one site: `mailmunch sites list`, then `mailmunch sites use <site-id>`. A new account has none: `mailmunch sites create example.com`.

`mailmunch login` can make drafts. `--access read` only looks. `--access publish` also sends, publishes and deletes; ask for it only when needed.

In Codex, network access and writing to `~/.config/mailmunch-cli` must be allowed in its settings; the tool's README shows how.

## Rules

- **A plan is not done.** Commands that send, publish, switch on or off, or delete print a plan and exit with code 5. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. A plan works once and lasts 10 minutes. Never confirm on your own, scripts included.
- **Use `--json`** and read `status` (`done`, `needs_confirmation`, `waiting`, `error`), `data` and `next`, which suggests the following command.
- **Look up options** with `mailmunch <group> <command> --help`, or `mailmunch --help --json` for everything. Don't guess flags.
- Changing a form or page that is already live shows to visitors at once.

## Common jobs

| Job | Command |
|---|---|
| See what there is | `mailmunch lists list`, `mailmunch forms list`, `mailmunch pages list`, `mailmunch emails list` |
| Add a contact | `mailmunch contacts add sam@example.com --list <list-id> --tag vip` |
| Find contacts | `mailmunch contacts list --joined-days 7` |
| Make a list | `mailmunch lists create "Newsletter"` |
| Make a popup | `mailmunch forms create --type popup --headline "Get 10% off" --list <list-id>` (left out: a new list) |
| Code for the website | `mailmunch sites install-code` |
| Make a landing page | `mailmunch pages create --headline "Spring baking class"` |
| Draft an email | `mailmunch emails draft --subject "Hi" --heading "Hello" --paragraph "Some news." --list <list-id>` |
| Draft a welcome email | the same with `--kind welcome`, sent to people who join that list |
| Sender addresses | `mailmunch senders list`, `mailmunch senders add <email>` |
| Send a test | `mailmunch emails test <email-id> --to <verified-sender>` |
| Send or schedule | `mailmunch emails send <email-id>` |
| See results | `mailmunch reports overview --days 30` |

## Exit codes

0 done, 1 refused, 2 typed wrong or a choice is missing, 3 not logged in, 4 needs more access, 5 plan waiting for a yes, 6 waiting for a person in the browser, 7 try again shortly.

## Not covered

Automations, segments, importing contacts, picture uploads and A/B tests need the Mailmunch connector (https://www.mailmunch.com/ai) or the dashboard.
