---
name: mailmunch-email-popup
description: Add an email popup, exit-intent offer, slide-in, announcement bar or newsletter sign-up form to a website or web app, using Mailmunch. Use when the user wants to collect emails on their site, offer a discount for joining a list, or add a newsletter box to a page, footer or blog. Works with any site whose HTML can be edited, including Next.js, React, Astro, WordPress and plain HTML.
---

# Add an email popup or sign-up form

Mailmunch hosts the form and saves the sign-ups to a list. The website only needs one script tag, so don't write your own popup, timers or subscribe endpoint. Everything starts switched off.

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

1. **Agree on the form.** Kind (popup, slide-in, top bar, or embedded in the page) and the offer. Only promise what the user gave you: don't invent discount codes.
2. **Pick the site and list.** `list_sites`, then `list_lists`. If the website isn't there yet, add it with `create_site`.
3. **Create the form** with `create_form`. Take the button colour and wording from the website's own code. Adjust with `edit_form`, and set when it shows (delay, scrolling, about to leave, phones) with `update_form_settings`.
4. **Add the script to the website.** Get it with `get_install_code` and put it once in the `<head>` of the layout every page shares.
   - Keep the tag's `id="mailmunch-script"` and `data-mailmunch-site-id` exactly as given. Without them no form loads.
   - Next.js: put it in the root layout with `next/script`, keeping both attributes. Astro: add `is:inline`. WordPress: the Mailmunch plugin adds it.
   - If the script is already on the site, don't add it again.
   - If the site sets a Content-Security-Policy, tell the user it must allow Mailmunch's script.
5. **Embedded forms only:** also place the form's own snippet (`embedCode` from `get_form`) where the form should appear.
6. **Offer a welcome email** for the same list (`draft_email`, kind welcome) that delivers what the form promised.
7. **Go live.** Deploy the website the way the user normally does. Switch the form on with `switch_form` (and the email with `switch_welcome_email`) only when the user says so: it returns a plan first, so show it and wait for a clear yes.
8. **Check it** on the live site in a private window, and tell the user where sign-ups arrive.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Site and list | `mailmunch sites list`, `mailmunch sites create example.com`, `mailmunch lists list` |
| Create | `mailmunch forms create --type popup --headline "..." --description "..." --button "..." --color "#0157FF"` |
| Words | `mailmunch forms get <form-id>` (slots and embed code), `mailmunch forms edit <form-id> --text <slot>="..."` |
| When it shows | `mailmunch forms settings <form-id> --delay 10 --exit-intent on --mobile on` |
| Script | `mailmunch sites install-code` |
| Welcome email | `mailmunch emails draft --kind welcome --list <list-id> --subject "..." --heading "..." --paragraph "..."` |
| Switch on | `mailmunch forms on <form-id>`, `mailmunch emails welcome-on <email-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

`--type` is `popup`, `slidein`, `topbar` or `embedded`.
<!-- /standalone:cli -->
