---
name: mailmunch-waitlist-page
description: Put up a waitlist, coming-soon or early-access page that collects emails and sends a confirmation, hosted by Mailmunch. Use when the user is launching a product and wants to gather interest before it is ready, or needs a page without building or hosting one.
---

# Launch a waitlist page

The result is a hosted page with a sign-up form, a list of the people who joined, and a welcome email that confirms their place. No website or backend is needed. Everything starts unpublished. If the user isn't there to answer, use what their site or project already says, keep everything switched off, and list what you assumed and what you still need from them.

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

## Steps

1. **Brief.** Product name, one sentence on what it does and for whom, and what people get for joining (early access, a launch discount, updates). Use what the user or their project already says. Don't invent launch dates, user counts or testimonials.
2. **List.** Make one just for this launch with `create_list`, such as "Acme waitlist", so it can be emailed separately later.
3. **Page.** `create_landing_page` with a short headline, one sentence under it, two to four points and a button such as "Join the waitlist". Set the thank-you message too. Show the preview and refine with `edit_landing_page`.
4. **Search title and address.** Set the search title and description with `update_landing_page_settings`. A short `slug` only works if the site has its own landing page domain, set in the dashboard. Otherwise Mailmunch gives the page a fixed address, and a call that includes a slug is refused as a whole.
5. **Confirmation email.** `draft_email`, kind welcome, for the same list: say they're on the list and what happens next. You can write it now, but nothing can be sent without a verified sender address (`list_senders`; `add_sender` if none). Also save the business's postal address with `update_site_settings`: emails go out without it, but many countries require it in marketing emails.
6. **Publish.** Only when the user says so: `switch_landing_page` and `switch_welcome_email`. Each returns a plan first; show it and wait for a clear yes. Then give the user the page link.
7. **On launch day,** email the list with `draft_email` and `send_broadcast`, again only after a clear yes.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| List | `mailmunch lists create "Acme waitlist"` |
| Page | `mailmunch pages create --headline "..." --subheadline "..." --bullet "..." --button "Join the waitlist" --list <list-id> --success-message "..."` |
| Change | `mailmunch pages get <page-id>` (slots), `mailmunch pages edit <page-id> --text <slot>="..."` |
| Search title | `mailmunch pages settings <page-id> --seo-title "..."` (`--slug <slug>` only with your own page domain) |
| Sender | `mailmunch senders list`, `mailmunch senders add <email>` |
| Postal address | `mailmunch sites settings` shows it, `mailmunch sites update --address "..." --city "..." --zip "..." --country "..."` saves it |
| Confirmation email | `mailmunch emails draft --kind welcome --list <list-id> --subject "..." --heading "..." --paragraph "..."` |
| Publish | `mailmunch pages publish <page-id>`, `mailmunch emails welcome-on <email-id>` |
| Launch day | `mailmunch emails draft ... --list <list-id>`, then `mailmunch emails send <email-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.
<!-- /standalone:cli -->
