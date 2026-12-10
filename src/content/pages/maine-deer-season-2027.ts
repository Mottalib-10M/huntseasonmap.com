import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { st27, main27, READ_2027 } from '../../lib/tool-specs';
import { isSunday } from '../../lib/engine/seasons';

/** Maine 2027-28: the agency's 2027-28 summary (PDF, last updated 11/10/2026), read on 2026-12-10 (src/data/seasons-2027.json). */
const M = st27('ME'), now = K.S('ME');
const by = (re: RegExp) => { const x = M.deer.find((y) => re.test(y.s)); if (!x) throw new Error(`ME 2027: ${re}`); return x; };
const fire = M.deer[main27(M)], arch = by(/^Regular archery/), exp = by(/^Expanded/), youth = by(/^Youth/), res = by(/resident only/), ml = by(/statewide/), ml2 = by(/second week/);
/** Hunting days of the firearms season: every day but Sundays. */
const days = (a: string, b: string) => { let n = 0; for (let d = a; d <= b; d = new Date(Date.parse(d) + 864e5).toISOString().slice(0, 10)) if (!isSunday(d)) n++; return n; };
const fireDays = days(fire.r[0][0], fire.r[0][1]);
const fire26 = K.mainGun(now);
const shift = K.between(fire26.r[0][0], fire.r[0][0]);

export default definePage({
  id: 'maine-deer-season-2027', group: 'states', order: 260, slug: 'maine-deer-season-2027',
  date: READ_2027,
  nav: 'Maine deer season 2027', card: `Maine's 2027-28 deer dates, already published: firearms ${K.range(fire)}, archery, youth day and muzzleloader.`,
  title: 'Maine Deer Season 2027: Firearms Nov. 1 to 27, All Dates',
  description: 'Maine deer season 2027 dates from the MDIFW 2027-28 summary: archery from Oct. 2, youth days, resident day Oct. 30, firearms Nov. 1 to 27, muzzleloader.',
  h1: 'Maine deer season 2027: the 2027-28 dates already published',
  intro: `Maine's firearms deer season runs ${K.range(fire)}, Sundays closed, as printed in the 2027-28 hunting seasons summary of the Maine Department of Inland Fisheries and Wildlife. Pick a period and a date to see if it is open.`,
  resume: `Maine is one of the few states whose fall 2027 deer dates are already out: the Maine Department of Inland Fisheries and Wildlife (MDIFW) posted its 2027-28 hunting seasons summary, last updated November 10, 2026, which we read on ${K.day(READ_2027)}. Expanded archery, in designated areas only, runs ${K.range(exp)}. Regular archery opens statewide on ${K.d(arch.r[0][0])} and ends ${K.d(arch.r[0][1])}. Youth deer days fall on ${K.range(youth)}, then the Maine resident only day on ${K.d(res.r[0][0])}. The firearms season, the one most hunters wait for, runs ${K.range(fire)}: ${fireDays} hunting days, since Maine forbids all hunting on Sunday. Muzzleloader follows statewide ${K.range(ml)}, with a second week, ${K.range(ml2)}, only in wildlife management districts 12 to 18 and 20 to 29. Every period sits ${shift === 364 ? 'one day earlier on the calendar than in 2026, on the same weekdays' : 'close to its 2026 place'}. The bag stays one antlered deer a year; which districts allow an either-sex deer on the big game license awaits rulemaking in spring 2027.`,
  faqs: [
    { q: 'When is Maine rifle season for deer in 2027?', open: true, a: `The firearms season, rifle and shotgun, runs ${K.range(fire)} in every wildlife management district, per the MDIFW 2027-28 summary. Sundays are closed, so it gives ${fireDays} hunting days. Maine residents hunt one day earlier, on ${K.d(res.r[0][0])}, the resident only day.` },
    { q: 'Can I shoot a doe in Maine in 2027?', a: `Only under the rules adopted for 2027-28. The summary says that in designated districts or seasons, pending rulemaking in spring 2027, a hunter may take one deer of either sex on the big game license; more deer need an antlerless deer permit. Check MDIFW before the season.` },
    { q: 'Do nonresidents hunt on Maine resident only day?', a: `As a rule, no: ${K.d(res.r[0][0])} is for Maine residents. The summary allows one exception: a nonresident who owns 25 acres or more in Maine, leaves the land open to hunting, holds a valid hunting license and fills in the agency's verification form may hunt deer that day anywhere in the state.` },
  ],
  body: (h) => `
<h2>Maine 2027-28 deer seasons, period by period</h2>
<p>The table gives each period as MDIFW printed it for 2027-28, beside the same period of 2026-27 shown on the ${h.a('maine-deer-season', 'Maine deer season page')}. Maine sets its calendar on weekdays, so every period moves one day earlier on the calendar each year.</p>
${h.table(['Period', 'Where', '2027-28', '2026-27'], M.deer.map((x, i) => [x.s, x.a, K.range(x), now.deer[i] ? K.range(now.deer[i]) : '-']), `Maine deer seasons 2027-28, read on ${K.day(READ_2027)}, and 2026-27`, ['l', 'l', 'l', 'l'])}
<h2>Sundays, bag limit and the spring 2027 rule</h2>
<p>All Maine season dates are inclusive, except that hunting is prohibited on Sunday: the checker above says "Sunday" on those days. One antlered deer may be taken a year. Additional deer need antlerless deer permits, or the permits sold for the expanded archery season, which covers designated areas only, from ${K.d(exp.r[0][0])} to ${K.d(exp.r[0][1])}.</p>
<p>Where a deer of either sex may be taken on the big game license is the one point not yet settled for 2027: MDIFW says it is pending rulemaking in spring 2027. The antlerless deer permit lottery and its district quotas are decided then as well.</p>
<h2>Other Maine dates in the same summary</h2>
<p>The 2027-28 summary also sets the bear season, August 30 to November 27, 2027 for general hunting, the fall wild turkey season from September 20 to November 6, 2027 in open districts, and the spring 2028 turkey season from May 1 to June 3, 2028. The ${h.a('deer-season-by-state', 'deer season by state page')} still compares the 2026-27 calendars of ${K.STATES.length} states.</p>
`,
  tool: 'season2027', toolArg: { st: 'ME' },
  related: ['maine-deer-season', 'colorado-deer-season-2027', 'deer-season-by-state', 'days-until-deer-season'],
  sources: ['s27_ME_0', 'st_ME_0'],
});
