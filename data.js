/* AlphaPad V1 · data for the prototype.
   Rule: every market fact comes from a primary source (exchange, regulator or government),
   named by a key in SOURCES. No broker wraps, news sites or blogs.
   Snapshot: Wednesday 11 Nov 2026 close, shown as the Thursday 12 Nov edition. */

var SOURCES = {
  nse_idx:   { org: 'NSE', name: 'Daily index closing values', what: 'Nifty 50, Nifty Bank, Nifty PSU Bank, Midcap 100, Smallcap 100', when: 'Every trading day after 3:30 pm', url: 'https://www.nseindia.com/reports-indices-historical-index-data' },
  nse_vix:   { org: 'NSE', name: 'India VIX', what: 'Expected 30-day volatility of the Nifty', when: 'Every trading day after close', url: 'https://www.nseindia.com/reports-indices-historical-vix' },
  bse_idx:   { org: 'BSE', name: 'Sensex closing values', what: 'S&P BSE Sensex close and change', when: 'Every trading day after close', url: 'https://www.bseindia.com/indices/IndexArchiveData.html' },
  nse_fiidii:{ org: 'NSE', name: 'FII/FPI and DII trading activity (provisional)', what: 'Net buying or selling by foreign and domestic institutions in the cash market', when: 'Every trading day, evening', url: 'https://www.nseindia.com/reports/fii-dii' },
  nse_poi:   { org: 'NSE', name: 'Participant-wise open interest', what: 'Index futures positions held by FIIs, clients, DIIs and proprietary traders', when: 'Every trading day after close', url: 'https://www.nseindia.com/all-reports-derivatives' },
  nse_fobhav:{ org: 'NSE', name: 'F&O bhavcopy', what: 'Open interest by strike, put-call ratio, max pain', when: 'Every trading day after close', url: 'https://www.nseindia.com/all-reports-derivatives' },
  nse_ann:   { org: 'NSE', name: 'Corporate announcements', what: 'Company filings: results, orders, management changes, regulatory notices', when: 'Through the day', url: 'https://www.nseindia.com/companies-listing/corporate-filings-announcements' },
  bse_ann:   { org: 'BSE', name: 'Corporate announcements', what: 'Backup for company filings, and BSE-only companies', when: 'Through the day', url: 'https://www.bseindia.com/corporates/ann.html' },
  nse_circ:  { org: 'NSE', name: 'Exchange circulars', what: 'Lot size changes, F&O contract changes, trading rules', when: 'As issued', url: 'https://www.nseindia.com/resources/exchange-communication-circulars' },
  nse_hol:   { org: 'NSE', name: 'Trading holidays and expiry calendar', what: 'Market holidays and F&O expiry days', when: 'Yearly, with updates', url: 'https://www.nseindia.com/resources/exchange-communication-holidays' },
  bse_exp:   { org: 'BSE', name: 'Sensex derivatives expiry calendar', what: 'Sensex weekly and monthly expiry days', when: 'Yearly, with updates', url: 'https://www.bseindia.com/markets/Derivatives/DeriReports/DeriExpiryCalendar.aspx' },
  mcx:       { org: 'MCX', name: 'MCX bhavcopy', what: 'Gold and silver futures settlement prices', when: 'Every trading day after close', url: 'https://www.mcxindia.com/market-data/bhavcopy' },
  rbi:       { org: 'RBI', name: 'Monetary policy and press releases', what: 'Repo rate decisions and the policy calendar', when: 'As announced', url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx' },
  mospi:     { org: 'MoSPI', name: 'Release calendar: CPI inflation and GDP', what: 'Official dates and numbers for inflation and growth', when: 'Monthly and quarterly', url: 'https://www.mospi.gov.in/release-calendar' },
  sebi_ipo:  { org: 'SEBI', name: 'Offer documents (DRHP and RHP)', what: 'IPO facts: issue size, objects of the issue, financials, risks', when: 'As filed', url: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10' },
  nse_ipo:   { org: 'NSE', name: 'Public issues: current and upcoming', what: 'IPO dates, price band, lot size, live subscription', when: 'Through the issue', url: 'https://www.nseindia.com/market-data/all-upcoming-issues-ipo' },
  bse_ipo:   { org: 'BSE', name: 'Public issues', what: 'Backup for IPO dates and subscription', when: 'Through the issue', url: 'https://www.bseindia.com/publicissue.html' },
  amfi:      { org: 'AMFI', name: 'Daily NAV of every mutual fund scheme', what: 'NAVs used to work out fund returns', when: 'Every business day, by 11 pm', url: 'https://www.amfiindia.com/net-asset-value' },
  sebi_edu:  { org: 'SEBI', name: 'SEBI investor education', what: 'Plain definitions behind the Learn ideas', when: 'Reference', url: 'https://investor.sebi.gov.in/' },
  ap_desk:   { org: 'AlphaPad', name: 'AlphaPad research desk', what: 'Trade calls, baskets and the IPO score. Our own research, labelled as ours', when: 'As published', url: 'https://dev.alphapad.in/dashboard' },
  ap_ed:     { org: 'AlphaPad', name: 'AlphaPad editorial desk', what: 'Plain-language brief and Learn ideas, written only from the sources above', when: 'Every trading day before 8 am', url: '' },
  first:     { org: 'You', name: 'Your activity in AlphaPad', what: 'Streak, mornings done, ideas learned, reviews, badges and points', when: 'Live', url: '' },
  broker:    { org: 'You', name: 'Your broker (read-only)', what: 'Your own trades for the Journal, fetched with your permission', when: 'After each trading day', url: '' }
};

var AP = {
  edition: { no: 144, day: 'Thursday, 12 November', of: 'Wednesday 11 Nov close', asof: '11 Nov 2026' },
  head: 'Markets bounced back after the Diwali break.',
  sub: 'Foreign investors bought in size, banks led and smaller companies did better than the Nifty.',

  indices: [
    { n: 'Nifty 50',     v: 25255.05, c: 210.40,  p: 0.84, src: 'nse_idx' },
    { n: 'Sensex',       v: 81879.40, c: 772.75,  p: 0.95, src: 'bse_idx' },
    { n: 'Nifty Bank',   v: 60792.40, c: 1051.15, p: 1.76, src: 'nse_idx' },
    { n: 'Midcap 100',   v: 61519.10, c: null,    p: 0.81, src: 'nse_idx' },
    { n: 'Smallcap 100', v: 19489.35, c: null,    p: 1.59, src: 'nse_idx' },
    { n: 'India VIX',    v: 17.56,    c: null,    p: 0.77, src: 'nse_vix', vix: true }
  ],
  niftyLine: [22363.35,22721.95,22622.7,22997.35,23146.15,22888.95,22811.35,22687.65,22600.0,22753.2,22749.75,22698.85,22936.75,23053.1,23440.8,23810.85,23960.6,24536.6,25030.35,25044.65,25255.05],

  flows: { fii: 12563, dii: -8435, net: 4128, mtdFii: 65735, mtdDii: -40504, src: 'nse_fiidii' },
  shorts: { from: '2.4 lakh', fromD: '30 Oct', to: '70,000', clients: '67,000', src: 'nse_poi' },
  fo: { expiry: 'Tue 17 Nov', pcr: 0.98, pcrPrev: 1.15, levels: [['Support', '25,000', 'most put open interest'], ['Max pain', '25,100', 'where option buyers lose the most at expiry'], ['Resistance', '25,500', 'most call open interest']], src: 'nse_fobhav' },

  stories: [
    { tag: 'Flows', h: 'Foreign investors bought ₹12,563 crore of shares', fig: '+₹12,563 cr',
      hap: 'FIIs were net buyers in the cash market on Wednesday while domestic institutions sold ₹8,435 crore. So far in November, FIIs have bought ₹65,735 crore.',
      why: 'Big foreign buying usually supports the large banks and index heavyweights they own the most.',
      src: 'nse_fiidii' },
    { tag: 'Futures', h: 'FIIs closed about 70% of their bets against the Nifty', fig: '2.4 lakh → 70,000',
      hap: 'Foreign funds held about 2.4 lakh net short Nifty futures contracts on 30 Oct. By Wednesday that was about 70,000.',
      why: 'When short sellers buy back, that buying itself lifts prices. This is called short covering.',
      src: 'nse_poi' },
    { tag: 'Indices', h: 'Banks led: Nifty Bank up 1.76%, PSU banks up 2.94%', fig: '+1.76%',
      hap: 'Nifty Bank closed at 60,792.40. The Nifty PSU Bank index rose 2.94%, the best of the day among the main sector indices.',
      why: 'Bank-led rallies usually reflect confidence in loan growth and the economy.',
      src: 'nse_idx' },
    { tag: 'Breadth', h: 'Smaller companies beat the Nifty', fig: '+1.59%',
      hap: 'The Smallcap 100 rose 1.59% and the Midcap 100 0.81%, against 0.84% for the Nifty 50.',
      why: 'When small companies rise with the big ones, buying is spread widely. That usually makes a rally sturdier.',
      src: 'nse_idx' },
    { tag: 'Commodities', h: 'Silver up 2.92% and gold up 0.75% on MCX', fig: '+2.92%',
      hap: 'MCX silver settled at ₹1,87,910 a kilo and gold at ₹1,41,580 per 10 grams.',
      why: 'Precious metals can swing a few per cent in a day, which matters if you are buying for a wedding or festival.',
      src: 'mcx' }
  ],

  /* quick hits: exchange filings and circulars only */
  hits: [
    { tag: 'Results', h: 'Garden Reach Shipbuilders: Q2 profit ₹171.98 crore', fig: '+11.8%', src: 'nse_ann' },
    { tag: 'Results', h: 'Popular Vehicles: Q2 EBITDA ₹77.7 crore', fig: '+56.8%', src: 'bse_ann' },
    { tag: 'Company', h: 'JSW Steel: October crude steel output 25.73 lakh tonnes', fig: '+19%', src: 'nse_ann' },
    { tag: 'Rule change', h: 'Lot sizes changed for 34 F&O stocks: 27 bigger, 7 smaller', fig: 'From 28 Oct', src: 'nse_circ' },
    { tag: 'Expiry', h: 'Sensex weekly options expire today', fig: 'Today 3:30 pm', src: 'bse_exp' }
  ],

  /* today's timeline, India time */
  day: [
    ['09:15', 'Market opens', 'nse_hol'],
    ['15:30', 'Close · Sensex weekly expiry', 'bse_exp'],
    ['16:00', 'CPI inflation for October', 'mospi'],
    ['18:00', 'FII / DII provisional figures', 'nse_fiidii']
  ],
  dates: [
    ['Thu 12 Nov', 'Sensex weekly expiry', 'bse_exp'],
    ['Thu 12 Nov', 'CPI inflation (October), 4 pm', 'mospi'],
    ['Tue 17 Nov', 'Nifty weekly expiry', 'nse_hol'],
    ['Thu 26 Nov', 'Sensex monthly expiry', 'bse_exp'],
    ['Fri 27 Nov', 'GDP growth, July–September, 5:30 pm', 'mospi'],
    ['Fri 4 Dec', 'RBI policy decision, 10 am', 'rbi'],
    ['Fri 25 Dec', 'Trading holiday: Christmas', 'nse_hol']
  ],

  filings: [
    { g: 'Results & dividends', items: [
      ['ABB', '18:06', 'Q2 results; demand expanding across segments', 'https://nsearchives.nseindia.com/corporate/ABB_13112026180525_PressReleaseQ32026signed.pdf'],
      ['EICHERMOT', '17:03', 'Best-ever quarter: record revenue and EBITDA', 'https://nsearchives.nseindia.com/corporate/EICHERMOT_13112026170319_EMLPressReleaseNovember132026Signed.pdf'],
      ['NATCOPHARM', '14:15', 'Q2 results and 2nd interim dividend, record date 19 Nov', 'https://nsearchives.nseindia.com/corporate/NATCOPHARM_13112026141002_Outcome_13112026.pdf'] ] },
    { g: 'Orders, deals & approvals', items: [
      ['BEL', '18:31', 'New order / contract win disclosed', 'https://nsearchives.nseindia.com/corporate/BEL_13112026182841_Lettersigned.pdf'],
      ['JSWINFRA', '17:13', 'Letter of award for a new contract', 'https://nsearchives.nseindia.com/corporate/JSWINFRA_13112026170704_SE_intimation-_LOA-Shambhu.pdf'],
      ['PAYTM', '14:42', 'In-principle RBI nod for payments arm’s wallet licence', 'https://nsearchives.nseindia.com/corporate/PAYTM_13112026144214_SE_Disclosure_PPSL_Wallet_License_in_principal_approval_Nov_2026_sd.pdf'],
      ['ZEEL', '13:11', 'Board resolution for share buyback filed', 'https://nsearchives.nseindia.com/corporate/ZEEL_13112026130852_SEIntimationBR13NovBBsigned.pdf'] ] },
    { g: 'People & risks', items: [
      ['RHIM', '18:09', 'CFO resigns; successor named from 1 Jan 2027', 'https://nsearchives.nseindia.com/corporate/RHIM_13112026180912_Outcome.pdf'],
      ['PGEL', '17:26', 'Receives a show cause notice', 'https://nsearchives.nseindia.com/corporate/PGEL_13112026172525_FINALBSENSESEBISCN13112026.pdf'],
      ['TVSMOTOR', '15:03', 'India two-wheeler business president resigns (24 Dec)', 'https://nsearchives.nseindia.com/corporate/TVSMOTOR_13112026150251_TVSM_SMP_intimationSD.pdf'] ] }
  ],
  filingsDate: '13 Nov',

  learn: [
    { kind: 'Term of the day', t: 'Short covering', one: 'When traders who bet on a fall buy back to close those bets, that buying itself pushes prices up.',
      eg: 'FIIs cut their net short Nifty futures from about 2.4 lakh contracts to about 70,000.', src: ['nse_poi', 'sebi_edu'] },
    { kind: 'Relation of the day', t: 'India VIX up with the market', one: 'India VIX measures how big the swings traders expect over the next 30 days. It usually falls when markets rise.',
      eg: 'On Wednesday both rose: Nifty +0.84%, India VIX +0.77% to 17.56. Traders still expect bigger moves ahead.', src: ['nse_vix', 'sebi_edu'] },
    { kind: 'Learning of the day', t: 'Broad rallies beat narrow ones', one: 'When smaller companies rise more than the big index, buying is spread widely, not just in a few heavyweights.',
      eg: 'Smallcap 100 +1.59% vs Nifty 50 +0.84%.', src: ['nse_idx', 'sebi_edu'] }
  ],

  calls: [
    { s: 'SWIGGY', k: 'Stock · swing', side: 'Buy', en: 412.5, tg: 446, sl: 396, ltp: 418.2, when: '12 Nov 9:40 am' },
    { s: 'NIFTY 25300 CE', k: 'Option · intraday', side: 'Buy', en: 96, tg: 140, sl: 72, ltp: 101.5, when: '12 Nov 10:05 am', lock: true }
  ],
  closed: [
    ['M&M', 'Stock', 10.3, 'target'], ['BANKNIFTY', 'Call spread', 108.5, 'target'], ['HDFCBANK', 'Stock', 6.4, 'target'],
    ['SBIN', 'Stock', 4.2, 'early'], ['TATAMOTORS', 'Call spread', 123.0, 'target'], ['RELIANCE', 'Put', -42.7, 'stop'],
    ['NIFTY', 'Put spread', -50.0, 'stop'], ['ICICIBANK', 'Stock', 5.1, 'target'], ['INFY', 'Stock', -3.4, 'stop'], ['LT', 'Stock', 7.9, 'target']
  ],
  devTotalCalls: 419,

  funds: { cat: 'Equity: Flexi Cap', asof: '19 Nov 2026', list: [
    { n: 'ITI Flexi Cap Fund', aum: 1619.63, r: [12.75, 16.91, null] },
    { n: 'Bank of India Flexi Cap Fund', aum: 3133.66, r: [9.85, 16.29, 14.68] },
    { n: 'Taurus Flexi Cap Fund', aum: 374.13, r: [10.36, 12.64, 10.86] },
    { n: '360 ONE FlexiCap Fund', aum: 2197.45, r: [7.75, 15.72, null] } ] },

  ipos: [
    { n: 'Northwind Logistics', sec: 'Logistics · Mainboard', st: 'open', stt: 'Open now · closes 13 Nov', size: '₹1,200 cr', band: '₹410–432', lot: '34 shares', min: '₹14,688', sub: '2.1x so far',
      dates: [['Opens', '11 Nov'], ['Closes', '13 Nov'], ['Allotment', '16 Nov'], ['Lists', '18 Nov']], sc: 7.4,
      parts: [['Business', 8], ['Financials', 7.5], ['Valuation', 6.5], ['Promoters & governance', 7.5]],
      good: ['Revenue grew about 24% a year for three years, with steady margins', 'Most of the money raised goes to new warehouses, not to selling shareholders'],
      watch: ['Priced above most listed logistics peers on earnings', 'Top five clients bring in over a third of revenue'] },
    { n: 'Lumen Foods', sec: 'Packaged foods · Mainboard', st: 'list', stt: 'Closed · lists 16 Nov', size: '₹640 cr', band: '₹180–190', lot: '78 shares', min: '₹14,820', sub: '4.2x subscribed',
      dates: [['Opened', '9 Nov'], ['Closed', '11 Nov'], ['Allotment', '13 Nov'], ['Lists', '16 Nov']], sc: 5.6,
      parts: [['Business', 6.5], ['Financials', 5.5], ['Valuation', 4.5], ['Promoters & governance', 6]],
      good: ['Well-known regional brands with loyal buyers', 'Profitable for the last three years'],
      watch: ['Two-thirds of the issue is promoters selling shares', 'Rich valuation for its growth rate'] },
    { n: 'Orion Pharma', sec: 'Pharmaceuticals · Mainboard', st: 'soon', stt: 'Opens 20 Nov', size: '₹900 cr', band: 'Soon', lot: '–', min: '–', sub: 'Not open yet',
      dates: [['Opens', '20 Nov'], ['Closes', '24 Nov'], ['Allotment', '27 Nov'], ['Lists', '1 Dec']], sc: 6.8,
      parts: [['Business', 7.5], ['Financials', 7], ['Valuation', 6], ['Promoters & governance', 6.5]],
      good: ['Export business with approvals in regulated markets', 'Cash from operations has stayed positive'],
      watch: ['Early score: updated once the price band is out', 'One product brings in a large share of sales'] },
    { n: 'Kestrel Energy', sec: 'Renewable power · Mainboard', st: 'done', stt: 'Listed 12 Nov', size: '₹2,050 cr', band: '₹96–101', lot: '148 shares', min: '₹14,948', sub: '38.5x subscribed',
      dates: [['Opened', '4 Nov'], ['Closed', '6 Nov'], ['Allotment', '9 Nov'], ['Listed', '12 Nov']], sc: 7.8,
      parts: [['Business', 8.5], ['Financials', 7.5], ['Valuation', 7], ['Promoters & governance', 8]],
      good: ['Long power-sale contracts give steady cash flows', 'Strong demand from every investor group'],
      watch: ['Heavy borrowing to fund new projects', 'Earnings depend on weather and grid availability'] }
  ],
  ipoRec: [['Kestrel Energy', '12 Nov', 7.8, 101, 121.6], ['Tidewater Ports', '28 Oct', 7.2, 240, 281.5], ['Saffron Retail', '21 Oct', 5.4, 332, 289.7],
    ['Brightline Health', '14 Oct', 6.6, 415, 452.9], ['Quarry Infra', '6 Oct', 4.9, 78, 61.2], ['Ember Fintech', '29 Sep', 7.5, 560, 702.3]],

  board: [['Aarav S.', 412], ['Meera K.', 389], ['Rohan P.', 366], ['Ishita R.', 341], ['Kabir M.', 330], ['Ananya D.', 318], ['Vikram T.', 305], ['Sneha J.', 296], ['Arjun N.', 281], ['Pooja V.', 270], ['Dev B.', 262], ['Riya G.', 229], ['Karan L.', 214], ['Tanvi H.', 198], ['Sahil C.', 176]],
  shout: { week: '2–6 Nov', cat: 'Most consistent', why: 'Everyone who finished every market morning last week', names: ['Meera K.', 'Rohan P.', 'Ishita R.', 'Aditya S.', 'Farah Q.', 'Gaurav M.'], more: 37 },
  hof: [['Aarav S.', 'Most consistent', '26–30 Oct'], ['Kabir M.', 'Best reviewer', '19–23 Oct'], ['Ananya D.', 'Most improved', '12–16 Oct']],

  /* dev.alphapad.in: the V1 baseline, opened as it is today */
  dev: {
    calls: 'https://dev.alphapad.in/dashboard', baskets: 'https://dev.alphapad.in/baskets', option: 'https://dev.alphapad.in/option-studio',
    risk: 'https://dev.alphapad.in/risk-calculator', profile: 'https://dev.alphapad.in/dashboard', lms: 'https://dev.alphapad.in/lms',
    mf: 'https://mfview.springpad.in/signup'
  }
};
