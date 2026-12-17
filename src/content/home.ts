/** Text of the home page (the pillar). Every figure comes from the kit (src/data/seasons.json, read on 2026-11-13). */
import { KIT as K } from '../lib/kit';
import { BUILD } from '../lib/tool-specs';
import type { FAQ, Helpers } from '../lib/page-types';
import { gunUnread } from '../lib/engine/seasons';
import { zonesOf, zoneList } from '../lib/engine/zones';
import { fit } from '../lib/state-pages';
import { READ_STATES } from '../lib/engine/licenses';

/** 2027-28 dates already published (read on 2026-12-10): Maine's 2027-28 summary (updated 11/10/2026), Colorado's 2025-2029 structure. */
const ME_2027 = 'https://www.maine.gov/ifw/docs/26-MDIFW-13-Hunting-Seasons-Stand-Alone-2027-28.pdf';
const CO_2027 = 'https://cpw.state.co.us/sites/default/files/dam/ifgylu070o/final_bgss2025-2029.pdf';

const ST = K.STATES;
const sorted = [...ST].sort((a, b) => a.name.localeCompare(b.name));
const openOn = (iso: string, sp: 'deer' | 'turkey' | 'duck' = 'deer') => K.with(sp).filter((s) => K.status(s, sp, iso).open.length);
const openNow = openOn(BUILD);
const gunNow = ST.filter((s) => K.status(s, 'deer', BUILD, 'gun').open.length);
const ex = K.S(K.EX.st), exG = K.mainGun(ex);
const T = K.with('turkey'), D = K.with('duck');
const byGun = [...ST].sort((a, b) => K.mainGun(a).r[0][0].localeCompare(K.mainGun(b).r[0][0]));
/** Gun hunting on the build day (the site is rebuilt every day): the period and area open, or the next opener. */
function gunToday(s: (typeof ST)[number]): string {
  const S = K.status(s, 'deer', BUILD, 'gun');
  if (S.open.length) { const e = S.ends[S.ends.length - 1]; return `Open: ${S.ends.length > 1 ? `${S.ends.length} periods, the last` : e.season.s} until ${K.d(e.end)} (${e.season.a})`; }
  return S.next ? `Closed, next opens ${K.d(S.next.start)} (${S.next.season.a})` : 'Closed';
}
/** States whose gun deer dates cover some zones only (Alabama: Zone A), and what was read there. */
const PART = ST.filter((s) => gunUnread(s).length).map((s) => `${s.name} (all but ${zoneList(zonesOf(s)!.zones.filter((z) => !gunUnread(s).includes(z)))})`);
const andList = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const MISSING = 'Michigan, Minnesota, New York, Florida, Kansas, Kentucky, Indiana, Nebraska, Tennessee, New Jersey, Maryland, Massachusetts, New Hampshire, Idaho, California and South Carolina';

const MISSING_N = MISSING.split(/, | and /).length;

/** What the site has and does not have (naive testers, 2026-11-14, 4th round). */
const HOME_COVER = {
    /** One line under the answer (first screen, check-premier-ecran); the details open the section under the checker. */
    short: `Covered: deer in ${ST.length} states, turkey in ${T.length}, duck in ${D.length}; ${PART.map((x) => x.replace(/ \(.*$/, '')).join(', ')}: some gun zones only.`,
    has: `deer dates for ${ST.length} states, turkey for ${T.length}, duck for ${D.length}.`,
    missing: `gun deer dates for some zones: ${andList(PART)}, and ${MISSING_N} states not covered yet, such as ${MISSING.split(', ').slice(0, 3).join(', ')} (full list under "States not covered" below). Each state page links to its agency page for the rest; no date is guessed.`,
};

/** The value sentence (RECETTE §2.4), shown on the home page, the About page and the method page. */
export const VALUE = `Search results for hunting season dates send you to fifty agency sites, each with its own zones and PDF, or to blog posts that copy last year's dates and sell an app. This site reads the 2026-27 season pages of each state wildlife agency it can reach, keeps the dates as printed, and tells you whether a season is open on any date you pick, how many days remain until an opener, and how states compare. It sells nothing and asks for nothing.`;

export const HOME = {
  // Naive testers, 2026-11-14, 4th round: Google promised "deer, turkey and duck seasons in 24 states"; turkey and duck
  // are read in fewer states, and some gun dates in one zone only. Title and description say the real coverage.
  title: fit([`Hunting Season Dates by State 2026-27: Deer in ${ST.length} States`], 50, 60, 'home title'),
  description: fit([
    `Hunting season dates by state for 2026-27, as the agencies printed them: deer in ${ST.length} states, turkey in ${T.length}, duck in ${D.length}, and an open-or-closed checker.`,
    `Hunting season dates by state for 2026-27: deer in ${ST.length} states, turkey in ${T.length}, duck in ${D.length}, as the agencies printed them, and a checker that says if it is open.`,
    `Hunting season dates by state for 2026-27: deer in ${ST.length} states, turkey in ${T.length} and duck in ${D.length}, as printed by the agencies, with an open-or-closed checker.`,
  ], 150, 160, 'home description'),
  h1: 'Hunting season dates by state: is it open today?',
  /** The answer in one sentence, one figure. */
  answer: `On ${K.day(BUILD)}, gun deer season is open, at least in some zones, in ${gunNow.length} of the ${ST.length} states whose 2026-27 hunting season dates we read; counting bow and youth hunts, ${openNow.length === ST.length ? `all ${ST.length}` : openNow.length} have a deer season open.`,
  intro: `The checker opens on ${ex.name}, gun deer season, today: pick your own state, method and zone. Dates read: deer in all ${ST.length} states, turkey in ${T.length}, duck in ${D.length}.`,
  cover: HOME_COVER,
  resume: `Each state wildlife agency sets its own hunting seasons, by species, method and zone, and publishes them in its own regulations. We read the 2026-27 season pages and PDFs of ${ST.length} state agencies on ${K.day(K.READ)}: deer in all ${ST.length}, turkey in ${T.length}, ducks in ${D.length}, and license prices in ${K.LIC.length} of them; the 50-state license pages carry adult prices for ${READ_STATES.length} states. The headline gun deer season opens between ${K.d(K.mainGun(byGun[0]).r[0][0])} (${byGun[0].name}) and ${K.d(K.mainGun(byGun[byGun.length - 1]).r[0][0])} (${byGun[byGun.length - 1].name}); archery opens earlier everywhere, from mid-August in Utah. In ${ex.name}, the example on this page, the ${exG.s.toLowerCase()} season (${exG.a}) runs ${K.range(exG)}. ${MISSING_N} more states could not be read on their agency sites, which refused automated readers or did not publish 2026-27 dates in a page we could open; they are not shown rather than guessed.`,
  faqs: [
    { q: 'Is deer season open today in my state?', a: 'Pick your state, deer, your method and your zone in the checker at the top: it fills in today\'s date and says Open or Closed for that method in that zone, gives the last day of each open period, and the next opener. Right under the answer, it lists the other periods open that day, such as a youth gun weekend or archery. Gun is chosen first; pick archery, muzzleloader, youth hunts or any method to change it.' },
    { q: 'Is this an official government site?', a: 'No. Hunt Season Map is an independent site published by Radif Partners. It is not a state wildlife agency, sells no license and links to each agency page it read, so you can check the source before you go. It is paid by no one: no license fee, no affiliate link and no paid placement.' },
    { q: 'Why are only 24 states covered?', a: `Because we publish only dates read on the agency's own site. ${MISSING} refused automated readers, timed out, or had no 2026-27 page we could open on ${K.day(K.READ)}. Their seasons are not guessed from other sites.` },
    { q: 'Do these dates apply to my county or zone?', a: 'Pick your zone in the checker: the answer then holds for that zone only, and says so ("Closed for gun hunters in Zone A"). Left on all zones, it gives one line per zone and counts them ("Open in 3 of 5 zones"). Where the agency printed the dates of one zone only, as Alabama for Zone A, the other zones are shown as not on this site, never as closed.' },
    { q: 'How current are these dates?', a: `Every date was read on ${K.day(K.READ)} on the 2026-27 pages and PDFs of the agencies. Agencies sometimes adjust dates after printing, and federal frameworks for ducks can change late. The regulations of your state agency govern. This site is updated by hand when a source is read again; the date of the last reading is shown on every page.` },
    { q: 'When will the 2027-28 hunting season dates be out?', a: 'Two states covered here already have: Maine, firearms deer season November 1 to 27, 2027, and Colorado, second regular rifle season October 23 to 31, 2027 (its 2025-2029 season structure). Most other agencies adopt them in spring or summer 2027; duck seasons also wait for federal frameworks. Until then, the 2026-27 dates shown here stay in force into 2027, spring 2027 turkey included.' },
    { q: 'Do I need a license for every season?', a: 'Yes, a hunting license or permit for the state, and often a tag or license for the species, method or zone. Some seasons need a license drawn months before. The license cost page lists what an adult pays in the states where prices were read.' },
  ] as FAQ[],
  /** Right under the calculator: how to read the answer. */
  start: (h: Helpers) => `
<h2>Reading the answer for your state</h2>
<p><strong>On this site:</strong> ${HOME_COVER.has} <strong>Not on this site:</strong> ${HOME_COVER.missing}</p>
<p>The large words give the status for your method on the date shown, and the zone it holds for. Left on all zones, the answer gives one line per zone. Right under it, in bold, the other periods open that day, such as a youth gun weekend. The table lists every period read, with its status that day.</p>
<p>Words you will meet: a muzzleloader is an old-style gun loaded from the front with black powder; antlerless deer are does and young bucks without antlers; stalk hunting is hunting on foot, without dogs; a draw is a lottery for licenses, which you may or may not win.</p>
<p>A Sunday inside a Maine season is shown closed, since Maine forbids hunting on Sunday, and so is a Sunday inside a Pennsylvania duck season. The ${h.a('method', 'method page')} explains how periods are classified as archery, muzzleloader, gun or youth hunts.</p>
`,
  /** Open sections. */
  guide: (h: Helpers) => `
<h2>Hunting season dates by state: the 2026-27 deer calendar</h2>
<p>The table gives, for each of the ${ST.length} states read, whether gun hunting is open on ${K.d(BUILD)}, the main gun deer season of one zone, the first day of archery, and links to the turkey and duck dates. Many states have other gun periods or zones: tap the state name for all of them.</p>
${h.table(['State', `Gun hunting on ${K.d(BUILD)}`, 'Main gun season (one zone shown)', 'Other gun periods', 'Archery opens', 'Turkey', 'Duck'], sorted.map((s) => { const g = K.mainGun(s), a = K.opener(s, 'deer', 'archery'); const more = s.deer.filter((x) => x !== g && K.method(x) === 'gun').length; return [h.a(s.slug, s.name), gunToday(s), `${K.range(g)}, ${g.a}`, more ? h.a(s.slug, `${more} more`) : 'none', a ? K.d(a.start) : 'not in the dates read', s.turkey ? h.a(s.slug, `${s.name} turkey dates`) : 'not covered yet', s.duck ? h.a(s.slug, `${s.name} duck dates`) : 'not covered yet']; }), `Hunting season dates of ${ST.length} states for 2026-27, read on ${K.day(K.READ)}`)}
<h2>Deer, turkey and duck seasons: how each is set</h2>
<p><strong>Deer.</strong> Every state splits deer hunting by method. Archery comes first, from ${K.d([...ST].map((s) => K.opener(s, 'deer', 'archery')?.start ?? '9999').sort()[0])}; muzzleloader seasons fall before or after the gun weeks; the gun season is the one most hunters mean by opening day. The ${h.a('deer-season-by-state', 'deer season page')} sets every gun opener side by side, the ${h.a('archery-season-by-state', 'archery season page')} counts the bow days, and the ${h.a('days-until-deer-season', 'countdown')} counts the days to yours.</p>
<p><strong>Turkey.</strong> Turkey seasons come in spring and, in some states, in fall. ${T.length} of the states read printed 2026-27 turkey dates; the ${h.a('turkey-season-by-state', 'turkey season page')} lists fall and spring.</p>
<p><strong>Ducks.</strong> Duck seasons follow federal frameworks for migratory birds, so the federal duck stamp (${h.src('usc_718a', '16 U.S.C. 718a')}) and HIP registration (${h.src('cfr_20_20', '50 CFR 20.20')}) apply in every state. The ${h.a('duck-season-by-state', 'duck season page')} gives the zones of ${D.length} states.</p>
<h2>Hunting seasons in 2027: what is set and when the 2027-28 dates come out</h2>
<p><strong>Already set for 2027.</strong> The 2026-27 regulations read here run into 2027: the late deer and duck seasons that close in January and February 2027, and the spring 2027 turkey seasons printed by ${T.length} states, are official and in the checker.</p>
<p><strong>Already published for fall 2027.</strong> Three agencies read here have set their 2027-28 deer dates. Maine's ${h.ext(ME_2027, '2027-28 hunting seasons summary')} gives regular archery October 2 to 29, 2027, the youth deer hunt October 22 and 23, the resident-only day October 30, the firearms season November 1 to 27 and the statewide muzzleloader season November 29 to December 4, 2027; Sundays stay closed. Colorado's ${h.ext(CO_2027, '2025-2029 big game season structure')} fixes, for 2027, muzzleloader September 11 to 19, the second regular rifle deer and elk season October 23 to 31, the third November 6 to 14 and the fourth November 17 to 21, and plains rifle deer east of I-25 October 30 to November 9. We read both on December 10, 2026: the ${h.a('maine-deer-season-2027', 'Maine deer season 2027')} and ${h.a('colorado-deer-season-2027', 'Colorado deer season 2027')} pages give every period with its own checker, while the checker above runs on the 2026-27 dates. Missouri's ${h.ext('https://mdc.mo.gov/hunting-trapping/species/deer', 'deer season page')}, read on December 17, 2026, lists its 2027-28 portions: archery from September 15, 2027, early youth October 23 and 24, the November firearms portion November 13 to 23 and the alternative methods portion December 25, 2027 to January 4, 2028, on the ${h.a('missouri-deer-season-2027', 'Missouri deer season 2027')} page. The ${h.a('deer-season-2027', 'deer season 2027')} page sets the three side by side.</p>
<p><strong>Still to come.</strong> The other states publish their fall 2027 seasons (2027-28) once their commission or board adopts them, in their 2027-28 regulations digest, usually in spring or summer 2027. Duck dates also wait for the US Fish and Wildlife Service, which sets the 2027-28 federal frameworks for migratory birds in the Federal Register; each state then picks its days inside them. We add each state's 2027-28 dates when its agency publishes them, and the checker switches to the new season then.</p>
<h2>Hunting license by state: what it costs and where to buy it</h2>
<p>An adult resident pays the state between ${K.usd(Math.min(...K.LIC.map((s) => K.cost(s, 'res', 'deer').total ?? 1e9)))} and ${K.usd(Math.max(...K.LIC.map((s) => K.cost(s, 'res', 'deer').total ?? 0)))} for a deer hunt in the ${K.LIC.length} states where prices were read, and a nonresident far more. The ${h.a('hunting-license-cost-by-state', 'license cost page')} adds each item, as printed on pages such as the ${h.src('lic_TX_0', 'Texas Parks and Wildlife Department license list')} and the ${h.src('lic_WI_0', 'Wisconsin DNR fee list')}.</p>
<p>For the base license of every state and the official store of each agency, see ${h.a('hunting-license', 'hunting license by state')}; for deer tags, ${h.a('hunting-tags', 'hunting tags by state')}; for combination licenses, ${h.a('hunting-and-fishing-license', 'hunting and fishing license by state')}. Two agencies have their own page: the ${h.a('washington-hunting-license', 'Washington hunting license')} (WDFW) and the ${h.a('nysdec-hunting-license', 'NYSDEC hunting license')} (New York).</p>
`,
  /** Folded sections (<details>, content kept in the HTML). */
  folds: [
    { id: 'zones', title: 'Zones, units and areas: why one state has many dates', html: (h: Helpers) => `
<p>Agencies set dates by zone because deer and bird populations, habitats and hunting traditions differ inside a state. Louisiana prints ten deer areas and opens gun hunting in Area 3 five weeks before Area 1. North Carolina staggers its gun opener across five zones from Oct. 17 to Nov. 28. Colorado issues licenses by game management unit (GMU) and season through a draw, so a date open in the plains may be closed to you if your license names a mountain season. Arkansas counts 17 deer zones.</p>
<p>On each state page, the table names the area of every period: read the row of your zone. When the agency printed one area as an example of several, as Alabama did with Zone A, the state page says so and links to the full regulations.</p>
<p>Counties also matter for antlerless deer, bag limits and special hunts. Ohio raised county bag limits to three deer in Defiance, Paulding and Warren counties. West Virginia opens antlerless days only in selected counties. Virginia sets firearms closing dates county by county. None of these change the opening day of the headline season, but they change what you may take.</p>
` },
    { id: 'methods', title: 'Archery, muzzleloader, gun and youth hunts', html: (h: Helpers) => `
<p>The checker classifies each period by the words the agency used. Archery covers bow, crossbow and archery periods; muzzleloader covers muzzleloader, blackpowder, primitive weapon and flintlock periods; gun covers firearms, rifle, shotgun, general, regular, holiday, heritage and antlerless gun periods; youth covers youth, junior, apprentice, veteran and disabled hunter periods. A period named for two methods, such as Mississippi's archery and primitive weapon days, is counted as muzzleloader, because a primitive weapon is allowed.</p>
<p>Youth seasons often come before the gun opener: Texas's youth weekend is Oct. 30 to Nov. 1, Alabama's youth gun days Nov. 13 to 16, Illinois's youth hunt Oct. 10 to 12. Choose "Youth and special hunts" in the method menu to see them.</p>
<p>Where the pages we read did not print a period for a method, as for muzzleloaders in Georgia and Missouri, the countdown says none was read: it does not mean the state has none. Missouri's alternative methods portion is counted as gun, under the name the agency gives it.</p>
` },
    { id: 'gaps', title: 'States not covered, and what this site does not do', html: (h: Helpers) => `
<p>${MISSING} are not covered: their agency sites refused automated readers, timed out, or did not have 2026-27 dates on a page we could open on ${K.day(K.READ)}. We did not use dates from blogs, apps or copied pages to fill them.</p>
<p>The site does not sell licenses, tags or applications, does not say where to hunt, and does not cover bag limits, legal weapons, hunting hours or land access beyond what a period name says. Fishing seasons are not covered; fishing license prices appear only where they were printed beside hunting fees. Read more on the ${h.a('method', 'method page')}.</p>
` },
  ],
  sources: ['st_TX_0', 'st_PA_0', 'st_WI_0', 'st_NC_0', 'usc_718a', 'cfr_20_20'],
};
