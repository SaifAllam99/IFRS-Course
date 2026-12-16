// In-depth reference notes: modules 7, 8 and 9 (Reporting and disclosure; Sustainability; Specialist standards).
module.exports = {
ias33: {
  at: [
    'Required for entities whose ordinary shares are publicly traded (or in the process of being listed).',
    'Basic EPS = profit attributable to ordinary equity holders of the parent ÷ weighted average number of ordinary shares.',
    'Bonus issues and the bonus element of rights issues are applied retrospectively, restating comparatives.',
    'Diluted EPS adjusts for potential ordinary shares (convertibles, options) that would reduce EPS.',
    'Basic and diluted EPS are shown on the face of the statement of profit or loss with equal prominence.',
  ],
  secs: [
    { h: 'Earnings', b: `<p>Profit or loss attributable to the parent's ordinary equity holders, after deducting preference dividends on preference shares classified as equity: for <b>cumulative</b> preference shares, the dividend for the period whether declared or not; for non-cumulative, only those declared. Dividends on preference shares classified as liabilities are already in finance costs. Basic and diluted EPS are also given for continuing operations.</p>` },
    { h: 'Weighted average number of shares', b: `<ul><li><b>Issue at full market price</b>: time-weight from the date of issue.</li><li><b>Bonus issue</b> (no cash): treat the new shares as if they had always been outstanding, and restate comparative EPS.</li><li><b>Rights issue</b> below market price: has a bonus element. Calculate the theoretical ex-rights price (TERP); adjust the shares before the issue by the factor <i>fair value per share before the issue ÷ TERP</i>, and multiply the comparative EPS by the inverse.</li><li>Shares issued in a business combination: from the acquisition date. Treasury shares are excluded.</li></ul><p><i>Example:</i> a 1-for-4 rights issue at $2 when the market price is $3. TERP = (4 × $3 + 1 × $2) ÷ 5 = <b>$2.80</b>. Bonus factor = 3 ÷ 2.80 = <b>1.0714</b>.</p>` },
    { h: 'Diluted EPS', b: `<ul><li><b>Convertible instruments</b>: add back the after-tax interest (or preference dividends) to earnings; add the maximum number of shares on conversion, from the start of the period (or issue date if later).</li><li><b>Options and warrants</b>: the treasury stock method. Shares are deemed issued for no consideration = number of options × (average market price − exercise price) ÷ average market price. For 1m options at $4 when the average price is $5: 1,000,000 × 1 ÷ 5 = <b>200,000</b> shares added; earnings unchanged.</li><li><b>Contingently issuable shares</b>: included if the conditions are satisfied at the reporting date as if it were the end of the contingency period.</li><li>Only <b>dilutive</b> instruments are included, taking them in order from the most dilutive (lowest earnings per incremental share), using profit from continuing operations as the control number. Anti-dilutive instruments are excluded.</li></ul>` },
    { h: 'Presentation and disclosure', b: `<p>Basic and diluted EPS for profit from continuing operations and for profit attributable to the parent, for each class of ordinary shares, with equal prominence, even if negative. Discontinued operations: on the face or in the notes. Disclose the earnings and weighted average shares used and reconciliations, anti-dilutive instruments and post-period share transactions. An additional EPS (for example "adjusted EPS") may be disclosed in the notes only, using the same weighted average shares; under IFRS 18 its numerator must be an IFRS subtotal or an MPM.</p>` },
  ],
  traps: ['Time-weighting a bonus issue instead of applying it from the start of the year.', 'Forgetting to restate the comparative EPS for a bonus issue or rights issue.', 'Adding back the gross (pre-tax) interest on convertibles.', 'Including anti-dilutive options.', 'Deducting non-cumulative preference dividends that were not declared.'],
  links: [['ias32', 'Whether preference shares are equity or liabilities.'], ['ifrs2', 'Share options as potential ordinary shares.'], ['ifrs18', 'Adjusted EPS must use an MPM numerator.'], ['ifrs5', 'EPS for discontinued operations.']],
},
ifrs8: {
  at: [
    'Applies to entities with publicly traded debt or equity, in their consolidated statements.',
    'Segments follow the management approach: how the chief operating decision maker (CODM) reviews the business.',
    'A segment is reportable if it meets a 10% threshold of revenue, profit or loss, or assets.',
    'Reportable segments must cover at least 75% of external revenue.',
    'Entity-wide disclosures on products, geography and major customers.',
  ],
  secs: [
    { h: 'Operating segments', b: `<p>A component that engages in business activities from which it may earn revenue and incur expenses (including with other components), whose operating results are <b>regularly reviewed by the CODM</b> to allocate resources and assess performance, and for which discrete financial information is available. The CODM is a function (often the CEO or executive committee), not a title. Head office and pension plans are not segments.</p>` },
    { h: 'Reportable segments', b: `<p>Segments may be <b>aggregated</b> if they have similar economic characteristics and are similar in products, production processes, customers, distribution methods and regulatory environment. A segment is reportable if any one of these is met:</p><ul><li>revenue (external and inter-segment) is 10% or more of combined revenue of all segments;</li><li>the absolute profit or loss is 10% or more of the greater of the combined profits of profitable segments and the combined losses of loss-making segments;</li><li>assets are 10% or more of combined assets of all segments.</li></ul><p>If total external revenue of reportable segments is less than <b>75%</b> of the entity's revenue, add more segments until 75% is reached. The rest is shown as "all other segments".</p>` },
    { h: 'What to disclose', b: `<ul><li>General information: factors used to identify segments and the types of products and services.</li><li>A measure of profit or loss for each segment, and assets and liabilities if they are regularly provided to the CODM.</li><li>Specified amounts if included in the measure reviewed or regularly provided: external revenue, inter-segment revenue, interest, depreciation and amortisation, material items of income and expense, share of associates, tax, other non-cash items. Recent amendments and IFRIC guidance stress disclosing significant expenses reviewed by the CODM.</li><li>Reconciliations of segment totals to the entity's revenue, profit before tax, assets and liabilities.</li><li>Entity-wide: revenue by product or service; revenue and non-current assets by country of domicile and foreign countries; reliance on <b>major customers</b> (each customer with 10% or more of revenue: the amount and segment, not the name).</li></ul><p>Segment figures use the measures reported to the CODM, even if they differ from IFRS amounts, with explanations.</p>` },
  ],
  traps: ['Defining segments by what seems logical rather than what the CODM reviews.', 'Testing the 10% profit threshold against total profit instead of the greater of combined profits and combined losses.', 'Naming a major customer (not required).', 'Forgetting the 75% external revenue test.'],
  links: [['ias36', 'Goodwill tested at a level no larger than an operating segment.'], ['ifrs15', 'Revenue disaggregation.'], ['ias34', 'Segment information in interim reports.']],
},
ias7: {
  at: [
    'Cash flows are classified into operating, investing and financing activities.',
    'Operating cash flows are presented by the direct or indirect method.',
    'Cash equivalents: short-term, highly liquid investments readily convertible to known amounts of cash with insignificant risk of change in value.',
    'Non-cash transactions (leases, share-for-share acquisitions) are excluded and disclosed.',
    'Preparing a full cash flow statement is outside the DipIFR syllabus; the principles are still useful.',
  ],
  secs: [
    { h: 'Classification', b: `<ul><li><b>Operating</b>: the main revenue-producing activities: cash from customers, payments to suppliers and employees, income taxes (unless specifically identifiable with investing or financing). For a lender, loans advanced and repaid are operating cash flows.</li><li><b>Investing</b>: acquiring and disposing of long-term assets and investments not included in cash equivalents: PPE, intangibles, subsidiaries (net of cash acquired), associates, loans to third parties (for non-lenders).</li><li><b>Financing</b>: changes in equity capital and borrowings: issuing shares, buying back shares, raising and repaying loans, principal portion of lease payments.</li></ul><p>Before IFRS 18: interest and dividends paid or received could be classified in operating, investing or financing, consistently. From 2027 (IFRS 18), most entities classify interest and dividends received as investing and interest and dividends paid as financing.</p>` },
    { h: 'Direct and indirect methods', b: `<p>The <b>direct</b> method shows gross receipts and payments (encouraged). The <b>indirect</b> method starts with profit (from 2027: <b>operating profit</b>) and adjusts for non-cash items (depreciation, impairment, provisions, unrealised gains), items classified elsewhere (gains on disposal, finance costs), and changes in working capital (inventory, receivables, payables).</p>` },
    { h: 'Other requirements', b: `<ul><li>Foreign currency cash flows at the rate on the date of the cash flow (or an average); the effect of exchange rates on cash balances is shown separately.</li><li>Acquisitions and disposals of subsidiaries are a single investing line, net of the cash in the subsidiary.</li><li><b>Changes in liabilities arising from financing activities</b>: a reconciliation separating cash and non-cash changes (new leases, exchange differences, acquisitions).</li><li><b>Supplier finance arrangements</b> (2024): terms, carrying amounts of the liabilities and how much suppliers have already been paid by the finance provider, ranges of payment due dates, non-cash changes.</li><li>Components of cash and cash equivalents and a reconciliation to the statement of financial position; significant restricted cash.</li></ul>` },
  ],
  traps: ['Including a lease addition as an investing cash outflow (it is non-cash).', 'Treating bank overdrafts as financing when they are repayable on demand and part of cash management (they are part of cash and cash equivalents).', 'Showing the gross cash paid for a subsidiary without deducting the cash acquired.'],
  links: [['ifrs18', 'Changes the starting point and the classification of interest and dividends.'], ['ifrs16', 'Lease payments: principal in financing.'], ['ifrs7', 'Supplier finance and liquidity risk.'], ['ias21', 'Foreign currency cash flows.']],
},
ias34: {
  at: [
    'IAS 34 sets the minimum content of an interim financial report and the recognition and measurement principles for it.',
    'It does not say who must publish interim reports or how often; regulators and stock exchanges do.',
    'Condensed statements plus selected explanatory notes are allowed.',
    'Each interim period is treated as a discrete period, but tax is based on the estimated annual effective rate.',
    'The same accounting policies as in the annual statements are used.',
  ],
  secs: [
    { h: 'Content and periods', b: `<p>At minimum: condensed statement of financial position, statement(s) of profit or loss and OCI, statement of changes in equity and statement of cash flows, plus selected notes, with EPS. Periods shown: financial position at the end of the current interim period and at the end of the last full year; profit or loss for the current interim period and year to date, with comparatives for the same periods last year; equity and cash flows year to date with comparatives.</p>` },
    { h: 'Selected notes', b: `<p>Users are assumed to have the last annual report, so the notes explain events and transactions significant to understanding changes since then: a statement that the same policies are used (or changes), seasonality, unusual items, changes in estimates, issues and repayments of debt and equity, dividends paid, segment information, events after the interim period, changes in group composition, fair value disclosures for financial instruments, and disaggregation of revenue.</p>` },
    { h: 'Recognition and measurement', b: `<ul><li>The <b>discrete approach</b>: assets and liabilities are recognised and measured using the same tests as at the year end. Costs incurred unevenly through the year are anticipated or deferred only if that would be appropriate at the year end (for example, an annual bonus is accrued only if there is a constructive obligation).</li><li>Seasonal or cyclical revenue is not anticipated or deferred.</li><li><b>Income tax</b>: the estimated weighted average annual effective tax rate is applied to interim pre-tax profit.</li><li>Greater use of estimation is acceptable, but the information must still be reliable.</li><li>An impairment of goodwill recognised in an interim period is not reversed later (IFRIC 10).</li><li>Materiality is assessed against the interim period's figures.</li></ul>` },
  ],
  traps: ['Accruing a full year\'s planned maintenance in the first half.', 'Spreading seasonal revenue evenly across quarters.', 'Calculating interim tax on the actual quarter\'s profit at the statutory rate.', 'Reversing a goodwill impairment made at the half year.'],
  links: [['ias12', 'Effective tax rate for interims.'], ['ias36', 'Impairment at interim dates.'], ['ifrs8', 'Segment information in interim reports.']],
},
ifrs1: {
  at: [
    'Applies to an entity\'s first IFRS financial statements, containing an explicit and unreserved statement of compliance with IFRS.',
    'The opening IFRS statement of financial position is prepared at the date of transition: the start of the earliest comparative period.',
    'The general rule is retrospective application of the IFRS effective at the end of the first IFRS reporting period.',
    'Some exceptions are mandatory (for example estimates) and some exemptions are optional (for example deemed cost).',
    'Reconciliations from previous GAAP to IFRS explain the transition.',
  ],
  secs: [
    { h: 'Dates and the opening balance sheet', b: `<p>For a first IFRS year ending 31 December 2027 with one year of comparatives, the date of transition is <b>1 January 2026</b>. In the opening IFRS statement of financial position: recognise all assets and liabilities IFRS requires; derecognise items IFRS doesn't permit (for example some provisions or deferred costs); reclassify items (for example a preference share from equity to liability); and measure everything under IFRS. Adjustments go to retained earnings (or another component of equity). All periods use the same version of IFRS: the standards effective at the end of the first IFRS reporting period (early application of new standards is allowed).</p>` },
    { h: 'Mandatory exceptions', b: `<ul><li><b>Estimates</b> must be consistent with those under previous GAAP (after policy adjustments), unless there is evidence of an error: hindsight is not used.</li><li>Derecognition of financial assets and liabilities, hedge accounting, NCI, classification and measurement of financial assets, impairment of financial assets, embedded derivatives and government loans are applied prospectively or using facts at the transition date, as the standard specifies.</li></ul>` },
    { h: 'Optional exemptions', b: `<ul><li><b>Business combinations</b> before transition need not be restated (goodwill carried forward, with an impairment test at transition).</li><li><b>Deemed cost</b>: PPE, investment property and some intangibles can be measured at fair value at transition, or at a previous GAAP revaluation, as deemed cost.</li><li><b>Cumulative translation differences</b> can be reset to zero.</li><li>Investments in subsidiaries, joint ventures and associates in separate statements at deemed cost.</li><li>Leases, decommissioning liabilities, borrowing costs and others have simplified transition reliefs.</li><li>A subsidiary adopting IFRS later than its parent can use the carrying amounts in the parent's consolidated statements.</li></ul>` },
    { h: 'Disclosure', b: `<p>Explain how the transition affected financial position, performance and cash flows, with reconciliations of equity at the date of transition and at the end of the latest period under previous GAAP, and of total comprehensive income for that period; explain material adjustments to the cash flow statement and disclose impairment losses recognised at transition. Errors in previous GAAP statements are distinguished from policy changes.</p>` },
  ],
  traps: ['Using the date of the first IFRS year end as the transition date.', 'Using hindsight to change estimates made under previous GAAP.', 'Applying different versions of a standard to the comparative and current years.'],
  links: [['ias8', 'IAS 8 doesn\'t apply to the first adoption; IFRS 1 does.'], ['ifrs3', 'Optional exemption for past business combinations.'], ['ias16', 'Deemed cost exemption.'], ['ifrs14', 'Regulatory deferral accounts for first-time adopters.']],
},
ifrs19: {
  at: [
    'An optional standard that lets eligible subsidiaries apply IFRS recognition and measurement with reduced disclosures.',
    'Eligible: a subsidiary without public accountability whose parent publishes IFRS consolidated statements.',
    'Effective for periods beginning on or after 1 January 2027; early application allowed.',
    'The subsidiary states that it has applied IFRS 19 as part of its statement of compliance.',
  ],
  secs: [
    { h: 'Eligibility', b: `<p>At the end of the reporting period the entity must be a <b>subsidiary</b> (not a parent-only entity, an associate or a joint venture) that has <b>no public accountability</b> (its debt or equity is not traded in a public market or in the process of being issued, and it doesn't hold assets in a fiduciary capacity for a broad group of outsiders as a main business, as banks, insurers, brokers and investment funds do), and whose ultimate or an intermediate parent produces consolidated financial statements available for public use that comply with IFRS. A regulated non-bank lender taking deposits or managing client funds would usually fail the test; one that lends from its own funds may pass.</p>` },
    { h: 'How it works', b: `<p>The subsidiary applies all other IFRS for recognition, measurement and presentation, but replaces their disclosure requirements with the shorter disclosures in IFRS 19, organised by standard. Some disclosure requirements stay in full where they apply (for example IFRS 8 and IAS 33 if the entity chooses to apply them, and IFRS 17). The entity can revoke the election. Reduced disclosures cut the cost of preparing group reporting packs and local statutory accounts on the same basis as the group.</p>` },
    { h: 'Compared with IFRS for SMEs', b: `<p>IFRS for SMEs has its own simpler recognition and measurement rules, so a subsidiary using it must keep a second set of numbers for group reporting. IFRS 19 keeps full IFRS numbers and only reduces disclosures, so the subsidiary's statements match the group's figures.</p>` },
  ],
  traps: ['Applying IFRS 19 to a subsidiary with listed bonds.', 'Thinking IFRS 19 changes measurement; it changes only disclosures.', 'Applying it to a parent that is not itself a subsidiary.'],
  links: [['smes', 'The alternative simplified standard.'], ['ifrs10', 'Subsidiary status.'], ['ifrs12', 'Group disclosures.']],
},
smes: {
  at: [
    'A self-contained standard for entities without public accountability that publish general purpose financial statements.',
    'Simplifies full IFRS: fewer options, simpler recognition and measurement, far fewer disclosures.',
    'Third edition issued February 2025, effective 1 January 2027, aligned in part with newer full IFRS (for example IFRS 15-style revenue).',
    'Each jurisdiction decides which entities may or must use it.',
  ],
  secs: [
    { h: 'Who can use it', b: `<p>Small and medium-sized entities are those without public accountability (as defined for IFRS 19) that publish general purpose financial statements for external users such as owners not involved in management, lenders and credit rating agencies. There is no size test in the standard itself; jurisdictions often add one.</p>` },
    { h: 'Main simplifications compared with full IFRS', b: `<ul><li><b>Goodwill and other intangibles</b> are amortised over their useful lives; if the life can't be estimated reliably, over no more than 10 years. No indefinite-life intangibles.</li><li><b>Research and development</b> costs are expensed (full IFRS capitalises development costs that meet the IAS 38 criteria).</li><li><b>Borrowing costs</b> are expensed.</li><li>No revaluation model for intangibles.</li><li><b>Investment property</b> at fair value through profit or loss only if fair value can be measured reliably without undue cost or effort; otherwise treated as PPE at cost.</li><li><b>Associates and jointly controlled entities</b>: cost model, equity method or fair value model.</li><li>No separate held-for-sale classification; disposal plans are an impairment indicator.</li><li><b>Financial instruments</b>: basic instruments at amortised cost; others mostly at fair value through profit or loss.</li><li>Actuarial gains and losses on defined benefit plans in profit or loss or OCI.</li><li>Undue cost or effort exemptions in several areas, and much shorter disclosure lists.</li></ul>` },
    { h: 'Third edition (2025)', b: `<p>Updates the standard for the 2018 Conceptual Framework, introduces a revenue section based on the IFRS 15 five-step model with simplifications, brings in the IFRS 13 fair value hierarchy and the IFRS 10 definition of control, updates business combination guidance from IFRS 3, and adds a section on supplier finance arrangements disclosures. Changes are applied mostly prospectively, with transition reliefs.</p>` },
  ],
  traps: ['Testing goodwill annually without amortisation (full IFRS) instead of amortising it.', 'Assuming a size threshold is set by the standard.', 'Treating an entity with listed debt as eligible.'],
  links: [['ifrs19', 'Reduced disclosures while keeping full IFRS numbers.'], ['ifrs15', 'Source of the new SME revenue section.'], ['ias38', 'Full IFRS treatment of intangibles for comparison.']],
},
s1: {
  at: [
    'The ISSB\'s general requirements for sustainability-related financial disclosures.',
    'Disclose information about sustainability-related risks and opportunities that could reasonably be expected to affect the entity\'s prospects (cash flows, access to finance, cost of capital).',
    'Four core content areas: governance, strategy, risk management, and metrics and targets.',
    'Reported for the same entity and period as the financial statements, published at the same time.',
    'Materiality follows the investor-focused definition used in financial reporting.',
  ],
  secs: [
    { h: 'Objective and materiality', b: `<p>The users are the primary users of general purpose financial reports: investors, lenders and other creditors. Information is <b>material</b> if omitting, misstating or obscuring it could reasonably be expected to influence their decisions. The entity considers risks and opportunities throughout its <b>value chain</b> (suppliers, customers, financing) over the short, medium and long term.</p>` },
    { h: 'Core content', b: `<ul><li><b>Governance</b>: the board and management's role in overseeing sustainability-related risks and opportunities, their skills, how often they are informed, and how targets are linked to remuneration.</li><li><b>Strategy</b>: the risks and opportunities, their effects on the business model and value chain, on strategy and decision-making, the current and anticipated <b>financial effects</b> on position, performance and cash flows, and the resilience of the strategy.</li><li><b>Risk management</b>: the processes used to identify, assess, prioritise and monitor the risks, and how they are integrated into overall risk management.</li><li><b>Metrics and targets</b>: performance against targets set by the entity or required by law.</li></ul>` },
    { h: 'Sources of guidance and general features', b: `<p>Where no IFRS Sustainability Disclosure Standard applies to a risk or opportunity, the entity refers to and considers the industry-based <b>SASB Standards</b>, and may consider other frameworks. Information must be <b>connected</b>: consistent data and assumptions with the financial statements, and explanation of links between disclosures. Comparatives are required, estimates and judgements explained, and errors corrected. A <b>statement of compliance</b> is made only if all requirements are met.</p>` },
    { h: 'Transition reliefs', b: `<p>In the first year: disclosures may be published after the financial statements (with the next interim report); no comparatives; the entity may report on <b>climate only</b> ("climate first"), with other topics starting in the second year. Jurisdictions adopt the standards on their own timetable.</p>` },
  ],
  traps: ['Using a broad "impact on society" materiality rather than the investor-focused one.', 'Ignoring the value chain.', 'Reporting sustainability information for a different period or boundary than the financial statements.'],
  links: [['s2', 'Climate-related disclosures built on S1.'], ['cf', 'Shares the users, materiality and qualitative characteristics.'], ['ias36', 'Climate risks affect impairment assumptions in the financial statements.']],
},
s2: {
  at: [
    'Climate-related disclosures built on the S1 structure: governance, strategy, risk management, metrics and targets.',
    'Covers physical risks (acute and chronic), transition risks (policy, legal, technology, market, reputation) and climate opportunities.',
    'Requires climate resilience analysis using scenario analysis, proportionate to the entity\'s circumstances.',
    'Requires Scope 1, 2 and 3 greenhouse gas emissions, measured using the GHG Protocol.',
    'Financial institutions disclose financed emissions as part of Scope 3.',
  ],
  secs: [
    { h: 'Strategy and resilience', b: `<p>Describe the climate-related risks and opportunities, their effects on the business model and value chain, how they are addressed in strategy (including any <b>transition plan</b> and the assumptions behind it), the current and anticipated financial effects (for example impairment of assets, changes in expected credit losses, capital spending), and the <b>resilience</b> of the strategy under different climate scenarios. An entity uses the approach to scenario analysis that fits its skills, capabilities and resources.</p>` },
    { h: 'Greenhouse gas emissions', b: `<ul><li><b>Scope 1</b>: direct emissions from owned or controlled sources.</li><li><b>Scope 2</b>: indirect emissions from purchased electricity, steam, heating and cooling (location-based, with contractual instruments information).</li><li><b>Scope 3</b>: other indirect emissions in the value chain, in 15 categories. For banks, lenders, asset managers and insurers, category 15 (investments) includes <b>financed emissions</b>, disclosed by industry and asset class.</li></ul><p>Measured under the GHG Protocol Corporate Standard (2004), in metric tonnes of CO₂ equivalent, with consolidated group and other investees shown separately. First-year reliefs: Scope 3 need not be disclosed, and another measurement method already in use may continue. The ISSB has since made targeted amendments easing some measurement requirements (for example on financed emissions); check the current version before relying on details.</p>` },
    { h: 'Other metrics and targets', b: `<p>Cross-industry metrics: amounts and percentages of assets or activities vulnerable to transition and physical risks, aligned with opportunities, capital deployed towards climate, internal carbon prices, and the share of executive pay linked to climate. Industry-based metrics from the SASB-derived guidance. Targets: what they cover, the base period, milestones, whether they are science-based, and the planned use of carbon credits.</p>` },
  ],
  traps: ['Leaving out Scope 3 after the first-year relief has expired.', 'Discussing climate in the sustainability report while the financial statements ignore its effect on impairment and useful lives.', 'Treating scenario analysis as optional; the method is proportionate, not the requirement.'],
  links: [['s1', 'The general requirements S2 builds on.'], ['ias36', 'Climate assumptions in impairment tests.'], ['ifrs9', 'Climate risk in expected credit losses.'], ['ias37', 'Environmental obligations and levies.']],
},
ifrs17: {
  at: [
    'Insurance contracts are measured at current value: fulfilment cash flows plus a contractual service margin (CSM).',
    'The CSM is the unearned profit, released as insurance services are provided.',
    'Loss-making (onerous) groups of contracts are recognised in profit or loss immediately.',
    'A simplified premium allocation approach is available mainly for contracts of one year or less.',
    'Insurance accounting is outside the DipIFR syllabus.',
  ],
  secs: [
    { h: 'Scope and grouping', b: `<p>Applies to insurance contracts issued, reinsurance contracts held and investment contracts with discretionary participation features issued by insurers. An insurance contract transfers significant <b>insurance risk</b> from the policyholder. Contracts are grouped by portfolio (similar risks, managed together), by <b>annual cohort</b>, and into onerous, no significant risk of becoming onerous, and the rest.</p>` },
    { h: 'The general model', b: `<ul><li><b>Fulfilment cash flows</b> = the present value of future cash flows within the contract boundary (premiums, claims, expenses) + a <b>risk adjustment</b> for non-financial risk.</li><li><b>CSM</b>: if fulfilment cash flows are a net inflow at inception, a CSM equal and opposite is recognised so there is no day-one gain; it is released to profit or loss over the coverage period based on coverage units.</li><li>If a net outflow, the group is <b>onerous</b> and the loss goes straight to profit or loss.</li><li>Later changes in estimates of future service adjust the CSM; changes relating to current or past service go to profit or loss.</li></ul><p>The <b>variable fee approach</b> modifies this for contracts with direct participation features (the entity's share of underlying items adjusts the CSM).</p>` },
    { h: 'Premium allocation approach', b: `<p>Optional for groups with a coverage period of one year or less, or where the result would not differ materially from the general model. The liability for remaining coverage is premiums received less amounts recognised as revenue, much like unearned premium. Claims incurred are still measured at fulfilment value.</p>` },
    { h: 'Presentation', b: `<p>Insurance revenue (reflecting services provided, excluding investment components), insurance service expenses, and insurance finance income or expenses (with an option to split between profit or loss and OCI). Premiums received are not revenue in themselves.</p>` },
  ],
  traps: ['Recognising premiums received as revenue.', 'Recognising a day-one profit on a profitable group (it goes to the CSM).', 'Deferring a loss on an onerous group.'],
  links: [['ifrs9', 'Insurers\' investments.'], ['ifrs15', 'Some service contracts can be accounted for under IFRS 15 instead.'], ['ias37', 'Contrast with provisions measurement.']],
},
ias26: {
  at: [
    'Covers the financial statements of retirement benefit plans themselves, not the employers that sponsor them.',
    'Defined contribution plans report net assets available for benefits.',
    'Defined benefit plans also report the actuarial present value of promised retirement benefits.',
    'Plan investments are carried at fair value.',
  ],
  secs: [
    { h: 'Defined contribution plans', b: `<p>The report contains a <b>statement of net assets available for benefits</b> and a description of the funding policy. The aim is to show how the plan's resources are performing for members.</p>` },
    { h: 'Defined benefit plans', b: `<p>The report contains either a statement showing net assets available for benefits, the <b>actuarial present value of promised retirement benefits</b> (split between vested and non-vested) and the resulting surplus or deficit; or a statement of net assets with a note giving the actuarial present value, or a reference to an attached actuarial report. The actuarial present value uses either current salary levels or projected salary levels, and the basis is disclosed. Actuarial valuations are normally done at least every three years.</p>` },
    { h: 'All plans', b: `<p>Investments at <b>fair value</b> (for marketable securities, market value). A statement of changes in net assets available for benefits, a summary of significant policies, a description of the plan and of changes in it during the period.</p>` },
  ],
  traps: ['Confusing IAS 26 (the plan\'s own report) with IAS 19 (the employer\'s accounting).'],
  links: [['ias19', 'The employer\'s accounting for the same plans.'], ['ifrs13', 'Fair value of plan investments.']],
},
ifrs14: {
  at: [
    'An interim standard for first-time adopters of IFRS with rate-regulated activities.',
    'Lets them keep recognising regulatory deferral account balances under their previous GAAP policies.',
    'The balances and their movements are presented separately from other items.',
    'Replaced by IFRS 20 for periods beginning on or after 1 January 2029.',
  ],
  secs: [
    { h: 'Scope and approach', b: `<p>Available only to a first-time adopter that recognised regulatory deferral account balances under its previous GAAP and has activities subject to rate regulation (a regulator sets the prices customers pay, for example for electricity or water). It can continue its existing policies for recognition, measurement and impairment of those balances, with limited changes. Entities already applying IFRS cannot use it.</p>` },
    { h: 'Presentation and disclosure', b: `<p>Regulatory deferral account debit balances and credit balances are shown as separate line items after subtotals of other assets and liabilities; their net movement is split between profit or loss and OCI and shown separately. Disclose the nature of the rate regulation, risks, and a reconciliation of the balances. EPS is also shown excluding the movement.</p>` },
  ],
  traps: ['Thinking an existing IFRS reporter can adopt IFRS 14.'],
  links: [['ifrs20', 'The comprehensive replacement.'], ['ifrs1', 'First-time adoption.']],
},
ifrs20: {
  at: [
    'Issued May 2026; effective for annual periods beginning on or after 1 January 2029, with early application permitted. Replaces IFRS 14.',
    'Applies to entities whose regulated rates are set by a regulatory agreement creating enforceable rights and obligations.',
    'Recognises regulatory assets and liabilities that arise when the timing of the regulated rate differs from the timing of the goods or services supplied.',
    'Regulatory income and expense are reported in profit or loss, so revenue plus regulatory items reflect the total allowed compensation for the period.',
    'Measured using estimated future cash flows discounted at the regulatory interest rate (with limits).',
  ],
  secs: [
    { h: 'The idea', b: `<p>A regulator allows a utility to recover its costs and a return through the prices it charges customers, but the timing can differ: for example, costs of a storm in 2028 may be recovered through higher tariffs in 2029–2031. Without a standard, the utility shows a loss in 2028 and extra profit later. IFRS 20 recognises a <b>regulatory asset</b> (an enforceable right to add an amount to future rates because part of the total allowed compensation for goods or services already supplied hasn't yet been charged) and a <b>regulatory liability</b> (an enforceable obligation to deduct an amount from future rates because customers have already been charged for goods or services not yet supplied, or overcharged).</p>` },
    { h: 'Recognition, measurement and presentation', b: `<p>Regulatory assets and liabilities are recognised when they exist under the regulatory agreement, with uncertainty about existence reflected in recognition and measurement. They are measured on a cash-flow basis: estimated future cash flows, discounted at the <b>regulatory interest rate</b> provided by the agreement (subject to limits where that rate is too low to compensate for the time value of money and risk). Regulatory income and regulatory expense are presented in profit or loss alongside revenue. Disclosures explain the regulatory agreement, the reconciliation of balances and the expected timing of recovery or reversal.</p><p class="muted">This is a newly issued standard: check the final text for detailed scope and transition rules before relying on it.</p>` },
  ],
  traps: ['Assuming IFRS 14 continues after 2029.', 'Recognising a regulatory asset without an enforceable right under the regulatory agreement.'],
  links: [['ifrs14', 'The interim standard it replaces.'], ['ifrs15', 'Revenue from customers is still IFRS 15; regulatory items are separate.'], ['cf', 'Asset and liability definitions.']],
},
};
