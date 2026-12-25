// DesignGyaan original curated database. All entries written for this project.
export interface StyleItem { id: string; name: string; hi: string; en: string; bestHi: string; bestEn: string; tags: string[]; css: string; difficulty: 'easy' | 'medium' | 'hard'; perfHi: string; perfEn: string; doHi: string; doEn: string; dontHi: string; dontEn: string; }
export interface Palette { id: string; name: string; industry: string; mood: string; tags: string[]; colors: { primary: string; secondary: string; cta: string; background: string; text: string; border: string }; }
export interface FontPair { id: string; name: string; heading: string; body: string; mood: string; useHi: string; useEn: string; tags: string[]; }
export interface ChartItem { id: string; name: string; kind: string; whenHi: string; whenEn: string; shape: string; a11yHi: string; a11yEn: string; tags: string[]; }
export interface Landing { id: string; name: string; structure: string[]; ctaHi: string; ctaEn: string; convHi: string; convEn: string; tags: string[]; }
export interface UxRule { id: string; category: string; hi: string; en: string; severity: 'critical' | 'major' | 'minor'; tags: string[]; }
export interface Comp { id: string; name: string; kind: string; hi: string; en: string; tags: string[]; code: string; }
export interface Motion { id: string; name: string; bezier: [number, number, number, number]; duration: string; useHi: string; useEn: string; tags: string[]; }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// [name, tags, bestEn, bestHi, effectEn, css, difficulty]
const STYLE_ROWS: [string, string, string, string, string, string, StyleItem['difficulty']][] = [
  ['Glassmorphism','glass,modern,premium,dark','SaaS dashboards, fintech apps','SaaS dashboard, fintech app','frosted translucent panels over vivid gradients','background:rgba(255,255,255,.12);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.25);border-radius:20px','medium'],
  ['Neumorphism','soft,minimal,light','Settings screens, calculators','Settings screen, calculator','soft extruded surfaces with twin shadows','background:#e0e5ec;border-radius:24px;box-shadow:9px 9px 16px #b8bec9,-9px -9px 16px #ffffff','medium'],
  ['Claymorphism','playful,kids,rounded,3d','Kids apps, playful brands','Kids app, playful brand','puffy clay-like cards with inner glow','border-radius:32px;box-shadow:inset -8px -8px 16px rgba(0,0,0,.12),inset 8px 8px 16px rgba(255,255,255,.6),12px 16px 24px rgba(0,0,0,.15)','easy'],
  ['Brutalism','bold,raw,editorial','Art portfolios, statements','Art portfolio, bold statement','raw blocks, harsh borders, oversized type','border:3px solid #000;box-shadow:8px 8px 0 #000;font-weight:900;text-transform:uppercase','easy'],
  ['Neo-Brutalism','bold,playful,startup','Startups, creator tools','Startup, creator tool','bright colors with hard offset shadows','background:#FFD02F;border:2px solid #111;box-shadow:6px 6px 0 #111;border-radius:12px','easy'],
  ['Minimalism','clean,minimal,premium','Premium products, portfolios','Premium product, portfolio','whitespace, one accent, quiet type','max-width:680px;margin:auto;letter-spacing:-.02em;color:#111','easy'],
  ['Aurora UI','gradient,modern,dark,premium','AI products, hero sections','AI product, hero section','flowing aurora gradient glows on dark','background:radial-gradient(60% 80% at 20% 0%,#7c3aed88,transparent),radial-gradient(50% 60% at 90% 20%,#06b6d488,transparent),#0b1020','medium'],
  ['Gradient Mesh','gradient,colorful,modern','Landing heroes, music apps','Landing hero, music app','multi-point mesh gradients','background:radial-gradient(at 20% 30%,#f59e0b,transparent 50%),radial-gradient(at 80% 20%,#ec4899,transparent 50%),radial-gradient(at 60% 90%,#3b82f6,transparent 50%)','medium'],
  ['Bento Grid','cards,saas,modern','Feature sections, dashboards','Feature section, dashboard','asymmetric bento card grid','display:grid;grid-template-columns:repeat(4,1fr);gap:16px','easy'],
  ['Dark Mode Pro','dark,professional,saas','Developer tools, analytics','Developer tool, analytics','layered charcoal surfaces, neon accents','background:#0f1115;color:#e6e9ef;border:1px solid #232733','easy'],
  ['Material You','android,rounded,colorful','Android-style web apps','Android-style web app','dynamic color, pill shapes, tonal surfaces','border-radius:28px;background:color-mix(in srgb,var(--primary) 14%,white)','medium'],
  ['Flat Design','clean,simple,corporate','Corporate sites, docs','Corporate site, docs','flat color blocks, no shadows','box-shadow:none;border-radius:8px','easy'],
  ['Skeuomorphism','realistic,texture,retro','Music gear, games','Music gear, game UI','real-world textures and depth','background:linear-gradient(#f7f7f7,#d9d9d9);box-shadow:inset 0 1px #fff,0 4px 10px rgba(0,0,0,.25)','hard'],
  ['Retro Wave','retro,neon,dark,80s','Music, gaming events','Music, gaming event','80s sunset grids and chrome type','background:linear-gradient(#2b0a4a,#ff2975);text-shadow:0 0 18px #ff71ce','medium'],
  ['Cyberpunk','neon,dark,gaming,futuristic','Gaming, crypto, AI labs','Gaming, crypto, AI lab','neon on black, glitch edges','color:#00fff9;text-shadow:2px 0 #ff00a8,-2px 0 #00fff9;clip-path:polygon(0 0,100% 0,100% 85%,92% 100%,0 100%)','hard'],
  ['Swiss Editorial','editorial,grid,minimal','Magazines, agencies','Magazine, agency','strict grid, huge grotesque type','display:grid;grid-template-columns:repeat(12,1fr);font-family:Archivo','medium'],
  ['Bauhaus','geometric,bold,retro','Design studios, posters','Design studio, poster','primary shapes: circle, triangle, square','background:conic-gradient(#e63946 0 25%,#f4d35e 0 50%,#1d3557 0 75%,#f1faee 0)','medium'],
  ['Art Deco','luxury,gold,elegant,retro','Hotels, luxury brands','Hotel, luxury brand','gold lines, symmetry, deco geometry','border:1px solid #c9a227;outline:4px double #c9a227;color:#f5e6c4;background:#101418','medium'],
  ['Memphis','playful,colorful,retro','Youth brands, events','Youth brand, event','confetti shapes and squiggles','background-image:radial-gradient(#ff6b6b 3px,transparent 4px);background-size:28px 28px','easy'],
  ['Y2K','retro,chrome,playful','Fashion, music merch','Fashion, music merch','chrome bubbles, sticker collage','background:linear-gradient(135deg,#dfe9ff,#ffb7e6,#b7fff1);border-radius:999px','medium'],
  ['Cottagecore','warm,organic,soft','Bakery, handmade goods','Bakery, handmade goods','warm cream, serif, botanical touches','background:#faf3e3;color:#4a3728;font-family:Fraunces,serif','easy'],
  ['Corporate Clean','corporate,trust,clean','B2B, legal, consulting','B2B, legal, consulting','navy, white space, sober tables','color:#12325b;border-bottom:1px solid #dbe4f0','easy'],
  ['Fintech Trust','fintech,trust,dark','Banking, payments','Banking, payment app','deep green/navy, tabular numbers','font-variant-numeric:tabular-nums;background:#06281e;color:#d7ffe9','medium'],
  ['Healthcare Calm','health,calm,clean','Clinics, wellness apps','Clinic, wellness app','soft teal, rounded, gentle icons','background:#eef7f6;color:#0f4c4c;border-radius:18px','easy'],
  ['Gaming Neon','gaming,neon,dark,bold','Esports, game stores','Esports, game store','angular cuts, glow, HUD frames','clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);box-shadow:0 0 24px #7c3aed66','hard'],
  ['Luxury Serif','luxury,elegant,premium','Jewellery, hotels, fashion','Jewellery, hotel, fashion','thin serif, gold, generous spacing','font-family:"Playfair Display",serif;letter-spacing:.14em;text-transform:uppercase','easy'],
  ['Playful Rounded','playful,friendly,rounded','Consumer apps, food delivery','Consumer app, food delivery','big radii, bouncy buttons','border-radius:999px;transition:transform .18s cubic-bezier(.34,1.56,.64,1)','easy'],
  ['Kids Friendly','kids,playful,colorful','Kids learning apps','Kids learning app','chunky shapes, mascots, big tap targets','min-height:56px;font-size:20px;border-radius:24px','easy'],
  ['News Editorial','editorial,news,serif','News sites, blogs','News site, blog','serif headlines, rules, columns','column-count:2;column-gap:32px;border-top:3px solid #111','medium'],
  ['E-commerce Bold','ecommerce,bold,sales','Sale pages, D2C brands','Sale page, D2C brand','price-first cards, sticky buy bar','position:sticky;bottom:0;background:#fff;box-shadow:0 -8px 24px rgba(0,0,0,.12)','medium'],
  ['SaaS Dashboard','saas,dashboard,data','Analytics, admin panels','Analytics, admin panel','sidebar, KPI cards, dense charts','display:grid;grid-template-columns:240px 1fr;gap:20px','medium'],
  ['Mobile First Cards','mobile,cards,app','Mobile web apps','Mobile web app','thumb-zone cards, bottom nav','padding-bottom:env(safe-area-inset-bottom);border-radius:20px','easy'],
  ['Split Screen','layout,bold,hero','Product launches','Product launch','50/50 split hero panels','display:grid;grid-template-columns:1fr 1fr;min-height:100svh','easy'],
  ['Full-bleed Hero','hero,immersive,video','Travel, films, products','Travel, film, product','edge-to-edge media hero','height:100svh;object-fit:cover;width:100%','medium'],
  ['Parallax Story','scroll,story,immersive','Storytelling pages','Storytelling page','layered scroll parallax','transform:translateY(calc(var(--scroll)*.3px))','hard'],
  ['Scroll Snap','scroll,mobile,story','Reels-like pages, tours','Reel-style page, tour','full-screen snap sections','scroll-snap-type:y mandatory;height:100svh;overflow:auto','medium'],
  ['Sticky Sidebar','docs,layout,saas','Docs, settings','Docs, settings page','sticky nav with scrolling content','position:sticky;top:24px;align-self:start','easy'],
  ['Mega Menu Nav','nav,corporate,ecommerce','Large catalogs','Bada catalog site','full-width dropdown menus','position:absolute;inset-inline:0;box-shadow:0 24px 48px rgba(0,0,0,.14)','medium'],
  ['Bottom Nav Mobile','mobile,nav,app','Mobile apps','Mobile app','5-tab bottom navigation','position:fixed;bottom:0;display:grid;grid-template-columns:repeat(5,1fr)','easy'],
  ['Command Palette','saas,keyboard,pro','Pro tools, dev apps','Pro tool, dev app','Cmd+K search overlay','backdrop-filter:blur(8px);border-radius:16px;box-shadow:0 24px 64px rgba(0,0,0,.35)','hard'],
  ['Kanban Board','saas,productivity,cards','Task managers','Task manager','drag columns of cards','display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity','medium'],
  ['Data Dense Table','data,table,enterprise','Enterprise admin','Enterprise admin','compact rows, sticky headers','font-size:13px;th{position:sticky;top:0;background:#fff}','medium'],
  ['Map First','map,travel,local','Travel, delivery, real estate','Travel, delivery, real estate','map canvas with floating cards','position:absolute;inset:16px auto auto 16px;border-radius:16px','hard'],
  ['Chat Interface','chat,ai,mobile','AI chat, support','AI chat, support','bubbles, typing dots, composer','border-radius:18px 18px 18px 4px;max-width:75%','medium'],
  ['Voice First','voice,ai,minimal','Voice assistants','Voice assistant','big mic orb, waveform','width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#a5b4fc,#4f46e5)','medium'],
  ['AR Overlay','ar,camera,futuristic','AR try-on, scanning','AR try-on, scanning','camera feed with HUD markers','border:2px solid #22d3ee;border-radius:12px;box-shadow:0 0 0 4px #22d3ee33','hard'],
  ['3D Product','3d,product,premium','Product configurators','Product configurator','rotatable 3D stage, hotspots','perspective:1200px;transform:rotateY(-18deg) rotateX(8deg)','hard'],
  ['Isometric','illustration,playful,saas','SaaS illustrations','SaaS illustration','isometric blocks and scenes','transform:rotateX(54deg) rotateZ(-45deg);transform-style:preserve-3d','hard'],
  ['Duotone','photo,bold,editorial','Campaigns, music','Campaign, music','two-color photo treatment','filter:grayscale(1) contrast(1.1);mix-blend-mode:multiply','medium'],
  ['Monochrome','minimal,bw,premium','Fashion, architecture','Fashion, architecture','black-white with one accent','filter:grayscale(1);color:#111;background:#fafafa','easy'],
  ['Pastel Soft','pastel,soft,friendly','Beauty, wellness','Beauty, wellness','pastel washes, soft shadows','background:linear-gradient(135deg,#ffe5ec,#e0fbfc);border-radius:24px','easy'],
  ['Earthy Organic','organic,warm,nature','Organic food, eco brands','Organic food, eco brand','clay, moss, sand tones','background:#f3ead8;color:#3f4a2a;border-radius:20px 4px 20px 4px','easy'],
  ['High Contrast A11y','a11y,contrast,public','Govt, public services','Sarkari, public service','AAA contrast, focus rings','outline:3px solid #ffbf47;outline-offset:2px;color:#000;background:#fff','easy'],
  ['Print Inspired','editorial,retro,serif','Zines, newsletters','Zine, newsletter','halftone, rules, drop caps','background-image:radial-gradient(#0002 1px,transparent 1.4px);background-size:6px 6px','medium'],
  ['Hand-drawn Sketch','sketch,playful,education','Education, whiteboards','Education, whiteboard','wobbly borders, marker type','border:2px solid #222;border-radius:255px 15px 225px 15px/15px 225px 15px 255px','medium'],
  ['Pixel Retro','retro,gaming,pixel','Indie games, arcades','Indie game, arcade','pixel fonts, stepped corners','image-rendering:pixelated;box-shadow:0 -4px #000,0 4px #000,-4px 0 #000,4px 0 #000','medium'],
  ['Terminal CLI','dev,dark,mono','Dev tools, hackers','Dev tool, hacker theme','mono type, green on black','font-family:ui-monospace,monospace;background:#050805;color:#33ff66','easy'],
  ['Glass Dark','glass,dark,premium','Premium dark apps','Premium dark app','smoked glass on near-black','background:rgba(18,20,28,.66);backdrop-filter:blur(20px) saturate(1.4);border:1px solid #ffffff22','medium'],
  ['Frosted Light','glass,light,clean','Productivity apps','Productivity app','frosted white panels','background:rgba(255,255,255,.72);backdrop-filter:blur(18px);border:1px solid #ffffff','medium'],
  ['Liquid Blob','organic,gradient,playful','Creative agencies','Creative agency','morphing blob shapes','border-radius:58% 42% 55% 45%/55% 48% 52% 45%;animation:morph 9s ease-in-out infinite','hard'],
  ['Cinematic Noir','dark,film,elegant','Film, photography','Film, photography','letterbox bars, film grain','box-shadow:inset 0 64px #000,inset 0 -64px #000;filter:contrast(1.08)','medium'],
];
export const STYLES: StyleItem[] = STYLE_ROWS.map(([name, tags, bestEn, bestHi, effect, css, difficulty]) => ({
  id: slug(name), name, tags: tags.split(','), bestEn, bestHi, css, difficulty,
  en: `${name}: ${effect}. Works best when the whole page commits to one clear visual idea instead of mixing styles.`,
  hi: `${name}: ${effect}। सबसे बढ़िया तब लगता है जब पूरा page एक ही visual idea पर टिका हो, styles mix न हों।`,
  perfEn: difficulty === 'hard' ? 'Watch paint cost: blur/3D/parallax can jank on low-end phones — test on a real device.' : difficulty === 'medium' ? 'Moderate cost; keep shadows/blur on few elements.' : 'Lightweight; safe on low-end phones.',
  perfHi: difficulty === 'hard' ? 'Paint cost ध्यान दो: blur/3D/parallax सस्ते phone पर अटक सकता है — असली device पर test करो।' : difficulty === 'medium' ? 'मध्यम cost; shadow/blur कम elements पर रखो।' : 'हल्का है; सस्ते phone पर भी safe।',
  doEn: 'Keep one accent color, consistent radius and spacing scale across components.',
  doHi: 'एक accent color, एक जैसा radius और spacing scale पूरे design में रखो।',
  dontEn: 'Do not sacrifice text contrast for the effect; check WCAG ratios.',
  dontHi: 'Effect के लिए text contrast मत गिराओ; WCAG ratio check करो।',
}));

// ---- Palettes: 25 industries x 4 moods, colors computed from original hue seeds ----
function hsl(h: number, s: number, l: number): string {
  s /= 100; l /= 100; const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = (x: number) => Math.round(255 * x).toString(16).padStart(2, '0');
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`.toUpperCase();
}
const INDUSTRIES: [string, number][] = [['SaaS',222],['Fintech',160],['Healthcare',190],['E-commerce',24],['Food Delivery',12],['Education',262],['Gaming',280],['Travel',199],['Fitness',145],['Luxury',42],['Beauty',330],['Real Estate',210],['Music',300],['Sports',8],['Kids Learning',45],['Environment',130],['Legal',230],['Restaurant',18],['Fashion',350],['AI Tech',255],['Crypto',48],['Wellness',170],['Automotive',215],['Wedding',340],['Pet Care',28]];
const MOODS = ['Vibrant','Calm','Bold Dark','Pastel'] as const;
export const PALETTES: Palette[] = INDUSTRIES.flatMap(([industry, h]) => MOODS.map((mood) => {
  const dark = mood === 'Bold Dark';
  const sat = mood === 'Vibrant' ? 82 : mood === 'Calm' ? 48 : mood === 'Pastel' ? 62 : 76;
  const li = mood === 'Pastel' ? 68 : 52;
  return {
    id: slug(`${industry}-${mood}`), name: `${industry} ${mood}`, industry, mood,
    tags: [industry.toLowerCase(), mood.toLowerCase(), dark ? 'dark' : 'light'],
    colors: {
      primary: hsl(h, sat, li), secondary: hsl((h + 42) % 360, Math.max(30, sat - 14), li + 6),
      cta: hsl((h + 162) % 360, 84, 46),
      background: dark ? hsl(h, 34, 9) : mood === 'Pastel' ? hsl(h, 70, 96) : hsl(h, 40, 98),
      text: dark ? hsl(h, 30, 94) : hsl(h, 36, 14),
      border: dark ? hsl(h, 26, 24) : hsl(h, 32, 86),
    },
  };
}));

// ---- Font pairings: 60 original combinations ----
const HEADINGS = ['Poppins','Playfair Display','Space Grotesk','Sora','Fraunces','Bricolage Grotesque','DM Serif Display','Archivo','Manrope','Lexend','Outfit','Plus Jakarta Sans','Syne','Unbounded','Baloo 2','Hind','Mukta','Rozha One','Yatra One','Tiro Devanagari Hindi'];
const BODIES = ['Inter','Hind','Mukta','DM Sans','Work Sans','Public Sans','Nunito Sans','Karla','Rubik','Mulish'];
const FONT_MOODS = ['modern','elegant','playful','corporate','editorial','friendly','bold','minimal'];
export const FONTS: FontPair[] = Array.from({ length: 60 }, (_, i) => {
  const heading = HEADINGS[i % HEADINGS.length]!;
  const body = BODIES[(i * 7 + Math.floor(i / 20)) % BODIES.length]!;
  const mood = FONT_MOODS[i % FONT_MOODS.length]!;
  return {
    id: `font-${i + 1}`, name: `${heading} + ${body}`, heading, body, mood,
    tags: [mood, heading.toLowerCase(), body.toLowerCase()],
    useEn: `${mood[0]!.toUpperCase() + mood.slice(1)} headings with highly readable body text; strong for Hindi + English mixed UI when paired with Hind/Mukta fallback.`,
    useHi: `${mood} heading के साथ साफ़ पढ़ने वाला body text; Hind/Mukta fallback के साथ Hindi + English mixed UI के लिए मज़बूत।`,
  };
});

// ---- Charts: 28 ----
const CHART_ROWS: [string, string, string, string][] = [
  ['Line Chart','line','Trend over time','समय के साथ trend'],['Area Chart','area','Volume trend','मात्रा का trend'],
  ['Bar Chart','bar','Compare categories','Categories compare'],['Horizontal Bar','hbar','Long labels ranking','लंबे label ranking'],
  ['Stacked Bar','stacked','Part-to-whole by group','Group में हिस्सा'],['Pie Chart','pie','Few slices share','कम slices का हिस्सा'],
  ['Donut Chart','donut','Share with center KPI','बीच में KPI के साथ हिस्सा'],['Scatter Plot','scatter','Correlation of two values','दो values का संबंध'],
  ['Bubble Chart','bubble','Three dimensions','तीन dimensions'],['Heatmap','heatmap','Density across two axes','दो axes पर density'],
  ['Radar Chart','radar','Multi-skill profile','Multi-skill profile'],['Gauge','gauge','Single KPI vs target','एक KPI vs target'],
  ['Funnel','funnel','Conversion steps','Conversion steps'],['Waterfall','waterfall','Cumulative change','कुल बदलाव के कदम'],
  ['Treemap','treemap','Nested proportions','Nested proportions'],['Sankey','sankey','Flow between stages','Stages के बीच flow'],
  ['Candlestick','candle','Price OHLC','Price OHLC'],['Box Plot','box','Distribution spread','Distribution फैलाव'],
  ['Histogram','histogram','Value distribution','Value distribution'],['Sparkline','spark','Tiny inline trend','छोटा inline trend'],
  ['Bullet Chart','bullet','KPI vs target bands','KPI vs target bands'],['Slope Chart','slope','Before/after change','पहले/बाद बदलाव'],
  ['Choropleth Map','map','Region values on map','Map पर region values'],['Timeline','timeline','Events over time','समय पर events'],
  ['Gantt Chart','gantt','Project schedule','Project schedule'],['Sunburst','sunburst','Hierarchical share','Hierarchical हिस्सा'],
  ['Word Cloud','cloud','Term frequency','शब्द frequency'],['KPI Card','kpi','Headline number + delta','Headline number + delta'],
];
export const CHARTS: ChartItem[] = CHART_ROWS.map(([name, kind, whenEn, whenHi]) => ({
  id: slug(name), name, kind, whenEn, whenHi, tags: [kind, 'data', 'dashboard'],
  shape: kind === 'scatter' || kind === 'bubble' ? '{x, y, size?}[]' : kind === 'pie' || kind === 'donut' ? '{label, value}[] (<=6)' : '{label, value}[]',
  a11yEn: 'Always pair with a data table or aria-label summary; never encode meaning by color alone.',
  a11yHi: 'हमेशा data table या aria-label summary साथ दो; मतलब सिर्फ़ color से मत बताओ।',
}));

// ---- Landing patterns: 20 ----
const LANDING_ROWS: [string, string, string][] = [
  ['Hero + Features','Hero, logos, features, pricing, FAQ, CTA','Hero, logos, features, pricing, FAQ, CTA'],
  ['Video First','Video hero, benefits, testimonials, CTA','Video hero, benefits, testimonials, CTA'],
  ['Pricing Led','Hero, pricing toggle, comparison, FAQ','Hero, pricing toggle, comparison, FAQ'],
  ['Waitlist','Teaser hero, email capture, referral','Teaser hero, email capture, referral'],
  ['App Download','Phone mockup, store badges, screenshots','Phone mockup, store badges, screenshots'],
  ['Product Story','Problem, story scroll, solution, CTA','Problem, story scroll, solution, CTA'],
  ['Comparison','Us vs them table, proof, CTA','Us vs them table, proof, CTA'],
  ['Free Tool','Tool above fold, results, upgrade CTA','Tool above fold, results, upgrade CTA'],
  ['Course Sales','Outcome hero, curriculum, instructor, pricing','Outcome hero, curriculum, instructor, pricing'],
  ['Event Registration','Date hero, speakers, agenda, register','Date hero, speakers, agenda, register'],
  ['Local Business','Hero, services, reviews, map, call CTA','Hero, services, reviews, map, call CTA'],
  ['Portfolio','Work grid, about, services, contact','Work grid, about, services, contact'],
  ['SaaS Trial','Hero, product shot, integrations, trial CTA','Hero, product shot, integrations, trial CTA'],
  ['E-commerce Drop','Countdown, product, bundles, reviews','Countdown, product, bundles, reviews'],
  ['Newsletter','Promise hero, sample issues, subscribe','Promise hero, sample issues, subscribe'],
  ['Community','Members wall, benefits, join CTA','Members wall, benefits, join CTA'],
  ['Agency','Bold hero, case studies, process, contact','Bold hero, case studies, process, contact'],
  ['Restaurant','Menu hero, dishes, booking, location','Menu hero, dishes, booking, location'],
  ['Fitness Challenge','Transformation hero, plan, pricing, FAQ','Transformation hero, plan, pricing, FAQ'],
  ['Charity','Impact hero, stories, donate tiers','Impact hero, stories, donate tiers'],
];
export const LANDINGS: Landing[] = LANDING_ROWS.map(([name, structure]) => ({
  id: slug(name), name, structure: structure.split(', '), tags: ['landing', 'conversion', slug(name)],
  ctaEn: 'Primary CTA above the fold and repeated after proof sections; one action per screen.',
  ctaHi: 'Primary CTA fold के ऊपर और proof sections के बाद फिर; हर screen पर एक ही action।',
  convEn: 'Lead with outcome, show proof early, remove form fields until only the essential remains.',
  convHi: 'Outcome से शुरू करो, proof जल्दी दिखाओ, form में सिर्फ़ ज़रूरी fields रखो।',
}));

// ---- UX guidelines: 60 ----
const UX_ROWS: [string, string, string, UxRule['severity']][] = [
  ['Accessibility','Text contrast at least 4.5:1 for body text','Body text contrast कम से कम 4.5:1','critical'],
  ['Accessibility','Every interactive element reachable by keyboard','हर interactive element keyboard से पहुँचे','critical'],
  ['Accessibility','Visible focus ring on all controls','सब controls पर visible focus ring','critical'],
  ['Accessibility','Touch targets at least 44x44 px','Touch target कम से कम 44x44 px','major'],
  ['Accessibility','Never encode meaning by color alone','मतलब सिर्फ़ color से मत बताओ','critical'],
  ['Accessibility','Alt text describes purpose, not decoration','Alt text मकसद बताए, सजावट नहीं','major'],
  ['Accessibility','Respect prefers-reduced-motion','prefers-reduced-motion का सम्मान करो','major'],
  ['Accessibility','Form errors announced to screen readers','Form errors screen reader को सुनें','critical'],
  ['Accessibility','Headings in logical order, one H1','Headings सही क्रम में, एक H1','major'],
  ['Accessibility','Zoom to 200% without horizontal scroll','200% zoom पर horizontal scroll न आए','major'],
  ['Forms','Label every field; placeholder is not a label','हर field पर label; placeholder label नहीं','critical'],
  ['Forms','Show errors inline next to the field','Error उसी field के पास दिखाओ','major'],
  ['Forms','Use correct input types for mobile keyboards','Mobile keyboard के लिए सही input type','major'],
  ['Forms','Autocomplete attributes on identity fields','Identity fields पर autocomplete','minor'],
  ['Forms','One column forms beat multi-column','One column form multi-column से बेहतर','major'],
  ['Forms','Progress indicator for multi-step forms','Multi-step form में progress दिखाओ','minor'],
  ['Forms','Never clear user input on error','Error पर user input मत मिटाओ','critical'],
  ['Forms','Password show/hide toggle','Password show/hide toggle दो','minor'],
  ['Forms','Inline validation after blur, not while typing','Validation blur के बाद, typing के बीच नहीं','minor'],
  ['Forms','Confirm before destructive submit','Destructive submit से पहले confirm','major'],
  ['Navigation','Current location always visible in nav','Nav में current location हमेशा दिखे','major'],
  ['Navigation','Logo links home on every page','Logo हर page से home जाए','minor'],
  ['Navigation','Breadcrumbs for depth beyond two levels','दो level से गहराई पर breadcrumbs','minor'],
  ['Navigation','Mobile nav reachable with one thumb','Mobile nav एक thumb से पहुँचे','major'],
  ['Navigation','Search visible when catalog is large','बड़े catalog में search दिखे','major'],
  ['Navigation','Back button must behave as users expect','Back button उम्मीद जैसा चले','critical'],
  ['Navigation','Sticky header shrinks, never covers content','Sticky header सिकुड़े, content न ढके','minor'],
  ['Navigation','Footer repeats key links and contact','Footer में key links और contact दोहराओ','minor'],
  ['Navigation','Skip-to-content link for keyboard users','Keyboard users के लिए skip link','major'],
  ['Navigation','404 page offers search and home','404 page पर search और home दो','minor'],
  ['Performance','Largest content paints under 2.5s on 4G','4G पर सबसे बड़ा content 2.5s के अंदर','critical'],
  ['Performance','Reserve space for images to avoid layout shift','Images के लिए जगह reserve करो, layout shift न हो','major'],
  ['Performance','Lazy-load below-fold media','Fold के नीचे media lazy-load करो','major'],
  ['Performance','Compress and resize images to display size','Images display size पर compress करो','major'],
  ['Performance','Skeleton screens beat spinners for lists','Lists में spinner से skeleton बेहतर','minor'],
  ['Performance','Cache static assets with long expiry','Static assets long cache करो','minor'],
  ['Performance','Avoid blocking third-party scripts','Blocking third-party scripts टालो','major'],
  ['Performance','Font-display swap with fallback metrics','Font-display swap + fallback metrics','minor'],
  ['Performance','Paginate or virtualize long lists','लंबी lists paginate/virtualize करो','major'],
  ['Performance','Test on a low-end Android, not just flagship','सस्ते Android पर test करो, सिर्फ़ flagship नहीं','major'],
  ['Mobile','Design 360px wide first','पहले 360px चौड़ाई design करो','critical'],
  ['Mobile','Primary action in thumb zone','Primary action thumb zone में','major'],
  ['Mobile','No hover-only interactions','Hover-only interaction मत रखो','critical'],
  ['Mobile','Safe-area padding for notched phones','Notch वाले phone के लिए safe-area padding','minor'],
  ['Mobile','Sticky buy/call bar on commerce pages','Commerce page पर sticky buy/call bar','minor'],
  ['Mobile','Tap feedback within 100ms','100ms के अंदर tap feedback','minor'],
  ['Mobile','Avoid tiny close buttons on modals','Modal close button छोटा मत रखो','major'],
  ['Mobile','Landscape must not break layout','Landscape में layout न टूटे','minor'],
  ['Mobile','Inputs font-size 16px prevents iOS zoom','Input font 16px से iOS zoom रुकता है','minor'],
  ['Mobile','Pull-to-refresh only where expected','Pull-to-refresh सिर्फ़ जहाँ उम्मीद हो','minor'],
  ['Content','Headline states outcome, not feature','Headline outcome बताए, feature नहीं','major'],
  ['Content','One idea per section','हर section में एक idea','minor'],
  ['Content','Numbers with units and context','Numbers units और context के साथ','minor'],
  ['Content','Empty states teach the next action','Empty state अगला action सिखाए','major'],
  ['Content','Error messages say how to fix','Error message बताए ठीक कैसे करें','major'],
  ['Content','Microcopy in user language, not system language','Microcopy user की भाषा में, system की नहीं','major'],
  ['Content','Avoid lorem ipsum in shipped designs','Shipped design में lorem ipsum नहीं','minor'],
  ['Content','Date/time in user timezone with label','Date/time user timezone में label के साथ','minor'],
  ['Content','Currency symbol and decimals consistent','Currency symbol/decimals एक जैसे','minor'],
  ['Content','Truncate with ellipsis plus full text access','Ellipsis के साथ पूरा text भी मिले','minor'],
];
export const UX: UxRule[] = UX_ROWS.map(([category, en, hi, severity], i) => ({ id: `ux-${i + 1}`, category, en, hi, severity, tags: [category.toLowerCase(), severity] }));

// ---- Component patterns: 30 ----
const COMP_ROWS: [string, string][] = [
  ['Primary Button','button'],['Secondary Button','button'],['Icon Button','icon'],['Card','card'],['Pricing Card','pricing'],
  ['Testimonial Card','testimonial'],['FAQ Accordion','faq'],['Modal Dialog','modal'],['Toast Notification','toast'],['Tabs','tabs'],
  ['Breadcrumb','breadcrumb'],['Pagination','pagination'],['Data Table','table'],['Search Bar','search'],['Filter Chips','chips'],
  ['Toggle Switch','toggle'],['Checkbox Group','checkbox'],['Radio Cards','radio'],['Range Slider','slider'],['Progress Bar','progress'],
  ['Avatar Stack','avatars'],['Badge','badge'],['Tooltip','tooltip'],['Dropdown Menu','dropdown'],['Sidebar Nav','sidebar'],
  ['Top Navbar','navbar'],['Footer','footer'],['Hero Section','hero'],['Stats Row','stats'],['Skeleton Loader','skeleton'],
];
export const COMPONENTS: Comp[] = COMP_ROWS.map(([name, kind]) => ({
  id: slug(name), name, kind, tags: [kind, 'component', 'ui'],
  en: `${name} pattern with clear states (default, hover, focus, disabled) and keyboard support.`,
  hi: `${name} pattern साफ़ states (default, hover, focus, disabled) और keyboard support के साथ।`,
  code: `/* ${name} */\n.dg-${kind}{border-radius:14px;padding:12px 18px;background:var(--primary);color:#fff;border:1px solid var(--border)}\n.dg-${kind}:focus-visible{outline:3px solid var(--cta);outline-offset:2px}`,
}));

// ---- Motion presets: 20 ----
const MOTION_ROWS: [string, [number, number, number, number], string][] = [
  ['Ease Out Cubic',[.33,1,.68,1],'200–300ms'],['Ease In Out',[.65,0,.35,1],'250–400ms'],['Spring Bounce',[.34,1.56,.64,1],'350–500ms'],
  ['Gentle Fade',[.25,.1,.25,1],'200ms'],['Snap',[.85,0,.15,1],'180ms'],['Slow Reveal',[.16,1,.3,1],'600–900ms'],
  ['Drawer Slide',[.32,.72,0,1],'300–420ms'],['Modal Pop',[.34,1.3,.64,1],'240ms'],['Hover Lift',[.22,1,.36,1],'160ms'],
  ['Page Transition',[.76,0,.24,1],'450ms'],['Stagger List',[.33,1,.68,1],'40ms stagger'],['Parallax Drift',[.25,.46,.45,.94],'scroll-linked'],
  ['Skeleton Shimmer',[.4,0,.6,1],'1200ms loop'],['Pulse Attention',[.37,0,.63,1],'900ms loop'],['Shake Error',[.36,.07,.19,.97],'420ms'],
  ['Flip Card',[.4,.2,.2,1],'500ms'],['Accordion Expand',[.4,0,.2,1],'280ms'],['Toast Enter',[.21,1.02,.73,1],'320ms'],
  ['Hero Zoom',[.16,1,.3,1],'1200ms'],['Micro Tap',[.5,1.8,.5,1],'140ms'],
];
export const MOTIONS: Motion[] = MOTION_ROWS.map(([name, bezier, duration]) => ({
  id: slug(name), name, bezier, duration, tags: ['motion', 'animation', slug(name)],
  useEn: `Use for ${name.toLowerCase()} moments; keep under ${duration} so UI feels responsive, never blocking input.`,
  useHi: `${name} moments के लिए; ${duration} के अंदर रखो ताकि UI responsive लगे, input कभी block न हो।`,
}));

export const COUNTS = {
  styles: STYLES.length, palettes: PALETTES.length, fonts: FONTS.length, charts: CHARTS.length,
  landings: LANDINGS.length, ux: UX.length, components: COMPONENTS.length, motions: MOTIONS.length,
};
export const TOTAL = Object.values(COUNTS).reduce((a, b) => a + b, 0);
