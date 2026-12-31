---
name: mailmunch-email-reports
description: Explain how the user's Mailmunch emails, forms, automations and list growth are performing, and suggest improvements. Use when the user asks about results, open or click rates, sign-ups, or what to improve.
---

# Reports and what to do next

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

1. **Pick the scope.** `list_emails` gives the ids of sent emails. One email (`get_email_report`), the best recent emails (`top_emails`), two emails side by side (`compare_emails`), a form (`get_form_report`), an automation (`get_journey_report`), or the list over time (`get_list_growth`). `get_account_overview` gives the big picture.
2. **Explain in plain words.** Lead with the one or two numbers that matter for the user's question, compare with their own recent results rather than generic benchmarks, and say when numbers are too small to draw conclusions.
3. **If a number is unavailable**, say so; don't treat it as zero. If nothing has been sent yet, say there is nothing to judge, and offer a first newsletter or welcome email instead. If the overview counts sends that no listed email explains, say you can't see which emails they were.
4. **Suggest next steps** that the user can do with Mailmunch, for example:
   - Low opens: a clearer, more specific subject line next time, or check the sender address.
   - Good opens but few clicks: one clear call to action, higher up in the email.
   - Many sign-ups but weak first emails: improve the welcome email.
   - Slow list growth: a popup or landing page with a clear offer; `set_up_ab_test` can try two versions of a form or landing page.
5. Offer a chart of the numbers if it helps the user see the trend.

<!-- standalone:cli -->
## With the command line tool

| Step | Command |
|---|---|
| Big picture | `mailmunch reports overview --days 30` |
| One email | `mailmunch emails list --status completed`, then `mailmunch reports email <email-id>` |
| Best emails | `mailmunch reports top-emails` |
| Forms | `mailmunch reports forms --days 30` |
| List growth | `mailmunch reports growth --days 30` |

Commands that send, publish, switch on or off, or delete stop with a plan (exit code 5) and nothing has happened yet. Show the plan to the user, and only after a clear yes run `mailmunch confirm <plan-id>`. Every command takes `--help` and `--json`.

To compare two emails, run the report for each. Automation reports and A/B tests need the connector or the Mailmunch dashboard.
<!-- /standalone:cli -->
