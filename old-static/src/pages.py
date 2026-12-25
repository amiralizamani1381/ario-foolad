# صفحه‌های محصولات، بازرگانی، درباره ما و ارتباط با ما (داخل build.py اجرا می‌شود)

ABOUT_TEXT = 'شرکت آریو فولاد با تکیه بر تجربه و تخصص تیم خود ، به عنوان یکی از تامین کنندگان معتبر محصولات فولادی در ایران ، همواره در تلاش است تا با ارائه محصولات با کیفیت و خدمات حرفه ای ، نیاز های صنعت گران و تولید کنندگان کشور را برآورده سازد.'
ADDRESS = 'تهران - نارمک - ۴۶ متری غربی - خیابان بختیاری - نبش رحیمی - پلاک ۱۵۸'
PRODUCT_INFO = ['محصول احیای مستقیم سنگ آهن و خوراک کوره‌های ذوب برای تولید فولاد.', 'محصول نیمه‌ساخته‌ی فولاد و ماده‌ی اولیه‌ی نورد انواع مقاطع.',
                'مقطع گرد و آجدار فولادی برای مسلح کردن بتن در ساختمان و عمران.', 'مقطع توخالی فولادی برای سازه، در و پنجره و مصارف صنعتی.']


def sample(text):
    """یادداشت متن نمونه؛ متن اصلی از پنل ادمین می‌آید"""
    return f'<p style="margin:0;font-size:11.5px;color:var(--muted);border:1px dashed var(--line);border-radius:12px;padding:7px 12px">{text}</p>'


def page_head(m, title, trail, sub='', tag='h1'):
    px = 16 if m else 72
    p = f'<p style="margin:6px 0 0;font-size:{13 if m else 17}px;color:var(--muted)">{sub}</p>' if sub else ''
    return (f'<div style="padding:{18 if m else 52}px {px}px {18 if m else 40}px;background:radial-gradient(50% 130% at 85% 0,rgba(210,64,26,.2),transparent);border-bottom:1px solid var(--line)">{crumbs(*trail)}'
            f'<{tag} style="margin:{8 if m else 14}px 0 0;font-size:{22 if m else 46}px;font-weight:800;line-height:1.6">{title}</{tag}>{p}</div>')


def products_page(m, _):
    px = 16 if m else 72
    cards = ''
    for c in CATS:  # ترتیب: میلگرد، شمش، آهن اسفنجی، پروفیل
        (n, f, al), info = PRODUCTS[c['product']], PRODUCT_INFO[c['product']]
        pic = img(f + ('-mobile' if m else '-desktop'), al, f'width:{"100%" if m else "44%"};{"aspect-ratio:16/11" if m else "align-self:stretch;height:100%;min-height:300px"};object-fit:cover;flex:none')
        cards += (f'<article class="more" style="display:flex;flex-direction:{"column" if m else "row"};border:1px solid var(--line);border-radius:{18 if m else 24}px;overflow:hidden;background:var(--surface)">{pic}'
                  f'<div style="display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:{8 if m else 14}px;padding:{14 if m else 30}px"><h2 style="margin:0;font-size:{18 if m else 28}px;font-weight:800">{n}</h2>'
                  f'<p style="margin:0;font-size:{13 if m else 15}px;color:var(--muted);line-height:2.1">{info}</p>{btn("درباره محصول", "primary", "@product" + str(CAT_OF_PRODUCT[c["product"]]))}</div></article>')
    return (f'<main id="content">{page_head(m, "محصولات", [("محصولات", "")], "انواع محصولات فولادی آریو فولاد خاورمیانه")}'
            f'<div style="display:grid;grid-template-columns:repeat({1 if m else 2},minmax(0,1fr));gap:{14 if m else 24}px;padding:{20 if m else 56}px {px}px {14 if m else 24}px">{cards}</div>'
            f'<div style="padding:0 {px}px {36 if m else 96}px">{sample("توضیح کوتاه محصولات نمونه است.")}</div></main>')


def trade_page(m, domestic, links=('@trade#domestic', '@trade#foreign'), tag='h1'):
    px = 16 if m else 72
    name = 'بازرگانی داخلی' if domestic else 'بازرگانی خارجی'
    lead = 'تأمین محصولات فولادی و ارسال سریع و مطمئن به سراسر کشور.' if domestic else 'تأمین و صادرات محصولات فولادی به بازارهای خارج از کشور.'
    tab = lambda t, h, on: f'<a href="{h}" style="flex:1;padding:7px {14 if m else 30}px;border-radius:999px;text-align:center;white-space:nowrap;{"background:var(--primary);color:var(--on-primary)" if on else "color:var(--muted)"}">{t}</a>'
    tabs = f'<div style="display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:999px;font-size:{13 if m else 15}px;font-weight:700;align-self:{"stretch" if m else "flex-start"}">{tab("داخلی", links[0], domestic)}{tab("خارجی", links[1], not domestic)}</div>'
    art = f'<div class="trade" style="border:1px solid var(--line);border-radius:24px;padding:{18 if m else 36}px;display:flex;justify-content:center"><div class="map" style="width:100%;max-width:{320 if m else 520}px">{mapart(domestic, "نقشه‌ی " + name)}</div></div>'
    steps = (('استعلام قیمت', 'محصول، سایز و مقدار مورد نیاز خود را اعلام کنید.'), ('هماهنگی سفارش', 'قیمت و شرایط سفارش با شما نهایی می‌شود.'),
             ('حمل و تحویل', 'بار به مقصد داخل کشور ارسال می‌شود.' if domestic else 'بار با هماهنگی مقصد صادراتی ارسال می‌شود.'))
    items = ''.join(f'<li style="display:flex;gap:14px;align-items:flex-start;padding:14px 0;border-top:1px solid var(--line)"><b style="display:flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px;border-radius:50%;border:2px solid var(--primary);font-size:14px">{"۱۲۳"[i]}</b><span style="display:flex;flex-direction:column"><span style="font-weight:800;font-size:{14 if m else 18}px">{t}</span><span style="font-size:{12 if m else 14}px;color:var(--muted)">{d}</span></span></li>' for i, (t, d) in enumerate(steps))
    text = (f'<div style="display:flex;flex-direction:column;gap:{14 if m else 20}px">{tabs}<p style="margin:0;font-size:{15 if m else 21}px;font-weight:700;line-height:2.2">{lead}</p>'
            f'<ol style="list-style:none;margin:0;padding:0">{items}</ol><div style="display:flex;gap:10px;flex-wrap:wrap">{btn("تماس با ما", "primary", "@contact")}{btn("مشاهده محصولات", "ghost", "@products")}</div>{sample("متن معرفی و مراحل این بخش نمونه است.")}</div>')
    return (f'<main id="content">{page_head(m, name, [("بازرگانی", ""), (name, "")], tag=tag)}'
            f'<div style="display:grid;grid-template-columns:{"1fr" if m else "repeat(2,minmax(0,1fr))"};gap:{20 if m else 64}px;align-items:center;padding:{20 if m else 64}px {px}px {36 if m else 104}px">{art}{text}</div></main>')


def about_page(m, _):
    px = 16 if m else 72
    pic = f'<div style="position:relative;border-radius:{18 if m else 28}px;overflow:hidden;border:1px solid var(--line)">{img("ario-hero-mobile" if m else "ario-hero-desktop", "محصولات فولادی آریو فولاد", "width:100%;object-fit:cover;aspect-ratio:" + ("4/3" if m else "21/9"), True)}<div style="position:absolute;inset:auto 0 0 0;padding:{"40px 14px 12px" if m else "80px 36px 28px"};background:linear-gradient(transparent,rgba(8,9,11,.95));font-size:{18 if m else 32}px;font-weight:800">اعتماد شما ، سرمایه ماست</div></div>'
    text = f'<p style="margin:{20 if m else 40}px auto;max-width:900px;font-size:{14 if m else 20}px;line-height:2.4;color:#D5D8DD">{ABOUT_TEXT}</p>'
    boxes = ''.join(f'<div class="more" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:{6 if m else 10}px;padding:{12 if m else 28}px;border:1px solid var(--line);border-radius:{16 if m else 22}px">{ic(p, 20 if m else 30, "var(--primary-hover)", 1.6)}<span style="font-weight:800;font-size:{12.5 if m else 18}px">{t}</span><span style="font-size:{10.5 if m else 13}px;color:var(--muted);line-height:1.9;text-wrap:balance">{d}</span></div>' for t, d, p in FEATURES)
    grid = f'<div style="display:grid;grid-template-columns:repeat({2 if m else 4},minmax(0,1fr));grid-auto-rows:1fr;gap:{8 if m else 20}px">{boxes}</div>'
    small = lambda b: b.replace('class="btn ', 'class="btn sm ') if m else b
    acts = f'<div style="display:flex;justify-content:center;gap:10px;margin-top:{22 if m else 44}px">{small(btn("مشاهده محصولات", "primary", "@products"))}{small(btn("ارتباط با ما", "ghost", "@contact"))}</div>'
    return (f'<main id="content">{page_head(m, "درباره آریو فولاد خاورمیانه", [("درباره ما", "")])}'
            f'<div style="padding:{20 if m else 56}px {px}px {36 if m else 104}px">{pic}{text}{grid}{acts}</div></main>')


def contact_page(m, _):
    px = 16 if m else 72

    def card(p, label, value):
        return (f'<div class="more" style="display:flex;gap:14px;align-items:center;padding:{12 if m else 20}px;border:1px solid var(--line);border-radius:18px"><span style="display:flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border-radius:12px;background:rgba(210,64,26,.16)">{ic(p, 19, "var(--primary-hover)")}</span>'
                f'<span style="display:flex;flex-direction:column;min-width:0"><span style="font-size:12px;color:var(--muted)">{label}</span>{value}</span></div>')

    big = f'font-size:{15 if m else 19}px;font-weight:800'
    info = (card(PIN, 'نشانی', f'<address style="font-style:normal;font-size:{12.5 if m else 15}px;font-weight:600;line-height:2">{ADDRESS}</address>')
            + card(PHONE, 'تلفن', f'<span style="display:flex;flex-wrap:wrap;column-gap:18px"><a href="tel:02177913030" dir="ltr" style="{big}">۰۲۱-۷۷۹۱۳۰۳۰</a><a href="tel:02177918090" dir="ltr" style="{big}">۰۲۱-۷۷۹۱۸۰۹۰</a></span>')
            + card(MAIL, 'ایمیل', '<a href="mailto:ariofoolad.co@gmail.com" dir="ltr" style="font-size:13px;font-weight:700;overflow-wrap:anywhere">ariofoolad.co@gmail.com</a>'))
    box = 'width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.03);color:var(--text);font:inherit;font-size:16px;padding:10px 14px'

    def field(fid, label, control):
        return f'<label for="{fid}" style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700">{label}{control}</label>'

    name = field("cname", "نام و نام خانوادگی", f'<input id="cname" type="text" autocomplete="name" required style="{box}">')
    phone = field("cphone", "شماره تماس", f'<input id="cphone" type="tel" autocomplete="tel" required dir="ltr" style="{box}">')
    message = field("cmsg", "پیام شما", f'<textarea id="cmsg" rows="5" required style="{box};resize:vertical"></textarea>')
    form = (f'<form class="form" style="display:flex;flex-direction:column;gap:14px;padding:{16 if m else 32}px;border:1px solid var(--line);border-radius:24px;background:var(--surface)"><h2 style="margin:0;font-size:{18 if m else 24}px;font-weight:800">ارسال پیام</h2>'
            f'<div style="display:grid;grid-template-columns:repeat({1 if m else 2},minmax(0,1fr));gap:14px">{name}{phone}</div>'
            f'{message}<button type="submit" class="btn primary" style="font-family:inherit;cursor:pointer">ارسال پیام</button></form>')
    return (f'<main id="content">{page_head(m, "ارتباط با ما", [("ارتباط با ما", "")])}'
            f'<div style="display:grid;grid-template-columns:{"1fr" if m else "minmax(0,1fr) minmax(0,1.2fr)"};gap:{18 if m else 40}px;align-items:start;padding:{20 if m else 56}px {px}px {36 if m else 104}px"><div style="display:flex;flex-direction:column;gap:12px">{info}</div>{form}</div></main>')


def trade_both(m, _):
    """یک صفحه‌ی بازرگانی با دو تب؛ لینک #foreign مستقیم تب خارجی را باز می‌کند"""
    def pane(pid, domestic, tag):
        html = trade_page(m, domestic, ('#domestic', '#foreign'), tag).replace('<main id="content">', '').replace('</main>', '')
        return f'<div id="{pid}">{html.replace("glow-", "glow-" + pid + "-")}</div>'

    return f'<main id="content">{pane("foreign", False, "h2")}{pane("domestic", True, "h1")}</main>'


PAGES = {'trade': trade_both, 'news': lambda m, a: news_page(m), 'article': article_page, 'products': products_page,
         'tradein': lambda m, a: trade_page(m, True), 'tradeout': lambda m, a: trade_page(m, False), 'about': about_page, 'contact': contact_page}
CUR = {'home': 0, 'news': 1, 'article': 1, 'products': 2, 'trade': 3, 'tradein': 3, 'tradeout': 3, 'about': 4, 'contact': 5}
NAV_TO = ['@home', '@news', '@products', '@trade', '@about', '@contact']
