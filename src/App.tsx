import { useEffect, useMemo, useState } from 'react';
import { COUNTS, TOTAL, type Palette } from './data';
import { STYLES, PALETTES, FONTS, CHARTS, LANDINGS, UX, COMPONENTS, MOTIONS, contrast, wcagGrade, colorblindNote, searchItems, recommend, exportCssVars, exportTailwind, exportJson, type Recommendation } from './lib';
import { STR, type Lang } from './i18n';

type Section = 'home' | 'recommend' | 'styles' | 'palettes' | 'fonts' | 'charts' | 'landing' | 'ux' | 'components' | 'motion' | 'playground' | 'saved';
const SECTIONS: Section[] = ['home','recommend','styles','palettes','fonts','charts','landing','ux','components','motion','playground','saved'];

function parseCss(css: string): React.CSSProperties {
  const out: Record<string, string> = {};
  for (const part of css.split(';')) { const [k, ...v] = part.split(':'); if (k && v.length) out[k.trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v.join(':').trim(); }
  return out as React.CSSProperties;
}
async function copyText(t: string, setToast: (s: string) => void, msg: string) {
  try { await navigator.clipboard.writeText(t); } catch { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  setToast(msg); setTimeout(() => setToast(''), 1800);
}
function download(name: string, text: string) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); URL.revokeObjectURL(a.href);
}

function ChartPreview({ kind }: { kind: string }) {
  const vals = [35, 55, 42, 70, 62, 88, 76];
  if (kind === 'pie' || kind === 'donut' || kind === 'sunburst') return (<svg viewBox="0 0 100 100" role="img" aria-label={kind}><circle cx="50" cy="50" r="38" fill="none" stroke="#7c3aed" strokeWidth="18" strokeDasharray="150 239" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="38" fill="none" stroke="#06b6d4" strokeWidth="18" strokeDasharray="60 239" strokeDashoffset="-150" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="38" fill="none" stroke="#f59e0b" strokeWidth="18" strokeDasharray="29 239" strokeDashoffset="-210" transform="rotate(-90 50 50)"/></svg>);
  if (kind === 'scatter' || kind === 'bubble') return (<svg viewBox="0 0 100 70" role="img" aria-label={kind}>{vals.map((v, i) => <circle key={i} cx={10 + i * 13} cy={65 - v * 0.6} r={kind === 'bubble' ? 3 + (v % 7) : 3.5} fill="#7c3aed" opacity=".8"/>)}</svg>);
  if (kind === 'heatmap' || kind === 'treemap' || kind === 'cloud') return (<svg viewBox="0 0 100 70" role="img" aria-label={kind}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 6) * 16 + 2} y={Math.floor(i / 6) * 16 + 2} width="13" height="13" rx="3" fill="#06b6d4" opacity={0.15 + ((i * 37) % 80) / 100}/>)}</svg>);
  if (kind === 'gauge' || kind === 'bullet' || kind === 'progress') return (<svg viewBox="0 0 100 60" role="img" aria-label={kind}><path d="M10 55 A42 42 0 0 1 90 55" fill="none" stroke="#334155" strokeWidth="10"/><path d="M10 55 A42 42 0 0 1 72 22" fill="none" stroke="#22c55e" strokeWidth="10"/></svg>);
  if (kind === 'funnel' || kind === 'waterfall' || kind === 'sankey') return (<svg viewBox="0 0 100 70" role="img" aria-label={kind}>{[90, 70, 48, 28].map((w, i) => <rect key={i} x={(100 - w) / 2} y={6 + i * 16} width={w} height="11" rx="3" fill={['#7c3aed','#06b6d4','#f59e0b','#22c55e'][i]}/>)}</svg>);
  if (kind === 'radar') return (<svg viewBox="0 0 100 80" role="img" aria-label={kind}><polygon points="50,8 86,32 72,70 28,70 14,32" fill="#7c3aed33" stroke="#7c3aed" strokeWidth="2"/><polygon points="50,20 72,36 63,60 38,58 28,36" fill="#06b6d455" stroke="#06b6d4"/></svg>);
  if (kind === 'line' || kind === 'area' || kind === 'spark' || kind === 'slope' || kind === 'timeline') {
    const pts = vals.map((v, i) => `${6 + i * 15},${64 - v * 0.65}`).join(' ');
    return (<svg viewBox="0 0 100 70" role="img" aria-label={kind}>{kind === 'area' && <polygon points={`${pts} 96,68 6,68`} fill="#7c3aed33"/>}<polyline points={pts} fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinejoin="round"/></svg>);
  }
  return (<svg viewBox="0 0 100 70" role="img" aria-label={kind}>{vals.map((v, i) => <rect key={i} x={6 + i * 13.5} y={66 - v * 0.7} width="9" height={v * 0.7} rx="2" fill={i === 5 ? '#f59e0b' : '#06b6d4'}/>)}</svg>);
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('dg-lang') as Lang) || 'hi');
  const t = STR[lang];
  const [section, setSection] = useState<Section>(() => { const h = location.hash.replace('#', '').split('?')[0] as Section; return SECTIONS.includes(h) ? h : 'home'; });
  const [query, setQuery] = useState(''); const [sort, setSort] = useState<'order' | 'name'>('order'); const [favOnly, setFavOnly] = useState(false);
  const [favs, setFavs] = useState<string[]>(() => JSON.parse(localStorage.getItem('dg-favs') || '[]'));
  const [recent, setRecent] = useState<string[]>(() => JSON.parse(localStorage.getItem('dg-recent') || '[]'));
  const [toast, setToast] = useState('');
  const [selStyle, setSelStyle] = useState(STYLES[6]!.id); const [selPalette, setSelPalette] = useState(PALETTES[0]!.id); const [selFont, setSelFont] = useState(FONTS[0]!.id);
  const [rec, setRec] = useState<Recommendation | null>(null);
  const [form, setForm] = useState({ prompt: '', product: 'SaaS', mood: 'playful', goal: 'signup', audience: 'creators' });
  const [saved, setSaved] = useState<{ name: string; json: string; code: string }[]>(() => JSON.parse(localStorage.getItem('dg-saved') || '[]'));
  const [dark, setDark] = useState(true); const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop'); const [mock, setMock] = useState<'landing' | 'dash'>('landing');

  useEffect(() => { localStorage.setItem('dg-lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { localStorage.setItem('dg-favs', JSON.stringify(favs)); }, [favs]);
  useEffect(() => { localStorage.setItem('dg-recent', JSON.stringify(recent)); }, [recent]);
  useEffect(() => { localStorage.setItem('dg-saved', JSON.stringify(saved)); }, [saved]);
  useEffect(() => {
    const fams = [...new Set([...FONTS.map((f) => f.heading), ...FONTS.map((f) => f.body)])];
    const link = document.createElement('link'); link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${fams.map((f) => `family=${f.replace(/ /g, '+')}:wght@400;700`).join('&')}&display=swap`;
    document.head.appendChild(link); return () => { link.remove(); };
  }, []);
  useEffect(() => {
    const params = new URLSearchParams(location.hash.split('?')[1] || '');
    if (params.get('s')) setSelStyle(params.get('s')!); if (params.get('p')) setSelPalette(params.get('p')!); if (params.get('f')) setSelFont(params.get('f')!);
  }, []);
  const go = (s: Section) => { setSection(s); location.hash = s; window.scrollTo({ top: 0 }); };
  const toggleFav = (id: string) => setFavs((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  const touch = (name: string) => setRecent((r) => [name, ...r.filter((x) => x !== name)].slice(0, 8));
  const palette = PALETTES.find((p) => p.id === selPalette) || PALETTES[0]!;
  const style = STYLES.find((s) => s.id === selStyle) || STYLES[0]!;
  const font = FONTS.find((f) => f.id === selFont) || FONTS[0]!;

  function list<T extends { id: string; tags: string[] } & { name?: string; category?: string }>(items: T[], extra?: (i: T) => string): T[] {
    let out = searchItems(items.map((i) => ({ ...i, name: i.name ?? i.category ?? i.id })), query, extra) as T[];
    if (favOnly) out = out.filter((i) => favs.includes(i.id));
    if (sort === 'name') out = [...out].sort((a, b) => (a.name ?? a.category ?? '').localeCompare(b.name ?? b.category ?? ''));
    return out;
  }
  const favBtn = (id: string) => <button className="fav" aria-label="favorite" aria-pressed={favs.includes(id)} onClick={() => toggleFav(id)}>{favs.includes(id) ? '★' : '☆'}</button>;
  const toolbar = (
    <div className="toolbar">
      <input aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
      <select aria-label="sort" value={sort} onChange={(e) => setSort(e.target.value as 'order' | 'name')}><option value="order">{t.sortNew}</option><option value="name">{t.sortName}</option></select>
      <label className="check"><input type="checkbox" checked={favOnly} onChange={(e) => setFavOnly(e.target.checked)} /> {t.favoritesOnly}</label>
    </div>
  );
  const share = () => copyText(`${location.origin}${location.pathname}#playground?s=${selStyle}&p=${selPalette}&f=${selFont}`, setToast, t.copied);

  const runRec = () => {
    const r = recommend(form); setRec(r); setSelStyle(r.style.id); setSelPalette(r.palette.id); setSelFont(r.font.id); touch(r.style.name);
  };

  return (
    <div className="app">
      <header className="top">
        <button className="brand" onClick={() => go('home')}>🎨 {t.title}</button>
        <nav aria-label="sections">{SECTIONS.map((s) => <button key={s} className={section === s ? 'on' : ''} onClick={() => go(s)}>{t[s]}</button>)}</nav>
        <div className="lang" role="group" aria-label="language">
          <button className={lang === 'hi' ? 'on' : ''} onClick={() => setLang('hi')}>हिंदी</button>
          <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>English</button>
        </div>
      </header>
      {toast && <div className="toast" role="status">{toast}</div>}
      <main>
        {section === 'home' && (<>
          <section className="hero">
            <h1>{t.tagline}</h1><p>{t.sub}</p>
            <div className="heroBtns"><button className="cta" onClick={() => go('recommend')}>{t.getRec}</button><button className="ghost" onClick={() => go('playground')}>{t.playground}</button></div>
            <div className="counts">
              {([['styles', COUNTS.styles], ['palettes', COUNTS.palettes], ['fonts', COUNTS.fonts], ['charts', COUNTS.charts], ['landing', COUNTS.landings], ['ux', COUNTS.ux], ['components', COUNTS.components], ['motion', COUNTS.motions]] as const).map(([k, n]) => (
                <button key={k} className="count" onClick={() => go(k === 'landing' ? 'landing' : k)}><b>{n}</b><span>{t[k]}</span></button>
              ))}
            </div>
            <p className="total">{t.totalItems}: <b>{TOTAL}</b></p>
            {recent.length > 0 && <p className="recent">{t.recent}: {recent.join(' · ')}</p>}
            <p className="note">{t.disclaimer}</p>
          </section>
        </>)}

        {section === 'recommend' && (<>
          <h2>{t.recommend}</h2>
          <div className="panel">
            <label>{t.prompt}<textarea rows={3} placeholder={t.promptPh} value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} /></label>
            <div className="grid2">
              <label>{t.product}<select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>{['SaaS','E-commerce','Healthcare','Fintech','Education','Gaming','Food','Pet Care','Luxury','Portfolio'].map((x) => <option key={x}>{x}</option>)}</select></label>
              <label>{t.mood}<select value={form.mood} onChange={(e) => setForm({ ...form, mood: e.target.value })}>{['playful','premium','minimal','dark','corporate','friendly','bold','calm'].map((x) => <option key={x}>{x}</option>)}</select></label>
              <label>{t.goal}<select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>{['signup','booking','sales','download','waitlist','lead'].map((x) => <option key={x}>{x}</option>)}</select></label>
              <label>{t.audience}<input value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} /></label>
            </div>
            <button className="cta" onClick={runRec}>{t.getRec}</button>
          </div>
          {rec && (<div className="panel">
            <h3>{rec.style.name} · {rec.palette.name} · {rec.font.name}</h3>
            <p>{lang === 'hi' ? rec.style.hi : rec.style.en}</p>
            <div className="swatches">{Object.entries(rec.palette.colors).map(([k, v]) => <button key={k} style={{ background: v }} title={`${k} ${v}`} onClick={() => copyText(v, setToast, t.copied)}><span>{k}<br/>{v}</span></button>)}</div>
            <p>{t.charts}: <b>{rec.chart.name}</b> · {t.landing}: <b>{rec.landing.name}</b> · {t.motion}: <b>{rec.motion.name}</b></p>
            <p>{t.components}: {rec.components.map((c) => c.name).join(', ')}</p>
            <h4>{t.reasons}</h4><ul>{(lang === 'hi' ? rec.reasonsHi : rec.reasonsEn).map((r) => <li key={r}>{r}</li>)}</ul>
            <h4>{t.checklist}</h4><ul>{(lang === 'hi' ? rec.checklistHi : rec.checklistEn).map((r) => <li key={r}>✓ {r}</li>)}</ul>
            <h4>UX</h4><ul>{rec.ux.map((u) => <li key={u.id}>{lang === 'hi' ? u.hi : u.en}</li>)}</ul>
            <h4>{t.code}</h4><pre>{rec.code}</pre>
            <div className="row">
              <button onClick={() => copyText(rec.code, setToast, t.copied)}>{t.copy}</button>
              <button onClick={() => download('designgyaan-starter.html', rec.code)}>{t.download}</button>
              <button onClick={() => copyText(exportCssVars(rec.palette, rec.font), setToast, t.copied)}>{t.exportCss}</button>
              <button onClick={() => copyText(exportTailwind(rec.palette, rec.font), setToast, t.copied)}>{t.exportTw}</button>
              <button onClick={() => { setSaved([{ name: `${rec.style.name} + ${rec.palette.name}`, json: exportJson(rec.palette, rec.font, rec.style), code: rec.code }, ...saved]); setToast(t.savedMsg); }}>{t.save}</button>
              <button onClick={() => go('playground')}>{t.applyStyle}</button>
            </div>
          </div>)}
        </>)}

        {section === 'styles' && (<><h2>{t.styles} ({COUNTS.styles})</h2>{toolbar}<div className="cards">
          {list(STYLES, (s) => `${s.en} ${s.bestEn}`).map((s) => <article key={s.id} className="card">{favBtn(s.id)}<div className="stylePrev" style={parseCss(s.css)}>{s.name}</div><h3>{s.name}</h3><p>{lang === 'hi' ? s.hi : s.en}</p><p><b>{t.bestFor}:</b> {lang === 'hi' ? s.bestHi : s.bestEn}</p><p><b>{t.difficulty}:</b> {s.difficulty} · <b>{t.perf}:</b> {lang === 'hi' ? s.perfHi : s.perfEn}</p><p>✓ {lang === 'hi' ? s.doHi : s.doEn}<br/>✗ {lang === 'hi' ? s.dontHi : s.dontEn}</p><pre>{s.css}</pre><div className="row"><button onClick={() => copyText(s.css, setToast, t.copied)}>{t.copy} CSS</button><button onClick={() => { setSelStyle(s.id); touch(s.name); go('playground'); }}>{t.applyStyle}</button></div><small>{s.tags.join(' · ')}</small></article>)}
        </div>{list(STYLES).length === 0 && <p>{t.noResults}</p>}</>)}

        {section === 'palettes' && (<><h2>{t.palettes} ({COUNTS.palettes})</h2>{toolbar}<div className="cards">
          {list(PALETTES, (p) => `${p.industry} ${p.mood}`).map((p) => { const r = contrast(p.colors.text, p.colors.background); const rc = contrast('#FFFFFF', p.colors.cta); const cb = colorblindNote(p); return <article key={p.id} className="card">{favBtn(p.id)}<h3>{p.name}</h3><div className="swatches">{Object.entries(p.colors).map(([k, v]) => <button key={k} style={{ background: v }} onClick={() => copyText(v, setToast, t.copied)} title={`${k} ${v}`}><span>{k}<br/>{v}</span></button>)}</div><p>{t.contrast} text/bg: <b>{r.toFixed(2)}:1 {wcagGrade(r)}</b> · CTA: <b>{rc.toFixed(2)}:1 {wcagGrade(rc)}</b></p><p><b>{t.colorblind}:</b> {lang === 'hi' ? cb.hi : cb.en}</p><div className="row"><button onClick={() => copyText(exportCssVars(p), setToast, t.copied)}>{t.exportCss}</button><button onClick={() => copyText(exportTailwind(p), setToast, t.copied)}>{t.exportTw}</button><button onClick={() => copyText(exportJson(p), setToast, t.copied)}>{t.exportJson}</button><button onClick={() => { setSelPalette(p.id); touch(p.name); go('playground'); }}>{t.applyStyle}</button></div></article>; })}
        </div></>)}

        {section === 'fonts' && (<><h2>{t.fonts} ({COUNTS.fonts})</h2>{toolbar}<div className="cards">
          {list(FONTS, (f) => f.mood).map((f) => <article key={f.id} className="card">{favBtn(f.id)}<h3 style={{ fontFamily: `'${f.heading}',sans-serif` }}>{f.heading}</h3><p style={{ fontFamily: `'${f.body}',sans-serif` }}>{t.previewText}</p><p>{lang === 'hi' ? f.useHi : f.useEn}</p><pre>{`@import url('https://fonts.googleapis.com/css2?family=${f.heading.replace(/ /g, '+')}:wght@700&family=${f.body.replace(/ /g, '+')}:wght@400;600&display=swap');`}</pre><div className="row"><button onClick={() => copyText(`font-family:'${f.heading}',sans-serif; /* heading */\nfont-family:'${f.body}',sans-serif; /* body */`, setToast, t.copied)}>{t.copy} CSS</button><button onClick={() => { setSelFont(f.id); touch(f.name); go('playground'); }}>{t.applyStyle}</button></div><small>{f.mood} · {f.body}</small></article>)}
        </div></>)}

        {section === 'charts' && (<><h2>{t.charts} ({COUNTS.charts})</h2>{toolbar}<div className="cards">
          {list(CHARTS).map((c) => <article key={c.id} className="card">{favBtn(c.id)}<div className="chartPrev"><ChartPreview kind={c.kind} /></div><h3>{c.name}</h3><p><b>{t.whenUse}:</b> {lang === 'hi' ? c.whenHi : c.whenEn}</p><p><b>{t.dataShape}:</b> <code>{c.shape}</code></p><p><b>{t.a11y}:</b> {lang === 'hi' ? c.a11yHi : c.a11yEn}</p></article>)}
        </div></>)}

        {section === 'landing' && (<><h2>{t.landing} ({COUNTS.landings})</h2>{toolbar}<div className="cards">
          {list(LANDINGS).map((l) => <article key={l.id} className="card">{favBtn(l.id)}<div className="wire">{l.structure.map((s, i) => <div key={s} style={{ height: i === 0 ? 54 : 26, opacity: 1 - i * 0.12 }}>{s}</div>)}</div><h3>{l.name}</h3><p><b>{t.structure}:</b> {l.structure.join(' → ')}</p><p><b>{t.ctaPlace}:</b> {lang === 'hi' ? l.ctaHi : l.ctaEn}</p><p><b>{t.conversion}:</b> {lang === 'hi' ? l.convHi : l.convEn}</p></article>)}
        </div></>)}

        {section === 'ux' && (<><h2>{t.ux} ({COUNTS.ux})</h2>{toolbar}<div className="cards">
          {list(UX, (u) => `${u.category} ${u.en}`).map((u) => <article key={u.id} className="card">{favBtn(u.id)}<span className={`sev ${u.severity}`}>{u.severity}</span><h3>{u.category}</h3><p>{lang === 'hi' ? u.hi : u.en}</p></article>)}
        </div></>)}

        {section === 'components' && (<><h2>{t.components} ({COUNTS.components})</h2>{toolbar}<div className="cards">
          {list(COMPONENTS).map((c) => <article key={c.id} className="card">{favBtn(c.id)}<div className="compPrev" style={{ ['--primary' as string]: palette.colors.primary, ['--cta' as string]: palette.colors.cta, ['--border' as string]: palette.colors.border }}>
            {c.kind === 'button' || c.kind === 'icon' ? <button className="demoBtn">{c.name}</button>
            : c.kind === 'toggle' ? <label className="switch"><input type="checkbox" defaultChecked /><span /></label>
            : c.kind === 'progress' ? <div className="prog"><i style={{ width: '68%' }} /></div>
            : c.kind === 'badge' ? <span className="demoBadge">NEW</span>
            : c.kind === 'chips' ? <div className="row">{['All','Design','Code'].map((x) => <span key={x} className="chip">{x}</span>)}</div>
            : c.kind === 'search' ? <input placeholder="Search…" aria-label="demo search" />
            : c.kind === 'skeleton' ? <div className="skel"><i /><i /><i /></div>
            : c.kind === 'avatars' ? <div className="avatars">{['BR','AS','MK','+9'].map((x) => <span key={x}>{x}</span>)}</div>
            : c.kind === 'stats' ? <div className="row"><b>12,480</b><span>▲ 18%</span></div>
            : <div className="demoBox">{c.name}</div>}
          </div><h3>{c.name}</h3><p>{lang === 'hi' ? c.hi : c.en}</p><pre>{c.code}</pre><button onClick={() => copyText(c.code, setToast, t.copied)}>{t.copy}</button></article>)}
        </div></>)}

        {section === 'motion' && (<><h2>{t.motion} ({COUNTS.motions})</h2>{toolbar}<div className="cards">
          {list(MOTIONS).map((m) => { const [x1, y1, x2, y2] = m.bezier; return <article key={m.id} className="card">{favBtn(m.id)}<svg viewBox="0 0 100 70" className="curve" role="img" aria-label={m.name}><path d={`M5 65 C ${5 + x1 * 90} ${65 - y1 * 55}, ${5 + x2 * 90} ${65 - y2 * 55}, 95 10`} fill="none" stroke="#7c3aed" strokeWidth="3"/></svg><h3>{m.name}</h3><p>{lang === 'hi' ? m.useHi : m.useEn}</p><p><b>{t.duration}:</b> {m.duration}</p><pre>{`transition: all .3s cubic-bezier(${m.bezier.join(', ')});`}</pre><p><b>{t.reducedMotion}:</b> @media (prefers-reduced-motion: reduce) {'{ transition: none; }'}</p><button onClick={() => copyText(`cubic-bezier(${m.bezier.join(', ')})`, setToast, t.copied)}>{t.copy}</button></article>; })}
        </div></>)}

        {section === 'playground' && (<>
          <h2>{t.playground}</h2>
          <div className="toolbar">
            <select aria-label="style" value={selStyle} onChange={(e) => setSelStyle(e.target.value)}>{STYLES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
            <select aria-label="palette" value={selPalette} onChange={(e) => setSelPalette(e.target.value)}>{PALETTES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
            <select aria-label="font" value={selFont} onChange={(e) => setSelFont(e.target.value)}>{FONTS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select>
            <button onClick={() => setDark(!dark)}>{dark ? t.light : t.dark}</button>
            <select aria-label={t.device} value={device} onChange={(e) => setDevice(e.target.value as typeof device)}><option value="mobile">Mobile 360</option><option value="tablet">Tablet 768</option><option value="desktop">Desktop</option></select>
            <button onClick={() => setMock(mock === 'landing' ? 'dash' : 'landing')}>{mock === 'landing' ? t.mockDash : t.mockLanding}</button>
            <button onClick={share}>{t.share}</button><button onClick={() => window.print()}>{t.print}</button>
          </div>
          <div className="stage" style={{ maxWidth: device === 'mobile' ? 360 : device === 'tablet' ? 768 : 1100 }}>
            <div className="mock" style={{ background: dark ? '#0b1020' : palette.colors.background, color: dark ? '#f4f6fb' : palette.colors.text, fontFamily: `'${font.body}',sans-serif`, borderColor: palette.colors.border }}>
              <div className="mockNav"><b style={{ fontFamily: `'${font.heading}',sans-serif` }}>◆ Brand</b><span>Features&nbsp;&nbsp;Pricing&nbsp;&nbsp;FAQ</span><button style={{ background: palette.colors.cta }}>Start</button></div>
              {mock === 'landing' ? (<div className="mockHero">
                <span className="pill" style={{ background: palette.colors.primary }}>✦ {style.name}</span>
                <h3 style={{ fontFamily: `'${font.heading}',sans-serif` }}>{lang === 'hi' ? 'आपका product, खूबसूरत design के साथ' : 'Your product, beautifully designed'}</h3>
                <p>{t.previewText}</p>
                <div className="row center"><button className="bigCta" style={{ background: palette.colors.cta }}>{lang === 'hi' ? 'शुरू करो' : 'Get started'}</button><button className="bigGhost" style={{ borderColor: palette.colors.primary, color: palette.colors.primary }}>{lang === 'hi' ? 'Demo देखो' : 'Watch demo'}</button></div>
                <div className="mockCards">{[1,2,3].map((i) => <div key={i} style={{ ...parseCss(style.css), background: dark ? 'rgba(255,255,255,.08)' : '#fff', color: dark ? '#fff' : palette.colors.text }}><b>Feature {i}</b><p>{lang === 'hi' ? 'छोटा साफ़ विवरण यहाँ आएगा।' : 'Short clear description goes here.'}</p></div>)}</div>
              </div>) : (<div className="mockDash">
                <div className="kpis">{[['Views','1,24,800','▲ 18%'],['Users','8,420','▲ 9%'],['Revenue','₹2.4L','▲ 12%'],['Churn','1.8%','▼ 0.3%']].map(([k, v, d]) => <div key={k} className="kpi" style={{ borderColor: palette.colors.border }}><span>{k}</span><b>{v}</b><small style={{ color: palette.colors.cta }}>{d}</small></div>)}</div>
                <div className="dashChart"><ChartPreview kind="area" /></div>
                <table><thead><tr><th>Page</th><th>Views</th><th>Conv.</th></tr></thead><tbody>{[['/home','48,200','4.1%'],['/pricing','12,900','6.8%'],['/blog','9,340','1.2%']].map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>
              </div>)}
            </div>
          </div>
          <pre>{exportCssVars(palette, font)}</pre>
          <div className="row"><button onClick={() => copyText(exportCssVars(palette, font), setToast, t.copied)}>{t.exportCss}</button><button onClick={() => copyText(exportTailwind(palette, font), setToast, t.copied)}>{t.exportTw}</button><button onClick={() => copyText(exportJson(palette, font, style), setToast, t.copied)}>{t.exportJson}</button></div>
        </>)}

        {section === 'saved' && (<><h2>{t.saved}</h2>
          {saved.length === 0 && <p>{t.emptySaved}</p>}
          {saved.map((s, i) => <div key={i} className="panel"><h3>{s.name}</h3><pre>{s.json}</pre><div className="row"><button onClick={() => copyText(s.code, setToast, t.copied)}>{t.copy} HTML</button><button onClick={() => download('design-system.json', s.json)}>{t.download} JSON</button><button onClick={() => setSaved(saved.filter((_, j) => j !== i))}>{t.delete}</button></div></div>)}
        </>)}
      </main>
      <footer>DesignGyaan · MIT © Bhavishya Rajput · {t.totalItems}: {TOTAL}</footer>
    </div>
  );
}
