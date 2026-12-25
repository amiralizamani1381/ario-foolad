# ساخت صفحه‌های سایت در پوشه‌ی public (دسکتاپ و موبایل)
# اجرا:  python3 src/build.py
import json, os, random, re, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)

# همه‌ی رنگ‌ها فقط از اینجا عوض می‌شوند
THEME = {'primary': '#D2401A', 'primary-hover': '#EB5326', 'on-primary': '#FFFFFF', 'bg': '#08090B',
         'surface': '#111317', 'text': '#F4F2EE', 'muted': '#BCC1C9', 'line': 'rgba(255,255,255,0.13)'}
IMG = '../public/images/'
# نشانی هر فایل ثابت
u = {f[:-5]: '/images/' + f for f in os.listdir(IMG) if f.endswith('.webp')}
u.update({'peyda-%d' % w: '/fonts/peyda-%d.woff2' % w for w in (300, 400, 500, 600, 700, 800)})
LINKS = json.load(open('links.json'))

# ---------- لوگو: دو غلتک و سه ورق ----------
svg = open(IMG + 'ario-foolad-logo.svg').read()
VB = re.search(r'viewBox="([^"]+)"', svg)[1]
LOOPS = re.findall(r'M[^M]+?Z', re.search(r' d="([^"]+)"', svg)[1])
FULL = ''.join(LOOPS)
STRIPS = ''.join(LOOPS[3:6])
ROLLERS = [(500, 161, 1), (500, 582.5, -1)]


def logo(w, mode='', cls=''):
    """mode: '' ثابت، 'load' لودینگ، 'hero' انیمیشن بعد از ورود"""
    head = f'<svg class="logo {cls}" viewBox="-12 -12 1024 768" width="{w}" aria-hidden="true" style="display:block;flex:none;overflow:visible">'
    if not mode:
        return head + f'<path style="fill:var(--primary)" fill-rule="evenodd" d="{FULL}"/></svg>'
    cid = 'clip-' + mode
    out = head + (f'<defs><clipPath id="{cid}-s"><rect class="{mode}-wipe" x="-12" y="150" width="1024" height="450"/></clipPath>'
                  f'<clipPath id="{cid}-a"><path d="{FULL}"/></clipPath>'
                  f'<linearGradient id="{cid}-g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/>'
                  f'<stop offset="0.5" stop-color="#FFE3B0" stop-opacity="0.85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>')
    out += f'<g clip-path="url(#{cid}-s)"><path class="{mode}-strips" style="fill:var(--primary)" d="{STRIPS}"/></g>'
    for i, (cx, cy, d) in enumerate(ROLLERS):
        o = f'transform-origin:{cx}px {cy}px'
        out += f'<g class="{mode}-roller" style="{o}">'
        out += f'<circle cx="{cx}" cy="{cy}" r="124" fill="none" stroke-width="74" style="stroke:var(--primary)"/>'
        out += f'<circle cx="{cx}" cy="{cy}" r="36" style="fill:var(--primary)"/>'
        if mode == 'load':  # شیارهای غلتک تا چرخش دیده شود
            out += f'<circle class="notch {"cw" if d > 0 else "ccw"}" cx="{cx}" cy="{cy}" r="124" fill="none" stroke-width="76" stroke-dasharray="16 113.9" style="stroke:var(--bg);{o}"/>'
        else:  # برق آرام دور غلتک
            out += f'<circle class="glint {"cw" if d > 0 else "ccw"}" cx="{cx}" cy="{cy}" r="124" fill="none" stroke="#FFD9A0" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round" stroke-dasharray="120 660" style="{o}"/>'
        out += '</g>'
    if mode == 'hero':
        out += f'<g clip-path="url(#{cid}-a)"><rect class="sweep" x="-420" y="-20" width="300" height="790" fill="url(#{cid}-g)"/></g>'
    return out + '</svg>'


def loader(m):
    W, H = (390, 844) if m else (1440, 900)
    cx, cy = W / 2, H / 2 - 20
    ends = [(-20, .10), (-20, .42), (-20, .86), (.22, 1.04), (.8, -.04), (1.02, .14), (1.02, .6), (.72, 1.04)]
    paths = ''
    for i, (x, y) in enumerate(ends):
        x = x * W if -1.5 < x < 1.5 else x
        y = y * H
        mx, my = (x + cx) / 2, (y + cy) / 2
        k = .28 if i % 2 else -.28
        d = f'M{x:.0f} {y:.0f}C{mx - (y - cy) * k:.0f} {my + (x - cx) * k:.0f} {mx + (y - cy) * k * .6:.0f} {my - (x - cx) * k * .6:.0f} {cx:.0f} {cy:.0f}'
        paths += f'<path d="{d}" stroke="#2A0F07" stroke-width="12"/>'
        for width, color, op in ((16, '#FF5A14', .16), (6, '#FF6A1F', .9), (2, '#FFD27A', 1)):
            paths += f'<path class="flow" d="{d}" pathLength="1000" stroke="{color}" stroke-opacity="{op}" stroke-width="{width}" style="animation-delay:{i * .07:.2f}s"/>'
    size = 190 if m else 300
    return (f'<div class="loader" aria-hidden="true"><div class="stage"><svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" style="position:absolute;inset:0;width:100%;height:100%">{paths}</svg>'
            f'<div class="heat"></div><div class="load-mark">{logo(size, "load")}<div class="load-name">آریو فولاد خاورمیانه</div></div></div></div>')


# ---------- استایل‌ها ----------
CSS = '''
body{margin:0}
a{color:inherit;text-decoration:none}
a:focus-visible{outline:2px solid var(--primary);outline-offset:3px}
html{scroll-behavior:smooth}
.nav a{position:relative;padding:10px 0;transition:color .25s}
.nav a:after{content:"";position:absolute;right:0;left:0;bottom:0;height:2px;background:var(--primary);transform:scaleX(0);transition:transform .3s}
.nav a:hover{color:var(--text)}.nav a:hover:after,.nav a.on:after{transform:scaleX(1)}
.pill{transition:border-color .25s,background-color .25s,transform .25s}
.pill:hover{border-color:var(--primary)!important;background-color:rgba(210,64,26,.16);transform:translateY(-2px)}
.btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 28px;border-radius:999px;font-weight:700;font-size:16px;white-space:nowrap;box-sizing:border-box;transition:transform .25s,box-shadow .25s,background-color .25s,border-color .25s}
.btn svg{transition:transform .25s}
.btn:hover{transform:translateY(-3px)}.btn:hover svg{transform:translateX(-5px)}
.primary{background:var(--primary);border:1px solid var(--primary);color:var(--on-primary)}
.primary:after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transition:left .55s}
.primary:hover{background:var(--primary-hover);box-shadow:0 12px 34px -8px var(--primary);color:var(--on-primary)}
.primary:hover:after{left:120%}
.ghost{border:1px solid rgba(255,255,255,.34);color:var(--text)}
.ghost:hover{background:var(--text);border-color:var(--text);color:#111}
.ring{position:relative;display:block;padding:3px;border-radius:22px;overflow:hidden;background:var(--line);isolation:isolate}
.ring:before{content:"";position:absolute;top:50%;left:50%;width:220%;aspect-ratio:1;background:conic-gradient(transparent 0 55%,var(--primary) 80%,#FFC27A 88%,var(--primary) 92%,transparent 93%);translate:-50% -50%;opacity:0;z-index:-1;transition:opacity .25s;animation:turn 2.2s linear infinite}
.ring:hover:before,.ring:focus-visible:before{opacity:1}
.ring>.in{display:block;position:relative;border-radius:20px;overflow:hidden;background:var(--surface);height:100%}
.ring img{transition:filter .35s,transform .6s}
a.ring:hover img,a.ring:focus-visible img{filter:brightness(.62);transform:scale(1.05)}
.pname{transition:color .25s}a.ring:hover .pname,a.ring:focus-visible .pname{color:var(--primary-hover)}
.ring-btn{border-radius:999px;display:inline-block}.ring-btn:before{width:130%;animation-duration:1.8s}
.ring-btn>.in{border-radius:999px;background:var(--surface);display:flex;align-items:center;gap:10px;height:48px;padding:0 24px;font-weight:700;font-size:15px;white-space:nowrap;transition:background-color .25s}
.ring-btn:hover>.in{background:#24130E}
.ring-btn:not(:hover){background:rgba(210,64,26,.75)}
.news .cover{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;padding:18px;text-align:center;background:rgba(8,9,11,.5);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);transition:opacity .45s,visibility .45s}
.news:hover .cover,.news:focus-visible .cover{opacity:0;visibility:hidden}
.news:hover .ring:before,.news:focus-visible .ring:before{opacity:1}.news:hover img{transform:scale(1.05)}
.news p{transition:color .25s}.news:hover p{color:var(--text)}
.foot a{transition:color .25s}.foot a:hover{color:var(--primary-hover)}
.map{aspect-ratio:1214/1200;flex:none}
.trade{transition:border-color .35s,box-shadow .35s;background:radial-gradient(70% 120% at 82% 50%,rgba(210,64,26,.1),transparent 70%),#0A0B0D}
.trade:hover{border-color:rgba(210,64,26,.65)!important;box-shadow:0 18px 50px -24px var(--primary)}
.dots{stroke:#D7DAE0;stroke-opacity:.2;transition:stroke .4s,stroke-opacity .4s}
.trade:hover .dots{stroke:#FF8A4C;stroke-opacity:.7}
.hov{opacity:0;transition:opacity .35s}.trade:hover .hov{opacity:1}
.gear{transform-box:fill-box;transform-origin:center;animation:turn 3s linear infinite}
.comet{stroke-dasharray:14 120;animation:comet 2.8s linear infinite}
.ping{transform-box:fill-box;transform-origin:center;animation:ping 1.8s ease-out infinite}
@keyframes comet{from{stroke-dashoffset:14}to{stroke-dashoffset:-120}}
@keyframes ping{from{scale:.5;opacity:1}to{scale:2.4;opacity:0}}
@media (hover:none){.hov{opacity:1}}
.loader{position:absolute;inset:0;z-index:100;background:#030304;overflow:clip;opacity:0;visibility:hidden;animation:leave 3s ease-in forwards}
.stage{position:sticky;top:0;height:100vh;max-height:1100px;overflow:hidden}
.load-mark{position:absolute;left:0;right:0;top:calc(50% - 20px);transform:translateY(-38%);display:flex;flex-direction:column;align-items:center;gap:30px;animation:dive 3s cubic-bezier(.7,0,.9,.4) forwards}
.load-name{font-weight:800;font-size:22px;animation:rise .6s 1.5s both}
.heat{position:absolute;left:50%;top:calc(50% - 20px);width:760px;height:760px;margin:-380px;border-radius:50%;background:radial-gradient(closest-side,rgba(3,3,4,1) 34%,rgba(210,64,26,.28) 55%,transparent);animation:breathe 1.2s ease-in-out infinite alternate}
.flow{stroke-dasharray:150 180;stroke-dashoffset:1000;animation:flow 1.4s linear infinite,appear .5s both}
.load-roller{animation:pop .55s cubic-bezier(.2,1.5,.4,1) both}
.notch{animation:turn .9s linear infinite,gone .4s 2s forwards}
.notch.ccw{animation-direction:reverse,normal}
.load-wipe{transform-origin:500px 371px;animation:wipe 1.1s .6s cubic-bezier(.6,0,.3,1) both}
.load-strips{animation:cool 1.5s .6s both}
.hero-roller{animation:pop .7s 2.55s cubic-bezier(.2,1.6,.4,1) both}
.hero-wipe{transform-origin:500px 371px;animation:wipe 1s 2.75s cubic-bezier(.6,0,.2,1) both}
.hero-strips{animation:cool 1.8s 2.75s both}
.noload .hero-roller{animation-delay:0s}.noload .hero-wipe,.noload .hero-strips{animation-delay:.3s}
.glint{animation:turn 3.2s linear infinite}.glint.ccw{animation-direction:reverse}
.sweep{animation:sweep 4.5s 4.2s ease-in-out infinite}
.herologo{filter:drop-shadow(0 0 22px rgba(210,64,26,.4));animation:float 5s 4s ease-in-out infinite}
.mbox{position:absolute;opacity:0;width:1px;height:1px}
.mbtn{cursor:pointer}.mbox:focus-visible+.mbtn{outline:2px solid var(--primary);outline-offset:3px}
.mbtn svg{transition:transform .5s ease-in-out}
.mbtn path{transition:stroke-dasharray .5s ease-in-out,stroke-dashoffset .5s ease-in-out}
.mbtn .curl{stroke-dasharray:12 63}
.mbox:checked+.mbtn svg{transform:rotate(-45deg)}
.mbox:checked+.mbtn .curl{stroke-dasharray:20 300;stroke-dashoffset:-32.42px}
.mnav{position:absolute;top:62px;right:16px;width:216px;display:flex;flex-direction:column;gap:2px;padding:10px;border:1px solid rgba(210,64,26,.4);border-radius:22px 8px 22px 22px;background:radial-gradient(120% 70% at 100% 0,rgba(210,64,26,.34),transparent 62%),#0E0F12;box-shadow:0 22px 50px rgba(0,0,0,.6),0 0 34px -12px var(--primary);visibility:hidden;clip-path:circle(0 at calc(100% - 22px) -30px);transition:clip-path .45s cubic-bezier(.6,0,.2,1),visibility .45s}
.mbox:checked~.mnav{visibility:visible;clip-path:circle(150% at calc(100% - 22px) -30px)}
.mnav>a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:600}
.mnav>a:before{content:"";width:6px;height:6px;border-radius:50%;border:1.5px solid var(--primary);box-sizing:border-box;transition:width .25s,background-color .25s}
.mnav>a.on{background:rgba(210,64,26,.18)}.mnav>a.on:before{width:16px;border-radius:4px;background:var(--primary)}
.mnav>a:active{background:rgba(210,64,26,.26)}
.mbox:checked~.mnav>*{animation:mitem .45s cubic-bezier(.2,.8,.3,1) both}
.mbox:checked~.mnav>:nth-child(1){animation-delay:.1s}.mbox:checked~.mnav>:nth-child(2){animation-delay:.14s}.mbox:checked~.mnav>:nth-child(3){animation-delay:.18s}.mbox:checked~.mnav>:nth-child(4){animation-delay:.22s}.mbox:checked~.mnav>:nth-child(5){animation-delay:.26s}.mbox:checked~.mnav>:nth-child(6){animation-delay:.3s}.mbox:checked~.mnav>:nth-child(7){animation-delay:.34s}.mbox:checked~.mnav>:nth-child(8){animation-delay:.38s}
@keyframes mitem{from{opacity:0;translate:22px 0}}
.body h2{margin:34px 0 8px;font-size:1.3em;font-weight:800}.body h2:before{content:"";display:inline-block;width:18px;height:3px;border-radius:3px;background:var(--primary);vertical-align:middle;margin-left:10px}
.body p{margin:0;color:var(--muted);line-height:2.4}
.crumb a:hover{color:var(--primary-hover)}
.more{transition:border-color .25s,background-color .25s}a.more:hover,a.more:active{border-color:var(--primary)!important;background:rgba(210,64,26,.1)}
.has-drop{position:relative}.has-drop>a{display:block}.drop{position:absolute;top:100%;right:-14px;display:flex;flex-direction:column;min-width:170px;padding:8px;border:1px solid var(--line);border-radius:16px;background:#0E0F12;box-shadow:0 18px 40px rgba(0,0,0,.55);opacity:0;visibility:hidden;translate:0 8px;transition:opacity .25s,translate .25s,visibility .25s}
.has-drop:hover .drop,.has-drop:focus-within .drop{opacity:1;visibility:visible;translate:0 0}
.drop a{padding:8px 12px;border-radius:10px;font-size:14px;white-space:nowrap;color:var(--muted)}.drop a:after{display:none}.drop a:hover{background:rgba(210,64,26,.18);color:var(--text)}
.form input:focus,.form textarea:focus{outline:2px solid var(--primary);outline-offset:1px}
button.pill,button.plain{font:inherit;color:inherit;cursor:pointer;background:transparent}button.plain{border:0}
.en span{display:block;line-height:1;translate:0 2px}.ltr{direction:ltr}
.dockrail{position:sticky;top:106px;height:74px;margin-top:-74px;z-index:30;pointer-events:none}
.dock{display:flex;gap:10px}.dockrail .dock{position:absolute;left:28px;top:0;pointer-events:auto}
.dock>*{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border:1px solid var(--line);border-radius:999px;background:rgba(8,9,11,.88);padding:0}
.dockrail .dock:before{content:"";position:absolute;inset:-6px -9px;z-index:-1;border-radius:999px;background:rgba(8,9,11,.94);border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.55);opacity:0;transition:opacity .25s}.dockrail.stuck .dock:before{opacity:1}
.fabrail{position:sticky;bottom:4px;height:0;z-index:35}.dock.fab{position:absolute;left:12px;bottom:10px;flex-direction:column;gap:8px}.fab>*{width:42px;height:42px;border-color:rgba(210,64,26,.55);backdrop-filter:blur(8px);box-shadow:0 8px 20px rgba(0,0,0,.45)}
.skip{position:absolute;right:12px;top:-60px;z-index:200;padding:8px 14px;border-radius:10px;background:var(--primary);color:var(--on-primary)}.skip:focus{top:10px}
img{color:transparent;font-size:0}
.btn.sm{height:40px;padding:0 16px;font-size:13px;gap:8px}
.xtra{display:none!important}
#foreign{display:none}#foreign:target{display:block}#foreign:target~#domestic{display:none}
#foreign,#domestic{scroll-margin-top:96px}
.dotsnav{display:flex;justify-content:center;gap:6px;margin-top:16px}
.dotsnav i{width:6px;height:6px;border-radius:999px;background:rgba(255,255,255,.25);transition:width .3s,background-color .3s}
.dotsnav i.on{width:18px;background:var(--primary)}
.slider{display:flex;overscroll-behavior-x:contain;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}
.slider::-webkit-scrollbar{display:none}
.slider>a{flex:0 0 78%;scroll-snap-align:start}
.clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.prods a{-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.prods a:active{animation:shake .45s ease-in-out}
.prods a:active:before{opacity:1}
.prods a:active img{filter:brightness(.55);transform:scale(1.06)}
.prods a:active .pname{color:var(--primary-hover)}
.feats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:8px;width:100%;max-width:264px;margin:0 auto}
.feats>div{aspect-ratio:1;box-sizing:border-box}
.feats>div{animation:up .6s 3s cubic-bezier(.2,.8,.3,1) both}
.feats>div:nth-child(2){animation-delay:3.15s}.feats>div:nth-child(3){animation-delay:3.3s}.feats>div:nth-child(4){animation-delay:3.45s}
.js .feats>div{opacity:0;animation:none}
.js .feats.in>div{animation:up .6s cubic-bezier(.2,.8,.3,1) both}
.js .feats.in>div:nth-child(2){animation-delay:.18s}.js .feats.in>div:nth-child(3){animation-delay:.36s}.js .feats.in>div:nth-child(4){animation-delay:.54s}
.fpill{display:flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--line);border-radius:999px;font-size:12px;font-weight:600;transition:border-color .25s,background-color .25s}
.fpill:active{border-color:var(--primary);background:rgba(210,64,26,.18)}
@keyframes up{from{opacity:0;translate:0 34px}to{opacity:1;translate:0 0}}
@keyframes shake{0%,100%{rotate:0deg;scale:1}20%{rotate:-2deg;scale:.97}40%{rotate:1.8deg;scale:.97}60%{rotate:-1.2deg;scale:.98}80%{rotate:.6deg}}
@keyframes turn{from{rotate:0deg}to{rotate:360deg}}
@keyframes leave{0%,82%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}
@keyframes dive{0%,78%{scale:1}100%{scale:5}}
@keyframes rise{from{opacity:0;translate:0 14px}}
@keyframes breathe{from{scale:.85;opacity:.6}to{scale:1.1;opacity:1}}
@keyframes flow{to{stroke-dashoffset:10}}
@keyframes appear{from{opacity:0}}
@keyframes pop{from{opacity:0;scale:0}}
@keyframes gone{to{opacity:0}}
@keyframes wipe{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes cool{0%{fill:#FFF0C4}45%{fill:#FFA53C}100%{fill:var(--primary)}}
@keyframes sweep{0%{transform:translateX(0) skewX(-14deg)}35%,100%{transform:translateX(1900px) skewX(-14deg)}}
@keyframes float{50%{translate:0 -7px}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}.loader{display:none}}
'''


def ic(p, s=20, c='currentColor', w=1.6):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color:{c};flex:none" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'


PHONE = '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'
GLOBE = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
MENU = '<path d="M4 8h16M4 16h16"/>'
ARROW = '<path d="M19 12H5M11 6l-6 6 6 6"/>'
SEND = '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z M9 13l8-6"/>'
CHECK = '<path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.3-3.7A8 8 0 1 1 20 11.5z M9 11.5l2 2 4-4"/>'
WHATSAPP = '<path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.4 19z"/><path d="M9 8.5c-.5 1 0 2.6 1.8 4.4s3.400 2.3 4.4 1.8l.6-1.1-2-1-.9.9c-.9-.3-2.100-1.5-2.4-2.4l.9-.9-1-2z"/>'
PIN = '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'
MAIL = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
FEATURES = [('قیمت رقابتی', 'قیمت گذاری منصفانه و رقابتی در بازار', '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>'),
            ('تحویل سریع', 'ارسال سریع و مطمئن به سراسر کشور', '<path d="M14 16V6H3v10h2M14 9h4l3 4v3h-2M9 16h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
            ('مشاوره تخصصی', 'پشتیبانی و مشاوره تخصصی در تمامی مراحل خرید', PHONE),
            ('کیفیت تضمینی', 'ارائه محصولات با کیفیت و مطابق استاندارد های ملی و بین المللی', '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>')]
PRODUCTS = [('آهن اسفنجی', 'ario-sponge-iron', 'توده‌ی آهن اسفنجی کنار کوره'), ('شمش فولادی', 'ario-billet', 'شمش‌های فولادی با لبه‌ی گداخته'),
            ('میلگرد', 'ario-rebar', 'دسته‌ی میلگرد آجدار فولادی'), ('پروفیل', 'ario-profile', 'پروفیل‌های قوطی فولادی روی هم چیده‌شده')]
MONTHS = 'فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split()
FA = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')
ALL = sorted(json.load(open('news.json')), key=lambda a: a['date'], reverse=True)
NEWS = ALL[:3]  # سه مقاله‌ی صفحه‌ی اصلی


def fa_date(d):
    y, m, day = d
    return f'{day} {MONTHS[m - 1]} {y}'.translate(FA)


NAV = ['صفحه اصلی', 'اخبار و مقالات', 'محصولات', 'بازرگانی', 'درباره ی ما', 'ارتباط با ما']

# ---------- نقشه‌های برداری ایران (شکل مرز از نقشه‌ی خود شرکت گرفته شده) ----------
IRAN = json.load(open('iran.json'))
HUB = (476, 429)  # تهران
CITIES = [(192, 273), (291, 457), (366, 562), (748, 350), (934, 425), (604, 663),
          (334, 678), (505, 787), (725, 811), (687, 907), (895, 736), (1020, 1060)]
ABROAD = [(520, 45), (900, 70), (1215, 300), (1215, 860), (990, 1180), (620, 1195), (300, 1140), (70, 860), (45, 420), (90, 90)]


def arc(a, b, lift):
    (x1, y1), (x2, y2) = a, b
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    k = lift if x2 > x1 else -lift
    return f'M{x1} {y1}Q{mx + (y2 - y1) * k:.0f} {my - (x2 - x1) * k:.0f} {x2} {y2}'


def mapart(domestic, label):
    g = 'glow-d' if domestic else 'glow-x'
    out = f'<svg viewBox="20 20 1214 1200" role="img" aria-label="{label}" fill="none" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:100%;height:100%;overflow:visible">'
    out += f'<defs><radialGradient id="{g}" gradientUnits="userSpaceOnUse" cx="{HUB[0]}" cy="{HUB[1]}" r="720"><stop offset="0" style="stop-color:var(--primary)" stop-opacity="0.42"/><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0.04"/></radialGradient></defs>'
    out += f'<path d="{IRAN["outline"]}" stroke-width="30" style="stroke:var(--primary)" stroke-opacity="0.14"/>'
    out += f'<path d="{IRAN["outline"]}" fill="url(#{g})" stroke-width="7" style="stroke:var(--primary-hover)"/>'
    out += f'<path class="dots" d="{IRAN["dots"]}" stroke-width="10"/>'
    targets = CITIES if domestic else ABROAD
    for i, t in enumerate(targets):
        d = arc(HUB, t, .2 if domestic else .26)
        out += f'<path d="{d}" stroke-width="4" style="stroke:var(--primary-hover)" stroke-opacity="0.5"/>'
        out += f'<path class="comet" d="{d}" pathLength="100" stroke="#FFD9A0" stroke-width="12" style="animation-delay:{(i % 6) * .45:.2f}s"/>'
    for i, (x, y) in enumerate(targets):
        out += f'<circle cx="{x}" cy="{y}" r="14" fill="#FFE3A8"/>'
        if domestic:  # حلقه‌ی غلتکی دور شهرها، مثل غلتک لوگو
            out += f'<g class="hov"><circle class="gear" cx="{x}" cy="{y}" r="36" stroke-width="10" stroke="#FFC27A" stroke-dasharray="40 16.5" style="animation-direction:{"reverse" if i % 2 else "normal"}"/></g>'
        else:  # موج در مقصدها
            out += f'<g class="hov"><circle class="ping" cx="{x}" cy="{y}" r="30" stroke-width="7" stroke="#FFC27A" style="animation-delay:{(i % 5) * .3:.1f}s"/></g>'
    hx, hy = HUB
    out += f'<circle class="gear" cx="{hx}" cy="{hy}" r="54" stroke-width="12" style="stroke:var(--primary-hover)" stroke-dasharray="62 22.8"/><circle cx="{hx}" cy="{hy}" r="22" fill="#FFF3D6"/>'
    return out + '</svg>'


FONTS = ''.join(f"@font-face{{font-family:Peyda;font-weight:{w};font-display:swap;src:url({u['peyda-%d' % w]}) format('woff2')}}\n" for w in (300, 400, 500, 600, 700, 800))
VARS = ''.join(f'--{k}:{v};' for k, v in THEME.items())


def page(body, head, screen):
    css = FONTS + ':root{' + VARS + f'--screen:{screen}px}}' + CSS
    return f'''<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{head}
<style>
{css}
</style>
</head>
<body>
<div style="position:relative;font-family:Peyda,system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.7">
{body}
</div>
</body>
</html>
'''


def img(name, alt, style='', eager=False):
    d = open(IMG + name + '.webp', 'rb').read(30)
    if d[12:16] == b'VP8X':
        w, h = int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1
    elif d[12:16] == b'VP8L':
        b = int.from_bytes(d[21:25], 'little'); w, h = (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1
    else:
        w, h = int.from_bytes(d[26:28], 'little') & 0x3FFF, int.from_bytes(d[28:30], 'little') & 0x3FFF
    extra = ' fetchpriority="high"' if eager else ''
    return f'<img src="{u[name]}" alt="{alt}" width="{w}" height="{h}" loading="{"eager" if eager else "lazy"}" decoding="{"sync" if eager else "async"}"{extra} style="display:block;height:auto;{style}">'


def ext(key, cls, label, inner, style=''):
    """لینک خارجی؛ تا وقتی آدرس در links.json نیامده جایی نمی‌رود"""
    url = LINKS.get(key)
    attrs = f'class="{cls}" aria-label="{label}" style="{style}"'
    if url:
        return f'<a href="{url}" target="_blank" rel="noopener" {attrs}>{inner}</a>'
    return f'<button type="button" {attrs}>{inner}</button>'


def dock(cls):
    """راست تلگرام، وسط واتساپ، چپ کانال بله"""
    return f'<div class="dock {cls}">' + ''.join(ext(k, 'pill', l, ic(p, 21)) for k, l, p in (('telegram', 'تلگرام', SEND), ('whatsapp', 'واتساپ', WHATSAPP), ('bale', 'کانال بله', CHECK))) + '</div>'


def btn(t, kind, href='#products'):
    return f'<a href="{href}" class="btn {kind}">{t}{ic(ARROW, 18)}</a>'


def ring_btn(t, label='', href='#top'):
    return f'<a href="{href}" class="ring ring-btn"{label}><span class="in">{t}{ic(ARROW, 18)}</span></a>'


def news_card(a, m, i, small=False):
    t = a['title']
    size = '-mobile' if m else '-desktop'
    ratio = '1/1' if small else ('4/3')
    return (f'<a href="@article{i}" class="news" style="display:flex;flex-direction:column;gap:12px"><span class="ring"><span class="in">{img(a["image"] + size, "تصویر مقاله: " + t, "width:100%;aspect-ratio:" + ratio + ";object-fit:cover")}'
            f'<span class="cover"><span style="font-size:{13 if small else (18 if m else 21)}px;font-weight:800;line-height:1.8">{t}</span><span style="font-size:{11 if small else 13}px;border-top:2px solid var(--primary);padding-top:5px">{fa_date(a["date"])}</span></span></span></span>'
            f'<p class="clamp" style="margin:0;font-size:{12 if small else (13 if m else 15)}px;color:var(--muted);line-height:2">{a["excerpt"]}</p></a>')


def crumbs(*items):
    out = '<a href="@home">صفحه اصلی</a>'
    for t, h in items:
        out += '<span style="color:var(--primary)">/</span>' + (f'<a href="{h}">{t}</a>' if h else f'<span style="color:var(--text)">{t}</span>')
    return f'<nav class="crumb" aria-label="مسیر صفحه" style="display:flex;flex-wrap:wrap;gap:5px;font-size:10.5px;color:var(--muted)">{out}</nav>'


def more_button(target, label='مقالات بیشتر'):
    """فقط وقتی مقاله‌ی بیشتری هست ساخته می‌شود؛ همین‌جا زیرش باز می‌کند"""
    if len(ALL) <= 3:
        return ''
    return f'<div style="display:flex;justify-content:center;margin-top:22px"><button type="button" class="btn ghost sm" data-more="{target}">{label}</button></div>'


def news_page(m):
    """همه‌ی اخبار و مقالات، جدیدترین اول"""
    px = 16 if m else 72
    head = (f'<div style="padding:{18 if m else 56}px {px}px {18 if m else 44}px;background:radial-gradient(50% 120% at 85% 0,rgba(210,64,26,.2),transparent);border-bottom:1px solid var(--line)">{crumbs(("اخبار و مقالات", ""))}'
            f'<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:{8 if m else 14}px"><h1 style="margin:0;font-size:{22 if m else 46}px;font-weight:800">اخبار و مقالات</h1><span style="display:{"none" if m else "inline"};font-size:14px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:2px 14px;white-space:nowrap">جدیدترین</span></div></div>')
    if m:
        a = NEWS[0]
        lead = (f'<a href="@article0" class="more" style="display:block;border:1px solid var(--line);border-radius:20px;overflow:hidden;background:var(--surface)">'
                f'<span style="display:block;position:relative">{img(a["image"] + "-mobile", "تصویر مقاله: " + a["title"], "display:block;width:100%;aspect-ratio:16/10;object-fit:cover", True)}<span style="position:absolute;top:12px;right:12px;padding:1px 12px;border-radius:999px;background:var(--primary);color:var(--on-primary);font-size:11px;font-weight:700">تازه‌ترین</span></span>'
                f'<span style="display:flex;flex-direction:column;gap:8px;padding:14px 16px 16px"><span style="font-size:12px;color:var(--muted)">{fa_date(a["date"])}</span><span style="font-size:18px;font-weight:800;line-height:1.8">{a["title"]}</span><span class="clamp" style="font-size:12.5px;color:var(--muted);line-height:2">{a["excerpt"]}</span>'
                f'<span style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--primary-hover)">خواندن مقاله{ic(ARROW, 16)}</span></span></a>')
        rows = ''.join(f'<a href="@article{i}" class="more{" xtra" if i > 2 else ""}" style="display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)">{img(a["image"] + "-mobile", "تصویر مقاله: " + a["title"], "width:92px;height:92px;object-fit:cover;border-radius:14px;flex:none")}<span style="display:flex;flex-direction:column;gap:6px;min-width:0;flex:1"><span style="font-size:14px;font-weight:800;line-height:1.8">{a["title"]}</span><span style="font-size:11px;color:var(--muted)">{fa_date(a["date"])}</span></span><span style="color:var(--primary-hover);display:flex">{ic(ARROW, 18)}</span></a>' for i, a in enumerate(ALL[1:], 1))
        grid = f'<div style="padding:18px {px}px 32px">{lead}<h2 style="margin:26px 0 4px;font-size:15px;font-weight:800">مقالات پیشین</h2><div id="older">{rows}</div>{more_button("#older")}</div>'
    else:
        grid = f'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px" id="older">' + ''.join(news_card(a, m, i).replace('class="news"', 'class="news' + (' xtra' if i > 2 else '') + '"') for i, a in enumerate(ALL)) + '</div>'
        grid = f'<div style="padding:56px {px}px 104px">{grid}{more_button("#older")}</div>'
    return f'<main id="content">{head}{grid}</main>'


def article_page(m, i):
    """خواندن یک مقاله؛ کنارش مقاله‌های دیگر"""
    a = ALL[i]
    px = 16 if m else 72
    body = ''.join(f'<h2>{h}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) for h, ps in a['body'])
    note = '<p style="margin:28px 0 0;font-size:12px;color:var(--muted);border:1px dashed var(--line);border-radius:12px;padding:8px 14px">متن این مقاله نمونه است؛ متن اصلی از پنل ادمین وارد می‌شود.</p>'
    rest = [x for x in enumerate(ALL) if x[0] != i]
    others = ''.join(f'<a class="more{" xtra" if n > 2 else ""}" href="@article{k}" style="display:flex;gap:12px;align-items:center;padding:10px;border:1px solid var(--line);border-radius:16px">{img(o["image"] + "-mobile", "تصویر مقاله: " + o["title"], "width:76px;height:76px;object-fit:cover;border-radius:10px;flex:none")}<span style="display:flex;flex-direction:column;gap:4px"><span style="font-size:14px;font-weight:700;line-height:1.8">{o["title"]}</span><span style="font-size:11px;color:var(--muted)">{fa_date(o["date"])}</span></span></a>' for n, (k, o) in enumerate(rest))
    more = f'<button type="button" class="plain" data-more="#others" style="font-size:12px;color:var(--primary-hover);padding:4px">بیشتر</button>' if len(rest) > 3 else ''
    cover = img(a["image"] + "-desktop", "تصویر مقاله: " + a["title"], f"display:block;width:100%;aspect-ratio:{'4/3' if m else '21/10'};object-fit:cover;border-radius:{16 if m else 24}px;border:1px solid var(--line)", True)
    main = (f'<article style="min-width:0">{crumbs(("اخبار و مقالات", "@news"), (a["title"], ""))}'
            f'<h1 style="margin:16px 0 8px;font-size:{23 if m else 40}px;font-weight:800;line-height:1.7;text-wrap:balance">{a["title"]}</h1>'
            f'<div style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted);margin-bottom:{18 if m else 28}px"><i style="width:22px;height:2px;background:var(--primary)"></i>{fa_date(a["date"])}</div>{cover}'
            f'<p style="margin:{22 if m else 32}px 0 0;font-size:{15 if m else 19}px;font-weight:600;line-height:2.3">{a["excerpt"]}</p>'
            f'<div class="body" style="font-size:{14 if m else 17}px">{body}</div>{note}</article>')
    side = f'<aside style="display:flex;flex-direction:column;gap:12px{"" if m else ";position:sticky;top:120px"}"><h2 style="margin:0 0 4px;font-size:18px;font-weight:800">همه مقالات</h2><div id="others" style="display:flex;flex-direction:column;gap:12px">{others}</div>{more}<div style="display:flex;justify-content:center;margin-top:10px">{ring_btn("مشاهده همه مقالات").replace("href=" + chr(34) + "#top", "href=" + chr(34) + "@news")}</div></aside>'
    cols = '1fr' if m else 'minmax(0,1fr) 340px'
    return f'<main id="content" style="display:grid;grid-template-columns:{cols};gap:{40 if m else 64}px;align-items:start;padding:{22 if m else 48}px {px}px {40 if m else 104}px">{main}{side}</main>'


exec(open('pages.py').read())
exec(open('price.py').read())


def build(m, view='home', art=0):
    cur = CUR[view]
    px = 16 if m else 72
    lock = '' if m else ' data-locked="true"'
    out = [loader(m)]
    rnd = 'display:inline-flex;align-items:center;justify-content:center;height:44px;border:1px solid var(--line);border-radius:999px;box-sizing:border-box'
    brand = f'<a href="@home" style="display:flex;align-items:center;gap:{8 if m else 12}px">{logo(40 if m else 58)}<span style="display:flex;flex-direction:column;line-height:1.35"><span style="font-weight:800;font-size:{14 if m else 17}px">آریو فولاد خاورمیانه</span><span dir="ltr" style="font-size:{10 if m else 11}px;color:var(--muted);text-align:center">Ario Foolad Khavarmianeh</span></span></a>'
    bar = 'position:sticky;top:0;z-index:40;display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;background:rgba(8,9,11,0.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)'
    if m:
        burger = '<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="curl" d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"/><path d="M7 16 27 16"/></svg>'
        links = ''.join(f'<a href="{NAV_TO[i]}" class="{"on" if i == cur else ""}">{n}</a>' for i, n in enumerate(NAV))
        lang = f'<div dir="ltr" style="display:flex;gap:3px;margin-top:6px;padding:3px;border:1px solid var(--line);border-radius:999px;font-size:12px;font-weight:700;text-align:center">{ext("english", "plain", "English website", "English", "flex:1;padding:3px 0")}<span style="flex:1;padding:3px 0;border-radius:999px;background:var(--primary);color:var(--on-primary)">فارسی</span></div>'
        out.append(f'<header id="top" style="{bar};height:68px;padding:0 {px}px"><input type="checkbox" id="mnav" class="mbox" aria-label="منو"><label for="mnav" class="pill mbtn" style="{rnd};width:44px">{burger}</label><div style="display:flex;gap:6px"><a class="pill" href="tel:02177913030" aria-label="تماس تلفنی" style="{rnd};width:44px">{ic(PHONE)}</a>{ext("english", "pill en", "English website", "<span>EN</span>", rnd + ";width:44px;font-size:12px;font-weight:700")}</div><nav class="mnav" aria-label="منوی اصلی">{links}{lang}</nav></header>')
    else:
        nav = ''.join(f'<a href="{NAV_TO[i]}" class="{"on" if i == cur else ""}" style="color:{"var(--text)" if i == cur else "var(--muted)"}">{n}</a>' for i, n in enumerate(NAV))
        out.append(f'<header id="top" style="{bar};height:96px;padding:0 {px}px">{brand}<nav class="nav" style="display:flex;gap:34px;font-size:16px;font-weight:600;margin-top:16px">{nav}</nav><div style="display:flex;align-items:center;gap:10px"><a class="pill" href="tel:02177913030" style="{rnd};gap:10px;padding:0 18px;font-size:15px"><span dir="ltr">۰۲۱-۷۷۹۱۳۰۳۰</span>{ic(PHONE, 18, "var(--primary)")}</a>{ext("english", "pill en ltr", "English website", ic(GLOBE, 17) + "<span>EN</span>", rnd + ";gap:8px;padding:0 16px;font-size:13px;font-weight:700")}</div></header>')

    # ---------- هیرو ----------
    name = f'<div style="display:flex;align-items:center;justify-content:center;gap:{14 if m else 30}px">{logo(92 if m else 170, "hero", "herologo")}<div style="display:flex;flex-direction:column;align-items:center"><h1 style="margin:0;font-size:{25 if m else 39}px;font-weight:800;line-height:1.5;white-space:nowrap">آریو فولاد خاورمیانه</h1><div dir="ltr" style="font-size:{14 if m else 22}px;font-weight:700">Ario Foolad Khavarmianeh</div></div></div>'
    head = f'<p style="margin:{22 if m else 44}px 0 0;font-size:{19 if m else 30}px;font-weight:700">تولید و تامین کننده انواع محصولات فولادی</p><p style="margin:{6 if m else 10}px 0 0;max-width:500px;text-wrap:balance;font-size:{14 if m else 18}px;color:var(--muted);line-height:2">آریو فولاد با سال ها تجربه در حوزه تامین و عرضه محصولات فولادی همراه صنعتگران ایران</p><div style="display:flex;gap:12px;margin-top:{20 if m else 34}px">{btn("مشاهده محصولات", "primary")}{btn("درباره ما", "ghost", "@about")}</div>'
    alt = 'تیرآهن، پروفیل، میلگرد و شمش فولادی آریو فولاد'
    if m:
        brandblock = f'<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="margin:-24px 0 8px">{logo(122, "hero", "herologo")}</div><h1 style="margin:6px 0 0;font-size:28px;font-weight:800;line-height:1.5;white-space:nowrap">آریو فولاد خاورمیانه</h1><div dir="ltr" style="display:flex;align-items:center;gap:10px;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)"><i style="width:22px;height:1px;background:var(--primary)"></i>Ario Foolad Khavarmianeh<i style="width:22px;height:1px;background:var(--primary)"></i></div></div>'
        shade = 'position:absolute;inset:0;background:linear-gradient(rgba(8,9,11,.72),rgba(8,9,11,.82) 35%,rgba(8,9,11,.82) 68%,rgba(8,9,11,.45) 88%,#08090B)'
        words = f'<div><p style="margin:0;font-size:20px;font-weight:800;line-height:1.8;text-wrap:balance">تولید و تامین کننده انواع محصولات فولادی</p><p style="margin:6px auto 0;max-width:320px;text-wrap:balance;font-size:13.5px;color:#E3E5E9;line-height:2">آریو فولاد با سال ها تجربه در حوزه تامین و عرضه محصولات فولادی همراه صنعتگران ایران</p></div>'
        acts = f'<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px">{btn("مشاهده محصولات", "primary")}{btn("درباره ما", "ghost", "@about")}</div>'
        bg = img("ario-hero-mobile", alt, "position:absolute;inset:0;width:100%;height:100%;object-fit:cover", True)
        out.append(f'<section class="hero" style="position:relative;height:640px;overflow:hidden">{bg}<div style="{shade}"></div><div style="position:relative;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:22px;padding:8px {px}px 24px;text-align:center;text-shadow:0 2px 14px rgba(0,0,0,.7)">{brandblock}{words}{acts}</div></section>')
    else:
        fade = '-webkit-mask-image:linear-gradient(90deg,#000 68%,transparent),linear-gradient(transparent,#000 14%,#000 90%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#000 68%,transparent),linear-gradient(transparent,#000 14%,#000 90%,transparent);mask-composite:intersect'
        out.append(f'<section class="hero" style="position:relative;height:804px;overflow:hidden">{img("ario-hero-desktop", alt, "position:absolute;left:0;bottom:0;width:1206px;height:804px;" + fade, True)}<div class="herotext" style="position:absolute;top:0;bottom:0;right:{px}px;width:580px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">{name}{head}</div></section><div class="dockrail">{dock("")}</div>')

    sec = f'padding:{52 if m else 104}px {px}px;border-top:1px solid var(--line);scroll-margin-top:{68 if m else 96}px'

    def title(t, more=None):
        a = ring_btn(more) if more and not m else ''
        return f'<div style="display:flex;justify-content:{"center" if m else "space-between"};align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:{24 if m else 48}px"><h2 style="margin:0;font-size:{24 if m else 40}px;font-weight:800">{t}</h2>{a}</div>'

    def below(t):
        return f'<div style="display:flex;justify-content:center;margin-top:20px">{ring_btn(t)}</div>' if m else ''

    # ---------- محصولات ----------
    suf = '-mobile' if m else '-desktop'
    cards = ''
    for i, c in enumerate(CATS):  # میلگرد، شمش، آهن اسفنجی، پروفیل؛ هر کارت به صفحه‌ی خودش
        n, f, al = PRODUCTS[c['product']]
        cards += f'<a href="@product{i}" class="ring"><span class="in">{img(f + suf, al, "width:100%;aspect-ratio:" + ("1/1" if m else "4/5") + ";object-fit:cover")}<span style="position:absolute;inset:auto 0 0 0;padding:{"34px 12px 10px" if m else "64px 24px 20px"};background:linear-gradient(transparent,rgba(8,9,11,0.96));display:flex;justify-content:space-between;align-items:center"><span class="pname" style="font-size:{15 if m else 21}px;font-weight:800">{n}</span><span style="color:var(--primary);display:flex">{ic(ARROW, 20)}</span></span></span></a>'
    prod_head = title("محصولات", "مشاهده همه محصولات").replace('href="#top"', 'href="@products"')
    prod_more = below("مشاهده همه محصولات").replace('href="#top"', 'href="@products"')
    out.append(f'<section id="products" style="{sec}">{prod_head}<div class="{"prods" if m else ""}" style="display:grid;grid-template-columns:repeat({2 if m else 4},minmax(0,1fr));gap:{12 if m else 20}px">{cards}</div>{prod_more}</section>')

    # ---------- لیست قیمت ----------
    out.append(f'<section style="{sec}">{title("لیست قیمت")}{price_tabs(m)}{price_note()}</section>')

    # ---------- بازرگانی ----------
    trade = ''
    for t, dom in (('بازرگانی داخلی', True), ('بازرگانی خارجی', False)):
        al = 'نقشه‌ی شبکه‌ی توزیع داخلی روی نقشه‌ی ایران' if dom else 'نقشه‌ی ایران با مسیرهای صادرات به بیرون'
        trade += f'<div class="trade" style="border:1px solid var(--line);border-radius:20px;padding:{10 if m else 18}px;display:flex;align-items:center;gap:{12 if m else 32}px"><div class="map" style="width:{150 if m else 270}px">{mapart(dom, al)}</div><div style="display:flex;flex-direction:column;align-items:flex-start;gap:{10 if m else 20}px"><h3 style="margin:0;font-size:{16 if m else 24}px;font-weight:800">{t}</h3>{ring_btn("ادامه مطلب", "", "@trade#domestic" if dom else "@trade#foreign")}</div></div>'
    out.append(f'<section style="padding:{32 if m else 56}px {px}px;border-top:1px solid var(--line)"><div style="display:grid;grid-template-columns:repeat({1 if m else 2},minmax(0,1fr));gap:{12 if m else 24}px">{trade}</div></section>')

    # ---------- اخبار ----------
    news = ''
    for a in NEWS:
        t = a['title']
        news += f'<a href="@article{NEWS.index(a)}" class="news" style="display:flex;flex-direction:column;gap:12px"><span class="ring"><span class="in">{img(a["image"] + ("-mobile" if m else "-tablet"), "تصویر مقاله: " + t, "width:100%;aspect-ratio:4/3;object-fit:cover")}<span class="cover"><span style="font-size:{16 if m else 21}px;font-weight:800;line-height:1.7">{t}</span><span style="font-size:13px;color:var(--text);border-top:2px solid var(--primary);padding-top:6px">{fa_date(a["date"])}</span></span></span></span><p class="{"clamp" if m else ""}" style="margin:0;font-size:{13 if m else 15}px;color:var(--muted);line-height:2">{a["excerpt"]}</p></a>'
    grid = f'<div class="slider">{news}</div><div class="dotsnav" aria-hidden="true">' + ''.join(f'<i class="{"" if i else "on"}"></i>' for i in range(len(NEWS))) + '</div>' if m else f'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px">{news}</div>'
    news_head = title("آخرین اخبار و مقالات", "مشاهده همه اخبار").replace('href="#top"', 'href="@news"')
    all_news = below("مشاهده همه مقالات").replace('href="#top"', 'href="@news"')
    out.append(f'<section{lock} style="{sec}">{news_head}{grid}{all_news}</section>')

    # ---------- درباره ما ----------
    feats = ''.join(f'<div style="padding:{16 if m else 30}px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:10px">{ic(p, 30, "var(--primary)", 1.4)}<span style="font-weight:800;font-size:{15 if m else 19}px">{t}</span><span style="font-size:{12 if m else 14}px;color:var(--muted)">{d}</span></div>' for t, d, p in FEATURES)
    about = f'<div style="display:flex;flex-direction:column;align-items:flex-start;gap:18px"><h2 style="margin:0;font-size:{24 if m else 40}px;font-weight:800;line-height:1.5">درباره آریو فولاد خاورمیانه</h2><p style="margin:0;font-size:{18 if m else 24}px;font-weight:700;color:var(--primary-hover)">اعتماد شما ، سرمایه ماست</p><p style="margin:0;font-size:{14 if m else 17}px;color:var(--muted);line-height:2.2">شرکت آریو فولاد با تکیه بر تجربه و تخصص تیم خود ، به عنوان یکی از تامین کنندگان معتبر محصولات فولادی در ایران ، همواره در تلاش است تا با ارائه محصولات با کیفیت و خدمات حرفه ای ، نیاز های صنعت گران و تولید کنندگان کشور را برآورده سازد.</p><div role="img" aria-label="پنج ستاره" style="color:#F5C542;font-size:24px;letter-spacing:6px">★★★★★</div>{btn("درباره ما", "primary", "@about")}</div>'
    grid = f'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr))">{feats}</div>'
    if m:  # تیتر و دکمه وسط، متن راست‌چین، ویژگی‌ها در کادر
        about = about.replace('align-items:flex-start;gap:18px', 'align-items:stretch;gap:14px').replace('line-height:1.5">', 'line-height:1.5;text-align:center">', 1).replace('color:var(--primary-hover)">', 'color:var(--primary-hover);text-align:center">', 1)
        about = about[:about.index('<div role="img"')] + f'<div style="display:flex;justify-content:center">{btn("درباره ما", "primary", "@about")}</div></div>'
        boxes = ''.join(f'<div style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:1px;padding:5px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02)"><span style="display:flex;flex-direction:column;align-items:center;gap:2px">{ic(p, 16, "var(--primary-hover)", 1.6)}<span style="font-weight:800;font-size:12.5px">{t}</span></span><span style="font-size:10px;color:var(--muted);line-height:1.6;text-wrap:balance">{d}</span></div>' for t, d, p in FEATURES)
        grid = f'<div class="feats">{boxes}</div>'
    out.append(f'<section id="about"{lock} style="{sec};display:grid;grid-template-columns:repeat({1 if m else 2},minmax(0,1fr));gap:{32 if m else 96}px;align-items:center">{about}{grid}</section>')

    # ---------- فوتر ----------
    def item(p, h):
        return f'<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--primary);display:flex">{ic(p, 16)}</span><span style="display:flex;gap:14px">{h}</span></div>'

    info = (item(PIN, 'تهران - نارمک - ۴۶ متری غربی - خیابان بختیاری - نبش رحیمی - پلاک ۱۵۸')
            + item(PHONE, '<a href="tel:02177913030" dir="ltr">۰۲۱-۷۷۹۱۳۰۳۰</a><a href="tel:02177918090" dir="ltr">۰۲۱-۷۷۹۱۸۰۹۰</a>')
            + item(MAIL, '<a href="mailto:ariofoolad.co@gmail.com" dir="ltr">ariofoolad.co@gmail.com</a>'))
    body = f'<div style="display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:44px;padding:20px {px}px 16px;font-size:13px;text-align:center">{info}</div>'
    if m:  # ریز و مینیمال: نشانی، زیرش تلفن‌ها و ایمیل
        o = 'var(--primary-hover)'

        def chip(href, p, text):
            return f'<a class="fpill" href="{href}"><span dir="ltr">{text}</span>{ic(p, 13, o)}</a>'

        body = (f'<div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 10px 18px;text-align:center">'
                f'<address style="display:flex;align-items:center;gap:6px;max-width:100%;box-sizing:border-box;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.04);font-style:normal;font-size:clamp(9px,2.6vw,11.5px);white-space:nowrap;color:var(--muted)">{ic(PIN, 13, o)}{ADDRESS}</address>'
                f'<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px">{chip("tel:02177913030", PHONE, "۰۲۱-۷۷۹۱۳۰۳۰")}{chip("tel:02177918090", PHONE, "۰۲۱-۷۷۹۱۸۰۹۰")}{chip("mailto:ariofoolad.co@gmail.com", MAIL, "ariofoolad.co@gmail.com")}</div></div>')
    out.append(f'<footer id="contact"{lock} class="foot" aria-label="اطلاعات تماس" style="position:relative;border-top:1px solid var(--line);background:radial-gradient(60% 130% at 50% 118%,rgba(210,64,26,.2),transparent 70%),#0A0B0E">{body}<div dir="ltr" style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;padding:8px {px}px 10px;background:rgba(255,255,255,.025);backdrop-filter:blur(8px);font-size:{12 if m else 11}px;letter-spacing:{0 if m else ".06em"};color:#8E949D"><span>© 2026 ArioFoolad. All rights reserved.</span><span aria-hidden="true" style="color:var(--primary)">•</span><span>Artaz.io</span></div></footer>')
    if view != 'home':  # صفحه‌های داخلی: بدون انیمیشن ورود
        out = [out[1], PAGES[view](m, art), out[-1].replace(' data-locked="true"', '')]
    else:  # محتوای اصلی داخل main
        out = out[:2] + ['<main id="content">'] + out[2:-1] + ['</main>', out[-1]]
    if m:  # پیش از فوتر؛ شناور می‌ماند و ۱۰ پیکسل بالای فوتر می‌ایستد
        out.insert(len(out) - 1, f'<div class="fabrail">{dock("fab")}</div>')
    fab = ''
    return '<a class="skip" href="#content">رفتن به محتوا</a>\n' + '\n'.join(out) + fab


PAGE_LIST = [('Main', 'home'), ('News', 'news'), ('Article', 'article'), ('Products', 'products'), ('About', 'about'), ('Contact', 'contact'), ('Product', 'product')]
OUT = '../public/'
LOCK = '''<style>html{scrollbar-gutter:stable}html.lock,html.lock body{overflow:hidden}html.noload .loader{display:none}</style>
<script>var nv=(performance.getEntriesByType('navigation')[0]||{}).type,
inner=nv==='back_forward'||(nv==='navigate'&&/(News|Article|Product|Trade|About|Contact)[^/]*[.]html/.test(document.referrer));
if(inner)document.documentElement.classList.add('noload');
if(!inner&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
history.scrollRestoration='manual';scrollTo(0,0);
var root=document.documentElement,stop=function(e){e.preventDefault()},opt={passive:false},
keys=function(e){if([' ','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].indexOf(e.key)>-1)e.preventDefault()};
root.classList.add('lock');addEventListener('wheel',stop,opt);addEventListener('touchmove',stop,opt);addEventListener('keydown',keys);
setTimeout(function(){root.classList.remove('lock');removeEventListener('wheel',stop,opt);removeEventListener('touchmove',stop,opt);removeEventListener('keydown',keys)},2900)}</script>'''
TOUCH = '''<script>document.addEventListener('touchstart',function(){},{passive:true});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});
document.querySelectorAll('.feats').forEach(function(f){io.observe(f)})})}
addEventListener('click',function(e){var box=document.getElementById('mnav');if(box&&box.checked&&(e.target.closest('.mnav a')||!e.target.closest('.mnav,.mbtn,.mbox')))box.checked=false});
addEventListener('DOMContentLoaded',function(){var sl=document.querySelector('.slider'),ds=document.querySelectorAll('.dotsnav i');if(!sl||!window.IntersectionObserver)return;
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var n=[].indexOf.call(sl.children,e.target);ds.forEach(function(d,i){d.classList.toggle('on',i===n)})}})},{root:sl,threshold:.75});
[].forEach.call(sl.children,function(c){o.observe(c)})})</script>'''
FLUID = '''<style>
.loader{position:fixed;height:100vh}.stage{max-height:none}
.hero{height:calc(100vh - 96px)!important;min-height:600px}
.hero>img{width:min(84vw,calc((100vh - 96px)*1.5))!important;height:auto!important}
.herotext{width:min(580px,40vw)!important}
.herotext h1{font-size:min(39px,2.7vw)!important}
.herotext h1+div{font-size:min(22px,1.55vw)!important}
.herotext .herologo{width:min(170px,11.8vw);height:auto}
.trade .map{width:min(270px,17vw)!important;min-width:120px}
@media (max-width:1280px){header{padding:0 24px!important}header .nav{gap:18px!important;font-size:14px!important}header>a span{font-size:14px!important}header>a span+span{font-size:10px!important}}
@media (max-width:1100px){header>a>span{display:none!important}header .nav{gap:14px!important;font-size:13.5px!important}header a[href^="tel"] span{display:none}header a[href^="tel"]{padding:0 12px!important}}
</style>'''
FLUID_M = '<style>.loader{position:fixed;height:100svh}.stage{height:100svh;max-height:none}.hero{height:calc(100svh - 68px)!important;min-height:520px;max-height:700px}</style>'
# ---------- سئو: عنوان و توضیح هر صفحه و داده‌ی ساختاریافته ----------
SITE = 'آریو فولاد خاورمیانه'
SEO = {'Main': (f'{SITE} | تولید و تامین محصولات فولادی', 'آریو فولاد خاورمیانه، تولید و تامین کننده انواع محصولات فولادی: آهن اسفنجی، شمش فولادی، میلگرد و پروفیل. بازرگانی داخلی و خارجی.'),
       'News': (f'اخبار و مقالات فولاد | {SITE}', 'تازه‌ترین اخبار و مقالات بازار فولاد، شمش، میلگرد و صنعت ذوب از آریو فولاد خاورمیانه.'),
       'Products': (f'محصولات فولادی: آهن اسفنجی، شمش، میلگرد، پروفیل | {SITE}', 'انواع محصولات فولادی آریو فولاد خاورمیانه: آهن اسفنجی، شمش فولادی، میلگرد و پروفیل.'),
       'Trade': (f'بازرگانی داخلی و خارجی فولاد | {SITE}', 'تأمین، ارسال داخلی و صادرات محصولات فولادی توسط آریو فولاد خاورمیانه.'),
       'About': (f'درباره {SITE}', ABOUT_TEXT[:155].rsplit(' ', 1)[0]),
       'Contact': (f'ارتباط با ما | {SITE}', f'نشانی: {ADDRESS}. تلفن: ۰۲۱-۷۷۹۱۳۰۳۰ و ۰۲۱-۷۷۹۱۸۰۹۰.')}
ORG = {"@context": "https://schema.org", "@type": "Organization", "name": SITE, "alternateName": "Ario Foolad Khavarmianeh", "email": "ariofoolad.co@gmail.com",
       "telephone": ["+982177913030", "+982177918090"], "address": {"@type": "PostalAddress", "addressCountry": "IR", "addressLocality": "تهران", "streetAddress": ADDRESS}}


def head_tags(base, art, m):
    base = 'Main' if base == 'Mobile' else base.replace('-m', '')
    if base.startswith('Article'):
        a = ALL[art]
        title, desc = f'{a["title"]} | {SITE}', a['excerpt']
        data = {"@context": "https://schema.org", "@type": "Article", "headline": a['title'], "description": desc, "image": f'/images/{a["image"]}-desktop.webp', "publisher": {"@type": "Organization", "name": SITE}, "inLanguage": "fa"}
    elif base.startswith('Product') and base != 'Products':
        n = CATS[art]['name']
        title, desc = f'قیمت و معرفی {n} | {SITE}', f'معرفی و لیست قیمت {n} به تفکیک کارخانه و سایز از {SITE}.'
        data = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "محصولات"}, {"@type": "ListItem", "position": 2, "name": n}]}
    else:
        (title, desc), data = SEO[base], ORG
    hero = '<link rel="preload" as="image" type="image/webp" href="/images/ario-hero-' + ('mobile' if m else 'desktop') + '.webp" fetchpriority="high">' if base == 'Main' else ''
    return (f'<title>{title}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#08090B">'
            f'<meta property="og:type" content="website"><meta property="og:locale" content="fa_IR"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="/images/ario-hero-desktop.webp">'
            f'<link rel="icon" type="image/svg+xml" href="/images/favicon.svg"><link rel="apple-touch-icon" href="/images/apple-touch-icon.png">'
            f'<link rel="preload" as="font" type="font/woff2" href="/fonts/peyda-800.woff2" crossorigin>{hero}'
            f'<script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>')


# دکمه‌ی «بیشتر» و ارسال فرم تماس به ایمیل
APP = '''<script>addEventListener('scroll',function(){var r=document.querySelector('.dockrail');if(r)r.classList.toggle('stuck',r.getBoundingClientRect().top<=107&&scrollY>0)},{passive:true});
addEventListener('click',function(e){var b=e.target.closest('[data-more]');if(!b)return;var box=document.querySelector(b.dataset.more);[].slice.call(box.querySelectorAll('.xtra'),0,3).forEach(function(x){x.classList.remove('xtra')});if(!box.querySelector('.xtra'))b.remove()});
addEventListener('submit',function(e){var f=e.target.closest('.form');if(!f)return;e.preventDefault();var v=function(i){return document.getElementById(i).value.trim()};
location.href='mailto:ariofoolad.co@gmail.com?subject='+encodeURIComponent('پیام از سایت - '+v('cname'))+'&body='+encodeURIComponent('نام: '+v('cname')+'\\nشماره تماس: '+v('cphone')+'\\n\\n'+v('cmsg'))})</script>'''

# ---------- نوشتن صفحه‌ها؛ برای هر محصول و مقاله یک صفحه ----------
FILES = [(b, False, v, 0) for b, v in PAGE_LIST if v not in ('article', 'product')] + [(f'Product{i + 1}', False, 'product', i) for i in range(len(CATS))] + [('Trade', False, 'trade', 0)] + [(f'Article{i + 1}', False, 'article', i) for i in range(len(ALL))]
for base, m, view, art in FILES + [(('Mobile' if b == 'Main' else b + '-m'), True, v, a) for b, _, v, a in FILES]:
    suffix = (lambda b: 'Mobile' if b == 'Main' else b + '-m') if m else (lambda b: b)
    pair = ('Main' if base == 'Mobile' else base[:-2]) if m else suffix(base)
    other = (pair if m else ('Mobile' if base == 'Main' else base + '-m')) + '.html'
    if other == 'Main.html':
        other = './'
    q = '(min-width:821px)' if m else '(max-width:820px)'
    extra = (FLUID_M if m else FLUID) + LOCK + (TOUCH if m else '') + APP + f"<script>var q=matchMedia('{q}');function go(){{if(q.matches)location.replace('{other}'+location.hash)}}go();q.addEventListener('change',go)</script>"
    html = page(build(m, view, art), head_tags(base, art, m), 844 if m else 900)
    for base_name, v in PAGE_LIST + [('Trade', 'trade')]:
        if v not in ('article', 'product'):
            html = re.sub('@' + v + r'\b', suffix(base_name) + '.html', html)
    html = re.sub(r'@product(\d)', lambda g: suffix('Product' + str(int(g[1]) + 1)) + '.html', html)
    html = re.sub(r'@article(\d)', lambda g: suffix('Article' + str(int(g[1]) + 1)) + '.html', html)
    open(OUT + base + '.html', 'w').write(html.replace('</head>', extra + '</head>'))
shutil.copy(OUT + 'Main.html', OUT + 'index.html')

exec(open('admin.py').read())
