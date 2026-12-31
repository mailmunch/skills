---
name: mailmunch-get-started
description: First steps after connecting Mailmunch. Use when the user has just connected Mailmunch, asks what it can do, or doesn't know where to start.
---

# Get started with Mailmunch

<!-- standalone:connect -->
## Connect Mailmunch first

This skill works in the user's own Mailmunch account. Use the first option that fits:

1. **Mailmunch tools are already here** (names like `list_sites`, `create_form`). Use them. The steps below name them.
2. **You can run commands.** Use the Mailmunch command line tool. The section "With the command line tool" below gives the commands.
   - Run `mailmunch whoami --json`. If the command doesn't exist, ask the user if you may install it, then run `npm install -g @mailmunch/cli` (needs Node 20 or newer).
   - Not logged in: run `mailmunch login --json`, or `mailmunch signup --json` if they have no account. Either one returns a link. Show it to the user to approve in their browser, then run `mailmunch login --wait --json`.
   - The normal login can only make drafts. Sending or switching things on needs `mailmunch login --access publish`; ask for that only when the user wants to go live.
   - Never ask for or type the user's password.
3. **Neither.** Ask the user to add the connector `https://mcp.mailmunch.com/mcp` to their assistant and sign in (steps: https://www.mailmunch.com/ai), then carry on once the tools appear.
<!-- /standalone:connect -->

1. Call `list_sites` to see which Mailmunch sites this connection can reach. If there is more than one, ask which site to work on and use that site for the rest of the conversation.
2. Call `get_account_overview` for that site for contacts and recent results, and `get_account_limits` for the plan and whether a sender is verified. Then `list_lists`, `list_forms`, `list_landing_pages`, `list_emails` and `list_journeys` for what exists and what is switched on.
3. Give the user a short summary in plain words: how many contacts, the main lists, what is switched on, and anything that needs attention (for example no verified sender address, or a form with no welcome email).
4. Say what to do first. If no sender address is verified, that comes first, because no email can go out without it. Then offer two or three next steps that fit what you found, such as:
   - "Add a sign-up popup with a welcome email"
   - "Draft this month's newsletter"
   - "Build a landing page for a launch or offer"
   - "Show how my last emails performed"

What this connection can do depends on the permission the user picked when connecting: see the account, make drafts, or also send and switch things on. If a tool says the permission is too low, tell the user they can reconnect Mailmunch with a higher level.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Sites | `mailmunch sites list`, then `mailmunch sites use <site-id>` |
| No site yet | `mailmunch sites create example.com` |
| Overview and plan | `mailmunch reports overview`, `mailmunch sites limits` |
| What exists | `mailmunch senders list`, `mailmunch lists list`, `mailmunch forms list`, `mailmunch pages list`, `mailmunch emails list` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.
<!-- /standalone:cli -->
