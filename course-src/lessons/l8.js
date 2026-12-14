// Modules 8 and 9: Sustainability and specialist standards
module.exports = {
s1:{
lesson:[
{h:"Sustainability as financial information",b:`<p>The ISSB's standards treat sustainability as an <b>investor</b> issue: which sustainability-related risks and opportunities could reasonably be expected to affect the entity's <b>cash flows, access to finance or cost of capital</b> over the short, medium or long term? IFRS S1 sets the general requirements; IFRS S2 applies them to climate. Both are on your DipIFR list.</p><p>They took effect from 1 January 2024, but they only become mandatory where a jurisdiction adopts them.</p>`},
{h:"The four pillars",b:`<ol><li><b>Governance</b>: the board's and management's oversight of sustainability risks and opportunities.</li><li><b>Strategy</b>: the risks and opportunities, their effect on the business model, value chain, strategy, financial position and performance (now and expected), and resilience.</li><li><b>Risk management</b>: how they're identified, assessed, prioritised and monitored, and how that fits into overall risk management.</li><li><b>Metrics and targets</b>: how performance is measured, including progress towards targets.</li></ol>`,
chk:{q:"Name the four core content areas of IFRS S1.",a:"Governance, strategy, risk management, and metrics and targets."}},
{h:"Key principles",b:`<ul><li><b>Materiality</b> is judged from the perspective of primary users of general purpose financial reports (investors and lenders). This is single, investor-focused materiality, unlike the EU's 'double materiality'.</li><li>Report for the <b>same entity and period</b> as the financial statements, and publish at the <b>same time</b>.</li><li><b>Connected information</b>: link sustainability disclosures to the financial statements (e.g. a climate risk that affects impairment assumptions).</li><li>Use the <b>SASB Standards</b> as a source for identifying industry-specific topics and metrics.</li><li><b>Transition relief</b>: in the first year, report only climate ('climate first'), publish after the financial statements, and skip comparatives.</li></ul>`}
],
quiz:[
{q:"IFRS S1's materiality perspective is…",o:["Double materiality","Primary users of general purpose financial reports","Regulators","Society at large"],c:1,why:"Investor-focused."},
{q:"Which is one of the four pillars?",o:["Revenue","Risk management","Auditing","Tax"],c:1,why:"Governance, strategy, risk management, metrics and targets."},
{q:"Sustainability disclosures are reported…",o:["At any time","At the same time as the financial statements","Only every 3 years","Before year end"],c:1,why:"Same timing, with first-year relief."},
{q:"Industry-specific topics draw on…",o:["GRI","SASB Standards","US GAAP","ESRS"],c:1,why:"SASB is referenced as a source."}
]},
s2:{
lesson:[
{h:"Climate risks and opportunities",b:`<p>IFRS S2 requires disclosure of climate-related risks and opportunities, using S1's four pillars.</p><ul><li><b>Physical risks</b>: acute (floods, heatwaves, storms) and chronic (rising temperatures, sea levels, water stress).</li><li><b>Transition risks</b>: from moving to a lower-carbon economy: policy (carbon taxes), legal (litigation), technology, market (shifting demand) and reputation.</li><li><b>Opportunities</b>: efficient resources, new products, new markets, resilience.</li></ul>`},
{h:"Strategy and resilience",b:`<p>Explain how climate affects the business model and value chain, the transition plan (if any), the current and expected financial effects, and <b>climate resilience</b>, assessed using <b>climate-related scenario analysis</b> proportionate to the entity's circumstances.</p>`},
{h:"Metrics",b:`<p>Cross-industry metrics include:</p><ul><li><b>Greenhouse gas emissions</b>, measured with the GHG Protocol: <b>Scope 1</b> (direct, from owned or controlled sources), <b>Scope 2</b> (indirect, from purchased energy), <b>Scope 3</b> (all other value-chain emissions, including <b>financed emissions</b> for lenders and asset managers).</li><li>Amounts and percentages of assets or activities vulnerable to transition and physical risks, or aligned with opportunities.</li><li>Capital deployed towards climate risks and opportunities; internal carbon prices; how climate links to executive remuneration.</li></ul><p>Plus industry-based metrics (SASB) and any climate targets with progress against them. Reliefs: Scope 3 isn't required in the first year.</p>`,
chk:{q:"Emissions from the electricity a lender's office buys are which scope?",a:"Scope 2. Its borrowers' emissions are Scope 3 (financed emissions)."}}
],
quiz:[
{q:"Scope 1 emissions are…",o:["Purchased energy","Direct from owned or controlled sources","Value chain","Financed"],c:1,why:"Direct emissions."},
{q:"A carbon tax is which risk?",o:["Physical acute","Physical chronic","Transition (policy)","Opportunity"],c:2,why:"Policy-driven transition risk."},
{q:"Climate resilience is assessed using…",o:["Ratio analysis","Scenario analysis","Budgeting","Audits"],c:1,why:"Climate-related scenario analysis."},
{q:"A lender's financed emissions are…",o:["Scope 1","Scope 2","Scope 3","Excluded"],c:2,why:"Category 15 of Scope 3."}
]},
ifrs17:{
lesson:[
{h:"Insurance in one model",b:`<p>IFRS 17 replaced IFRS 4 from 1 January 2023 and gives insurers a single, current-value measurement model. An <b>insurance contract</b> is one where an entity accepts <b>significant insurance risk</b> by agreeing to compensate the policyholder if an uncertain future event adversely affects them. Insurance is excluded from DipIFR; learn the concepts for general understanding.</p><p>Contracts are grouped into portfolios (similar risks, managed together), then annual cohorts, then split into onerous, no significant risk of becoming onerous, and the rest.</p>`},
{h:"The building blocks",b:`<p>The <b>general model</b> measures a group of contracts as:</p><ul><li><b>Fulfilment cash flows</b>: PV of expected future cash flows (premiums in, claims and expenses out), plus a <b>risk adjustment</b> for non-financial risk;</li><li><b>Contractual service margin (CSM)</b>: the unearned profit, released to P&L as insurance services are provided.</li></ul><p>Example: PV premiums 1,000, PV claims and expenses 850, risk adjustment 50 → fulfilment cash flows a net inflow of 100 → CSM 100, no day-one profit. If the fulfilment cash flows were a net outflow, the group is <b>onerous</b> and the loss goes to P&L immediately.</p>`,
chk:{q:"Can an insurer recognise a profit on the day it writes a profitable contract?",a:"No. Expected profit goes into the CSM and is released over the coverage period."}},
{h:"Other models and presentation",b:`<ul><li><b>Premium allocation approach (PAA)</b>: a simplified model, mainly for coverage of one year or less (most motor and property insurance).</li><li><b>Variable fee approach</b>: for contracts with direct participation features (many unit-linked and with-profits contracts).</li></ul><p>Present <b>insurance revenue</b> (excluding investment components), insurance service expenses, and insurance finance income or expenses separately.</p>`}
],
quiz:[
{q:"IFRS 17 replaced…",o:["IAS 39","IFRS 4","IAS 37","IFRS 9"],c:1,why:"From 2023."},
{q:"The CSM represents…",o:["Expected claims","Unearned profit","Risk adjustment","Premiums received"],c:1,why:"Released as services are provided."},
{q:"An onerous group's loss is recognised…",o:["Over the coverage period","Immediately","Never","In OCI"],c:1,why:"Immediately in P&L."},
{q:"The simplified model is the…",o:["VFA","PAA","CSM","GMM"],c:1,why:"Premium allocation approach."}
]},
ias26:{
lesson:[
{h:"Reporting by the pension plan itself",b:`<p>IAS 26 applies to the <b>financial statements of retirement benefit plans</b>: the pension fund's own report to its members. The employer's accounting is IAS 19. Don't mix them up.</p><ul><li><b>Defined contribution plans</b>: report net assets available for benefits and describe the funding policy.</li><li><b>Defined benefit plans</b>: report net assets available for benefits, the <b>actuarial present value of promised retirement benefits</b> (or refer to an actuarial report), and the resulting excess or deficit.</li></ul><p>Plan investments are carried at <b>fair value</b>. Include a statement of changes in net assets and a description of the plan.</p>`,
chk:{q:"Which standard covers an employer's pension liability?",a:"IAS 19. IAS 26 covers only the plan's own financial statements."}}
],
quiz:[
{q:"IAS 26 applies to…",o:["The employer","The retirement benefit plan's own financial statements","Insurers","Employees"],c:1,why:"The plan's report."},
{q:"Plan investments are measured at…",o:["Cost","Fair value","Amortised cost","Lower of cost and NRV"],c:1,why:"Fair value."},
{q:"A DB plan report shows…",o:["Only contributions","Net assets and actuarial PV of promised benefits","EPS","Segment data"],c:1,why:"And the resulting surplus or deficit."},
{q:"The employer accounts for its pension under…",o:["IAS 26","IAS 19","IFRS 2","IAS 37"],c:1,why:"IAS 19."}
]},
ifrs14:{
lesson:[
{h:"A stop-gap standard",b:`<p>IFRS 14 lets a <b>first-time adopter</b> of IFRS with rate-regulated activities (utilities whose prices are set by a regulator) keep recognising <b>regulatory deferral account balances</b> under its previous GAAP. Entities already on IFRS can't start using it.</p><p>Balances and movements are shown as separate line items, distinct from other assets, liabilities, income and expenses.</p><p>IFRS 14 is being replaced by <b>IFRS 20</b> from 1 January 2029.</p>`}
],
quiz:[
{q:"Who can apply IFRS 14?",o:["Any utility","First-time adopters with rate-regulated activities","Banks","All entities"],c:1,why:"Only first-time adopters."},
{q:"IFRS 14 will be replaced by…",o:["IFRS 18","IFRS 19","IFRS 20","IFRS 17"],c:2,why:"From 1 January 2029."},
{q:"Regulatory deferral balances are presented…",o:["Within PPE","As separate line items","In OCI only","Not at all"],c:1,why:"Separately."},
{q:"IFRS 14 lets entities…",o:["Use fair value","Continue previous-GAAP policies for these balances","Ignore regulators","Expense everything"],c:1,why:"A stop-gap."}
]},
ifrs20:{
lesson:[
{h:"The newest standard",b:`<p>The IASB issued <b>IFRS 20 Regulatory Assets and Regulatory Liabilities</b> in May 2026. It's effective for annual periods beginning on or after <b>1 January 2029</b> (early application allowed) and replaces IFRS 14. It was issued after ACCA's cut-off, so it isn't in your exam.</p><p>It applies to entities party to a <b>regulatory agreement</b> that sets the rates they charge customers and creates enforceable rights and obligations, typically electricity, gas and water utilities.</p>`},
{h:"The idea",b:`<p>A regulator often lets a utility recover today's costs through tomorrow's tariffs, or makes it give back today's over-recovery later. IFRS 15 revenue alone doesn't show that. IFRS 20 adds:</p><ul><li>a <b>regulatory asset</b>: an enforceable right to add an amount to future rates for goods or services already supplied;</li><li>a <b>regulatory liability</b>: an enforceable obligation to deduct an amount from future rates because revenue already recognised relates to future supply;</li><li><b>regulatory income and expense</b>, presented after revenue, so total performance reflects the total allowed compensation for the period.</li></ul><p>Recognise those that exist at the reporting date; where existence is uncertain, recognise if it's <b>more likely than not</b>. Measure using estimated future cash flows discounted at the regulatory interest rate.</p>`,
chk:{q:"A regulator lets a utility recover $30m of storm costs through tariffs over 3 years. What does IFRS 20 recognise now?",a:"A regulatory asset (discounted future cash flows) and regulatory income, matching the expense already recognised."}}
],
quiz:[
{q:"IFRS 20 is effective from…",o:["2026","2027","2028","2029"],c:3,why:"1 January 2029."},
{q:"IFRS 20 replaces…",o:["IFRS 15","IFRS 14","IAS 20","IFRS 16"],c:1,why:"It supersedes IFRS 14."},
{q:"Recognition threshold under uncertainty is…",o:["Virtually certain","Probable","More likely than not","Possible"],c:2,why:"More likely than not that it exists."},
{q:"Regulatory income and expense are presented…",o:["In OCI","After revenue, separately","Within revenue","In equity"],c:1,why:"As separate line items."}
]}
};
