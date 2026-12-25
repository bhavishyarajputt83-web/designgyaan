import { STYLES, PALETTES, FONTS, CHARTS, LANDINGS, UX, COMPONENTS, MOTIONS, type Palette, type StyleItem, type FontPair, type ChartItem, type Landing, type UxRule, type Comp, type Motion } from './data';

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}
export function wcagGrade(ratio: number): string {
  return ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Fail';
}
/** Heuristic: primary vs CTA red-green separation (deuteranopia risk indicator, not a medical claim). */
export function colorblindNote(p: Palette): { en: string; hi: string; risky: boolean } {
  const [r1, g1] = hexToRgb(p.colors.primary); const [r2, g2] = hexToRgb(p.colors.cta);
  const rgDistance = Math.abs((r1 - g1) - (r2 - g2));
  const risky = rgDistance < 40;
  return risky
    ? { risky, en: 'Primary and CTA are close on the red-green axis — add icons/labels so meaning is not color-only.', hi: 'Primary और CTA red-green axis पर पास हैं — icons/labels जोड़ो ताकि मतलब सिर्फ़ color से न हो।' }
    : { risky, en: 'Primary and CTA separate well on the red-green axis; still pair color with labels.', hi: 'Primary और CTA red-green axis पर अच्छे अलग हैं; फिर भी color के साथ labels रखो।' };
}

export interface Searchable { id: string; name: string; tags: string[] }
export function searchItems<T extends Searchable>(items: T[], query: string, extra?: (i: T) => string): T[] {
  const q = query.trim().toLowerCase(); if (!q) return items;
  const words = q.split(/\s+/);
  return items.filter((i) => {
    const hay = `${i.name} ${i.tags.join(' ')} ${extra ? extra(i) : ''}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

export function exportCssVars(p: Palette, f?: FontPair): string {
  const c = p.colors;
  return `:root{\n  --primary:${c.primary};\n  --secondary:${c.secondary};\n  --cta:${c.cta};\n  --background:${c.background};\n  --text:${c.text};\n  --border:${c.border};${f ? `\n  --font-heading:'${f.heading}',sans-serif;\n  --font-body:'${f.body}',sans-serif;` : ''}\n}`;
}
export function exportTailwind(p: Palette, f?: FontPair): string {
  const c = p.colors;
  return `// tailwind.config — theme.extend\ncolors:{primary:'${c.primary}',secondary:'${c.secondary}',cta:'${c.cta}',background:'${c.background}',text:'${c.text}',border:'${c.border}'}${f ? `,\nfontFamily:{heading:['${f.heading}','sans-serif'],body:['${f.body}','sans-serif']}` : ''}`;
}
export function exportJson(p: Palette, f?: FontPair, s?: StyleItem): string {
  return JSON.stringify({ palette: p.name, colors: p.colors, font: f ? { heading: f.heading, body: f.body } : undefined, style: s?.name }, null, 2);
}

export interface RecInput { prompt: string; product: string; mood: string; goal: string; audience: string; }
export interface Recommendation {
  style: StyleItem; palette: Palette; font: FontPair; chart: ChartItem; landing: Landing;
  components: Comp[]; motion: Motion; ux: UxRule[]; reasonsEn: string[]; reasonsHi: string[]; code: string; checklistEn: string[]; checklistHi: string[];
}

const KEYWORDS: Record<string, string[]> = {
  playful: ['playful', 'kids', 'friendly', 'rounded', 'fun', 'pet', 'खेल', 'मज़ेदार'],
  dark: ['dark', 'gaming', 'neon', 'crypto', 'night', 'गेम'],
  premium: ['premium', 'luxury', 'elegant', 'hotel', 'jewellery', 'महंगा', 'luxury'],
  corporate: ['corporate', 'b2b', 'legal', 'bank', 'finance', 'fintech'],
  health: ['health', 'clinic', 'wellness', 'doctor', 'स्वास्थ्य'],
  food: ['food', 'restaurant', 'bakery', 'cafe', 'खाना'],
  saas: ['saas', 'dashboard', 'analytics', 'admin', 'software'],
  minimal: ['minimal', 'clean', 'simple', 'portfolio'],
  ecommerce: ['shop', 'store', 'sale', 'ecommerce', 'buy', 'दुकान'],
  education: ['course', 'learn', 'education', 'school', 'पढ़ाई'],
};
function score(tags: string[], name: string, words: string[]): number {
  let s = 0; const hay = `${name.toLowerCase()} ${tags.join(' ')}`;
  for (const w of words) if (hay.includes(w)) s += 3;
  return s;
}
export function recommend(input: RecInput): Recommendation {
  const text = `${input.prompt} ${input.product} ${input.mood} ${input.goal} ${input.audience}`.toLowerCase();
  const words = new Set<string>();
  for (const [key, kws] of Object.entries(KEYWORDS)) if (kws.some((k) => text.includes(k))) words.add(key);
  for (const w of text.split(/[^a-z\u0900-\u097F]+/)) if (w.length > 2) words.add(w);
  const wl = [...words];
  const pick = <T extends Searchable>(items: T[]): T => [...items].sort((a, b) => score(b.tags, b.name, wl) - score(a.tags, a.name, wl) || a.id.localeCompare(b.id))[0]!;
  const style = pick(STYLES);
  const palette = [...PALETTES].sort((a, b) => {
    const sa = score(a.tags, a.name, wl) + (text.includes(a.industry.toLowerCase().split(' ')[0]!) ? 6 : 0);
    const sb = score(b.tags, b.name, wl) + (text.includes(b.industry.toLowerCase().split(' ')[0]!) ? 6 : 0);
    return sb - sa || a.id.localeCompare(b.id);
  })[0]!;
  const font = pick(FONTS); const chart = pick(CHARTS); const landing = pick(LANDINGS); const motion = pick(MOTIONS);
  const components = [...COMPONENTS].sort((a, b) => score(b.tags, b.name, wl) - score(a.tags, a.name, wl) || a.id.localeCompare(b.id)).slice(0, 6);
  const ux = [...UX].filter((u) => u.severity === 'critical').slice(0, 5);
  const ratio = contrast(palette.colors.text, palette.colors.background);
  const code = `<!doctype html>\n<html lang="hi"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${input.product || 'My Product'}</title>\n<style>\n${exportCssVars(palette, font)}\n*{box-sizing:border-box}body{margin:0;font-family:var(--font-body);background:var(--background);color:var(--text)}\nh1{font-family:var(--font-heading);font-size:clamp(2rem,6vw,3.5rem);line-height:1.05}\n.hero{max-width:960px;margin:auto;padding:64px 20px;text-align:center}\n.card{${style.css}}\n.cta{display:inline-block;background:var(--cta);color:#fff;padding:14px 28px;border-radius:999px;font-weight:700;text-decoration:none;min-height:48px}\n.cta:focus-visible{outline:3px solid var(--primary);outline-offset:3px}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n</style></head><body>\n<section class="hero"><h1>Your outcome headline here</h1>\n<p>One clear sentence about the benefit.</p>\n<a class="cta" href="#start">Get started</a></section>\n</body></html>`;
  return {
    style, palette, font, chart, landing, components, motion, ux, code,
    reasonsEn: [
      `Style "${style.name}" matches keywords: ${wl.slice(0, 5).join(', ') || 'general'}.`,
      `Palette "${palette.name}" fits ${palette.industry} / ${palette.mood}; text contrast ${ratio.toFixed(2)}:1 (${wcagGrade(ratio)}).`,
      `Fonts ${font.name} give a ${font.mood} voice with readable body text.`,
      `Landing pattern "${landing.name}" suits goal "${input.goal || 'conversion'}".`,
    ],
    reasonsHi: [
      `Style "${style.name}" keywords से मेल खाता है: ${wl.slice(0, 5).join(', ') || 'general'}।`,
      `Palette "${palette.name}" ${palette.industry} / ${palette.mood} के लिए ठीक; text contrast ${ratio.toFixed(2)}:1 (${wcagGrade(ratio)})।`,
      `Fonts ${font.name} ${font.mood} आवाज़ देते हैं, body साफ़ पढ़ता है।`,
      `Landing pattern "${landing.name}" goal "${input.goal || 'conversion'}" के लिए सही।`,
    ],
    checklistEn: [`Text contrast ${ratio.toFixed(2)}:1 (${wcagGrade(ratio)}) — target AA 4.5:1+`, 'Keyboard focus visible on CTA and nav', 'Layout works at 360px without horizontal scroll', 'Touch targets >= 44px', 'Reduced-motion alternative present', 'Images have alt text; meaning not color-only'],
    checklistHi: [`Text contrast ${ratio.toFixed(2)}:1 (${wcagGrade(ratio)}) — लक्ष्य AA 4.5:1+`, 'CTA और nav पर keyboard focus दिखे', '360px पर horizontal scroll के बिना layout चले', 'Touch targets >= 44px', 'Reduced-motion विकल्प मौजूद', 'Images पर alt text; मतलब सिर्फ़ color से नहीं'],
  };
}
export { STYLES, PALETTES, FONTS, CHARTS, LANDINGS, UX, COMPONENTS, MOTIONS };
