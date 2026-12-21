# Keeping the website safe

For the owner. No technical knowledge needed.

## What already protects the site

- The pages are ready-made files. There is no database and no login for visitors, so there is very little to break into.
- Vercel blocks large attacks by itself, on every plan, without any setup.
- Forms are only accepted from our own pages, only up to a normal size, and only a few times a minute and
  20 times an hour from one address. Hidden spam traps stop simple robots.
- The browser is told to run only our own code, never to show our pages inside another website, and always to use https.
- Only people with write access to the GitHub project can change the site or open the editor.

## What only you can do

The easiest way into a small website is a stolen password, so these matter more than anything in the code.

1. **Turn on two-step login (2FA)** on GitHub, Vercel, the account where the domain was bought (Namecheap), the Gmail
   account, Facebook and TikTok. Use an authenticator app and keep the recovery codes on paper.
2. **GitHub > the project > Settings > Collaborators**: remove anyone who no longer needs access.
3. **GitHub > the project > Settings > Advanced Security**: turn on *Dependabot alerts*, *Dependabot security updates*,
   *Secret scanning* and *Push protection*. They are free for a public project.
4. **GitHub > the project > Settings > Rules > Rulesets > New branch ruleset**: choose the default branch, and turn on
   *Restrict deletions* and *Block force pushes*. Leave *Require a pull request* off: the editor saves straight to `main`.
5. **GitHub > your account > Settings > Pages > Add a domain**: verify `infinitytkd.asia`. The registration page
   (`join.`) lives on GitHub, and this stops anyone else from claiming that address.
6. **Vercel > the project > Firewall > Rules > Bot Management**: set *Bot Protection* to **Log** first. If the log shows
   many bad robots, change it to **Challenge**. Leave *AI Bots* on **Allow**: ChatGPT, Google and others need to read the
   site to recommend it.

## If the site is under attack

It is slow, it does not open, or the forms fill with junk:

1. Vercel > the project > **Firewall** > the **⋯** menu (top right) > **Enable Attack Mode** > 1 hour.
   Visitors see a short check before the page. Google can still read the site. It turns itself off.
2. If a page was changed: Vercel > the project > **Deployments** > the last good one > **⋯** > **Instant Rollback**.
3. If someone got into an account: change its password, sign out all devices, then look at the collaborators on GitHub and
   the members on Vercel.
4. If the editor's keys may have leaked: make a new `KEYSTATIC_SECRET` and a new GitHub App client secret
   (docs/editor-setup.md), save them in Vercel and redeploy.

## For developers

- Never put a key or password in the project: it is public. Keys live in Vercel > Settings > Environment Variables.
- `npm audit` should say `found 0 vulnerabilities`. If not: `npm audit fix`, then the tests.
- The rules are covered by `tests/unit/security.test.ts` and `tests/unit/formSecurity.test.ts`.
- Known limits: the form limit is counted per server, not for the whole site. The pages are static, so their small inline
  scripts are allowed by `'unsafe-inline'`; that is safe as long as no page shows raw HTML from outside (none does).
