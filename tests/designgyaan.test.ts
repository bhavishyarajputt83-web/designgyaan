import { describe, it, expect } from 'vitest';
import { COUNTS, TOTAL, STYLES, PALETTES, FONTS, CHARTS, LANDINGS, UX, COMPONENTS, MOTIONS } from '../src/data';
import { contrast, wcagGrade, searchItems, recommend, exportCssVars, exportTailwind, exportJson, colorblindNote } from '../src/lib';
import { STR } from '../src/i18n';

describe('database counts', () => {
  it('meets minimum counts', () => {
    expect(COUNTS.styles).toBeGreaterThanOrEqual(60);
    expect(COUNTS.palettes).toBeGreaterThanOrEqual(100);
    expect(COUNTS.fonts).toBeGreaterThanOrEqual(60);
    expect(COUNTS.charts).toBeGreaterThanOrEqual(28);
    expect(COUNTS.landings).toBeGreaterThanOrEqual(20);
    expect(COUNTS.ux).toBeGreaterThanOrEqual(60);
    expect(COUNTS.components).toBeGreaterThanOrEqual(30);
    expect(COUNTS.motions).toBeGreaterThanOrEqual(20);
    expect(TOTAL).toBe(Object.values(COUNTS).reduce((a, b) => a + b, 0));
  });
  it('unique ids everywhere', () => {
    for (const arr of [STYLES, PALETTES, FONTS, CHARTS, LANDINGS, UX, COMPONENTS, MOTIONS]) {
      expect(new Set(arr.map((x) => x.id)).size).toBe(arr.length);
    }
  });
  it('all palette colors valid hex', () => {
    for (const p of PALETTES) for (const v of Object.values(p.colors)) expect(v).toMatch(/^#[0-9A-F]{6}$/);
  });
  it('every style has css, tags, bilingual text', () => {
    for (const s of STYLES) { expect(s.css.length).toBeGreaterThan(10); expect(s.tags.length).toBeGreaterThan(0); expect(s.hi.length).toBeGreaterThan(10); expect(s.en.length).toBeGreaterThan(10); }
  });
});
describe('contrast', () => {
  it('black on white is 21', () => expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 1));
  it('same color is 1', () => expect(contrast('#123456', '#123456')).toBeCloseTo(1, 5));
  it('grades', () => { expect(wcagGrade(7)).toBe('AAA'); expect(wcagGrade(4.5)).toBe('AA'); expect(wcagGrade(3)).toBe('AA large'); expect(wcagGrade(2)).toBe('Fail'); });
  it('colorblind note returns bilingual text', () => { const n = colorblindNote(PALETTES[0]!); expect(n.en.length).toBeGreaterThan(10); expect(n.hi.length).toBeGreaterThan(10); });
});
describe('search', () => {
  it('finds glass styles', () => expect(searchItems(STYLES, 'glass').length).toBeGreaterThanOrEqual(3));
  it('multi-word AND search', () => expect(searchItems(STYLES, 'dark neon').every((s) => `${s.name} ${s.tags.join(' ')}`.toLowerCase().includes('dark'))).toBe(true));
  it('empty query returns all', () => expect(searchItems(PALETTES, '')).toHaveLength(PALETTES.length));
});
describe('recommender', () => {
  const input = { prompt: 'pet grooming landing playful friendly booking', product: 'Pet Care', mood: 'playful', goal: 'booking', audience: 'pet owners' };
  it('deterministic', () => { const a = recommend(input); const b = recommend(input); expect(a.style.id).toBe(b.style.id); expect(a.palette.id).toBe(b.palette.id); expect(a.code).toBe(b.code); });
  it('returns complete system with code and checklist', () => {
    const r = recommend(input);
    expect(r.components).toHaveLength(6); expect(r.ux.length).toBeGreaterThan(0);
    expect(r.code).toContain('<!doctype html>'); expect(r.code).toContain(r.palette.colors.cta);
    expect(r.checklistEn.length).toBeGreaterThanOrEqual(5); expect(r.reasonsHi.length).toBe(r.reasonsEn.length);
  });
  it('dark gaming prompt picks dark-leaning style or palette', () => {
    const r = recommend({ prompt: 'dark neon gaming esports', product: 'Gaming', mood: 'dark', goal: 'download', audience: 'gamers' });
    expect(`${r.style.tags.join(' ')} ${r.palette.mood}`).toMatch(/dark|neon|gaming|Bold/);
  });
});
describe('exports', () => {
  it('css vars, tailwind, json contain colors', () => {
    const p = PALETTES[0]!; const f = FONTS[0]!;
    expect(exportCssVars(p, f)).toContain(p.colors.primary);
    expect(exportTailwind(p, f)).toContain(p.colors.cta);
    expect(JSON.parse(exportJson(p, f)).colors.primary).toBe(p.colors.primary);
  });
});
describe('i18n parity', () => {
  it('hi and en have identical keys', () => {
    expect(Object.keys(STR.hi).sort()).toEqual(Object.keys(STR.en).sort());
  });
});
