# AlphaPad V1 · Mobile

The AlphaPad UI we built earlier (the phone app), behind the V1 landing, sign-up and setup.

## Flow

1. `index.html`: landing (with the market ticker), sign up or log in with a mobile number and a 6-digit code (any 6 digits in this prototype), then 3 setup questions asked once.
2. After setup you land in the app: `app.html` with tabs Today, Markets, Ideas, Journal and You. Logging back in with the same number skips setup. Log out is in the You tab.
3. Every app page sends you back to `index.html` if you are not signed in.

## In V1

- Today: ticker, Your morning, live trade calls, baskets, journal score, IPOs, mutual funds, For you.
- Markets: Indices with charts and the in-app Nifty option chain and strategies, Invest (mutual funds and IPOs), News (filings and calendar).
- Ideas: Calls with the track record, Baskets, Learn. Risk Studio opens inside the app.
- Journal: Overview, Insights, Trades with reviews. You: streak, rewards, badges, settings.
- Brief player above the tabs.

Not in V1 (launch with the Screener in V1.1): Stock of the day, Movers, the market scan, Screener, streak freezes, the Pro lock.

The brief, its audio (re-recorded, 4:12) and all market facts use only NSE, BSE, MCX, SEBI, RBI, MoSPI and AMFI. Data is the Wednesday 11 Nov 2026 snapshot; IPOs are samples.

## Sources

Market facts come only from exchanges, regulators and government bodies. No broker notes, news sites or blogs. Every card in the app links to its source; the full list is at `#sources`.

| Org | Source | What we take | Updated |
|---|---|---|---|
| NSE | [Daily index closing values](https://www.nseindia.com/reports-indices-historical-index-data) | Nifty 50, Nifty Bank, Nifty PSU Bank, Midcap 100, Smallcap 100 | Every trading day after 3:30 pm |
| NSE | [India VIX](https://www.nseindia.com/reports-indices-historical-vix) | Expected 30-day volatility of the Nifty | Every trading day after close |
| BSE | [BSE index closing values (Sensex, MidCap, SmallCap)](https://www.bseindia.com/indices/IndexArchiveData.html) | S&P BSE Sensex close and change | Every trading day after close |
| NSE | [FII/FPI and DII trading activity (provisional)](https://www.nseindia.com/reports/fii-dii) | Net buying or selling by foreign and domestic institutions in the cash market | Every trading day, evening |
| NSE | [Participant-wise open interest](https://www.nseindia.com/all-reports-derivatives) | Index futures positions held by FIIs, clients, DIIs and proprietary traders | Every trading day after close |
| NSE | [F&O bhavcopy](https://www.nseindia.com/all-reports-derivatives) | Open interest by strike, put-call ratio, max pain | Every trading day after close |
| BSE | [Derivatives bhavcopy](https://www.bseindia.com/markets/marketinfo/bhavcopy) | Sensex options open interest by strike, for max pain | Every trading day after close |
| NSE | [Bulk and block deals](https://www.nseindia.com/report-detail/display-bulk-and-block-deals) | Large trades by funds, promoters and traders | Every trading day after 5 pm |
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
