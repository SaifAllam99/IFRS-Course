// DipIFR Question 1 style long questions, with step-by-step workings.
// All amounts are checked in scripts/check-long.py. Run it after any change to the numbers.
const n = (v) => (v < 0 ? '(' + Math.abs(v).toLocaleString('en-US') + ')' : v.toLocaleString('en-US'));
// T([[label, amount, 'b'|'t'|'' ], ...], head) builds a workings table. 'b' bold row, 't' total row with a rule.
const T = (rows, head) =>
  '<table class="wk">' + (head ? '<thead><tr><th></th>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead>' : '') +
  '<tbody>' + rows.map(([l, ...r]) => {
    const cls = typeof r[r.length - 1] === 'string' ? r.pop() : '';
    return '<tr class="' + cls + '"><td>' + l + '</td>' + r.map((v) => '<td>' + (v === null ? '' : typeof v === 'number' ? n(v) : v) + '</td>').join('') + '</tr>';
  }).join('') + '</tbody></table>';

module.exports = [
{
  id: 'lq1', title: 'Alpha and Beta: consolidated statement of financial position', topic: 'IFRS 3 · IFRS 10', marks: 30, mins: 54,
  std: ['ifrs3', 'ifrs10'],
  scenario: `<p>Alpha acquired 16 million of Beta's 20 million $1 equity shares on <b>1 January 2026</b>. The draft statements of financial position at <b>31 December 2026</b> are below.</p>` +
  T([
    ['<b>Assets</b>', null, null, ''],
    ['Property, plant and equipment', 84000, 52000],
    ['Investment in Beta', 62000, null],
    ['Inventories', 18500, 11800],
    ['Trade receivables', 14200, 8700],
    ['Cash', 3300, 1500],
    ['Total assets', 182000, 74000, 't'],
    ['<b>Equity and liabilities</b>', null, null, ''],
    ['Equity shares of $1', 50000, 20000],
    ['Retained earnings', 78400, 36000],
    ['Non-current loans', 30000, 9000],
    ['Trade payables', 19600, 7400],
    ['Other current liabilities', 4000, 1600],
    ['Total equity and liabilities', 182000, 74000, 't'],
  ], ['Alpha $000', 'Beta $000']) +
  `<p><b>Notes</b></p><ol>
  <li>Alpha paid $62 million in cash on 1 January 2026. Alpha will also pay a further amount on 31 December 2027 if Beta meets profit targets. The fair value of this contingent consideration was $4 million at 1 January 2026 and <b>$5 million</b> at 31 December 2026; the increase reflects Beta's strong trading since acquisition. Alpha has not recorded the contingent consideration.</li>
  <li>Beta's retained earnings were $28 million at 1 January 2026.</li>
  <li>At 1 January 2026 the fair values of Beta's net assets equalled their carrying amounts, except:
    <ul><li>a property with a fair value $6 million above its carrying amount: $2 million relates to land and $4 million to the building, which then had a remaining useful life of 20 years;</li>
    <li>plant with a fair value $1.5 million above its carrying amount and a remaining useful life of 3 years;</li>
    <li>a legal claim against Beta, which Beta disclosed as a contingent liability. Its fair value was $0.8 million. The claim is still unresolved at 31 December 2026 and its fair value has not changed. Beta has not recognised any liability.</li></ul>
    Depreciation is charged on a straight-line basis.</li>
  <li>Alpha measures non-controlling interest at fair value. Beta's share price just before the acquisition was $3.10.</li>
  <li>Beta sells goods to Alpha at cost plus 25%. At 31 December 2026 Alpha's inventory included $3 million of goods bought from Beta.</li>
  <li>Alpha's trade payables include $1.2 million owed to Beta. Beta's trade receivables show $1.7 million due from Alpha. The difference is cash that Alpha sent on 30 December 2026 and Beta received on 3 January 2027.</li>
  <li>An impairment review at 31 December 2026 found that goodwill was impaired by 10%.</li></ol>
  <p class="muted">Ignore deferred tax.</p>`,
  req: `<ol type="a"><li>Prepare the consolidated statement of financial position of Alpha at 31 December 2026. <b>(25 marks)</b></li>
  <li>Explain how the contingent consideration and Beta's legal claim are treated in the consolidated financial statements, at acquisition and at 31 December 2026. <b>(5 marks)</b></li></ol>`,
  steps: [
    { h: 'W1 Group structure', m: 1, b: `<p>Alpha owns 16m / 20m = <b>80%</b> of Beta, from 1 January 2026 (one year ago). Non-controlling interest (NCI) is <b>20%</b>. Beta is a subsidiary, so it is consolidated line by line.</p>` },
    { h: 'W2 Net assets of Beta', m: 6, b: `<p>Set up a net assets table at acquisition and at the reporting date. Every adjustment that affects Beta's own figures goes here.</p>` +
      T([
        ['Share capital', 20000, 20000],
        ['Retained earnings', 28000, 36000],
        ['Fair value adjustment: property (land 2,000 + building 4,000)', 6000, 6000],
        ['Fair value adjustment: plant', 1500, 1500],
        ['Extra depreciation: building 4,000 / 20 years', null, -200],
        ['Extra depreciation: plant 1,500 / 3 years', null, -500],
        ['Contingent liability (legal claim)', -800, -800],
        ['Unrealised profit in inventory (W6)', null, -600],
        ['Net assets', 54700, 61400, 't'],
      ], ['At acquisition $000', 'At 31 Dec 2026 $000']) +
      `<p>Post-acquisition change in net assets = 61,400 − 54,700 = <b>6,700</b>.</p><p>The unrealised profit goes in Beta's column because Beta is the <b>seller</b>, so the NCI bears its share.</p>` },
    { h: 'W3 Goodwill', m: 5, b: T([
        ['Cash consideration', 62000],
        ['Contingent consideration at fair value at acquisition', 4000],
        ['NCI at fair value: 4m shares × $3.10', 12400],
        ['', 78400, 't'],
        ['Less fair value of net assets at acquisition (W2)', -54700],
        ['Goodwill at acquisition', 23700, 't'],
        ['Impairment: 10%', -2370],
        ['Goodwill at 31 December 2026', 21330, 't'],
      ], ['$000']) + `<p>Because NCI is measured at fair value, the impairment is shared 80% to the group (1,896) and 20% to the NCI (474).</p>` },
    { h: 'W4 Non-controlling interest', m: 3, b: T([
        ['NCI at acquisition (fair value)', 12400],
        ['Share of post-acquisition net assets: 20% × 6,700', 1340],
        ['Share of goodwill impairment: 20% × 2,370', -474],
        ['NCI at 31 December 2026', 13266, 't'],
      ], ['$000']) },
    { h: 'W5 Group retained earnings', m: 4, b: T([
        ['Alpha', 78400],
        ['Increase in fair value of contingent consideration (4,000 to 5,000)', -1000],
        ['Share of Beta post-acquisition: 80% × 6,700', 5360],
        ['Share of goodwill impairment: 80% × 2,370', -1896],
        ['Group retained earnings', 80864, 't'],
      ], ['$000']) + `<p>The $1m increase in contingent consideration is a loss in profit or loss. It is not a measurement-period adjustment, because it comes from Beta's performance <b>after</b> acquisition (IFRS 3.58).</p>` },
    { h: 'W6 Intra-group items', m: 3, b: `<p><b>Unrealised profit:</b> 3,000 × 25/125 = <b>600</b>. Reduce inventories and Beta's net assets (W2).</p>
      <p><b>Cash in transit:</b> Alpha has recorded the payment but Beta has not yet received it. Treat it as received by the year end: Dr Cash 500, Cr Receivables 500 in Beta. Beta's receivable is then 1,200, which agrees with Alpha's payable, so cancel 1,200 from both.</p>` +
      T([
        ['Trade receivables: 14,200 + 8,700 − 500 (cash in transit) − 1,200', 21200],
        ['Trade payables: 19,600 + 7,400 − 1,200', 25800],
        ['Cash: 3,300 + 1,500 + 500', 5300],
        ['Inventories: 18,500 + 11,800 − 600', 29700],
        ['PPE: 84,000 + 52,000 + 7,500 − 700', 142800],
      ], ['$000']) },
    { h: 'Consolidated statement of financial position', m: 3, b: `<p><b>Alpha Group: consolidated statement of financial position at 31 December 2026</b></p>` + T([
        ['<b>Non-current assets</b>', null],
        ['Goodwill (W3)', 21330],
        ['Property, plant and equipment (W6)', 142800],
        ['', 164130, 't'],
        ['<b>Current assets</b>', null],
        ['Inventories', 29700],
        ['Trade receivables', 21200],
        ['Cash', 5300],
        ['', 56200, 't'],
        ['<b>Total assets</b>', 220330, 't'],
        ['<b>Equity</b>', null],
        ['Equity shares of $1', 50000],
        ['Retained earnings (W5)', 80864],
        ['Equity attributable to owners of Alpha', 130864, 't'],
        ['Non-controlling interest (W4)', 13266],
        ['Total equity', 144130, 't'],
        ['<b>Non-current liabilities</b>', null],
        ['Loans: 30,000 + 9,000', 39000],
        ['<b>Current liabilities</b>', null],
        ['Trade payables', 25800],
        ['Other current liabilities: 4,000 + 1,600', 5600],
        ['Contingent consideration (payable 31 December 2027)', 5000],
        ['Provision for legal claim', 800],
        ['', 37200, 't'],
        ['<b>Total equity and liabilities</b>', 220330, 't'],
      ], ['$000']) + `<p>The investment in Beta (62,000) is replaced by goodwill and Beta's assets and liabilities. The contingent consideration is current because it is due within 12 months of the reporting date.</p>` },
    { h: '(b) Contingent consideration and the legal claim', m: 5, b: `<ul>
      <li><b>Contingent consideration</b> is part of the consideration transferred and is measured at <b>fair value at the acquisition date</b> ($4m), so it increases goodwill (IFRS 3.39). It is a financial liability, because Alpha must pay cash.</li>
      <li>Later changes in fair value that come from events <b>after</b> acquisition (here, Beta's strong trading) do not change goodwill. The liability is remeasured to $5m and the $1m loss goes to <b>profit or loss</b> (IFRS 3.58). Only changes within the 12-month measurement period that reflect better information about facts at the acquisition date adjust goodwill.</li>
      <li><b>The legal claim</b> is a contingent liability that Beta could not recognise under IAS 37 (an outflow is not probable). IFRS 3.23 is different: in a business combination the acquirer recognises a contingent liability if it is a <b>present obligation</b> from past events and its fair value can be measured reliably, even if an outflow is not probable. So the group recognises $0.8m, which reduces net assets at acquisition and increases goodwill.</li>
      <li>After acquisition it is measured at the higher of the amount IAS 37 would require and the amount first recognised (IFRS 3.56). With no change, it stays at $0.8m.</li></ul>` },
  ],
  tips: ['Start every group question with the group structure and the net assets table (W2). Most marks depend on it.', 'Put adjustments in the column of the company that made the profit: unrealised profit on sales by a subsidiary reduces the subsidiary\'s net assets, so the NCI shares it.', 'Contingent consideration: fair value at acquisition goes to goodwill; later changes from performance go to profit or loss.', 'Deal with cash in transit before cancelling intra-group balances.'],
},
{
  id: 'lq2', title: 'Gamma, Delta and Epsilon: consolidated profit or loss with a mid-year acquisition', topic: 'IFRS 10 · IAS 28', marks: 25, mins: 45,
  std: ['ifrs10', 'ias28', 'ifrs3'],
  scenario: `<p>Gamma acquired 75% of Delta's equity shares on <b>1 April 2026</b>. Gamma has owned 30% of Epsilon for several years and has significant influence over it. Draft statements of profit or loss for the year ended <b>31 December 2026</b>:</p>` +
  T([
    ['Revenue', 120000, 64000],
    ['Cost of sales', -72000, -38400],
    ['Gross profit', 48000, 25600, 't'],
    ['Distribution costs', -9000, -4800],
    ['Administrative expenses', -12500, -6400],
    ['Investment income', 2400, null],
    ['Finance costs', -2600, -800],
    ['Profit before tax', 26300, 13600, 't'],
    ['Income tax expense', -6300, -3200],
    ['Profit for the year', 20000, 10400, 't'],
    ['Other comprehensive income: gain on revaluation of property', 3000, null],
  ], ['Gamma $000', 'Delta $000']) +
  `<p><b>Notes</b></p><ol>
  <li>Delta's profits accrue evenly over the year.</li>
  <li>At 1 April 2026 the fair value of Delta's plant was $3.2 million above its carrying amount. The plant had a remaining useful life of 4 years. Depreciation is charged to cost of sales.</li>
  <li>Since acquisition, Delta has sold goods to Gamma for $8 million at a gross margin of 20% (on selling price). Gamma still held a quarter of these goods at 31 December 2026.</li>
  <li>From 1 April 2026 Gamma charged Delta a management fee of $100,000 a month. Gamma includes it in revenue and Delta in administrative expenses.</li>
  <li>Gamma's investment income is a dividend of $1.5 million from Delta (paid in November 2026) and a dividend of $0.9 million from Epsilon.</li>
  <li>Gamma measures NCI at fair value. Goodwill on Delta was impaired by $1.2 million in the year; Gamma presents impairment in administrative expenses.</li>
  <li>Epsilon's profit for the year was $6 million. Gamma's investment in Epsilon was impaired by $0.3 million in the year.</li></ol>`,
  req: `<ol type="a"><li>Prepare the consolidated statement of profit or loss and other comprehensive income of Gamma for the year ended 31 December 2026. <b>(20 marks)</b></li>
  <li>Explain why the management fee and the dividends are eliminated, and why the management fee does not change the NCI's share of profit. <b>(5 marks)</b></li></ol>`,
  steps: [
    { h: 'W1 Group structure and timing', m: 2, b: `<p>Delta is a 75% subsidiary from 1 April 2026: include <b>9/12</b> of its income and expenses. NCI is 25%. Epsilon is a 30% associate: equity accounting for the whole year (one line, share of profit).</p>` +
      T([
        ['Revenue: 64,000 × 9/12', 48000],
        ['Cost of sales: 38,400 × 9/12', 28800],
        ['Distribution costs: 4,800 × 9/12', 3600],
        ['Administrative expenses: 6,400 × 9/12', 4800],
        ['Finance costs: 800 × 9/12', 600],
        ['Income tax: 3,200 × 9/12', 2400],
        ['Profit after tax: 10,400 × 9/12', 7800, 't'],
      ], ['Delta, post-acquisition $000']) },
    { h: 'W2 Adjustments', m: 5, b: `<ul>
      <li><b>Intra-group sales:</b> remove 8,000 from revenue and from cost of sales.</li>
      <li><b>Unrealised profit:</b> 8,000 × ¼ × 20% = <b>400</b>. Add to cost of sales. Delta is the seller, so it reduces Delta's profit for the NCI.</li>
      <li><b>Extra depreciation:</b> 3,200 / 4 years × 9/12 = <b>600</b>. Add to cost of sales.</li>
      <li><b>Management fee:</b> 100 × 9 months = <b>900</b>. Remove from revenue and from administrative expenses.</li>
      <li><b>Goodwill impairment:</b> 1,200, added to administrative expenses.</li>
      <li><b>Dividends:</b> remove all 2,400 of investment income. Delta's dividend is intra-group; Epsilon's is replaced by the share of its profit.</li></ul>` },
    { h: 'W3 Cost of sales', m: 3, b: T([
        ['Gamma', 72000],
        ['Delta (9/12)', 28800],
        ['Intra-group purchases', -8000],
        ['Unrealised profit', 400],
        ['Extra depreciation on fair value adjustment', 600],
        ['Cost of sales', 93800, 't'],
      ], ['$000']) },
    { h: 'W4 Share of profit of associate', m: 2, b: T([
        ['30% × 6,000', 1800],
        ['Impairment of investment in Epsilon', -300],
        ['Share of profit of associate', 1500, 't'],
      ], ['$000']) },
    { h: 'W5 Non-controlling interest in profit', m: 3, b: T([
        ['Delta profit after tax, post-acquisition (W1)', 7800],
        ['Extra depreciation', -600],
        ['Unrealised profit (Delta is the seller)', -400],
        ['Goodwill impairment (NCI at fair value, so the NCI shares it)', -1200],
        ['Adjusted profit', 5600, 't'],
        ['NCI share: 25%', 1400, 't'],
      ], ['$000']) + `<p>The revaluation gain is Gamma's own, so all other comprehensive income belongs to the owners of Gamma.</p>` },
    { h: 'Consolidated statement of profit or loss and OCI', m: 5, b: `<p><b>Gamma Group: year ended 31 December 2026</b></p>` + T([
        ['Revenue: 120,000 + 48,000 − 8,000 − 900', 159100],
        ['Cost of sales (W3)', -93800],
        ['Gross profit', 65300, 't'],
        ['Distribution costs: 9,000 + 3,600', -12600],
        ['Administrative expenses: 12,500 + 4,800 − 900 + 1,200', -17600],
        ['Share of profit of associate (W4)', 1500],
        ['Finance costs: 2,600 + 600', -3200],
        ['Profit before tax', 33400, 't'],
        ['Income tax expense: 6,300 + 2,400', -8700],
        ['Profit for the year', 24700, 't'],
        ['Other comprehensive income: gain on revaluation of property', 3000],
        ['Total comprehensive income', 27700, 't'],
        ['<b>Profit attributable to:</b>', null],
        ['Owners of Gamma', 23300],
        ['Non-controlling interest (W5)', 1400],
        ['', 24700, 't'],
        ['<b>Total comprehensive income attributable to:</b>', null],
        ['Owners of Gamma', 26300],
        ['Non-controlling interest', 1400],
        ['', 27700, 't'],
      ], ['$000']) + `<p class="muted">IFRS 18 (effective 2027) changes the subtotals, but the consolidation adjustments are the same.</p>` },
    { h: '(b) Explanation', m: 5, b: `<ul>
      <li>Consolidated statements present the group as a <b>single economic entity</b> (IFRS 10). A group cannot earn revenue from itself, so the management fee is removed from Gamma's revenue and Delta's expenses. The two entries cancel, so group profit does not change.</li>
      <li>Delta's dividend is a transfer of cash inside the group: Delta's profits are already included line by line, so counting the dividend as income too would double count them.</li>
      <li>Epsilon is not part of the group. Under IAS 28 the group recognises its 30% share of Epsilon's profit; the dividend only reduces the carrying amount of the investment, so including it as income would also double count.</li>
      <li>The NCI is a share of <b>Delta's</b> profit as a separate company. The fee is a real cost to Delta, and the NCI shareholders bear it, so their share is based on Delta's profit after the fee. Unrealised profit is different: it is profit Delta has recorded that the group has not yet earned, so it is removed from Delta's profit.</li></ul>` },
  ],
  tips: ['Time-apportion the subsidiary first, then make every adjustment on the post-acquisition figures.', 'Intra-group sales come out of revenue and cost of sales in full, even if some of the goods are still in inventory; the unrealised profit is a separate adjustment.', 'Dividends from subsidiaries and associates never appear in consolidated profit or loss.', 'Check who the seller is before you decide whether the NCI shares the unrealised profit.'],
},
{
  id: 'lq3', title: 'Kappa and Lima: a foreign subsidiary', topic: 'IAS 21 · IFRS 3', marks: 20, mins: 36,
  std: ['ias21', 'ifrs3', 'ifrs10'],
  scenario: `<p>Kappa's functional and presentation currency is the dollar ($). On <b>1 January 2026</b> Kappa paid <b>$30 million</b> for 80% of the equity shares of Lima, which operates in another country and whose functional currency is the dinar (D).</p>
  <ul><li>At 1 January 2026 Lima's net assets were D60 million (share capital D20m, retained earnings D40m). Their fair values equalled their carrying amounts.</li>
  <li>Kappa measures NCI at its <b>proportionate share</b> of Lima's identifiable net assets.</li>
  <li>Lima's profit for 2026 was D11 million. It paid no dividends, so its net assets at 31 December 2026 were D71 million.</li>
  <li>Goodwill has not been impaired.</li></ul>` +
  T([
    ['1 January 2026', '2.0', ''],
    ['Average for 2026', '2.2', ''],
    ['31 December 2026', '2.5', ''],
  ], ['Dinars to $1']),
  req: `<ol type="a"><li>Explain the factors Lima considers in deciding that its functional currency is the dinar. <b>(4 marks)</b></li>
  <li>Calculate goodwill at acquisition and at 31 December 2026, in dollars. <b>(4 marks)</b></li>
  <li>Calculate the exchange difference recognised in other comprehensive income for 2026, and split it between the owners of Kappa and the NCI. <b>(8 marks)</b></li>
  <li>Calculate the NCI at 31 December 2026. <b>(2 marks)</b></li>
  <li>Explain what happens to the exchange differences if Kappa later sells Lima. <b>(2 marks)</b></li></ol>`,
  steps: [
    { h: '(a) Functional currency', m: 4, b: `<p>Functional currency is the currency of the <b>primary economic environment</b> in which the entity operates (IAS 21.8–12). The primary factors are:</p><ul>
      <li>the currency that mainly influences <b>sales prices</b> (often the currency in which prices are set and settled);</li>
      <li>the currency of the country whose competitive forces and regulations mainly determine those prices;</li>
      <li>the currency that mainly influences <b>labour, material and other costs</b>.</li></ul>
      <p>Supporting factors: the currency in which financing is raised and in which operating receipts are kept. For a foreign operation, also whether it acts with a significant degree of <b>autonomy</b> from Kappa, and whether its cash flows directly affect Kappa's. If Lima sells locally, pays local staff and suppliers, and finances itself in dinars, its functional currency is the dinar.</p>` },
    { h: '(b) Goodwill', m: 4, b: `<p>Goodwill on a foreign operation is an asset <b>of the foreign operation</b>: calculate it in dinars, then translate at the closing rate each year (IAS 21.47).</p>` + T([
        ['Consideration: $30m × 2.0', 60000],
        ['NCI: 20% × D60,000', 12000],
        ['', 72000, 't'],
        ['Less net assets at acquisition', -60000],
        ['Goodwill in dinars', 12000, 't'],
      ], ['D000']) + T([
        ['At acquisition: D12,000 ÷ 2.0', 6000],
        ['At 31 December 2026: D12,000 ÷ 2.5', 4800],
        ['Exchange loss on goodwill', -1200, 't'],
      ], ['$000']) },
    { h: '(c) Exchange difference on net assets', m: 5, b: `<p>Translate the opening net assets, the profit and the closing net assets. Assets and liabilities use the closing rate; income and expenses use the average rate as an approximation (IAS 21.39–40). The difference goes to OCI.</p>` + T([
        ['Closing net assets: D71,000 ÷ 2.5', 28400],
        ['Less opening net assets: D60,000 ÷ 2.0', -30000],
        ['Less profit for the year: D11,000 ÷ 2.2', -5000],
        ['Exchange loss on net assets', -6600, 't'],
      ], ['$000']) },
    { h: '(c) Split between owners and NCI', m: 3, b: T([
        ['Net assets: 80% / 20% of (6,600)', -5280, -1320, -6600],
        ['Goodwill (NCI is proportionate, so all goodwill is the group\'s)', -1200, null, -1200],
        ['Total exchange loss in OCI', -6480, -1320, -7800, 't'],
      ], ['Owners $000', 'NCI $000', 'Total $000']) + `<p>The owners' share builds up in a separate component of equity (the translation reserve). If NCI were measured at fair value, the goodwill difference would also be shared.</p>` },
    { h: '(d) NCI at 31 December 2026', m: 2, b: T([
        ['NCI at acquisition: D12,000 ÷ 2.0', 6000],
        ['Share of profit: 20% × 5,000', 1000],
        ['Share of exchange loss (part c)', -1320],
        ['NCI at 31 December 2026', 5680, 't'],
      ], ['$000']) + `<p>Check: 20% × closing net assets of $28,400 = $5,680.</p>` },
    { h: '(e) Disposal', m: 2, b: `<p>On disposal of the foreign operation, the cumulative exchange differences in the translation reserve attributable to the owners are <b>reclassified from equity to profit or loss</b> as part of the gain or loss on disposal (IAS 21.48). The NCI's share is derecognised with the NCI but is not reclassified to the owners' profit or loss.</p>` },
  ],
  tips: ['Goodwill on a foreign subsidiary is retranslated at the closing rate every year; the difference goes to OCI.', 'Exchange difference = closing net assets at closing rate − opening net assets at opening rate − profit at average rate.', 'With proportionate NCI, all goodwill (and its exchange difference) belongs to the owners of the parent.', 'On disposal, the translation reserve is recycled to profit or loss.'],
},
];
