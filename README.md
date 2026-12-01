# AlphaPad V1 · mobile

The V1 mobile web app for AlphaPad: a public landing page, sign-up, a 3-question setup and the daily app (Today, Markets, Ideas, Journal, You). Plain HTML, CSS and JavaScript, no build step. The desktop version lives in its own repo, alphapad-v1-desktop.

Open `index.html` through any static server, for example `python3 -m http.server`.

## User flow

1. **Landing** (`#`): what AlphaPad does, the V1 features, where the data comes from. Buttons: Sign up, Log in, Sources.
2. **Sign up / Log in** (`#signup`, `#login`): mobile number, then a 6-digit code (`#otp`). In this prototype any 6 digits work.
3. **Setup** (`#setup`): 3 questions, asked only the first time: experience, what you trade, and up to 3 morning goals. A returning number skips it.
4. **Today** (`#today`): the brief, Listen, Your morning checklist and streak, market tiles, top stories, quick hits, Learn, today's calls, Invest, today's timeline and key dates.
5. **Markets**: Indices, F&O levels, Filings, Invest (mutual funds with a SIP calculator; IPOs with the AlphaPad score, report and track record).
6. **Ideas**: Calls (AlphaPad research desk) with the track record, Learn (3 ideas a day), Baskets & tools (open on dev.alphapad.in).
7. **Journal**: connect a broker read-only, review each trade (setup, mood, 5 plan rules), Overview and Insights.
8. **You**: profile, badges, streak and rewards (free days, season, leaderboard, Monday shoutout), share cards, account links, sources, theme, log out.

Finishing every checklist step keeps the streak. Points come from habits only, never from profit.

Not in V1 (planned for V1.1 with the Screener): Screener, Movers and market scan, Stock of the day, streak freezes.

## On every screen

- **Market ticker**: a scrolling strip of Nifty 50, Sensex, Nifty Bank, Midcap, Smallcap, India VIX, more NSE indices and MCX gold and silver, with the market status from the India clock. Tap it to open Markets.
- **Today's brief player**: play, pause or skip chapters of the brief from any page; tap it to open Listen.
- **Bottom tabs**: Today, Markets (Indices, F&O, Filings, Invest with Mutual funds and IPOs), Ideas, Journal, You.

Today also has the date hero with a "Coming up today" line and a now marker, index tiles with 21-session sparklines, a quick row (Baskets, Trade calls, Nifty expiry, Journal) and the week's streak dots with your leaderboard rank. Markets adds sparklines for every index, an MCX commodities table and the Nifty open-interest chart. Ideas has a Baskets tab. Mutual funds has Plan a goal. The Journal overview has an equity curve and a month calendar.

## Sources

Market facts come only from exchanges, regulators and government bodies. No broker notes, news sites or blogs. Every card in the app links to its source; the full list is at `#sources`.

| Org | Source | What we take | Updated |
|---|---|---|---|
| NSE | [Daily index closing values](https://www.nseindia.com/reports-indices-historical-index-data) | Nifty 50, Nifty Bank, Nifty PSU Bank, Midcap 100, Smallcap 100 | Every trading day after 3:30 pm |
| NSE | [India VIX](https://www.nseindia.com/reports-indices-historical-vix) | Expected 30-day volatility of the Nifty | Every trading day after close |
| BSE | [Sensex closing values](https://www.bseindia.com/indices/IndexArchiveData.html) | S&P BSE Sensex close and change | Every trading day after close |
| NSE | [FII/FPI and DII trading activity (provisional)](https://www.nseindia.com/reports/fii-dii) | Net buying or selling by foreign and domestic institutions in the cash market | Every trading day, evening |
| NSE | [Participant-wise open interest](https://www.nseindia.com/all-reports-derivatives) | Index futures positions held by FIIs, clients, DIIs and proprietary traders | Every trading day after close |
| NSE | [F&O bhavcopy](https://www.nseindia.com/all-reports-derivatives) | Open interest by strike, put-call ratio, max pain | Every trading day after close |
| NSE | [Corporate announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements) | Company filings: results, orders, management changes, regulatory notices | Through the day |
| BSE | [Corporate announcements](https://www.bseindia.com/corporates/ann.html) | Backup for company filings, and BSE-only companies | Through the day |
| NSE | [Exchange circulars](https://www.nseindia.com/resources/exchange-communication-circulars) | Lot size changes, F&O contract changes, trading rules | As issued |
| NSE | [Trading holidays and expiry calendar](https://www.nseindia.com/resources/exchange-communication-holidays) | Market holidays and F&O expiry days | Yearly, with updates |
| BSE | [Sensex derivatives expiry calendar](https://www.bseindia.com/markets/Derivatives/DeriReports/DeriExpiryCalendar.aspx) | Sensex weekly and monthly expiry days | Yearly, with updates |
| MCX | [MCX bhavcopy](https://www.mcxindia.com/market-data/bhavcopy) | Gold and silver futures settlement prices | Every trading day after close |
| RBI | [Monetary policy and press releases](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx) | Repo rate decisions and the policy calendar | As announced |
| MoSPI | [Release calendar: CPI inflation and GDP](https://www.mospi.gov.in/release-calendar) | Official dates and numbers for inflation and growth | Monthly and quarterly |
| SEBI | [Offer documents (DRHP and RHP)](https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10) | IPO facts: issue size, objects of the issue, financials, risks | As filed |
| NSE | [Public issues: current and upcoming](https://www.nseindia.com/market-data/all-upcoming-issues-ipo) | IPO dates, price band, lot size, live subscription | Through the issue |
| BSE | [Public issues](https://www.bseindia.com/publicissue.html) | Backup for IPO dates and subscription | Through the issue |
| AMFI | [Daily NAV of every mutual fund scheme](https://www.amfiindia.com/net-asset-value) | NAVs used to work out fund returns | Every business day, by 11 pm |
| SEBI | [SEBI investor education](https://investor.sebi.gov.in/) | Plain definitions behind the Learn ideas | Reference |
| AlphaPad | [AlphaPad research desk](https://dev.alphapad.in/dashboard) | Trade calls, baskets and the IPO score. Our own research, labelled as ours | As published |
| AlphaPad | AlphaPad editorial desk | Plain-language brief and Learn ideas, written only from the sources above | Every trading day before 8 am |
| You | Your activity in AlphaPad | Streak, mornings done, ideas learned, reviews, badges and points | Live |
| You | Your broker (read-only) | Your own trades for the Journal, fetched with your permission | After each trading day |

Prototype data: a snapshot of the Wednesday 11 Nov 2026 close (company filings from 13 Nov). IPOs are sample issues.

AlphaPad is for education and information. Nothing here is a recommendation to buy or sell.
