---
name: mailmunch-landing-page
description: Build a landing page in Mailmunch from a description or a template, preview it, and publish it. Use when the user wants a launch page, lead magnet page, waitlist or offer page that collects sign-ups.
---

# Landing page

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

A Mailmunch landing page collects sign-ups into a list, is hosted by Mailmunch, and opens in the Mailmunch page builder for later edits.

1. **Brief.** Ask for the purpose, the offer, the audience, and the list that sign-ups should join (`list_lists`).
2. **Start point.** Show designs with `list_landing_page_templates`, or build from the description with `create_landing_page` without a template. Use the user's words, brand colours and pictures (`upload_image`).
3. **Review.** Show the page preview and change copy, colours or sections with `edit_landing_page` until the user is happy. `update_landing_page_settings` sets the search title and description. A short `slug` only works if the site has its own landing page domain, set in the dashboard. Otherwise Mailmunch gives the page a fixed address, and a call that includes a slug is refused as a whole.
4. **Follow-up.** Offer a welcome email for people who sign up (`draft_email`, kind welcome). Sending needs a verified sender address (`list_senders`; `add_sender` if none). Also save the business's postal address with `update_site_settings`: emails go out without it, but many countries require it in marketing emails.
5. **Publish.** Only when the user clearly says so, use `switch_landing_page`. It first returns a plan: show it in plain words and wait for a clear yes before confirming. Then give the user the page link.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| List | `mailmunch lists list` |
| Designs | `mailmunch pages templates --search <word>` |
| Create | `mailmunch pages create --headline "..." --subheadline "..." --button "..." --list <list-id>` |
| Change | `mailmunch pages get <page-id>` (slots), `mailmunch pages edit <page-id> --text <slot>="..."` |
| Search title | `mailmunch pages settings <page-id> --seo-title "..."` (`--slug <slug>` only with your own page domain) |
| Welcome email | `mailmunch emails draft --kind welcome --list <list-id> --subject "..." --heading "..." --paragraph "..."` |
| Sender | `mailmunch senders list`, `mailmunch senders add <email>` |
| Postal address | `mailmunch sites settings` shows it, `mailmunch sites update --address "..." --city "..." --zip "..." --country "..."` saves it |
| Publish | `mailmunch pages publish <page-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

The command line tool takes pictures as web addresses (`--logo`, `--image`); it can't upload files.
<!-- /standalone:cli -->
