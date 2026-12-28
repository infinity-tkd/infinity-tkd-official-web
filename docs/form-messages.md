# Where the website's messages go

The free class booking, the contact form, the coaching application and the student project form all send their messages the
same way: to a Telegram chat, through a small Telegram bot that belongs to the school.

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

## Answering a message

Every message has buttons under it:

- **Answer on Telegram** and **Answer on WhatsApp** open a chat with the person. A first answer is already typed, in the
  language they used on the website. Read it, change it if needed, and press send. Nothing is sent by itself.
- For a booking with a day and a time, that answer confirms the class and gives the map link. **If the class does not fit,
  change the text before you send it.**
- If Telegram says that the person does not exist, they do not use Telegram with that number. Use WhatsApp, or call.
- Someone who gave only an email address has no buttons. Tap the address instead.

**Put a 👍 on each message you have answered.** Then everyone in the group sees what is still open.

**To see all bookings,** tap `#booking` under a message. `#booking_2027_01` shows only those of January 2027. The other kinds
have tags too: `#message`, `#coach` (coaching applications) and `#project` (student ideas).

## The weekly report

Every Tuesday at 8:00 the website sends a short report to the group: that messages can arrive, and whether the home page,
the booking page, the prices, the locations and the contact page open normally. **If it does not arrive on a Tuesday, the
messages of parents do not arrive either.** Then follow "If messages stop" below.

To switch it on, do this once in Vercel:

1. Open the project **infinity-tkd-official-web**, then **Environment Variables**.
2. Add `CRON_SECRET` for **Production**. You make up the value yourself: about 30 random letters and numbers, never fewer than
   16, without spaces or quotes. On a Windows computer, `[guid]::NewGuid().ToString('N')` in PowerShell makes one; copy its
   answer. It is not the bot's token. Nobody has to remember it. It only stops strangers from starting the report.
3. Publish a new version of the website.

To see it at once, open **Settings**, then **Cron Jobs**, and press **Run** beside `/api/weekly-check`.
The report arrives in the group within a minute. If the list of runs shows an error instead:

- `401`: the value has fewer than 16 characters, or no new version was published after it was added.
- `502`: the report was made but Telegram did not take it. Follow "If messages stop" below.

## When a free class booking arrives

It is titled **New free class booking** and says who the class is for, which dojang, and the day and time. It is only a
request: the page tells the visitor to wait for your answer before coming. So answer the same day if you can:

- confirm the day, the time and the dojang, and send the map link (the button does this for you);
- say what to bring: sports clothes, water and a small towel;
- if they wrote that a child is shy or has an old injury, tell the coach before the class.

"Any day, please suggest a time" means that they left the choice to you.

The days and times on the form are the class times of the Locations page. If a class time changes, change it there as well as in
the timetable, or parents will keep booking the old one.

## If messages stop

- In Vercel, open **Logs** and look for lines that start with `[notify]`.
  - `No delivery channel configured`: one of the two settings is missing.
  - `Telegram responded 400`: often the group's number is wrong, so repeat steps 3 to 6. When Telegram gives a group a new
    number because its settings changed, the website finds it by itself. Each message then ends with the new number:
    put that in Vercel as `TELEGRAM_CHAT_ID` and publish again.
  - `Telegram responded 401`: the token is wrong or was replaced.
  - `Telegram responded 403`: the bot was removed from the group or may not write there.
  - `Telegram responded nothing` or `5..`: Telegram was slow or had a problem. The website tries up to three times, so a
    message may arrive twice. If all three fail, the visitor is asked to write by WhatsApp or Telegram instead.
- If someone else may have seen the token, send `/revoke` to @BotFather. It gives you a new one; put that in Vercel and
  publish again.

Without the weekly report, send a test message once a month. It is the only way to be sure.
