"""Render 1200x630 link-preview images and designed case covers for usamarehman.dev.
Usage: python3 -I render.py <repo_dir>   (run after `npm run build`, reads dist/ and src/content/work)
Writes public/og/<name>.png and src/assets/work/<case>/00-cover-diagram.png
"""
import base64, glob, html, os, re, sys
import yaml
from playwright.sync_api import sync_playwright

REPO = os.path.abspath(sys.argv[1])
NM = os.path.join(REPO, 'node_modules')

def font(path):
    return 'data:font/woff2;base64,' + base64.b64encode(open(os.path.join(NM, path), 'rb').read()).decode()

FONTS = f"""
@font-face{{font-family:J;src:url({font('@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}}
@font-face{{font-family:M;src:url({font('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:100 800}}
@font-face{{font-family:S;font-style:italic;src:url({font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}) format('woff2')}}
@font-face{{font-family:S;font-style:normal;src:url({font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')}) format('woff2')}}
"""
E = html.escape

def text_of(fragment):
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', fragment)).split())

def page_meta(rel):
    s = open(os.path.join(REPO, 'dist', rel)).read()
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1)
    # keep the hero's two-line split (main line + serif span)
    parts = re.split(r'<span', h1, maxsplit=1)
    main = text_of(parts[0])
    tail = text_of('<span' + parts[1]) if len(parts) > 1 else ''
    desc = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    return main, tail, desc

def first_sentence(t, limit=120):
    s = re.split(r'(?<=\.)\s', t)[0]
    return s if len(s) <= limit else s[:limit].rsplit(' ', 1)[0] + '…'

OG_CSS = FONTS + """
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f4f1ea;color:#171719;font-family:J;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:radial-gradient(rgba(23,23,25,.11) 1px,transparent 1.2px);background-size:24px 24px;-webkit-mask-image:linear-gradient(115deg,transparent 35%,#000 85%)}
.top{position:absolute;left:72px;right:72px;top:56px;display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:14px}
.mark{font-family:S;font-style:italic;font-size:58px;line-height:1;letter-spacing:-.08em}.mark b{color:#e94f13;font-weight:400}
.who{font-size:20px;font-weight:600;letter-spacing:-.01em;line-height:1.15}.who small{display:block;font-family:M;font-size:12px;font-weight:400;color:#706c66;letter-spacing:.06em;text-transform:uppercase;margin-top:4px}
.kicker{font-family:M;font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:#706c66;border:1px solid rgba(23,23,25,.14);border-radius:999px;padding:9px 16px;background:#fbfaf7}
.body{position:absolute;left:72px;right:110px;top:178px}
h1{text-wrap:balance;font-weight:560;letter-spacing:-.05em;line-height:1.02;font-size:var(--fs);max-width:980px}
h1 em{display:block;font-family:S;font-style:italic;font-weight:400;color:#706c66;letter-spacing:-.03em;font-size:.86em;margin-top:.12em}
.sub{text-wrap:pretty;margin-top:28px;display:flex;gap:14px;align-items:baseline;font-size:25px;line-height:1.35;color:#38373a;max-width:900px;letter-spacing:-.01em}
.sub i{flex:none;width:11px;height:11px;background:#e94f13;border-radius:2px;transform:translateY(-3px)}
.foot{position:absolute;left:72px;right:72px;bottom:50px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(23,23,25,.14);padding-top:24px}
.url{font-family:M;font-size:17px;letter-spacing:.04em;color:#38373a}
.cta{background:#e94f13;color:#fff;font-weight:650;font-size:19px;border-radius:999px;padding:13px 24px;letter-spacing:-.01em}
"""

def og_html(kicker, title, tail, sub):
    n = len(title) + len(tail)
    fs = 66 if n <= 70 else 58 if n <= 95 else 52
    sub_html = f'<p class="sub"><i></i><span>{E(sub)}</span></p>' if sub else ''
    tail_html = f'<em>{E(tail)}</em>' if tail else ''
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{OG_CSS}</style></head><body style="--fs:{fs}px">
<div class="grid"></div>
<div class="top"><div class="brand"><span class="mark">u<b>.</b></span><span class="who">Usama Rehman<small>Systems &amp; AI engineer</small></span></div><span class="kicker">{E(kicker)}</span></div>
<div class="body"><h1>{E(title)}{tail_html}</h1>{sub_html}</div>
<div class="foot"><span class="url">usamarehman.dev</span><span class="cta">Start a project →</span></div>
</body></html>"""

COVER_CSS = FONTS + """
*{box-sizing:border-box;margin:0}
body{width:1200px;height:750px;background:#111114;color:#ebe7df;font-family:J;position:relative;overflow:hidden;padding:44px 52px 40px;display:flex;flex-direction:column}
.grid{position:absolute;inset:0;background-image:radial-gradient(rgba(235,231,223,.08) 1px,transparent 1.2px);background-size:22px 22px}
.bar{position:relative;display:flex;justify-content:space-between;font-family:M;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#8c8880}
.bar b{color:#ff5a1f;font-weight:500}
.title{position:relative;margin-top:44px;font-size:50px;text-wrap:balance;font-weight:560;letter-spacing:-.045em;line-height:1.08;max-width:880px}
.title em{font-family:S;font-style:italic;font-weight:400;color:#ff5a1f;letter-spacing:-.02em}
.stats{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:30px}
.stat{border:1px solid rgba(235,231,223,.14);border-radius:10px;padding:22px 24px;background:rgba(255,255,255,.025)}
.stat b{display:block;font-size:72px;font-weight:600;letter-spacing:-.05em;line-height:1}
.stat b.ok{color:#ff5a1f}
.stat span{display:block;margin-top:12px;font-family:M;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8c8880}
.flow{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:30px;margin-top:auto}
.node{position:relative;border:1px solid rgba(235,231,223,.16);border-radius:10px;padding:18px 18px;background:#17171b}
.node small{display:block;font-family:M;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#8c8880;margin-bottom:8px}
.node p{font-size:19px;font-weight:560;letter-spacing:-.02em;line-height:1.2}
.node.hi{border-color:#ff5a1f;background:rgba(255,90,31,.08)}
.node:not(:last-child)::after{content:'→';position:absolute;right:-24px;top:50%;transform:translateY(-50%);color:#ff5a1f;font-family:M;font-size:24px}
.foot{position:relative;margin-top:auto;padding-top:22px;border-top:1px solid rgba(235,231,223,.12);display:flex;justify-content:space-between;font-family:M;font-size:13px;letter-spacing:.06em;color:#8c8880}
.chips{position:relative;display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.chip{font-family:M;font-size:13px;letter-spacing:.04em;color:#d0ccc5;border:1px solid rgba(235,231,223,.16);border-radius:999px;padding:8px 14px}
.chip.a{color:#ff5a1f;border-color:rgba(255,90,31,.5)}
"""

def cover(bar_l, bar_r, title_html, stats, flow, chips, url):
    st = ''.join(f'<div class="stat"><b class="{"ok" if ok else ""}">{E(v)}</b><span>{E(l)}</span></div>' for v, l, ok in stats)
    fl = ''.join(f'<div class="node{" hi" if hi else ""}"><small>{E(k)}</small><p>{E(t)}</p></div>' for k, t, hi in flow)
    ch = ''.join(f'<span class="chip{" a" if a else ""}">{E(c)}</span>' for c, a in chips)
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{COVER_CSS}</style></head><body><div class="grid"></div>
<div class="bar"><span><b>●</b>&nbsp; {E(bar_l)}</span><span>{E(bar_r)}</span></div>
<h2 class="title">{title_html}</h2><div class="flow">{fl}</div><div class="stats">{st}</div><div class="chips">{ch}</div><div class="foot"><span>{E(url)}</span><span>Diagram · Figures from the project</span></div></body></html>"""

# Every figure below is word for word from the case pages and the brain page "case-studies".
COVERS = {
    'capitol': cover('Capitol Improvements · CRM migration', 'Roofing & exteriors · Maryland, US',
        'Off LEAP, onto a CRM <em>built for the trade</em>',
        [('2,479', 'Contacts moved', False), ('2,704', 'Jobs moved', False), ('0', 'Errors', True)],
        [('Source', 'LEAP', False), ('Sync', 'New records every 15 minutes', False), ('Target', 'Their own custom CRM', True)],
        [('Flask', False), ('React', False), ('PostgreSQL', False), ('Trade estimating', True), ('In-home sales deck', True), ('E-signature', True)],
        'usamarehman.dev/work/capitol-improvements'),
    'lunomotion': cover('LunoMotion · Deal-sourcing platform', 'M&A · Automation agency',
        'An acquisition mandate in, <em>scored companies out</em>',
        [('21,697', 'Companies held', False), ('65', 'Engagements', False), ('9', 'Statements of work', True)],
        [('Input', 'Acquisition mandate', False), ('Claude', 'Writes the searches', False), ('Sources', '4 data vendors', False), ('Output', 'Deduplicated and scored 1–10', True)],
        [('Claude', True), ('M&A deal sourcing', False), ('Deduplication', False), ('Scoring 1–10', False)],
        'usamarehman.dev/work/lunomotion'),
}

def main():
    pages = {'home': 'index.html', 'work': 'work.html', 'services': 'services.html'}
    for f in glob.glob(os.path.join(REPO, 'dist/services/*.html')):
        pages['services-' + os.path.basename(f)[:-5]] = 'services/' + os.path.basename(f)
    for f in glob.glob(os.path.join(REPO, 'dist/work/*.html')):
        pages['work-' + os.path.basename(f)[:-5]] = 'work/' + os.path.basename(f)
    if os.path.exists(os.path.join(REPO, 'dist/blog.html')):
        pages['blog'] = 'blog.html'
    for f in glob.glob(os.path.join(REPO, 'dist/blog/*.html')):
        pages['blog-' + os.path.basename(f)[:-5]] = 'blog/' + os.path.basename(f)
    cards = {}
    for name, rel in sorted(pages.items()):
        main_t, tail, desc = page_meta(rel)
        if name.startswith('work-'):
            fm = yaml.safe_load(open(os.path.join(REPO, 'src/content/work', name[5:] + '.md')).read().split('---')[1])
            cards[name] = (f"Case study · {fm.get('type', 'Project')}", main_t, '', fm.get('headlineMetric', ''))
        elif name.startswith('services-'):
            cards[name] = ('Service', main_t, '', first_sentence(desc))
        elif name.startswith('blog-'):
            cards[name] = ('Notes · from production', main_t, '', first_sentence(desc))
        elif name == 'home':
            cards[name] = ('AI workflows · AI agents · Custom CRMs', main_t, tail, "A chat-based agent for your team's edits. Clients in the US, Australia and Europe.")
        else:
            cards[name] = ({'work': 'Work', 'blog': 'Notes'}.get(name, 'Services'), main_t, tail, first_sentence(desc))
    out = os.path.join(REPO, 'public/og'); os.makedirs(out, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        for name, (k, t, tail, sub) in cards.items():
            pg.set_content(og_html(k, t, tail, sub)); pg.wait_for_timeout(150)
            pg.screenshot(path=os.path.join(out, name + '.png'))
            print('og', name, '|', k, '|', t, '|', tail, '|', sub)
        pc = b.new_page(viewport={'width': 1200, 'height': 750}, device_scale_factor=2)
        for case, doc in COVERS.items():
            d = os.path.join(REPO, 'src/assets/work', case); os.makedirs(d, exist_ok=True)
            pc.set_content(doc); pc.wait_for_timeout(150)
            pc.screenshot(path=os.path.join(d, '00-cover-diagram.png')); print('cover', case)
        b.close()

main()
