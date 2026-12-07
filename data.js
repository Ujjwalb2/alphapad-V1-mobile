/* AlphaPad V1 · data for the prototype.
   Rule: every market fact comes from a primary source (exchange, regulator or government),
   named by a key in SOURCES. No broker wraps, news sites or blogs.
   Snapshot: Wednesday 11 Nov 2026 close, shown as the Thursday 12 Nov edition. */

var SOURCES = {
  nse_idx:   { org: 'NSE', name: 'Daily index closing values', what: 'Nifty 50, Nifty Bank, Nifty PSU Bank, Midcap 100, Smallcap 100, Nifty 500, Next 50, and the sectoral indices (Auto, FMCG, Energy, Financial Services, Metal, Consumer Durables, Media, Pharma, Realty, IT, Private Bank); last 21 sessions for sparklines', when: 'Every trading day after 3:30 pm', url: 'https://www.nseindia.com/reports-indices-historical-index-data', file: 'nsearchives.nseindia.com/content/indices/ind_close_all_DDMMYYYY.csv' },
  nse_vix:   { org: 'NSE', name: 'India VIX', what: 'Expected 30-day volatility of the Nifty', when: 'Every trading day after close', url: 'https://www.nseindia.com/reports-indices-historical-vix' },
  bse_idx:   { org: 'BSE', name: 'Index closing values', what: 'BSE Sensex, BSE MidCap and BSE SmallCap close and change', when: 'Every trading day after close', url: 'https://www.bseindia.com/indices/IndexArchiveData.html' },
  nse_fiidii:{ org: 'NSE', name: 'FII/FPI and DII trading activity (provisional)', what: 'Net buying or selling by foreign and domestic institutions in the cash market', when: 'Every trading day, evening', url: 'https://www.nseindia.com/reports/fii-dii' },
  nse_poi:   { org: 'NSE', name: 'Participant-wise open interest', what: 'Index futures positions held by FIIs, clients, DIIs and proprietary traders', when: 'Every trading day after close', url: 'https://www.nseindia.com/all-reports-derivatives' },
  nse_fobhav:{ org: 'NSE', name: 'F&O bhavcopy', what: 'Open interest by strike, put-call ratio, max pain', when: 'Every trading day after close', url: 'https://www.nseindia.com/all-reports-derivatives' },
  bse_fobhav:{ org: 'BSE', name: 'Derivatives bhavcopy', what: 'Sensex options open interest by strike, for max pain', when: 'Every trading day after close', url: 'https://www.bseindia.com/markets/marketinfo/bhavcopy' },
  nse_deals: { org: 'NSE', name: 'Bulk and block deals', what: 'Large trades by funds, promoters and traders: buyer or seller, quantity and price', when: 'Every trading day after 5 pm', url: 'https://www.nseindia.com/report-detail/display-bulk-and-block-deals' },
  nse_ann:   { org: 'NSE', name: 'Corporate announcements', what: 'Company filings: results, orders, management changes, regulatory notices', when: 'Through the day', url: 'https://www.nseindia.com/companies-listing/corporate-filings-announcements' },
  bse_ann:   { org: 'BSE', name: 'Corporate announcements', what: 'Backup for company filings, and BSE-only companies', when: 'Through the day', url: 'https://www.bseindia.com/corporates/ann.html' },
  nse_circ:  { org: 'NSE', name: 'Exchange circulars', what: 'Lot size changes, F&O contract changes, trading rules', when: 'As issued', url: 'https://www.nseindia.com/resources/exchange-communication-circulars' },
  nse_hol:   { org: 'NSE', name: 'Trading holidays and expiry calendar', what: 'Market holidays and F&O expiry days', when: 'Yearly, with updates', url: 'https://www.nseindia.com/resources/exchange-communication-holidays' },
  bse_exp:   { org: 'BSE', name: 'Sensex derivatives expiry calendar', what: 'Sensex weekly and monthly expiry days', when: 'Yearly, with updates', url: 'https://www.bseindia.com/markets/Derivatives/DeriReports/DeriExpiryCalendar.aspx' },
  mcx:       { org: 'MCX', name: 'MCX bhavcopy', what: 'Gold, silver and crude oil futures settlement prices', when: 'Every trading day after close', url: 'https://www.mcxindia.com/market-data/bhavcopy' },
  nseix: { org: 'NSE IX', name: 'GIFT Nifty', what: 'Early signal for where the Nifty may open', when: 'Before the market opens', url: 'https://www.nseix.com/' },
  fbil: { org: 'FBIL', name: 'Reference rates and G-sec par yields', what: 'USD/INR reference rate and the 10-year government bond yield', when: 'Every business day', url: 'https://www.fbil.org.in/' },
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
    { tag: 'Commodities', h: 'Silver up 1.07%, gold down 0.58% on MCX', fig: '+1.07%',
      hap: 'MCX silver closed at ₹1,84,525 a kilo, up 1.07%; gold at ₹1,39,716 per 10 grams, down 0.58%. Crude oil rose 1.09% to ₹8,184 a barrel.',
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

/* Added for V1: index history (21 sessions), more indices, MCX settlement, baskets, Nifty OI by strike */
AP.series = {"Nifty 50": [22363.35, 22721.95, 22622.7, 22997.35, 23146.15, 22888.95, 22811.35, 22687.65, 22600, 22753.2, 22749.75, 22698.85, 22936.75, 23053.1, 23440.8, 23810.85, 23960.6, 24536.6, 25030.35, 25044.65, 25255.05], "Nifty Bank": [54918, 55481.05, 55316, 55810.5, 55844, 55488.1, 54976.9, 54925.7, 54287.35, 54366.7, 53974.9, 54267.4, 54909.65, 54686.95, 55002.2, 55540.05, 55913.6, 57773.65, 59086, 59741.25, 60792.4], "Midcap 100": [58834.55, 59459.2, 59409.1, 59197.25, 59129.75, 58487.95, 57565.85, 57063.95, 55800.65, 56465.4, 57029.9, 57274.7, 57841.65, 57301.25, 57983.4, 58596.25, 59505.5, 60620.9, 60606.65, 61022.55, 61519.1], "Smallcap 100": [19425.8, 19447.4, 19384.8, 19131.7, 19129.8, 18935.75, 18487.3, 18275.9, 17739.45, 17985, 18468.7, 18634.9, 18811.35, 18463.6, 18595.3, 18652.85, 19026.4, 19132.45, 18975.05, 19185.05, 19489.35], "India VIX": [15.25, 14.12, 14.63, 14.03, 14.06, 14.77, 15.68, 15.76, 16.86, 17.16, 16.4, 16.25, 15.12, 15.3, 15.5, 15.72, 15.19, 15.58, 17.47, 17.42, 17.56], "Nifty 500": [21822.75, 22090, 22038, 22180.8, 22270.05, 22041.6, 21837.9, 21696.55, 21427.6, 21608.75, 21734.9, 21727.45, 21941.5, 21895.9, 22241.4, 22520.35, 22769.2, 23224.7, 23456.95, 23567, 23779.3], "Nifty Next 50": [68351.7, 68927.95, 68999.3, 68671.6, 68988.6, 68695.85, 67655.3, 67354.15, 65828.6, 66477.15, 67343.95, 67303.7, 68121.6, 67709.1, 68962.65, 69624.35, 70795, 71768.65, 71657.8, 72789.45, 73486.2], "Fin Services": [24866.35, 25228.55, 24948.7, 25364.2, 25387.1, 24987.1, 24691.45, 24657.7, 24403, 24454.35, 24303.75, 24418.25, 24704.55, 24712.2, 24899.05, 25357.9, 25580.6, 26600.45, 27283.95, 27384.9, 27663.4], "Nifty IT": [28349.6, 29830.1, 30171, 30719.8, 31924.1, 31516.3, 32422.5, 32081.25, 31995.5, 32273.05, 32189.45, 31553.4, 31866.4, 32606.9, 32442.5, 32551.6, 32061.9, 32837.85, 32977.9, 32468.9, 32295.6]};
AP.sessions = ["12 Oct", "13 Oct", "14 Oct", "15 Oct", "16 Oct", "19 Oct", "21 Oct", "22 Oct", "23 Oct", "26 Oct", "27 Oct", "28 Oct", "29 Oct", "30 Oct", "02 Nov", "03 Nov", "04 Nov", "05 Nov", "06 Nov", "09 Nov", "11 Nov"];
AP.more = [{"n": "Nifty 500", "v": 23779.3, "p": 0.9}, {"n": "Nifty Next 50", "v": 73486.2, "p": 0.96}, {"n": "Nifty Financial Services", "v": 27663.4, "p": 1.02}, {"n": "Nifty IT", "v": 32295.6, "p": -0.53}];
AP.mcx = [{"n": "Gold MCX", "v": 139716, "p": -0.58, "u": "per 10 g"}, {"n": "Silver MCX", "v": 184525, "p": 1.07, "u": "per kg"}];
AP.baskets = [{"n": "Updated Momentum Basket", "m": "Medium risk · 2 stocks", "r": "+17.26%", "p": "1 year"}, {"n": "All Weather Alpha", "m": "High risk · 5 stocks", "r": "+8.87%", "p": "1 year"}, {"n": "Alphapad Smart Factor Plus", "m": "High risk · 5 stocks", "r": "+2.46%", "p": "1 year"}];
AP.foSvg = "<svg viewBox=\"0 0 380 74\" preserveAspectRatio=\"xMidYMax meet\" role=\"img\" aria-label=\"Nifty open interest by strike for the 17 Nov expiry: puts largest at 25,000, calls largest at 25,500, max pain 25,100, spot 25,255\"><rect x=\"306\" y=\"2\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"var(--teal)\"/><text x=\"316\" y=\"9\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">Puts</text><rect x=\"344\" y=\"2\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"var(--slate-500)\"/><text x=\"354\" y=\"9\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">Calls</text><line x1=\"0\" x2=\"380\" y1=\"60\" y2=\"60\" stroke=\"var(--border-decorative)\"/><rect x=\"7.7\" y=\"37.6\" width=\"12.2\" height=\"22.4\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"21.9\" y=\"56.2\" width=\"12.2\" height=\"3.8\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"20.9\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">24,800</text><rect x=\"41.6\" y=\"44.9\" width=\"12.2\" height=\"15.1\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"55.7\" y=\"55.9\" width=\"12.2\" height=\"4.1\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><rect x=\"75.4\" y=\"32.4\" width=\"12.2\" height=\"27.6\" rx=\"1.5\" fill=\"var(--teal)\"/><rect x=\"89.5\" y=\"44.5\" width=\"12.2\" height=\"15.5\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"88.5\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">25,000</text><rect x=\"109.2\" y=\"46.9\" width=\"12.2\" height=\"13.1\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"123.4\" y=\"53.0\" width=\"12.2\" height=\"7.0\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><rect x=\"143.0\" y=\"44.8\" width=\"12.2\" height=\"15.2\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"157.2\" y=\"42.0\" width=\"12.2\" height=\"18.0\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"156.2\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">25,200</text><rect x=\"176.8\" y=\"46.0\" width=\"12.2\" height=\"14.0\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"191.0\" y=\"33.4\" width=\"12.2\" height=\"26.6\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><rect x=\"210.6\" y=\"50.7\" width=\"12.2\" height=\"9.3\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"224.8\" y=\"26.0\" width=\"12.2\" height=\"34.0\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"223.8\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">25,400</text><rect x=\"244.5\" y=\"50.7\" width=\"12.2\" height=\"9.3\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"258.6\" y=\"14.0\" width=\"12.2\" height=\"46.0\" rx=\"1.5\" fill=\"var(--slate-500)\"/><rect x=\"278.3\" y=\"58.5\" width=\"12.2\" height=\"1.5\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"292.5\" y=\"37.3\" width=\"12.2\" height=\"22.7\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"291.5\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">25,600</text><rect x=\"312.1\" y=\"59.1\" width=\"12.2\" height=\"0.9\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"326.3\" y=\"37.8\" width=\"12.2\" height=\"22.2\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><rect x=\"345.9\" y=\"59.4\" width=\"12.2\" height=\"0.6\" rx=\"1.5\" fill=\"var(--teal)\" opacity=\".55\"/><rect x=\"360.1\" y=\"29.3\" width=\"12.2\" height=\"30.7\" rx=\"1.5\" fill=\"var(--slate-500)\" opacity=\".55\"/><text x=\"359.1\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" font-family=\"Inter\" fill=\"var(--text-tertiary)\">25,800</text><line x1=\"174.8\" x2=\"174.8\" y1=\"12\" y2=\"60\" stroke=\"var(--amber)\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"178.8\" y=\"9\" font-size=\"10\" font-family=\"Inter\" font-weight=\"600\" fill=\"var(--amber)\">Spot 25,255</text><line x1=\"122.4\" x2=\"122.4\" y1=\"12\" y2=\"60\" stroke=\"var(--text-secondary)\" stroke-width=\"1.5\" stroke-dasharray=\"2 3\"/><text x=\"118.4\" y=\"9\" text-anchor=\"end\" font-size=\"10\" font-family=\"Inter\" font-weight=\"600\" fill=\"var(--text-secondary)\">Max pain 25,100</text></svg>";
