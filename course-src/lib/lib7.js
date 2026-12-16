// Library content, modules 7, 8 and 9: Reporting and disclosure; Sustainability; Specialist standards.
const { je, t } = require('./h.js');
module.exports = {
ias33: {
  more: [
    { h: 'Retrospective adjustments and other changes', b: `<p>If the number of shares changes because of a bonus issue, share split or reverse split (including after the year end but before the statements are authorised), basic and diluted EPS for all periods presented are adjusted retrospectively. EPS is also restated for prior period errors and retrospective changes in accounting policy. Diluted EPS of prior periods is not restated for later changes in assumptions or the conversion of potential shares.</p>` },
  ],
  apply: [
    { t: 'Basic EPS with a share issue and a bonus issue', s: `<p>Luxor Co has 4,000,000 shares at 1 January 2026. On 1 April it issues 1,200,000 shares at full market price; on 1 October it makes a 1-for-10 bonus issue. Profit attributable to ordinary shareholders for 2026: $2,156,000. 2025 EPS was reported as $0.33.</p>`, w: `${t([['Weighted average shares', 'Shares', 'Time', 'Bonus factor', 'Weighted'], ['1 January – 31 March', 4000000, '3/12', '11/10', 1100000], ['1 April – 31 December', 5200000, '9/12', '11/10', 4290000], ['Weighted average', '', '', '', 5390000]], [3])}<p>The share issue at full price is time-weighted; the bonus issue is treated as if it had always existed, so it is applied to all periods before it.</p><p><b>Basic EPS 2026</b> = $2,156,000 ÷ 5,390,000 = <b>$0.40</b>. <b>Restated 2025 EPS</b> = $0.33 × 10/11 = <b>$0.30</b>.</p>` },
    { t: 'A rights issue', s: `<p>Change the facts: Luxor has 4,000,000 shares and, on 1 July 2026, makes a 1-for-4 rights issue at $2 when the market price is $3. Profit: $1,300,000.</p>`, w: `<p>Theoretical ex-rights price: (4 × $3 + 1 × $2) ÷ 5 = <b>$2.80</b>. Bonus factor: $3 ÷ $2.80 = <b>1.0714</b>.</p>${t([['Weighted average shares', 'Shares', 'Time', 'Factor', 'Weighted'], ['1 January – 30 June', 4000000, '6/12', '3/2.8', 2142857], ['1 July – 31 December', 5000000, '6/12', '', 2500000], ['Weighted average', '', '', '', 4642857]], [3])}<p>Basic EPS = $1,300,000 ÷ 4,642,857 = <b>$0.28</b>. The prior year EPS is multiplied by 2.8 ÷ 3 (the inverse of the factor).</p>` },
    { t: 'Diluted EPS', s: `<p>Luxor (basic EPS $0.28 as above) also has: 1,000,000 share options with an exercise price of $4 (average market price $5); and a $2,000,000 5% convertible bond, convertible into 500,000 shares, outstanding all year. Tax rate 25%.</p>`, w: `<ul><li><b>Options</b>: shares issued for no consideration = 1,000,000 × ($5 − $4) ÷ $5 = 200,000; no change to earnings. Dilutive.</li><li><b>Convertible</b>: earnings add back interest after tax: $2,000,000 × 5% × 75% = $75,000; shares +500,000. Earnings per incremental share $0.15, below $0.28: dilutive.</li></ul>${t([['Diluted EPS', 'Earnings $', 'Shares'], ['Basic', 1300000, 4642857], ['Options', 0, 200000], ['Convertible bond', 75000, 500000], ['Diluted', 1375000, 5342857]], [4])}<p>Diluted EPS = $1,375,000 ÷ 5,342,857 = <b>$0.26</b>. Both basic and diluted EPS are shown on the face of the statement of profit or loss.</p>` },
  ],
},
ifrs8: {
  more: [],
  apply: [
    { t: 'Which segments must be reported?', s: `<p>Sinai Group's CODM reviews five operating segments (in $m). Segment A's revenue includes $500m sold to other segments; all others' revenue is external.</p>${t([['Segment', 'Revenue', 'Profit / (loss)', 'Assets'], ['A', 5000, 600, 6000], ['B', 2500, '(300)', 2000], ['C', 900, 40, 1100], ['D', 800, 100, 500], ['E', 800, 60, 400], ['Total', 10000, '', 10000]], [6])}`, w: `<ul><li><b>Revenue test</b> (10% of $10,000m = $1,000m): A and B.</li><li><b>Profit test</b>: combined profits $800m, combined losses $300m; 10% of the greater ($800m) = $80m. A, B ($300m loss) and D ($100m) pass.</li><li><b>Assets test</b> (10% of $10,000m): A, B and C ($1,100m).</li></ul><p>Reportable: <b>A, B, C and D</b>. E fails all three: shown in "all other segments" (unless management chooses to report it).</p><p><b>75% test</b>: external revenue of reportable segments = $4,500m + $2,500m + $900m + $800m = $8,700m, which is 92% of total external revenue of $9,500m. No more segments are needed.</p>` },
  ],
},
ias7: {
  more: [
    { h: 'Working out the figures', b: `<p>In practice many cash flows are found from movements in balances: for example, PPE purchases = closing PPE − opening PPE + depreciation + carrying amount of disposals − revaluation gains − additions not paid in cash (new leases). Tax paid = opening tax liabilities + tax expense − closing tax liabilities (current and deferred, adjusted for items in OCI).</p>` },
  ],
  apply: [
    { t: 'A statement of cash flows (indirect method, IFRS 18 format)', s: `<p>Nubia Co's operating profit for 2027 is $2,000. It includes depreciation $500, an impairment $100 and a $50 gain on selling equipment (carrying amount $250, proceeds $300). Inventory rose $200, receivables rose $150, payables rose $120, provisions rose $30. Tax paid $400. PPE: opening $3,000, closing $3,500, including a revaluation gain of $50 and new leases of $200. Interest received $20; dividends received $40; shares issued $500; loan repaid $300; lease principal paid $150; interest paid $180; dividends paid $250. Cash at 1 January: $400.</p>`, w: `<p>PPE bought for cash: $3,500 − $3,000 + $500 + $250 − $50 − $200 = <b>$1,000</b>.</p>${t([['Statement of cash flows, 2027', '$'], ['Operating profit', 2000], ['Depreciation and impairment', 600], ['Gain on disposal of equipment', '(50)'], ['Increase in inventory', '(200)'], ['Increase in receivables', '(150)'], ['Increase in payables', 120], ['Increase in provisions', 30], ['Cash generated from operations', 2350], ['Income tax paid', '(400)'], ['Net cash from operating activities', 1950], ['Purchase of PPE', '(1,000)'], ['Proceeds from sale of equipment', 300], ['Interest received', 20], ['Dividends received', 40], ['Net cash used in investing activities', '(640)'], ['Proceeds from share issue', 500], ['Loan repaid', '(300)'], ['Lease principal paid', '(150)'], ['Interest paid', '(180)'], ['Dividends paid', '(250)'], ['Net cash used in financing activities', '(380)'], ['Net increase in cash', 930], ['Cash at 1 January', 400], ['Cash at 31 December', 1330]], [8, 10, 15, 21, 22, 24])}<p>The new leases ($200) are a non-cash transaction, disclosed in the notes and in the reconciliation of liabilities from financing activities.</p>` },
  ],
},
ias34: {
  more: [],
  apply: [
    { t: 'Interim tax at the annual effective rate', s: `<p>Edfu Co expects profit before tax of $1,000 for 2027. Tax is 20% on the first $200 of profit and 30% on the rest. First-quarter profit is $300.</p>`, w: `<p>Expected annual tax: $200 × 20% + $800 × 30% = $280, an effective rate of <b>28%</b>. Q1 tax = $300 × 28% = <b>$84</b>, not the tax on $300 calculated as if Q1 were a full year. The estimate is updated each quarter, with the change in the year-to-date charge in that quarter.</p>` },
    { t: 'Bonuses, maintenance and seasonal sales in a half-year report', s: `<p>At 30 June 2027 Edfu: (a) expects to pay staff an annual bonus of $120 if the year's target is met, as it has done every year; (b) plans its annual factory maintenance ($90) in October; (c) makes 70% of its sales in the fourth quarter.</p>`, w: `<ul><li><b>(a)</b> Past practice creates a constructive obligation that builds up as staff work: accrue the portion earned to date (about $60), if it can be estimated reliably.</li><li><b>(b)</b> No obligation exists at 30 June: don't accrue the maintenance; it is expensed when done.</li><li><b>(c)</b> Revenue is not smoothed: the first half shows the low seasonal sales, and the business explains the seasonality in the notes. Comparing with the same period last year helps users.</li></ul>` },
  ],
},
ifrs1: {
  more: [],
  apply: [
    { t: 'Building the opening IFRS statement of financial position', s: `<p>Amun Co's first IFRS financial statements will be for the year ending 31 December 2027, with one year of comparatives. Under its previous local GAAP, at the transition date: equity was $5,000; development costs of $300 that meet IAS 38's criteria were expensed (documentation exists from that time); a general provision of $100 for "future risks" was held; redeemable preference shares of $200 were in equity; and PPE was carried at $1,500, with a fair value of $2,000, which Amun chooses to use as deemed cost.</p>`, w: `<p>Date of transition: <b>1 January 2026</b> (start of the comparative period).</p>${t([['Reconciliation of equity at 1 January 2026', '$'], ['Equity under previous GAAP', 5000], ['Recognise development costs (IAS 38)', 300], ['Derecognise general provision (no present obligation under IAS 37)', 100], ['Reclassify redeemable preference shares to liabilities (IAS 32)', '(200)'], ['PPE at fair value as deemed cost (optional exemption)', 500], ['Equity under IFRS', 5700]], [6])}<p>Adjustments go to retained earnings (or another component of equity). This reconciliation, and one at 31 December 2026 and of 2026 total comprehensive income, are disclosed in the first IFRS statements. Deferred tax on the adjustments would also be recognised.</p>` },
  ],
},
ifrs19: {
  more: [],
  apply: [
    { t: 'Which subsidiaries can use reduced disclosures?', s: `<p>A listed group that reports under IFRS has three subsidiaries: (a) a manufacturing company with bank loans; (b) a finance company that takes deposits from the public; (c) a company that has issued bonds listed on the stock exchange.</p>`, w: `<ul><li><b>(a)</b> Eligible: a subsidiary without public accountability (bank loans don't count), and the parent publishes IFRS consolidated statements.</li><li><b>(b)</b> Not eligible: holding assets in a fiduciary capacity for a broad group of outsiders as a main business gives public accountability.</li><li><b>(c)</b> Not eligible: its debt instruments are traded in a public market.</li></ul><p>Company (a) can choose IFRS 19 in its own statements: same recognition and measurement as the group, but shorter notes (for example simplified financial instrument and fair value disclosures).</p>` },
  ],
},
smes: {
  more: [],
  apply: [
    { t: 'Goodwill and borrowing costs under IFRS for SMEs', s: `<p>An SME buys a business, recognising goodwill of $500. It can't reliably estimate the goodwill's useful life. It also borrows $1,000 at 8% to build its own warehouse over the year.</p>`, w: `<ul><li><b>Goodwill</b> is amortised. Without a reliable estimate, the life is taken as no more than 10 years: $50 a year (plus impairment testing when there are indicators). Under full IFRS, goodwill isn't amortised and is tested annually.</li><li><b>Borrowing costs</b> of $80 are expensed. Under full IFRS (IAS 23) they would be capitalised in the warehouse.</li></ul>${je([['Dr', 'Amortisation of goodwill', 50], ['Cr', 'Goodwill', 50], ['Dr', 'Finance costs', 80], ['Cr', 'Cash', 80]])}` },
  ],
},
s1: {
  more: [],
  apply: [
    { t: 'Applying S1 to a non-bank lender', s: `<p>A consumer finance company in Egypt prepares its first sustainability-related financial disclosures. Its main risks: rising energy and food prices reducing borrowers' ability to repay; regulators' new rules on responsible lending; and access to green credit lines from development banks.</p>`, w: `<ul><li><b>Identify</b> sustainability-related risks and opportunities that could reasonably be expected to affect cash flows, access to finance or cost of capital: credit risk from climate-related price shocks (risk), regulatory change (risk), green credit lines (opportunity). The SASB consumer finance industry standard is a source to consider.</li><li><b>Governance</b>: which board committee oversees these risks, how often, and whether management incentives are linked to them.</li><li><b>Strategy</b>: effects on the business model and lending decisions; current financial effects (for example higher expected credit losses) and anticipated effects.</li><li><b>Risk management</b>: how the risks feed into credit scoring and the ECL model.</li><li><b>Metrics and targets</b>: for example the share of loans to customers in vulnerable regions, and targets for green lending.</li></ul><p>Information is <b>material</b> if it could influence investors' and lenders' decisions, and it should be consistent with the assumptions used in the financial statements (for example ECL scenarios).</p>` },
  ],
},
s2: {
  more: [],
  apply: [
    { t: 'Classifying emissions into scopes', s: `<p>A company's sources of greenhouse gas emissions: fuel burned in its delivery vans; electricity bought from the grid; air travel by staff; goods bought from suppliers; and (for its financing arm) loans to business customers.</p>`, w: `<ul><li>Delivery vans: <b>Scope 1</b> (direct, from sources it owns or controls).</li><li>Purchased electricity: <b>Scope 2</b> (indirect, from purchased energy).</li><li>Business travel, purchased goods: <b>Scope 3</b> (other indirect value chain emissions, categories 6 and 1).</li><li>Loans: <b>Scope 3, category 15 (financed emissions)</b>.</li></ul>` },
    { t: 'Calculating financed emissions', s: `<p>The financing arm has lent $10m to a manufacturer whose total debt and equity (its enterprise value including cash) is $100m and whose annual Scope 1 and 2 emissions are 50,000 tonnes CO₂e.</p>`, w: `<p>A common method (the PCAF Standard) attributes the borrower's emissions in proportion to the lender's share of its financing: $10m ÷ $100m = 10%. Financed emissions: 10% × 50,000 = <b>5,000 tonnes CO₂e</b>. S2 requires disclosure of financed emissions by industry and asset class, and of the method used. The ISSB's targeted amendments give some relief on which financed emissions must be included; check the current text.</p>` },
  ],
},
ifrs17: {
  more: [],
  apply: [
    { t: 'Profitable and onerous groups at inception', s: `<p>An insurer issues two groups of 3-year contracts. Group 1: present value of premiums $1,000, present value of claims and expenses $800, risk adjustment $50. Group 2: premiums $1,000, claims and expenses $1,050, risk adjustment $50. Ignore discounting after inception.</p>`, w: `${t([['At inception', 'Group 1', 'Group 2'], ['Present value of inflows (premiums)', 1000, 1000], ['Present value of outflows', '(800)', '(1,050)'], ['Risk adjustment', '(50)', '(50)'], ['Fulfilment cash flows', 150, '(100)'], ['Contractual service margin', '(150)', 0], ['Loss in profit or loss', 0, '(100)']])}<ul><li><b>Group 1</b>: a net inflow of $150 becomes the <b>CSM</b> (no day-one profit). It is released as services are provided: about $50 a year if coverage is even, plus release of the risk adjustment as risk expires.</li><li><b>Group 2</b>: <b>onerous</b>. The $100 loss is recognised immediately, and a loss component is tracked in the liability for remaining coverage.</li></ul>` },
  ],
},
ias26: {
  more: [],
  apply: [
    { t: 'A defined benefit plan\'s own statement', s: `<p>A pension plan has investments at fair value of $5,200 and liabilities other than promised benefits of $200. The actuary values promised retirement benefits at $4,500: $3,500 vested and $1,000 not yet vested.</p>`, w: `${t([['Statement of net assets available for benefits', '$'], ['Investments at fair value', 5200], ['Other liabilities', '(200)'], ['Net assets available for benefits', 5000], ['Actuarial present value of promised benefits: vested', '(3,500)'], ['Actuarial present value of promised benefits: non-vested', '(1,000)'], ['Surplus', 500]], [3, 6])}<p>The plan also discloses the basis of the actuarial valuation (current or projected salaries), its date, and the significant assumptions.</p>` },
  ],
},
ifrs14: {
  more: [],
  apply: [
    { t: 'A utility adopting IFRS', s: `<p>A water utility adopting IFRS for the first time in 2027 had, under its previous GAAP, recognised a regulatory deferral debit balance of $200 for costs the regulator allows it to recover through future tariffs.</p>`, w: `<p>As a first-time adopter with rate-regulated activities that recognised such balances before, it may apply IFRS 14 and keep its previous policy. The $200 is presented as a separate line ("regulatory deferral account debit balances") after total assets, and the net movement in the year is shown separately after profit before regulatory movements. From 2029, IFRS 20 replaces this approach.</p>` },
  ],
},
ifrs20: {
  more: [],
  apply: [
    { t: 'Storm costs recovered through future tariffs (illustrative)', s: `<p>In 2028 an electricity distributor spends $300 repairing storm damage. Its regulatory agreement allows it to add $300 to customers' tariffs over 2029–2031, plus a regulatory return of 5% a year on the unrecovered balance.</p>`, w: `<p><b>2028</b>: the expense is in profit or loss, and the enforceable right to add it to future tariffs (for goods and services already supplied) is a <b>regulatory asset</b>, with regulatory income.</p>${je([['Dr', 'Repair expense', 300], ['Cr', 'Cash', 300], ['Dr', 'Regulatory asset', 300], ['Cr', 'Regulatory income', 300]], '2028: no net effect on profit, matching the regulator\'s view of the total allowed compensation.')}<p><b>2029</b>: the regulatory return increases the asset; customers pay higher tariffs (IFRS 15 revenue, say $115), and the recovery reduces the asset through regulatory expense.</p>${je([['Dr', 'Regulatory asset', 15], ['Cr', 'Regulatory interest income: 5% × $300', 15], ['Dr', 'Regulatory expense', 115], ['Cr', 'Regulatory asset', 115]], 'The asset falls to $200; profit for 2029 includes the $15 regulatory return.')}<p class="muted">Illustrative only: check the final text of IFRS 20 for its detailed measurement and presentation requirements.</p>` },
  ],
},
};
