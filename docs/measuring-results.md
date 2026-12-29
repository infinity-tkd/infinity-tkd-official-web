# Measuring results

How to see what brings people to the website and to the dojang. Three things work together:

| What | What it tells you | Cost |
| --- | --- | --- |
| **Vercel Web Analytics** | How many people visit, which pages they open, which websites they come from, which country | On our Pro plan: 3 US cents for every 1,000 page views, counted against the plan's monthly credit. It keeps 12 months |
| **Google Search Console** | What people type into Google before they see the website, and where it stands in the results | Free |
| **The contact form** ([needs a Telegram bot](form-messages.md)) | "How did you hear about us?", and which advertisement or website brought the person who wrote | Free |

None of them uses cookies or tells you who a visitor is. The [privacy page](https://www.infinitytkd.asia/privacy) explains
this to visitors. If you add another tool later, change that page first.

## 1. Switch on the visit counter (once)

1. Sign in to Vercel and open the project **infinity-tkd-official-web**.
2. Open **Analytics** and click **Enable**. The extra called **Web Analytics Plus**
   (10 US dollars a month) is not needed. **Speed Insights** is something else: it measures how
   fast pages load and does not count visits.

   When it is on, the page shows **Get Started** with three steps. The first two are already done in the website's code, so
   install nothing and do not click **Implement with Vercel Agent**: that would add a second counter.
3. Publish a new version of the website, because Vercel adds the counter only to versions published after the switch. Either
   merge any change, or open **Deployments**, find the newest one marked **Production**, click the three dots and choose
   **Redeploy**.
4. Open the website, wait a minute, and look at **Analytics** again. Your own visit should be there.

Until it is switched on, the website works as always and nothing is counted. The code is in
`components/VisitCounter.tsx`; it runs only on the live website.

## 2. Google Search Console

Set up on 29 December 2026 for `https://www.infinitytkd.asia/`. The proof that the website is ours is a code in the
website itself (`GOOGLE_SITE_VERIFICATION` in `lib/seo.ts`). **Do not remove it**, or the numbers stop.

Open <https://search.google.com/search-console> and sign in with the Google account that set it up. The first numbers appear
after a few days, and numbers for a new website start small.

**Where to look**

| Page | What it tells you | What to do with it |
| --- | --- | --- |
| **Performance** | **Queries**: what people typed. **Pages**: what they saw. **Clicks**: how many came. **Position**: 1 is the top | A question with many impressions and few clicks: that page needs a better title or answer |
| **Pages** (under Indexing) | How many of our pages Google keeps, and why it left some out | "Crawled" or "Discovered, currently not indexed" is normal for a new website. Look again after a few weeks |
| **Sitemaps** | If Google can read our list of pages | It should say **Success** |
| **Manual actions** and **Security issues** | If Google found something bad | Both should say that no issues were found. If not, ask for help the same day |

**After publishing an important new page:** paste its full address in the search bar at the top, press Enter, and click
**Request indexing**. Google allows only a few of these a day. All other pages are found through the sitemap by themselves.

**To let somebody else see the numbers:** **Settings > Users and permissions > Add user**. Choose **Restricted**, which can look
but not change anything.

**The registration form and the portals** have their own addresses and are not part of this. They do not need to be found in
Google.

If the set-up is ever lost: add `https://www.infinitytkd.asia/` as a **URL prefix**, choose **HTML tag**, put the new code in
`lib/seo.ts`, publish, click **Verify**, and then submit `sitemap.xml` under **Sitemaps**.

## 3. Tag the links in your advertisements

A tag is a few words at the end of a link. The website reads them, and they arrive with the person's message:
"Came to the website from: Instagram, paid, Kids January".

**Facebook and Instagram ads.** In Ads Manager, open the ad and find **URL parameters** in the **Tracking** part. Paste this
line. Facebook fills in the rest by itself, so it is the same for every ad:

```
utm_source={{site_source_name}}&utm_medium=paid&utm_campaign={{campaign.name}}
```

Give each campaign a name you will recognise, such as `Kids January`.

**Other links.** Copy the one you need:

| Where you use it | Link |
| --- | --- |
| Google Maps, Kouk Khleang | `https://www.infinitytkd.asia/locations/kouk-khleang-sen-sok?utm_source=gbp` |
| Google Maps, Olympic | `https://www.infinitytkd.asia/locations/olympic-stadium?utm_source=gbp` |
| TikTok profile | `https://www.infinitytkd.asia/?utm_source=tiktok` |
| Instagram profile | `https://www.infinitytkd.asia/?utm_source=instagram` |
| A printed QR code | `https://www.infinitytkd.asia/free-class?utm_source=qr&utm_campaign=flyer` |

Never put a person's name or phone number in a tag.

## 4. What to look at each month

1. **New students, by "How did you hear about us?"** This is the number that matters most.
2. **Messages from the website, by advertisement.** Compare them with what each advertisement cost.
3. **Search Console > Performance.** Which questions bring people, and which pages they see.
4. **Vercel > Analytics.** Which pages are opened most, and from where.

## What this cannot tell you

- **Telegram, WhatsApp and phone calls.** Most parents write or call directly, and the website does not see that. Ask every
  new family "How did you hear about us?" and write the answer down.
- **The registration form** (join.infinitytkd.asia) is a separate website and is not counted here.
- **Someone who closes the website and comes back another day** from a bookmark: the first advertisement is forgotten,
  because nothing is saved on their phone.
- **The Meta Pixel** would let Facebook itself learn which visitors write to you. It also sends every visitor's activity to
  Facebook, so it needs a consent question on the website and changes to the privacy page and the security rules. It is
  not installed.
