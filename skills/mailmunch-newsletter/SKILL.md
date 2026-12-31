---
name: mailmunch-newsletter
description: Plan, write and send a newsletter or one-off broadcast email with Mailmunch. Use when the user wants to email their list, announce something, or send a regular newsletter.
---

# Newsletter or broadcast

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

If the user isn't there to answer, draft with what you know, send nothing, and list what you assumed and what you still need from them.

1. **Audience.** Ask who should get it. If forms or pages fill separate lists, ask if those people should get it too. Check now that nothing will hold up the send: a verified sender address (`list_senders`; `add_sender` if none). Also save the business's postal address with `update_site_settings`: emails go out without it, but many countries require it in marketing emails. `list_lists` and `list_segments` show the options; `preview_audience` shows how many contacts match. Make a segment with `create_segment` if the user describes a group that doesn't exist yet.
2. **Look back.** `top_emails` and `get_email_report` on recent sends show which subjects and topics did well. Use that to suggest a subject line and angle. If nothing has been sent yet, skip this.
3. **Design.** Offer a template gallery with `list_email_templates`, or design from scratch. Create the draft with `draft_email` and refine with `edit_email`. Add the user's pictures with `upload_image` if they share any. Ask for the link the main button should open, such as the product page.
4. **Check before sending.**
   - Dates: if the email mentions a day or deadline, tell the user when it must go out to still be useful.
   - Subject, preview text and a clear call to action.
   - `send_test_email`, which only goes to the site's own verified sender addresses.
5. **Send or schedule.** Only when the user clearly asks, call `send_broadcast`. It first returns a plan (audience size, time, subject): show it in plain words and wait for a clear yes before confirming. Sending can't be undone. A scheduled send can be stopped with `cancel_scheduled_broadcast`.
6. **Afterwards.** Offer to check results with `get_email_report` a day later, and `resend_to_non_openers` if the user wants a second try.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Audience | `mailmunch lists list` |
| Look back | `mailmunch reports top-emails`, `mailmunch reports email <email-id>` |
| Designs | `mailmunch emails templates --search newsletter` |
| Draft | `mailmunch emails draft --subject "..." --heading "..." --paragraph "..." --list <list-id>` |
| Refine | `mailmunch emails get <email-id>` (preview link and slots), `mailmunch emails edit <email-id> --text <slot>="..."` |
| Sender | `mailmunch senders list`, `mailmunch senders add <email>` |
| Postal address | `mailmunch sites settings` shows it, `mailmunch sites update --address "..." --city "..." --zip "..." --country "..."` saves it |
| Test | `mailmunch emails test <email-id> --to <verified-sender>` |
| Send or schedule | `mailmunch emails send <email-id>`, adding `--at "YYYY-MM-DD HH:MM" --timezone <zone>` to schedule |
| Stop a scheduled send | `mailmunch emails cancel <email-id>` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

The command line tool can't create segments, count an audience, upload pictures or resend to people who didn't open. Those need the connector or the Mailmunch dashboard.
<!-- /standalone:cli -->
