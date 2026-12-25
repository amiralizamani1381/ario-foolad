# لیست قیمت تب‌دار (داخل build.py اجرا می‌شود). داده‌ها در prices.json و از پنل ادمین می‌آیند
CATS = json.load(open('prices.json'))
CAT_OF_PRODUCT = {c['product']: i for i, c in enumerate(CATS)}
TINTS = ['210,64,26', '74,144,226', '60,190,130', '170,120,230']


def money(n):
    return f'{n:,}'.replace(',', '٬').translate(FA)


def change(price, prev):
    """درصد تغییر نسبت به قیمت قبلی"""
    if not prev or price == prev:
        return '<span class="chg same">بدون تغییر</span>'
    p = (price - prev) / prev * 100
    num = f'{abs(p):.1f}'.replace('.', '٫').translate(FA)
    return f'<span class="chg {"up" if p > 0 else "down"}">{"▲" if p > 0 else "▼"} {num}٪</span>'


def price_table(cat, m):
    """ردیف‌ها بر اساس نوع دسته‌بندی و رنگ‌بندی می‌شوند"""
    grades = list(dict.fromkeys(r['grade'] for r in cat['rows']))
    out = '' if m else f'<div class="pr head"><span>کارخانه</span><span>سایز</span><span>قیمت (تومان)</span><span>تغییر</span><span>آخرین به‌روزرسانی</span></div>'
    for gi, g in enumerate(grades):
        rgb = TINTS[gi % len(TINTS)]
        out += f'<div class="pgroup" style="--t:{rgb}"><h3>{cat["name"]} <b>{g}</b></h3>'
        for r in (x for x in cat['rows'] if x['grade'] == g):
            price = money(r['price']) if r['available'] else '<span class="na">ناموجود</span>'
            chg = change(r['price'], r['prev']) if r['available'] else '<span class="chg same">—</span>'
            if m:
                out += (f'<div class="pr m{"" if r["available"] else " off"}"><span class="fac">{r["factory"]}</span><span class="val">{price}{"<small> تومان</small>" if r["available"] else ""}</span>'
                        f'<span class="meta">سایز {r["size"]} · {fa_date(r["date"])}</span><span class="end">{chg}</span></div>')
            else:
                out += f'<div class="pr{"" if r["available"] else " off"}"><span class="fac">{r["factory"]}</span><span>{r["size"]}</span><span class="val">{price}</span><span>{chg}</span><span class="meta">{fa_date(r["date"])}</span></div>'
        out += '</div>'
    if not cat['rows']:
        out = '<p style="margin:0;padding:24px;text-align:center;color:var(--muted)">هنوز قیمتی ثبت نشده است.</p>'
    return out


def price_tabs(m):
    radios = ''.join(f'<input type="radio" name="ptab" id="pt-{c["key"]}" class="ptr"{" checked" if i == 0 else ""}>' for i, c in enumerate(CATS))
    labels = ''.join(f'<label for="pt-{c["key"]}">{c["name"]}</label>' for c in CATS)
    panels = ''.join(f'<div class="ppanel card-p" id="pp-{c["key"]}">{price_table(c, m)}</div>' for c in CATS)
    return f'<div class="ptabs">{radios}<div class="plabels">{labels}</div>{panels}</div>'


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
PRICE_CSS += ''.join(f'#pt-{c["key"]}:checked~#pp-{c["key"]}{{display:block}}#pt-{c["key"]}:checked~.plabels label[for="pt-{c["key"]}"]{{background:var(--primary);color:#fff;border-color:var(--primary)}}#pt-{c["key"]}:focus-visible~.plabels label[for="pt-{c["key"]}"]{{outline:2px solid var(--primary);outline-offset:2px}}\n' for c in CATS)
CSS += PRICE_CSS


def product_page(m, i):
    """صفحه‌ی تکی هر محصول: معرفی و جدول قیمت همان محصول"""
    c = CATS[i]
    n, f, al = PRODUCTS[c['product']]
    px = 16 if m else 72
    pic = img(f + ('-mobile' if m else '-desktop'), al, f'width:100%;aspect-ratio:{"16/11" if m else "16/10"};object-fit:cover;border-radius:{18 if m else 24}px;border:1px solid var(--line)', True)
    text = (f'<div style="display:flex;flex-direction:column;align-items:flex-start;gap:{12 if m else 18}px"><p style="margin:0;font-size:{14 if m else 18}px;line-height:2.3;color:#D5D8DD">{PRODUCT_INFO[c["product"]]}</p>'
            f'<div style="display:flex;gap:10px;flex-wrap:wrap">{btn("استعلام و تماس", "primary", "@contact")}{btn("همه محصولات", "ghost", "@products")}</div>{sample("توضیح محصول نمونه است.")}</div>')
    return (f'<main id="content">{page_head(m, n, [("محصولات", "@products"), (n, "")])}'
            f'<div style="display:grid;grid-template-columns:{"1fr" if m else "repeat(2,minmax(0,1fr))"};gap:{16 if m else 48}px;align-items:center;padding:{18 if m else 52}px {px}px">{pic}{text}</div>'
            f'<section style="padding:0 {px}px {36 if m else 96}px"><h2 style="margin:0 0 {14 if m else 24}px;font-size:{20 if m else 30}px;font-weight:800">قیمت {n}</h2><div class="card-p">{price_table(c, m)}</div>{price_note()}</section></main>')


PAGES['product'] = product_page
CUR['product'] = 2
