// In-depth reference notes for the Standards library: module 1 (Foundations).
// Each entry: at (key points), secs [{h,b}] (requirements in detail), traps (common mistakes), links [[id, why]].
module.exports = {
cf: {
  at: [
    'The Conceptual Framework (2018) is not a standard. It never overrides a standard, but it guides the IASB and fills gaps when no standard applies (through IAS 8).',
    'The objective of financial reporting is useful information for investors, lenders and other creditors making decisions about providing resources to the entity.',
    'Useful information must be relevant and faithfully represented; comparability, verifiability, timeliness and understandability enhance it.',
    'An asset is a present economic resource controlled by the entity as a result of past events; a liability is a present obligation to transfer an economic resource as a result of past events.',
    'There is no probability threshold for recognition: an item is recognised if that gives relevant information and a faithful representation.',
  ],
  secs: [
    { h: 'Status and purpose', b: `<p>The Framework helps three groups: the IASB when it writes standards, preparers when no standard covers a transaction, and everyone else when they interpret standards. Where a standard and the Framework conflict, <b>the standard wins</b>. In the exam, the Framework is the tool for judging whether a proposed treatment meets the definitions of assets and liabilities.</p>` },
    { h: 'Chapter 1: Objective and users', b: `<p>General purpose financial reports give information about the entity's <b>economic resources and claims</b>, the <b>changes</b> in them (from financial performance and from other events such as issuing shares), and how efficiently management has used the resources (stewardship). The primary users are existing and potential investors, lenders and other creditors who cannot demand information directly. Accrual accounting is the basis because it shows performance better than cash flows alone.</p>` },
    { h: 'Chapter 2: Qualitative characteristics', b: `<ul>
      <li><b>Relevance</b>: capable of making a difference to decisions, because it has predictive value, confirmatory value or both. <b>Materiality</b> is an entity-specific aspect of relevance: information is material if omitting, misstating or obscuring it could reasonably be expected to influence users' decisions.</li>
      <li><b>Faithful representation</b>: complete, neutral and free from error. It represents the <b>substance</b> of a phenomenon, not just its legal form.</li>
      <li><b>Prudence</b> is the exercise of caution when making judgements under uncertainty. It supports neutrality: assets and income are not overstated, but liabilities and expenses are not overstated either.</li>
      <li><b>Measurement uncertainty</b> does not prevent information being useful, unless it is so high that the estimate gives no faithful picture.</li>
      <li><b>Enhancing characteristics</b>: comparability (with other entities and other periods), verifiability, timeliness, understandability.</li>
      <li><b>Cost constraint</b>: the benefits of reporting information should justify its cost.</li></ul>` },
    { h: 'Chapter 3: The reporting entity', b: `<p>Financial statements are prepared for a specified period, on the assumption that the entity is a <b>going concern</b> (the underlying assumption). A reporting entity can be a single entity, part of an entity, or several entities. Consolidated statements report a parent and its subsidiaries as one entity; unconsolidated statements report the parent alone.</p>` },
    { h: 'Chapter 4: The elements', b: `<ul>
      <li><b>Asset</b>: a present economic resource controlled by the entity as a result of past events. An economic resource is a <b>right</b> that has the potential to produce economic benefits. The potential need not be certain or even likely.</li>
      <li><b>Control</b>: the present ability to direct the use of the resource and obtain the benefits from it.</li>
      <li><b>Liability</b>: a present obligation to transfer an economic resource as a result of past events. An obligation is a duty or responsibility the entity has <b>no practical ability to avoid</b>.</li>
      <li><b>Equity</b>: the residual interest after deducting liabilities from assets.</li>
      <li><b>Income</b> and <b>expenses</b>: increases and decreases in assets or liabilities that change equity, other than contributions from or distributions to equity holders.</li>
      <li><b>Unit of account</b>: the right or obligation (or group of them) to which recognition and measurement apply. <b>Executory contracts</b> that are equally unperformed are a combined right and obligation, usually not recognised until one party performs.</li></ul>` },
    { h: 'Chapter 5: Recognition and derecognition', b: `<p>Only items that meet the definition of an element are recognised, and only if recognition gives users <b>relevant</b> information and a <b>faithful representation</b>. Recognition may be inappropriate if it is uncertain whether an asset or liability exists, if the probability of inflows or outflows is very low, or if measurement uncertainty is extreme. Derecognition removes all or part of an asset when control is lost, or of a liability when the obligation no longer exists; the aim is to represent both the retained items and the change.</p>` },
    { h: 'Chapter 6: Measurement', b: `<ul>
      <li><b>Historical cost</b>: the cost of acquiring or creating the asset (or the consideration received for the liability), updated for consumption, impairment and payments.</li>
      <li><b>Current value</b>, which is either <b>fair value</b> (exit price between market participants, IFRS 13); <b>value in use</b> for assets or <b>fulfilment value</b> for liabilities (entity-specific present values); or <b>current cost</b> (the cost of an equivalent asset today).</li></ul>
      <p>The choice depends on the relevance of the information it gives in the statement of financial position and in profit or loss, and on measurement uncertainty and cost.</p>` },
    { h: 'Chapters 7 and 8: Presentation, disclosure and capital maintenance', b: `<p>Profit or loss is the main source of information about performance, so income and expenses are included there by default. Other comprehensive income is used only in exceptional circumstances, when a standard decides it gives more relevant information (for example some remeasurements of current values). In principle, amounts in OCI are <b>recycled</b> to profit or loss later, unless there is no clear basis for doing so. Capital maintenance concepts (financial or physical) determine what counts as profit.</p>` },
  ],
  traps: [
    'Saying an item cannot be an asset because benefits are not "probable". The 2018 definition has no probability test; probability affects recognition and measurement instead.',
    'Treating prudence as permission to understate assets or overstate provisions. Prudence supports neutrality.',
    'Applying the Framework instead of a standard that covers the transaction. Standards always take priority.',
    'Forgetting "no practical ability to avoid": a constructive obligation from established practice can be a liability.',
  ],
  links: [['ias8', 'Uses the Framework in the hierarchy for choosing accounting policies when no standard applies.'], ['ias37', 'Applies the liability definition to provisions and contingent liabilities.'], ['ifrs13', 'Defines fair value, one of the measurement bases.'], ['ifrs18', 'Sets the presentation rules that build on chapter 7.']],
},
ifrs18: {
  at: [
    'Replaces IAS 1 for annual periods beginning on or after 1 January 2027. Comparatives are restated.',
    'Income and expenses go into five categories: operating, investing, financing, income taxes and discontinued operations.',
    'Two new required subtotals: operating profit, and profit or loss before financing and income taxes.',
    'Management-defined performance measures (MPMs) must be disclosed and reconciled in one note.',
    'Stronger rules on aggregation and disaggregation, including limits on labels such as "other".',
  ],
  secs: [
    { h: 'What changes and what stays', b: `<p>Much of IAS 1 is carried into IFRS 18 unchanged: the complete set of financial statements, the statement of financial position, the statement of changes in equity, comparatives and the current/non-current split. Going concern, the accrual basis, consistency and fair presentation move into IAS 8 (renamed <i>Basis of Preparation of Financial Statements</i>). The main changes are to the statement of profit or loss, to the disclosure of MPMs and to the grouping of information.</p>` },
    { h: 'The five categories', b: `<ul>
      <li><b>Investing</b>: income and expenses from investments in associates, joint ventures and unconsolidated subsidiaries; from cash and cash equivalents; and from other assets that generate a return individually and largely independently of the entity's other resources (for example investment property and equity investments).</li>
      <li><b>Financing</b>: income and expenses from liabilities that only raise finance (for example a bank loan or issued bonds), plus interest expense and the effect of changes in interest rates on other liabilities (for example the unwinding of the discount on a provision, and interest on lease liabilities and pension liabilities).</li>
      <li><b>Income taxes</b>: tax expense or income under IAS 12.</li>
      <li><b>Discontinued operations</b>: as IFRS 5.</li>
      <li><b>Operating</b>: the default category. Everything not classified elsewhere, including volatile and unusual items.</li></ul>
      <p>Share of profit of equity-accounted associates and joint ventures goes in <b>investing</b>, below operating profit.</p>` },
    { h: 'Entities with specified main business activities', b: `<p>If an entity's main business activity is <b>investing in assets</b> (for example an investment entity or a property investor) or <b>providing finance to customers</b> (for example a bank or a lender), some income and expenses that would otherwise be investing or financing are classified in <b>operating</b>. A non-bank lender like a consumer finance or leasing company classifies interest income on its loans, and related interest expense, in operating. Whether something is a main business activity is a matter of fact, often shown by the entity presenting it as an operating segment or using it to describe performance.</p>` },
    { h: 'Required totals and subtotals', b: `<p>Profit or loss must show <b>operating profit</b>, <b>profit or loss before financing and income taxes</b> (not required for some entities with specified main business activities) and <b>profit or loss</b>. Other subtotals may be added if they help, as long as they fit the category structure.</p>` },
    { h: 'Operating expenses: nature, function or both', b: `<p>Operating expenses are presented by <b>nature</b> (raw materials, employee benefits, depreciation…), by <b>function</b> (cost of sales, selling, administrative…) or a mix, whichever gives the most useful structured summary. If any expenses are presented by function, a note must disclose five specified amounts by nature: depreciation, amortisation, employee benefits, impairment losses (and reversals) and inventory write-downs (and reversals), with the line items that include them.</p>` },
    { h: 'Management-defined performance measures', b: `<p>An MPM is a <b>subtotal of income and expenses</b> that the entity uses in public communications outside the financial statements (for example results presentations or the annual report narrative), to communicate management's view of an aspect of performance, and that is not a subtotal IFRS requires or lists. Examples: "adjusted operating profit", "underlying profit before tax". Gross profit and operating profit before depreciation, amortisation and impairment are listed subtotals and are <b>not</b> MPMs. Ratios such as return on equity and non-income measures such as free cash flow are outside the definition.</p>
      <p>For each MPM the single note must explain why it is useful and how it is calculated, reconcile it to the most directly comparable IFRS subtotal, and give the income tax effect and the effect on non-controlling interests for each reconciling item. Changes to MPMs must be explained.</p>` },
    { h: 'Aggregation and disaggregation', b: `<p>Items are grouped on the basis of shared characteristics and separated when characteristics differ, so that material information is not obscured. The primary statements give a structured summary; the notes give the detail. Where an item has to be labelled "other", the entity should use a more informative label if possible, and disclose what the amount contains if it is material.</p>` },
    { h: 'Consequential changes to IAS 7', b: `<p>The indirect method starts from <b>operating profit</b>. For most entities, interest and dividends received are investing cash flows and interest and dividends paid are financing cash flows; the previous choices are removed. Entities with specified main business activities follow their profit or loss classification.</p>` },
  ],
  traps: [
    'Putting share of profit of associates in operating. Under IFRS 18 it is investing.',
    'Classifying a lender\'s interest income as investing. If lending is a main business activity it is operating.',
    'Calling gross profit or EBITDA-type subtotals listed in IFRS 18 an MPM. They are not MPMs.',
    'Forgetting the tax and NCI effect of each reconciling item in the MPM reconciliation.',
    'Leaving foreign exchange differences in one place: they follow the category of the item that gave rise to them.',
  ],
  links: [['ias1', 'The standard IFRS 18 replaces; 2026 year ends still use it.'], ['ias8', 'Now contains going concern, accrual basis and other general requirements.'], ['ias7', 'Amended: new starting point and fixed classification of interest and dividends.'], ['ias33', 'EPS is still presented; adjusted EPS must use an MPM numerator.']],
},
ias1: {
  at: [
    'Applies to annual periods beginning before 1 January 2027; IFRS 18 replaces it after that.',
    'A complete set: statement of financial position, statement of profit or loss and OCI, statement of changes in equity, statement of cash flows, notes, and comparatives.',
    'General features: fair presentation, going concern, accrual basis, materiality and aggregation, no offsetting, consistency, comparatives.',
    'Liabilities are current if the entity has no right at the reporting date to defer settlement for at least 12 months.',
  ],
  secs: [
    { h: 'Fair presentation and compliance', b: `<p>Financial statements must present fairly the financial position, performance and cash flows. Compliance with IFRS is presumed to achieve this, with extra disclosure where needed. In extremely rare cases an entity may depart from a requirement if compliance would be so misleading that it conflicts with the objective of financial statements, with full disclosure. Inappropriate policies are not rectified by disclosure.</p>` },
    { h: 'Going concern', b: `<p>Management assesses the ability to continue as a going concern looking at least 12 months from the reporting date. If management intends to liquidate or cease trading, or has no realistic alternative, the going concern basis is not used and the basis adopted is disclosed. Material uncertainties that cast significant doubt must be disclosed.</p>` },
    { h: 'Current and non-current classification', b: `<p>An asset is current if it is expected to be realised in the normal operating cycle, is held for trading, is expected to be realised within 12 months, or is cash. A liability is current if it is expected to be settled in the operating cycle, is held for trading, is due within 12 months, or the entity does not have the <b>right at the end of the reporting period</b> to defer settlement for at least 12 months. The 2020 and 2022 amendments (effective 2024) clarified that the right must exist at the reporting date; only covenants the entity must comply with on or before the reporting date affect classification, and covenants tested later are disclosed. Management's intentions do not matter. A breach before the year end that makes a loan repayable on demand makes it current even if the lender agrees after the year end not to demand payment.</p>` },
    { h: 'Statement of profit or loss and OCI', b: `<p>Presented as one statement or two. OCI is split into items that <b>will</b> be reclassified to profit or loss (for example cash flow hedge gains, foreign operation translation differences, debt instruments at FVOCI) and items that <b>will not</b> (revaluation surpluses, remeasurements of defined benefit plans, equity investments designated at FVOCI). Expenses are analysed by nature or by function. Material items are disclosed separately; "extraordinary items" are prohibited.</p>` },
    { h: 'Other requirements', b: `<ul><li>A third statement of financial position is required when a policy is applied retrospectively, or items are restated or reclassified, and the effect on the opening position is material.</li><li>Disclose material accounting policy information (since 2023), significant judgements, and key sources of estimation uncertainty.</li><li>Capital management disclosures.</li><li>Dividends per share and amounts recognised as distributions.</li></ul>` },
  ],
  traps: ['Classifying a loan as non-current because the lender agreed a waiver after the reporting date.', 'Forgetting to split OCI into items that will and will not be reclassified.', 'Disclosing all accounting policies instead of material accounting policy information.'],
  links: [['ifrs18', 'Its replacement from 1 January 2027.'], ['ias8', 'Policies, estimates and errors.'], ['ias10', 'Events after the reporting period, including going concern.']],
},
ias8: {
  at: [
    'Policies are chosen from IFRS; where no IFRS applies, management uses judgement following a set hierarchy.',
    'Change in accounting policy: retrospective (restate comparatives and opening equity), unless a standard\'s transition rules say otherwise or it is impracticable.',
    'Change in accounting estimate: prospective, in the current and future periods.',
    'Prior period error: retrospective restatement, as if the error had never happened.',
    'From 2027 IAS 8 is renamed Basis of Preparation of Financial Statements and contains going concern, accrual basis and consistency.',
  ],
  secs: [
    { h: 'Selecting accounting policies', b: `<p>If an IFRS applies to the transaction, the entity applies it. If none applies, management develops a policy that gives <b>relevant</b> and <b>reliable</b> information, considering in order: IFRS dealing with similar and related issues; then the definitions, recognition criteria and measurement concepts in the Conceptual Framework. It may also consider recent pronouncements of other standard setters that use a similar framework, as long as they don't conflict. Policies are applied consistently to similar transactions unless a standard allows different categories.</p>` },
    { h: 'Changes in accounting policies', b: `<p>A policy may change only if an IFRS requires it, or if the change gives <b>reliable and more relevant</b> information. A change is applied <b>retrospectively</b>: comparatives are restated and the opening balance of each affected component of equity is adjusted for the earliest period presented. If it is impracticable to determine period-specific effects, the change is applied from the earliest date practicable. Not changes in policy: applying a policy to transactions that differ in substance, or to new transactions. The first application of the IAS 16/IAS 38 revaluation model is a change in policy but is dealt with as a revaluation (prospectively).</p>` },
    { h: 'Changes in accounting estimates', b: `<p>Accounting estimates are <b>monetary amounts in the financial statements subject to measurement uncertainty</b> (2021 definition). A change in an input or a measurement technique used to develop an estimate is a change in estimate unless it corrects an error. Examples: useful life, residual value, depreciation method, expected credit losses, inventory obsolescence, warranty provision, fair value of an asset. The effect is recognised <b>prospectively</b> in profit or loss of the current period and future periods affected. If it is unclear whether a change is a policy or an estimate, it is treated as a change in estimate.</p>` },
    { h: 'Prior period errors', b: `<p>Errors are omissions and misstatements arising from failure to use, or misuse of, reliable information that was available when the statements were authorised. They include mathematical mistakes, mistakes in applying policies, oversights, misinterpretation of facts and fraud. Material errors are corrected <b>retrospectively</b> in the first set of statements authorised after discovery: restate the comparatives for the prior period in which the error happened, or, if it happened before the earliest period presented, restate the opening balances of that period. The correction is not included in current-period profit.</p>` },
    { h: 'Disclosure', b: `<p>For a policy change: the title of the IFRS, nature of the change, reasons (for voluntary changes), the adjustment for each line item and for basic and diluted EPS, and the adjustment relating to earlier periods. For an estimate: nature and amount of the change. For an error: nature, amounts corrected for each line item and EPS, and the amount at the start of the earliest period. Standards issued but not yet effective: disclose known or reasonably estimable impact.</p>` },
  ],
  traps: [
    'Treating a change in depreciation method or useful life as a change in policy. Both are changes in estimate.',
    'Putting the correction of a prior period error through current-year profit.',
    'Calling a new type of transaction a policy change; it is simply a new policy.',
    'Forgetting the restatement of EPS and the third statement of financial position when the restatement is material.',
  ],
  links: [['cf', 'Source of the concepts used when no IFRS applies.'], ['ifrs18', 'Moves general basis-of-preparation requirements into IAS 8 from 2027.'], ['ias16', 'Changes in useful life, residual value and depreciation method are estimates.'], ['ias10', 'Errors discovered after the year end are adjusting events.']],
},
ias10: {
  at: [
    'Events after the reporting period happen between the reporting date and the date the statements are authorised for issue.',
    'Adjusting events give evidence of conditions that existed at the reporting date: adjust the figures.',
    'Non-adjusting events relate to conditions that arose after the reporting date: disclose if material.',
    'Dividends declared after the reporting date are not a liability at that date.',
    'If going concern fails after the reporting date, the whole basis of preparation changes.',
  ],
  secs: [
    { h: 'The period covered', b: `<p>The period runs from the end of the reporting period to the date the financial statements are <b>authorised for issue</b> (usually by the board), even if a profit announcement has been made or shareholders approve them later. The authorisation date and who authorised them must be disclosed.</p>` },
    { h: 'Adjusting events', b: `<p>Events that provide evidence of conditions that existed at the reporting date. Examples:</p><ul>
      <li>settlement of a court case that confirms an obligation existed at the reporting date (adjust the provision under IAS 37);</li>
      <li>information that an asset was impaired at the reporting date, such as a customer's bankruptcy shortly after the year end, or sale of inventory below cost after the year end giving evidence of NRV;</li>
      <li>determination after the year end of the cost of assets bought or proceeds of assets sold before it;</li>
      <li>determination of profit-sharing or bonus payments if there was a present obligation at the reporting date;</li>
      <li>discovery of fraud or errors showing the statements are incorrect.</li></ul>` },
    { h: 'Non-adjusting events', b: `<p>Events that arise after the reporting date. Examples: a fall in the market value of investments after the year end; a fire or flood destroying a factory; a major business combination or disposal; announcing a restructuring; large share issues; abnormal changes in exchange rates or tax rates; entering significant commitments; starting major litigation arising after the date. If material, disclose the <b>nature of the event</b> and an <b>estimate of its financial effect</b> (or say it can't be estimated).</p>` },
    { h: 'Dividends', b: `<p>Dividends declared after the reporting date are not recognised as a liability, because there is no present obligation at the reporting date. They are disclosed in the notes.</p>` },
    { h: 'Going concern', b: `<p>If after the reporting date management decides to liquidate or stop trading, or has no realistic alternative, the statements must not be prepared on a going concern basis. This overrides the normal adjusting/non-adjusting split: a deterioration in results and financial position after the year end may show the going concern assumption is no longer appropriate.</p>` },
  ],
  traps: [
    'Adjusting for a fall in investment values after the year end. It reflects conditions that arose later: disclose only.',
    'Recognising a dividend declared after the year end as a liability.',
    'Using the AGM date instead of the authorisation date to end the period.',
    'Forgetting that sale of inventory at a loss shortly after the year end is evidence of NRV at the reporting date.',
  ],
  links: [['ias37', 'Court cases and provisions adjusted for evidence after the year end.'], ['ias2', 'Post year-end selling prices provide evidence of NRV.'], ['ias8', 'Errors discovered after the year end.'], ['ifrs18', 'Going concern requirements (in IAS 8 from 2027).']],
},
ethics: {
  at: [
    'Five fundamental principles: integrity, objectivity, professional competence and due care, confidentiality, professional behaviour.',
    'The conceptual framework: identify threats, evaluate them, and address them (eliminate the circumstances, apply safeguards, or decline or end the activity).',
    'Five categories of threat: self-interest, self-review, advocacy, familiarity and intimidation.',
    'The test is whether a reasonable and informed third party would likely conclude the accountant complies with the principles.',
    'In DipIFR Question 2 the usual case is a director pressuring the accountant to use a treatment that flatters the results.',
  ],
  secs: [
    { h: 'The fundamental principles (Sections 110–115)', b: `<ul>
      <li><b>Integrity</b>: be straightforward and honest. Don't be associated with reports or information that are materially false or misleading, prepared recklessly, or that omit information so as to mislead.</li>
      <li><b>Objectivity</b>: don't compromise professional judgement because of bias, conflict of interest or undue influence.</li>
      <li><b>Professional competence and due care</b>: keep knowledge and skill up to date and act diligently under applicable standards. A preparer asked to account for a complex instrument they don't understand should get help or training.</li>
      <li><b>Confidentiality</b>: don't disclose information without authority unless there is a legal or professional right or duty, and don't use it for personal advantage.</li>
      <li><b>Professional behaviour</b>: comply with laws and regulations and avoid conduct that discredits the profession.</li></ul>` },
    { h: 'The conceptual framework (Section 120)', b: `<p>Because the Code can't list every situation, accountants apply a framework:</p><ol><li><b>Identify</b> threats to compliance with the principles.</li><li><b>Evaluate</b> whether each threat is at an acceptable level, using the reasonable and informed third party test.</li><li><b>Address</b> threats that are not acceptable by eliminating the circumstances creating them, applying safeguards where available and capable of reducing them to an acceptable level, or declining or ending the activity.</li></ol><p>Accountants must exercise professional judgement, remain alert to new information, and have an <b>inquiring mind</b>. They should also be aware of bias (for example anchoring or confirmation bias) and of the organisation's culture.</p>` },
    { h: 'The threats', b: `<ul><li><b>Self-interest</b>: a financial or other interest influences judgement (for example a bonus based on reported profit).</li><li><b>Self-review</b>: evaluating your own previous work.</li><li><b>Advocacy</b>: promoting the employer's position so far that objectivity is compromised.</li><li><b>Familiarity</b>: a long or close relationship makes you too sympathetic.</li><li><b>Intimidation</b>: actual or perceived pressure, for example threats of dismissal from a director.</li></ul>` },
    { h: 'Answering the exam scenario', b: `<p>A typical Question 2 part: the managing director tells the financial controller to keep a loan non-current, avoid a provision or recognise revenue early, hinting at the controller's bonus or job. A good answer:</p><ol><li>States the correct accounting treatment (that's where the technical marks are).</li><li>Identifies the threats: <b>self-interest</b> (bonus, job security) and <b>intimidation</b> (pressure from a senior person).</li><li>Links to principles: following the instruction would breach <b>integrity</b> (misleading statements) and <b>objectivity</b>; possibly professional behaviour.</li><li>Recommends action: explain the correct treatment to the director, document the discussion, escalate to the audit committee or other directors, consider the employer's whistle-blowing procedure, seek advice from ACCA or a legal adviser, and as a last resort consider resigning. Do not just comply.</li></ol>` },
  ],
  traps: ['Discussing auditor independence rules: the examinable part is Part 1, which applies to all accountants, and the usual angle is the preparer.', 'Naming threats without linking them to the facts in the scenario.', 'Recommending resignation as the first step.', 'Forgetting to give the correct accounting treatment, which carries most of the marks.'],
  links: [['cf', 'Faithful representation and neutrality are the technical side of integrity.'], ['ias37', 'Pressure to avoid a provision is a common scenario.'], ['ifrs15', 'Pressure to recognise revenue early is another.']],
},
};
