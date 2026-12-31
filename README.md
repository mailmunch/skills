# Mailmunch skills

Skills for running [Mailmunch](https://www.mailmunch.com) email marketing from your AI agent: popups and
sign-up forms, landing pages, newsletters and reports. They work in Claude Code, Codex, Cursor and other
agents that support [Agent Skills](https://agentskills.io).

## Install

```bash
npx skills add mailmunch/skills                                  # choose from all skills
npx skills add mailmunch/skills --skill mailmunch-email-popup    # just one
```

Then ask your agent for what you want, such as "Add a popup to my site that offers 10% off".

## Skills

| Skill | What it does |
|---|---|
| [`mailmunch-email-popup`](skills/mailmunch-email-popup) | Puts an email popup, slide-in, bar or sign-up form on a website |
| [`mailmunch-waitlist-page`](skills/mailmunch-waitlist-page) | Makes a hosted waitlist or coming-soon page with a confirmation email |
| [`mailmunch-landing-page`](skills/mailmunch-landing-page) | Builds, previews and publishes a landing page |
| [`mailmunch-newsletter`](skills/mailmunch-newsletter) | Plans, writes, tests and sends a newsletter |
| [`mailmunch-signup-form-and-welcome-email`](skills/mailmunch-signup-form-and-welcome-email) | Sets up a form with a welcome email or series |
| [`mailmunch-email-reports`](skills/mailmunch-email-reports) | Explains results and suggests what to improve |
| [`mailmunch-get-started`](skills/mailmunch-get-started) | Tours the account and suggests first steps |
| [`mailmunch-cli`](skills/mailmunch-cli) | Runs Mailmunch from the terminal |

## How they connect to Mailmunch

You need a Mailmunch account. Each skill starts by connecting, in one of two ways:

- **Connector (MCP):** `https://mcp.mailmunch.com/mcp`. You sign in with Mailmunch; no API key is needed.
  [How to add it to Claude, ChatGPT or Codex](https://www.mailmunch.com/ai).
- **Command line tool:** [`@mailmunch/cli`](https://github.com/mailmunch/cli), for agents with a terminal.
  The agent asks before installing it, and you approve the login in your browser.

New forms, pages and emails start switched off. Sending, publishing or deleting shows a plan first and needs
your yes.

The skills are instructions only; they contain no code that runs.

## Related

- [mailmunch/cli](https://github.com/mailmunch/cli): the command line tool
- [mailmunch/mailmunch-mcp-plugin](https://github.com/mailmunch/mailmunch-mcp-plugin): the plugin for Claude,
  ChatGPT and Codex, which brings the connector and five of these skills together

## Changing a skill

Edit `skills/<name>/SKILL.md`, or `scripts/connect.md` for the connect section they share. Then run
`node scripts/build.mjs`, and `node scripts/build.mjs --check` to check the commands against the installed
command line tool. The parts between `<!-- standalone:... -->` marks are left out of the plugin's copies.

## Support

Email support@mailmunch.com or [open an issue](https://github.com/mailmunch/skills/issues).

## Licence

MIT. It covers these skills, not the Mailmunch service.
