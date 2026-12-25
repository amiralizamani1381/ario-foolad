# لیست قیمت تب‌دار (داخل build.py اجرا می‌شود). داده‌ها در prices.json و از پنل ادمین می‌آیند
CATS = json.load(open('prices.json'))
CAT_OF_PRODUCT = {c['product']: i for i, c in enumerate(CATS)}
TINTS = ['210,64,26', '74,144,226', '60,190,130', '170,120,230']


CURRENCIES = (('irr', 'ریالی', 'ریال'), ('usd', 'دلاری', 'دلار'))
FACTORIES = list(dict.fromkeys(f['name'] for c in CATS for f in c['factories']))


def money(n, cur='irr'):
    text = f'{n:,}' if cur == 'irr' else f'{n:,.2f}'
    return text.replace(',', '٬').replace('.', '٫').translate(FA)


def change(price, prev):
    """درصد تغییر نسبت به قیمت قبلی (جدا برای ریالی و دلاری)"""
    if not prev or price == prev:
        return '<span class="chg same">بدون تغییر</span>'
    p = (price - prev) / prev * 100
    num = f'{abs(p):.1f}'.replace('.', '٫').translate(FA)
    return f'<span class="chg {"up" if p > 0 else "down"}">{"▲" if p > 0 else "▼"} {num}٪</span>'


def both(fn):
    """هر دو ارز در صفحه هستند و با دکمه‌ی انتخاب یکی دیده می‌شود"""
    return ''.join(f'<span class="c-{cur}">{fn(cur, unit)}</span>' for cur, _, unit in CURRENCIES)


def price_table(cat, m):
    """ردیف‌ها بر اساس کارخانه دسته‌بندی و رنگ‌بندی می‌شوند"""
    head = both(lambda cur, unit: f'قیمت ({unit})')
    out = '' if m else f'<div class="pr head"><span>نوع</span><span>سایز</span><span>{head}</span><span>تغییر</span><span>آخرین به‌روزرسانی</span></div>'
    for fac in cat['factories']:
        rgb = TINTS[FACTORIES.index(fac['name']) % len(TINTS)]
        out += f'<div class="pgroup" style="--t:{rgb}"><h3>{fac["name"]}</h3>'
        for r in fac['rows']:
            on = r['available']
            price = both(lambda cur, unit: money(r[cur], cur) + (f' <small>{unit}</small>' if m else '')) if on else '<span class="na">ناموجود</span>'
            chg = both(lambda cur, unit: change(r[cur], r[cur + 'Prev'])) if on else '<span class="chg same">—</span>'
            if m:
                out += (f'<div class="pr m{"" if on else " off"}"><span class="fac">{r["grade"]} · سایز {r["size"]}</span><span class="val">{price}</span>'
                        f'<span class="meta">{fa_date(r["date"])}</span><span class="end">{chg}</span></div>')
            else:
                out += f'<div class="pr{"" if on else " off"}"><span class="fac">{r["grade"]}</span><span>{r["size"]}</span><span class="val">{price}</span><span>{chg}</span><span class="meta">{fa_date(r["date"])}</span></div>'
        out += '</div>'
    if not cat['factories']:
        out = '<p style="margin:0;padding:24px;text-align:center;color:var(--muted)">هنوز قیمتی ثبت نشده است.</p>'
    return out


def currency_box(inner):
    """کلید ریالی / دلاری بالای جدول"""
    radios = ''.join(f'<input type="radio" name="cur" id="cur-{c}" class="ptr"{" checked" if c == "irr" else ""}>' for c, _, _ in CURRENCIES)
    labels = ''.join(f'<label for="cur-{c}">{t}</label>' for c, t, _ in CURRENCIES)
    return f'<div class="cbox">{radios}<div class="cursw" role="group" aria-label="واحد قیمت">{labels}</div><div class="cbody">{inner}</div></div>'


def price_tabs(m):
    radios = ''.join(f'<input type="radio" name="ptab" id="pt-{c["key"]}" class="ptr"{" checked" if i == 0 else ""}>' for i, c in enumerate(CATS))
    labels = ''.join(f'<label for="pt-{c["key"]}">{c["name"]}</label>' for c in CATS)
    panels = ''.join(f'<div class="ppanel card-p" id="pp-{c["key"]}">{price_table(c, m)}</div>' for c in CATS)
    return currency_box(f'<div class="ptabs">{radios}<div class="plabels">{labels}</div>{panels}</div>')


def price_note():
    return '<p style="margin:14px 0 0;font-size:12px;color:var(--muted)">قیمت‌ها و نام کارخانه‌ها نمونه‌اند و قیمت واقعی نیستند.</p>'


PRICE_CSS = '''
.ptr{position:absolute;opacity:0;width:1px;height:1px}
.plabels{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.plabels label{padding:8px 20px;border:1px solid var(--line);border-radius:999px;font-size:14px;font-weight:700;color:var(--muted);cursor:pointer;transition:background-color .2s,color .2s}
.ppanel{display:none}.card-p{border:1px solid var(--line);border-radius:20px;background:var(--surface);overflow:hidden}
.pr{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,1fr) minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.3fr);gap:10px;align-items:center;padding:13px 24px;border-top:1px solid var(--line);font-size:15px}
.pr>span{min-width:0;overflow-wrap:anywhere}.pr.head{border-top:0;color:var(--muted);font-size:13px}
.pgroup{background:rgba(var(--t),.07);border-top:1px solid var(--line);box-shadow:inset -4px 0 0 rgb(var(--t))}
.pgroup h3{margin:0;padding:8px 24px;font-size:13.5px;font-weight:600;background:rgba(var(--t),.14)}.pgroup h3 b{font-weight:800}
.pr .val{font-weight:800}.pr .meta{color:var(--muted);font-size:13px}.pr.off .fac{color:var(--muted)}
.chg{display:inline-block;font-size:12.5px;font-weight:700;padding:0 9px;border-radius:999px;white-space:nowrap}
.chg.up{color:#6FE0A0;background:rgba(60,200,120,.14)}.chg.down{color:#FF8F80;background:rgba(255,90,70,.14)}.chg.same{color:var(--muted);background:rgba(255,255,255,.06)}
.na{display:inline-block;font-size:12.5px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,143,128,.5);color:#FF8F80}
.pr.m{grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:11px 14px;font-size:13.5px}.pr.m .fac{font-weight:700}.pr.m .val{text-align:left}.pr.m .val small{font-weight:400;font-size:11px;color:var(--muted)}.pr.m .meta{font-size:12px}.pr.m .end{text-align:left}
'''
PRICE_CSS += '''
.cursw{display:inline-flex;gap:3px;padding:3px;border:1px solid var(--line);border-radius:999px;margin-bottom:14px}
.cursw label{padding:5px 18px;border-radius:999px;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
#cur-irr:checked~.cbody .c-usd,#cur-usd:checked~.cbody .c-irr{display:none}
#cur-irr:checked~.cursw label[for="cur-irr"],#cur-usd:checked~.cursw label[for="cur-usd"]{background:var(--primary);color:#fff}
#cur-irr:focus-visible~.cursw label[for="cur-irr"],#cur-usd:focus-visible~.cursw label[for="cur-usd"]{outline:2px solid var(--primary);outline-offset:2px}
.pbar{display:flex;gap:14px;align-items:center}
'''
PRICE_CSS += ''.join(f'#pt-{c["key"]}:checked~#pp-{c["key"]}{{display:block}}#pt-{c["key"]}:checked~.plabels label[for="pt-{c["key"]}"]{{background:var(--primary);color:#fff;border-color:var(--primary)}}#pt-{c["key"]}:focus-visible~.plabels label[for="pt-{c["key"]}"]{{outline:2px solid var(--primary);outline-offset:2px}}\n' for c in CATS)
CSS += PRICE_CSS


def product_page(m, i):
    """صفحه‌ی هر محصول: معرفی جمع‌وجور کنار عکس کوچک، بعد لیست قیمت"""
    c = CATS[i]
    n, f, al = PRODUCTS[c['product']]
    px = 16 if m else 72
    size = 92 if m else 190
    pic = img(f + ('-mobile' if m else '-tablet'), al, f'width:{size}px;height:{size}px;object-fit:cover;border-radius:{22 if m else 36}px;border:2px solid rgba(210,64,26,.6);flex:none', True)
    small = lambda b: b.replace('class="btn ', 'class="btn sm ')
    head = (f'<div style="display:flex;gap:{14 if m else 30}px;align-items:{"flex-start" if m else "center"}">{pic}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:{6 if m else 10}px;min-width:0">'
            f'<h1 style="margin:0;font-size:{20 if m else 34}px;font-weight:800;line-height:1.6">{n}</h1><p style="margin:0;max-width:640px;font-size:{12.5 if m else 15}px;line-height:2;color:#D5D8DD">{PRODUCT_INFO[c["product"]]}</p>'
            f'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">{small(btn("استعلام و تماس", "primary", "@contact"))}{small(btn("همه محصولات", "ghost", "@products"))}</div></div></div>')
    return (f'<main id="content"><div style="padding:{16 if m else 36}px {px}px {18 if m else 36}px;border-bottom:1px solid var(--line);background:radial-gradient(50% 130% at 85% 0,rgba(210,64,26,.2),transparent)">{crumbs(("محصولات", "@products"), (n, ""))}<div style="margin-top:{14 if m else 22}px">{head}</div></div>'
            f'<section style="padding:{20 if m else 40}px {px}px {36 if m else 96}px"><h2 style="margin:0 0 {12 if m else 18}px;font-size:{19 if m else 28}px;font-weight:800">لیست قیمت {n}</h2>{currency_box(f"<div class=card-p>{price_table(c, m)}</div>")}{price_note()}</section></main>')


PAGES['product'] = product_page
CUR['product'] = 2
