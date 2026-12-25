# Where the website's messages go

The contact form, the coaching application and the student project form all send their messages the same way: to a Telegram
chat, through a small Telegram bot that belongs to the school.

**Until the bot is set up, no message arrives anywhere.** The website tells the visitor that it could not send the message
and asks them to write or call instead. The message itself is not kept.

## Set it up (once)

1. **Make a private group in Telegram for staff only**, such as "Website messages". The messages contain names and phone
   numbers, so do not use a group with parents or students in it.
2. **Make the bot.** In Telegram, open **@BotFather** (with the blue tick), send `/newbot`, and choose a name and a username.
   BotFather answers with a **token**. Treat it like a password: never put it in a chat, an email or this project.
3. **Add the bot to the group**, then send `/start@` followed by the bot's username in the group.
4. **Find the group's number.** Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in your browser, with the token in place
   of `<TOKEN>`. The number is after `"chat":{"id":`. A group's number starts with a minus sign, and the minus belongs to it.
5. **Put both in Vercel.** Open the project **infinity-tkd-official-web**, then **Environment Variables**. Add these two for
   **Production**:

   | Name | Value |
   | --- | --- |
   | `TELEGRAM_BOT_TOKEN` | the token from BotFather |
   | `TELEGRAM_CHAT_ID` | the group's number |

6. **Publish a new version of the website.** Vercel uses new settings only in versions published after the change.
7. **Send yourself a message** from the [contact page](https://www.infinitytkd.asia/contact) and see that it arrives in the
   group.

## If messages stop

- In Vercel, open **Logs** and look for lines that start with `[notify]`.
  - `No delivery channel configured`: one of the two settings is missing.
  - `Telegram responded 400`: the group's number is wrong. Telegram gives a group a new number when some of its settings
    change, so repeat steps 3 to 6.
  - `Telegram responded 401`: the token is wrong or was replaced.
  - `Telegram responded 403`: the bot was removed from the group or may not write there.
- If someone else may have seen the token, send `/revoke` to @BotFather. It gives you a new one; put that in Vercel and
  publish again.

Send a test message once a month. It is the only way to be sure.
