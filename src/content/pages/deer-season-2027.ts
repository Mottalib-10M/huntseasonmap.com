import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { STATES_2027, main27, read27 } from '../../lib/tool-specs';

/** Deer season 2027: the states whose agencies already published fall 2027 dates (src/data/seasons-2027.json), and the rest. */
const S27 = STATES_2027;
const has = new Set(S27.map((s) => s.code));
const rest = K.STATES.filter((s) => !has.has(s.code));
const first = (st: (typeof S27)[number]) => st.deer.flatMap((x) => x.r.map((r) => r[0])).sort()[0];
const lastRead = S27.map(read27).sort().slice(-1)[0];
const names = S27.map((s) => s.name);
const list = `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
const MO = S27.find((s) => s.code === 'MO')!, ME = S27.find((s) => s.code === 'ME')!;

export default definePage({
  id: 'deer-season-2027', group: 'guides', order: 107, slug: 'deer-season-2027',
  date: lastRead,
  nav: 'Deer season 2027', card: `Fall 2027 deer dates already set by ${S27.length} state agencies (${list}), and when the others publish.`,
  title: 'Deer Season 2027: Dates Already Set by State Agencies',
  description: 'Deer season 2027 dates already set: Missouri November portion Nov. 13 to 23, Maine firearms Nov. 1 to 27, Colorado rifle seasons, and when other states publish.',
  h1: 'Deer season 2027: the fall 2027 dates already set, state by state',
  intro: `${S27.length} of the ${K.STATES.length} states we follow have already published their fall 2027 deer dates: ${list}. Missouri's November firearms portion runs ${K.range(MO.deer[main27(MO)])}; pick a portion and a date below to see if it is open.`,
  resume: `Most state wildlife agencies set their fall deer dates once a year, when their commission or board adopts the next regulations, usually in spring or summer. For the 2027-28 season, a few have moved earlier, and we read their official pages and documents in December 2026. Maine's Department of Inland Fisheries and Wildlife posted a 2027-28 hunting seasons summary: firearms ${K.range(ME.deer[main27(ME)])}, Sundays closed. Colorado Parks and Wildlife fixed every big game season from 2025 to 2029 in one season structure, so its 2027 rifle seasons are known. The Missouri Department of Conservation lists its 2027-28 portions on its deer page, with the November portion ${K.range(MO.deer[main27(MO)])}. The other ${rest.length} states on this site have not published fall 2027 dates yet: their 2026-27 seasons, which end in January or February 2027, stay on their own pages, and we add their 2027-28 dates when each agency publishes them. No date below is estimated.`,
  faqs: [
    { q: 'When does deer season start in 2027?', open: true, a: `It depends on the state and the method. Among the states with dates already out, the earliest 2027 opener is ${S27.map((s) => ({ s, d: first(s) })).sort((a, b) => a.d.localeCompare(b.d)).map((x) => `${x.s.name} on ${K.d(x.d)}`)[0]}; the headline gun seasons open on ${S27.map((s) => `${K.d(s.deer[main27(s)].r[0][0])} in ${s.name}`).join(', ')}. Other states have not set their 2027 dates yet.` },
    { q: 'When will my state publish its 2027-28 deer season dates?', a: `When its commission or board adopts the 2027-28 regulations, most often between March and August 2027; the regulations digest follows. Until then the agency page linked on each state page still shows 2026-27. We add each state's 2027-28 dates once its agency publishes them.` },
    { q: 'Is opening day of deer season 2027 the same everywhere?', a: `No. Each state sets its own calendar, and many cut it by zone, unit or method. Even among the ${S27.length} states already published, the gun season opens on ${S27.length} different days, from ${K.d(S27.map((s) => s.deer[main27(s)].r[0][0]).sort()[0])} to ${K.d(S27.map((s) => s.deer[main27(s)].r[0][0]).sort().slice(-1)[0])}. Check the zone or unit printed on your license.` },
  ],
  body: (h) => `
<h2>Fall 2027 deer dates already published</h2>
<p>The headline gun period of each state, with the first deer day of 2027-28 and the same gun period in 2026. Every period, with its own checker, is on the state's 2027 page.</p>
${h.table(['State', 'Gun season 2027', 'First deer day 2027', 'Gun season 2026', 'Read on'], S27.map((s) => { const g = s.deer[main27(s)], now = K.S(s.code); return [h.a(`${now.slug}-2027`, s.name), `${g.s}: ${K.range(g)}`, K.d(first(s)), K.range(K.mainGun(now)), K.d(read27(s))]; }), 'Deer season 2027: states whose agencies already published fall 2027 dates', ['l', 'l', 'l', 'l', 'l'])}
<p>Sources: ${S27.map((s) => h.ext(s.src[0].u, `${s.agency}, ${s.src[0].t}`)).join('; ')}.</p>
<h2>States whose 2027-28 deer dates are not out yet</h2>
<p>For these ${rest.length} states, the 2026-27 season is the latest published. The table gives the last deer day of 2026-27, after which the next dates are the fall 2027 ones, still to be adopted.</p>
${h.table(['State', 'Agency', '2026-27 deer season ends'], rest.map((s) => [h.a(s.slug, s.name), s.short, K.d(K.last(s.deer))]), 'States without published 2027-28 deer dates', ['l', 'l', 'l'])}
<p>The ${h.a('deer-season-by-state', 'deer season by state page')} compares the 2026-27 openers, and the ${h.a('turkey-season-by-state', 'turkey season page')} already has the spring 2027 turkey dates.</p>
`,
  tool: 'season2027', toolArg: { st: 'MO' },
  related: ['missouri-deer-season-2027', 'maine-deer-season-2027', 'colorado-deer-season-2027', 'deer-season-by-state'],
  sources: S27.map((s) => `s27_${s.code}_0`),
});
