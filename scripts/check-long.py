# Checks the arithmetic of the long questions in course-src/long.js. Run: python3 scripts/check-long.py
# It recomputes each answer from the question data and compares it with the figures shown in the workings.
import sys
ok = True
def eq(name, a, b):
    global ok
    if abs(a - b) > 0.001: print('MISMATCH', name, a, b); ok = False
# LQ1
fv = 6000 + 1500; cl = 800; na0 = 20000 + 28000 + fv - cl; gw = 62000 + 4000 + 4000 * 3.10 - na0
dep = 4000 / 20 + 1500 / 3; urp = 3000 * 25 / 125; na1 = 20000 + 36000 + fv - dep - cl - urp; post = na1 - na0; imp = gw * .1
eq('lq1 goodwill', gw, 23700); eq('lq1 na1', na1, 61400); eq('lq1 nci', 12400 + .2 * post - .2 * imp, 13266)
eq('lq1 re', 78400 - 1000 + .8 * post - .8 * imp, 80864)
assets = gw - imp + 84000 + 52000 + fv - dep + 18500 + 11800 - urp + 14200 + 8700 - 1700 + 3300 + 1500 + 500
eq('lq1 balance', assets, 50000 + 80864 + 13266 + 39000 + 25800 + 5600 + 5000 + 800); eq('lq1 assets', assets, 220330)
# LQ2
f = 9 / 12; dprof = 10400 * f; urp = 8000 / 4 * .2; dx = 3200 / 4 * f
cos = 72000 + 38400 * f - 8000 + urp + dx; rev = 120000 + 64000 * f - 8000 - 900
pbt = rev - cos - (9000 + 4800 * f) - (12500 + 6400 * f - 900 + 1200) + (6000 * .3 - 300) - (2600 + 800 * f)
eq('lq2 pbt', pbt, 33400); eq('lq2 profit', pbt - 6300 - 3200 * f, 24700); eq('lq2 nci', .25 * (dprof - dx - urp - 1200), 1400)
# LQ3
gwD = 30000 * 2 + .2 * 60000 - 60000; exd = 71000 / 2.5 - 60000 / 2 - 11000 / 2.2
eq('lq3 gw', gwD, 12000); eq('lq3 exd', exd, -6600); eq('lq3 gw diff', gwD / 2.5 - gwD / 2, -1200); eq('lq3 nci', 6000 + .2 * 11000 / 2.2 + .2 * exd, 5680)
print('long questions OK' if ok else 'ERRORS FOUND'); sys.exit(0 if ok else 1)
