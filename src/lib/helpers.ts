/** Writing tools (`Helpers`) passed to the body of every page. */
import { route, ROUTES } from '../i18n/routes';
import type { Helpers, MiniOpts } from './page-types';
import { formatNumber } from './format';
import { attributsTableau, etiquettes } from './tableaux';
import { KIT } from './kit';
import P from '../data/params-2026.json';
import { PLANNED_IDS } from './planned';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');
import D from '../data/seasons.json';
import LJ from '../data/licenses.json';
import S27 from '../data/seasons-2027.json';
type LSt = { code: string; agency: string; buy: { t: string; u: string } | null; src: Array<{ t: string; u: string }> };
type St = { code: string; name: string; agency: string; read: string; src: Array<{ t: string; u: string }>; lic?: { src: Array<{ t: string; u: string }> } };
/** Source registry: params-2026.json (federal rules), plus each page the season dates (st_TX_0, st_TX_1…) and the
 *  license prices (lic_TX_0…) were read on. */
export const SOURCES: Record<string, { url: string; label: string }> = Object.fromEntries([
  ...Object.entries((P as unknown as { sources: Record<string, { url: string; label: { en: string } }> }).sources).map(([k, v]) => [k, { url: v.url, label: v.label.en }]),
  ...(D as unknown as { states: St[] }).states.flatMap((s) => [
    ...s.src.map((x, i) => [`st_${s.code}_${i}`, { url: x.u, label: `${s.agency}: ${x.t} (read November 13, 2026)` }]),
    ...(s.lic?.src ?? []).filter((x) => !s.src.some((y) => y.u === x.u)).map((x, i) => [`lic_${s.code}_${i}`, { url: x.u, label: `${s.agency}: ${x.t} (read November 13, 2026)` }]),
  ]),
  // 2027-28 dates already published (src/data/seasons-2027.json, read on each state's date): s27_ME_0, s27_MO_0, s27_CO_0.
  ...(S27 as unknown as { states: Array<LSt & { read?: string }>; read: string }).states.flatMap((s) => s.src.map((x, i) => [`s27_${s.code}_${i}`, { url: x.u, label: `${s.agency}: ${x.t} (read ${new Date(s.read ?? (S27 as { read: string }).read).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })})` }])),
  // 50-state license fees (src/data/licenses.json, read on 2026-11-14): lj_TX_0… and the official store buy_TX.
  ...(LJ as unknown as { states: LSt[] }).states.flatMap((s) => [
    ...s.src.map((x, i) => [`lj_${s.code}_${i}`, { url: x.u, label: `${s.agency}: ${x.t} (read November 14, 2026)` }]),
    ...(s.buy ? [[`buy_${s.code}`, { url: s.buy.u, label: `${s.agency}: ${s.buy.t}, official license store (read November 14, 2026)` }]] : []),
  ]),
]);
/** Source keys of one state, for the sources block of a page. */
export const stateSources = (code: string) => Object.keys(SOURCES).filter((k) => k.startsWith(`st_${code}_`) || k.startsWith(`lic_${code}_`));
/** Column name as plain text, for the `data-label` of each cell (phone cards, lib/tableaux.ts). */
const attr = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/"/g, '&quot;').trim();
/** Content table. From 3 columns it becomes a stack of cards under 768 px (`table.empile`, naive testers 2026-11-08). */
export function table(headers: string[], rows: Array<Array<string | number>>, caption?: string, align: Array<'l' | 'r'> = []) {
  const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
  const { classe } = attributsTableau('auto', headers.length);
  return `<div class="not-prose my-6 overflow-x-auto"><table class="journal w-full text-sm${classe ? ` ${classe}` : ''}">${caption ? `<caption class="mb-2 text-left text-sm text-navy-700">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => { const lab = etiquettes(headers, r.length); return `<tr>${r.map((c, i) => `<td data-label="${attr(lab[i])}" class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(formatNumber(c, 0)) : c}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
}
export const ext = (url: string, text: string) => `<a href="${url}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`;
export function link(id: string, text: string) {
  if (!ROUTES.some((r) => r.id === id)) { if (process.env.VITEST && !PLANNED_IDS.has(id)) throw new Error(`Unknown page id in link: ${id}`); return text; }
  return `<a href="${route(id, 'en')}">${text}</a>`;
}
export const box = (title: string, html: string) => `<aside class="boxnote not-prose"><p class="boxnote-title">${title}</p><div class="text-navy-800">${html}</div></aside>`;
export const mini = (kind: string, arg?: MiniOpts) => `<!--mini:${kind}${arg === undefined ? '' : `|${Buffer.from(JSON.stringify(arg)).toString('base64')}`}-->`;
export const src = (key: string, text?: string) => { const s = SOURCES[key]; if (!s) throw new Error(`Unknown source ${key}`); return ext(s.url, text ?? s.label); };
export function helpers(): Helpers {
  return { ...KIT, a: link, table, src, ext, box, mini };
}
