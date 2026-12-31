---
name: mailmunch-email-popup
description: Add an email popup, exit-intent offer, slide-in, announcement bar or newsletter sign-up form to a website or web app, using Mailmunch. Use when the user wants to collect emails on their site, offer a discount for joining a list, or add a newsletter box to a page, footer or blog. Works with any site whose HTML can be edited, including Next.js, React, Astro, WordPress and plain HTML.
---

# Add an email popup or sign-up form

Mailmunch hosts the form and saves the sign-ups to a list. The website only needs one script tag, so don't write your own popup, timers or subscribe endpoint. Everything starts switched off. If the user isn't there to answer, use what their site or project already says, keep everything switched off, and list what you assumed and what you still need from them.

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

1. **Agree on the form.** Kind (popup, slide-in, top bar, or embedded in the page) and the offer. Only promise what the user gave you: don't invent discount codes. If there is a code, show it on the thank-you step and in the welcome email, and ask the user to check that it works in their shop.
2. **Pick the site and list.** `list_sites`, then `list_lists`. If the website isn't there yet, add it with `create_site`. Look at `list_forms` first, so you don't make a form that already exists. For a general newsletter, use the list they have. For an offer, use a list of its own: the welcome email goes to everyone who joins the list, so on a shared list other people would get the code too. `create_form` without a `listId` makes a new list. Tell the user that later newsletters must go to both lists.
3. **Create the form** with `create_form`. Take the button colour and wording from the website's own code. Adjust with `edit_form`, and set when and on which devices it shows with `update_form_settings`.
   - Timing: a popup shows at whichever comes first, its delay (10 seconds unless changed) or the visitor leaving (on phones, switching away from the tab). For a leave-only popup, turn on `exitIntent` and set `delaySeconds` to 600, the most allowed, or have the user turn off "Show on Page Load" in the form's Behavior settings in the dashboard. `scrollPercent` only counts if "Show on Page Scroll" is on there. Embedded forms are always visible, so timing doesn't apply to them.
4. **Add the script to the website.** `create_form` returns it (`installScript`), and so does `get_install_code`. Put it once in the `<head>` of the layout every page shares.
   - Keep the tag's `id="mailmunch-script"` and `data-mailmunch-site-id` exactly as given. Without them no form loads.
   - Next.js: put it in the root layout with `next/script` and `strategy="afterInteractive"`, keeping both attributes. Astro: add `is:inline`. WordPress: the Mailmunch plugin adds it.
   - If the script is already on the site, don't add it again.
   - If the site sets a Content-Security-Policy, it will block the form. The policy would have to allow scripts from the host in `installScript` and `ajax.googleapis.com` plus `'unsafe-eval'`, styles and pictures from that same host, and connections to it, `forms.mailmunch.co` and `analytics.mailmunch.co`. The form's own inline styles and scripts may need allowing too. That loosens the site's protection, so explain it and get a yes first, then check the browser console for anything still blocked. If the user would rather not, link to the form's own page instead (`shareableLink` from `get_form`).
5. **Embedded forms only:** also place the form's own snippet, a single `<div>` (`embedCode` from `create_form` or `get_form`), where the form should appear. Without it the form shows nowhere.
6. **Offer a welcome email** for the same list (`draft_email`, kind welcome) that delivers what the form promised. Check `list_emails` (kind welcome) first: if this list already has one, change that instead of adding a second. You can write it now, but nothing can be sent without a verified sender address (`list_senders`; `add_sender` if none). Also save the business's postal address with `update_site_settings`: emails go out without it, but many countries require it in marketing emails.
7. **Go live.** Deploy the website the way the user normally does. Switch the form on with `switch_form` (and the email with `switch_welcome_email`) only when the user says so: it returns a plan first, so show it and wait for a clear yes.
8. **Check it** on the live site in a private window, and tell the user where sign-ups arrive.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Site and list | `mailmunch sites list`, `mailmunch sites create example.com`, `mailmunch lists list`, `mailmunch forms list` |
| Create | `mailmunch forms create --type popup --headline "..." --description "..." --button "..." --color "#0157FF"`, with `--list <list-id>` for a list they have (left out: a new list) |
| Words | `mailmunch forms get <form-id>` (slots, embed code and the form's own link), `mailmunch forms edit <form-id> --text <slot>="..."` |
| When it shows | `mailmunch forms settings <form-id> --delay 10 --exit-intent on --mobile on` (leave-only: `--delay 600`) |
| Script | `mailmunch sites install-code` |
| Welcome email | `mailmunch emails draft --kind welcome --list <list-id> --subject "..." --heading "..." --paragraph "..."` |
| Sender | `mailmunch senders list`, `mailmunch senders add <email>` |
| Postal address | `mailmunch sites settings` shows it, `mailmunch sites update --address "..." --city "..." --zip "..." --country "..."` saves it |
| Switch on | `mailmunch forms on <form-id>`, `mailmunch emails welcome-on <email-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

`--type` is `popup`, `slidein`, `topbar` or `embedded`.
<!-- /standalone:cli -->
