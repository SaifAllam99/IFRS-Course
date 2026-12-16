// Helpers for library content.
// je([['Dr','Property, plant and equipment',1000],['Cr','Cash',1000]], 'optional narrative')
const n = v => typeof v === 'number' ? v.toLocaleString('en-GB') : v;
exports.je = (rows, note) => { const sum = k => rows.filter(r => r[0] === k).reduce((a, r) => a + r[2], 0); if (Math.abs(sum('Dr') - sum('Cr')) > 0.001) throw new Error('journal does not balance: ' + rows.map(r => r.join(' ')).join(' | ')); return `<table class="je"><thead><tr><th></th><th>Account</th><th>Dr</th><th>Cr</th></tr></thead><tbody>${rows.map(([d, a, v]) => `<tr><td>${d}</td><td>${d === 'Cr' ? '&emsp;' : ''}${a}</td><td>${d === 'Dr' ? n(v) : ''}</td><td>${d === 'Cr' ? n(v) : ''}</td></tr>`).join('')}</tbody></table>${note ? `<p class="jn">${note}</p>` : ''}`; };
// t([['Head','$'],['Row',100],...], {tot:[last row indexes bold]})
exports.t = (rows, bold = []) => `<table class="wt"><tbody>${rows.map((r, i) => `<tr${bold.includes(i) || i === 0 ? ' class="b"' : ''}>${r.map((c, j) => `<td${j ? ' class="r"' : ''}>${n(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
