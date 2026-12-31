---
name: mailmunch-signup-form-and-welcome-email
description: Set up a sign-up form or popup on the user's website plus a welcome email or welcome series in Mailmunch. Use when the user wants to grow their list, add a popup, or greet new subscribers.
---

# Sign-up form and welcome email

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

Goal: a form that collects sign-ups into a list, a welcome email (or short series) for people who join, and the install code for the website. Everything is created switched off until the user says to switch it on. If the user isn't there to answer, use what their site or project already says, keep everything switched off, and list what you assumed and what you still need from them.

1. **Site and list.** `list_sites`, then `list_lists`. Use the list the user names, or suggest one; create it with `create_list` only if they want a new one. A form with a special offer is better off with its own list, because the welcome email goes to everyone who joins the list.
2. **Plan check.** `get_account_limits` to confirm forms and welcome emails are within the plan. Check early for what sending needs: a verified sender address (`list_senders`; `add_sender` if none). Also save the business's postal address with `update_site_settings`: emails go out without it, but many countries require it in marketing emails. You can build everything without either, but tell the user.
3. **Form.** Ask what kind (popup, embedded, top bar, slide-in) and the offer, if any (discount, guide, updates).
   - To start from a design, show options with `list_form_templates` and let the user pick.
   - Or design from scratch with `create_form` without a template.
   - Show the result (the preview, or the form's `shareableLink` from `get_form`) and adjust with `edit_form` until the user is happy.
   - Timing: a popup shows at whichever comes first, its delay (10 seconds unless changed) or the visitor leaving (on phones, switching away from the tab). For a leave-only popup, turn on `exitIntent` and set `delaySeconds` to 600, the most allowed, or have the user turn off "Show on Page Load" in the form's Behavior settings in the dashboard. `scrollPercent` only counts if "Show on Page Scroll" is on there. Embedded forms are always visible, so timing doesn't apply to them.
4. **Welcome email.** Check `list_emails` (kind welcome) first: if this list already has one, change that instead of adding a second. Otherwise create it with `draft_email` (kind welcome) for the same list, or `draft_drip_series` / `draft_journey` (trigger: joined the list) for a series. Write it in the user's voice; keep the first email short and deliver anything promised on the form.
5. **Test.** Offer `send_test_email`. Tests only go to the site's own verified sender addresses.
6. **Install.** `get_install_code` and explain where it goes (for example the site header, or the Mailmunch app for their platform). An embedded form also needs its own snippet, `embedCode` from `get_form`, where the form should appear. Give the user both.
7. **Switch on.** Only when the user clearly says so, use `switch_form`, and `switch_welcome_email`, `switch_drip_series` or `switch_journey` for the emails. These tools first return a plan: show it in plain words and wait for a clear yes before confirming.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Site and list | `mailmunch sites list`, `mailmunch lists list` |
| Plan check | `mailmunch sites limits` |
| Designs | `mailmunch forms templates --type popup` |
| Form | `mailmunch forms create --type popup --headline "..." --description "..." --button "..." --list <list-id>` |
| Change it | `mailmunch forms get <form-id>` (slots and embed code), `mailmunch forms edit <form-id> --text <slot>="..."` |
| When it shows | `mailmunch forms settings <form-id> --delay 10 --exit-intent on` |
| Welcome email | `mailmunch emails draft --kind welcome --list <list-id> --subject "..." --heading "..." --paragraph "..."` |
| Sender | `mailmunch senders list`, `mailmunch senders add <email>` |
| Postal address | `mailmunch sites settings` shows it, `mailmunch sites update --address "..." --city "..." --zip "..." --country "..."` saves it |
| Test | `mailmunch emails test <email-id> --to <verified-sender>` |
| Install | `mailmunch sites install-code` |
| Switch on | `mailmunch forms on <form-id>`, `mailmunch emails welcome-on <email-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

The command line tool makes a single welcome email. A series or automation needs the connector or the Mailmunch dashboard.
<!-- /standalone:cli -->
