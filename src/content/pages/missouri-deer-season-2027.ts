import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { st27, main27, read27 } from '../../lib/tool-specs';

/** Missouri 2027-28: the portions MDC lists on its deer season page, read on 2026-12-17 (src/data/seasons-2027.json). */
const M = st27('MO'), now = K.S('MO'), READ = read27(M);
const by = (re: RegExp) => { const x = M.deer.find((y) => re.test(y.s)); if (!x) throw new Error(`MO 2027: ${re}`); return x; };
const nov = M.deer[main27(M)], arch = by(/^Archery/), anl = by(/antlerless/), youth = by(/youth/), alt = by(/alternative/);
const nov26 = K.mainGun(now);
const shift = K.between(nov26.r[0][0], nov.r[0][0]);
const one = (x: { r: string[][] }, i: number) => K.range({ s: '', a: '', r: [x.r[i] as [string, string]] });

export default definePage({
  id: 'missouri-deer-season-2027', group: 'states', order: 262, slug: 'missouri-deer-season-2027',
  date: READ,
  nav: 'Missouri deer season 2027', card: `Missouri's 2027-28 deer portions, already listed by MDC: November portion ${K.range(nov)}, youth, antlerless, archery.`,
  title: 'Missouri Deer Season 2027: November Portion Nov. 13 to 23',
  description: 'Missouri deer season 2027 dates from MDC: archery from Sept. 15, youth Oct. 23 and 24, November firearms portion Nov. 13 to 23, antlerless and late portions.',
  h1: 'Missouri deer season 2027: the 2027-28 portions already listed',
  intro: `In the Missouri deer season 2027-28, the November firearms portion runs ${K.range(nov)}, statewide, as listed by the Missouri Department of Conservation. Pick a portion and a date to see if it is open.`,
  resume: `The Missouri Department of Conservation (MDC) already lists its 2027-28 deer seasons on its deer page, which we read on ${K.day(READ)}. Archery opens on ${K.d(arch.r[0][0])}, closes on ${K.d(arch.r[0][1])} for the firearms November portion, and reopens from ${K.d(arch.r[1][0])} to ${K.d(arch.r[1][1])}. The firearms season is cut into portions: an early antlerless portion in select counties, ${one(anl, 0)}; the early youth portion, ${one(youth, 0)}; the November portion, ${K.range(nov)}, statewide, the one most hunters wait for; the late youth portion, ${one(youth, 1)}; a late antlerless portion in select counties, ${one(anl, 1)}; and the alternative methods portion, ${K.range(alt)}. Every firearms portion sits ${shift === 364 ? 'one day earlier on the calendar than in 2026, on the same weekdays' : 'close to its 2026 place'}, while archery keeps its September 15 opening. Permit prices and the counties open to antlerless hunting are set in MDC's yearly regulations: check them before the season.`,
  faqs: [
    { q: 'When is Missouri rifle season for deer in 2027?', open: true, a: `The November portion of the firearms deer season runs ${K.range(nov)}, statewide, per MDC. Youth hunters also have ${one(youth, 0)} and ${one(youth, 1)}, and the alternative methods portion runs ${K.range(alt)}.` },
    { q: 'Can you bowhunt in Missouri during the November portion in 2027?', a: `No. MDC lists archery from ${K.d(arch.r[0][0])} to ${K.d(arch.r[0][1])}, then again from ${K.d(arch.r[1][0])} to ${K.d(arch.r[1][1])}: the gap is the November firearms portion, ${K.range(nov)}. Archery does stay open during the youth, antlerless and alternative methods portions.` },
    { q: 'When are the Missouri antlerless portions in 2027?', a: `${one(anl, 0)} and ${one(anl, 1)}, in the counties MDC opens to antlerless hunting that year. The county list comes with the 2027-28 regulations; a county closed to it stays closed on those days.` },
  ],
  body: (h) => `
<h2>Missouri 2027-28 deer seasons, portion by portion</h2>
<p>The table gives each period as MDC lists it for 2027-28, beside the same period of 2026-27 shown on the ${h.a('missouri-deer-season', 'Missouri deer season page')}.</p>
${h.table(['Period', 'Where', '2027-28', '2026-27'], M.deer.map((x) => { const o = now.deer.find((y) => y.s === x.s); return [x.s, x.a, K.range(x), o ? K.range(o) : '-']; }), `Missouri deer seasons 2027-28, read on ${K.day(READ)}, and 2026-27`, ['l', 'l', 'l', 'l'])}
<h2>What is not set yet for 2027-28</h2>
<p>The dates are listed, but two things come with MDC's yearly regulations: the counties open during the antlerless portions, and the permit rules and prices for the 2027-28 permit year. Until then the ${h.a('hunting-tags', 'hunting tags page')} shows the 2026-27 Missouri permit prices.</p>
<p>Other states with fall 2027 deer dates already out are on the ${h.a('deer-season-2027', 'deer season 2027 page')}; the ${h.a('deer-season-by-state', 'deer season by state page')} still compares the 2026-27 calendars.</p>
`,
  tool: 'season2027', toolArg: { st: 'MO' },
  related: ['missouri-deer-season', 'deer-season-2027', 'maine-deer-season-2027', 'deer-season-by-state'],
  sources: ['s27_MO_0', 'st_MO_0'],
});
