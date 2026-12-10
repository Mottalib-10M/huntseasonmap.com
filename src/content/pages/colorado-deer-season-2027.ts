import { definePage } from '../../lib/page-types';
import { KIT as K } from '../../lib/kit';
import { st27, main27, READ_2027 } from '../../lib/tool-specs';

/** Colorado 2027: the 2025-2029 Big Game Season Structure of CPW (PDF), read on 2026-12-10 (src/data/seasons-2027.json). */
const C = st27('CO');
const by = (re: RegExp) => { const x = C.deer.find((y) => re.test(y.s)); if (!x) throw new Error(`CO 2027: ${re}`); return x; };
const second = C.deer[main27(C)], first = by(/^First regular/), third = by(/^Third/), fourth = by(/^Fourth/), arch = by(/^Archery/), ml = by(/^Muzzleloader/), hc = by(/^High country/);
const parch = by(/^Plains archery/), pml = by(/^Plains muzzleloader/), prifle = by(/^Plains rifle/), late = by(/^Late plains/);
const later = C.later ?? [];
const span = ([a, b]: [string, string]) => K.range({ s: '', a: '', r: [[a, b]] });

export default definePage({
  id: 'colorado-deer-season-2027', group: 'states', order: 261, slug: 'colorado-deer-season-2027',
  date: READ_2027,
  nav: 'Colorado deer season 2027', card: `Colorado's 2027 deer dates, fixed by the 2025-2029 season structure: rifle seasons, archery, muzzleloader, plains.`,
  title: 'Colorado Deer Season 2027: Rifle Season Dates, Plains, Bow',
  description: 'Colorado deer season 2027 dates from the CPW 2025-2029 structure: archery Sept. 2 to 30, rifle seasons from Oct. 13, plains rifle Oct. 30 to Nov. 9, 2028-29.',
  h1: 'Colorado deer season 2027: rifle, archery and plains dates',
  intro: `In 2027 Colorado's second regular rifle season for deer and elk runs ${K.range(second)}, west of Interstate 25, as fixed by Colorado Parks and Wildlife for 2025 to 2029. Pick a season and a date to see if it is open.`,
  resume: `Colorado does not wait for a yearly regulation to set its big game dates: Colorado Parks and Wildlife (CPW) adopted a Big Game Season Structure for 2025 to 2029 that fixes every season five years ahead, which we read on ${K.day(READ_2027)}. For 2027, west of Interstate 25 and in unit 140, archery runs ${K.range(arch)} and muzzleloader ${K.range(ml)}, the same days as the limited high country deer season. The rifle calendar opens with a new first regular season, ${K.range(first)}, an elk season in which deer hunting is optional, followed by the second (${K.range(second)}), third (${K.range(third)}) and fourth (${K.range(fourth)}) combined deer and elk seasons. East of Interstate 25 the plains keep their own calendar: muzzleloader ${K.range(pml)}, plains rifle ${K.range(prifle)}, late plains rifle ${K.range(late)} where a unit offers it, and archery from October 1 with closures during rifle weeks. Every deer license is limited and drawn: these dates tell you when you may hunt only if you hold a license for that season and unit.`,
  faqs: [
    { q: 'When is Colorado rifle season for deer in 2027?', open: true, a: `West of Interstate 25, the combined deer and elk rifle seasons run ${K.range(second)} (second), ${K.range(third)} (third) and ${K.range(fourth)} (fourth); the first season, ${K.range(first)}, is for elk with optional deer. On the plains, rifle deer season runs ${K.range(prifle)}. Your license names one season and one unit.` },
    { q: 'Why does plains rifle season start later in 2027?', a: `The structure opens plains rifle deer on the Saturday of the last full weekend of October and runs it 11 days. In 2027 that Saturday is October 30, so the season runs ${K.range(prifle)}, against October 24 to November 3 in 2026. Plains archery closes during those days.` },
    { q: 'Are the 2028 and 2029 Colorado deer dates known?', a: `Yes. The same 2025-2029 structure gives the dates through 2029; the table on this page lists them. In 2028 the second regular rifle season runs ${later[2] ? span(later[2].y2028) : 'as listed'}. CPW can still change a season through rulemaking, so check the big game brochure of the year before you apply.` },
  ],
  body: (h) => `
<h2>Colorado 2027 deer seasons west of Interstate 25</h2>
<p>Most deer hunting in Colorado is west of Interstate 25, in the mountains and the western slope, plus unit 140. Archery comes first, then muzzleloader and the limited high country deer season in September, then four rifle seasons separated by short breaks.</p>
${h.table(['Season', 'Where', '2027 dates', 'Days'], [arch, ml, hc, first, second, third, fourth].map((x) => [x.s, x.a, K.range(x), x.r.reduce((n, [a, b]) => n + K.between(a, b) + 1, 0)]), `Colorado deer seasons 2027, west of I-25, read on ${K.day(READ_2027)}`, ['l', 'l', 'l', 'r'])}
<h2>Plains deer seasons east of Interstate 25</h2>
<p>East of Interstate 25, except unit 140, CPW runs a separate deer calendar suited to farmland and harvest times. Plains archery opens October 1 and runs to December 31, but closes while a plains rifle season is open in the unit. The days shown here, ${K.range(parch)}, are those open in every plains unit; a unit without a late plains rifle season also stays open from December 1 to 14, and a unit without a regular plains rifle season also from October 30 to November 9.</p>
${h.table(['Season', '2027 dates'], [parch, pml, prifle, late].map((x) => [x.s, K.range(x)]), 'Colorado plains deer seasons 2027', ['l', 'l'])}
<h2>Colorado deer seasons in 2028 and 2029</h2>
<p>The structure fixes the following years too, which helps plan leave and an application strategy. Archery west of I-25 stays September 2 to 30 every year and late plains rifle December 1 to 14.</p>
${h.table(['Season', '2027', '2028', '2029'], later.map((x) => { const y27 = C.deer.find((d) => d.s === x.s); return [x.s, y27 ? K.range(y27) : '-', span(x.y2028), span(x.y2029)]; }), 'Colorado deer seasons 2027 to 2029 (CPW 2025-2029 Big Game Season Structure)', ['l', 'l', 'l', 'l'])}
<p>The 2026 seasons, with the checker for this fall, are on the ${h.a('colorado-deer-season', 'Colorado deer season page')}. Deer licenses are limited and issued by unit through the CPW draw; the ${h.a('hunting-tags', 'hunting tags page')} explains how drawn tags work.</p>
`,
  tool: 'season2027', toolArg: { st: 'CO' },
  related: ['colorado-deer-season', 'maine-deer-season-2027', 'deer-season-by-state', 'archery-season-by-state'],
  sources: ['s27_CO_0'],
});
