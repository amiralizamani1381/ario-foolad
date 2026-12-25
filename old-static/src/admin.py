# پنل مدیریت (نسخه‌ی نمایشی؛ در build.py اجرا می‌شود). ساده و بزرگ، برای ادمین تازه‌کار
ADMIN_CSS = '''
.adm{display:flex;min-height:100vh;align-items:stretch}
.side{width:250px;flex:none;border-left:1px solid var(--line);background:#0C0D10;padding:20px 14px;display:flex;flex-direction:column;gap:4px}
.side a{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;font-size:15px;font-weight:600;color:var(--muted);transition:background-color .2s,color .2s}
.side a:hover{background:rgba(255,255,255,.05);color:var(--text)}.side a.on{background:var(--primary);color:#fff}
.side .ceo{margin-right:auto;font-size:11px;border:1px solid currentColor;border-radius:999px;padding:0 8px}
.main{flex:1;min-width:0;padding:32px 40px 56px;display:flex;flex-direction:column;gap:22px}
.card{border:1px solid var(--line);border-radius:20px;background:var(--surface);padding:22px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.tile{display:flex;flex-direction:column;gap:8px;border:1px solid var(--line);border-radius:20px;background:var(--surface);padding:22px;transition:border-color .2s,transform .2s}
.tile:hover{border-color:var(--primary);transform:translateY(-3px)}
.row{display:flex;align-items:center;gap:14px;padding:14px 0;border-top:1px solid var(--line);flex-wrap:wrap}.row:first-of-type{border-top:0}
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;border-radius:14px;border:1px solid var(--line);background:transparent;color:var(--text);font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}
.b:hover{border-color:var(--primary)}.b.p{background:var(--primary);border-color:var(--primary);color:#fff}.b.s{height:38px;padding:0 14px;font-size:13px}.b.d{color:#FF8A7A}
.f{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:700}
.f small{font-weight:400;font-size:12px;color:var(--muted)}
.in{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:14px;background:#0C0D10;color:var(--text);font:inherit;font-size:16px;padding:11px 14px}
.in:focus{outline:2px solid var(--primary);outline-offset:1px}
.drop-zone{display:flex;flex-direction:column;align-items:center;gap:8px;padding:30px;border:2px dashed rgba(210,64,26,.55);border-radius:18px;text-align:center;cursor:pointer}
.step{display:flex;gap:14px}.step>b{display:flex;align-items:center;justify-content:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--primary);color:#fff}.step>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
.tag{font-size:12px;border-radius:999px;padding:1px 12px;background:rgba(60,200,120,.16);color:#7BE0A6}.tag.off{background:rgba(255,255,255,.08);color:var(--muted)}
.checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.check{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;font-size:14px;cursor:pointer}.check input{width:20px;height:20px;accent-color:#D2401A}
.toast{position:fixed;left:24px;bottom:24px;z-index:60;padding:12px 20px;border-radius:14px;background:#163524;color:#B7F5D0;font-weight:700;opacity:0;visibility:hidden;translate:0 10px;transition:.25s}.toast.on{opacity:1;visibility:visible;translate:0 0}
.main *{min-width:0}.apanel{display:none}.ptbl{min-width:880px}.ptbl .in{padding:9px 10px}.ptbl td{vertical-align:middle;font-size:14px}.ptbl tr.off .price{opacity:.45}
.ptbl details{font-size:12px;color:var(--muted)}.ptbl summary{cursor:pointer;color:var(--primary-hover)}.ptbl details span{display:block;white-space:nowrap}
.sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer;position:relative}.sw input{position:absolute;opacity:0;width:1px;height:1px}
.sw span{width:48px;height:28px;border-radius:999px;background:#3A3D44;position:relative;transition:background-color .25s;flex:none}.sw span:after{content:"";position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:translate .25s}
.sw input:checked+span{background:#22A06B}.sw input:checked+span:after{translate:-20px 0}.sw input:focus-visible+span{outline:2px solid var(--primary);outline-offset:2px}
.sw em{font-style:normal;font-size:12.5px;font-weight:700;color:#FF8F80;white-space:nowrap}.sw em:after{content:"ناموجود"}.sw input:checked~em{color:#6FE0A0}.sw input:checked~em:after{content:"موجود"}
.fac{border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:14px;background:rgba(255,255,255,.015)}
.scroll{overflow-x:auto}.tbl{width:100%;border-collapse:collapse;min-width:520px}.tbl th{text-align:right;font-size:13px;color:var(--muted);padding:8px}.tbl td{padding:8px;border-top:1px solid var(--line)}
.login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(50% 50% at 50% 0,rgba(210,64,26,.28),transparent)}
@media (max-width:820px){.ptbl{min-width:0}.fac{padding:10px}.adm{flex-direction:column}.side{width:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:10px;border-left:0;border-bottom:1px solid var(--line)}.side a{flex-direction:column;justify-content:center;text-align:center;gap:4px;padding:8px 2px;font-size:11.5px;line-height:1.5}.side .brand,.side .ceo,.side a.out{display:none}.main{padding:18px 14px 40px}.tbl{min-width:0;display:block}.tbl thead{display:none}.tbl tbody,.tbl tr,.tbl td{display:block}.tbl tr{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px 0;border-top:1px solid var(--line)}.tbl td[data-l]:before{content:attr(data-l);display:block;font-size:11.5px;color:var(--muted);margin-bottom:3px}.tbl tr:first-child{border-top:0}.tbl td{padding:0;border:0}.tbl td:last-child{justify-self:end;align-self:end}}
'''

I_HOME = '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'
I_DOC = '<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h7"/>'
I_BOX = '<path d="M12 3l9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8"/>'
I_PRICE = '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>'
I_TEXT = '<path d="M4 6h16M4 12h16M4 18h10"/>'
I_USERS = '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6 M16 4a4 4 0 0 1 0 8 M18 15c3 .5 4 3 4 6"/>'
I_GEAR = '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'
I_UP = '<path d="M12 16V4M7 9l5-5 5 5 M4 20h16"/>'
I_PLUS = '<path d="M12 5v14M5 12h14"/>'

MENU_ITEMS = [('AdminHome', 'خانه', I_HOME), ('AdminArticles', 'مقالات', I_DOC), ('AdminProducts', 'محصولات', I_BOX), ('AdminPrices', 'لیست قیمت', I_PRICE),
              ('AdminPages', 'متن صفحه‌ها', I_TEXT), ('AdminUsers', 'ادمین‌ها', I_USERS), ('AdminSettings', 'تنظیمات', I_GEAR)]


def shell(active, title, sub, body, action=''):
    side = f'<a class="brand" href="@AdminHome" style="color:var(--text);margin-bottom:12px">{logo(38)}<span>پنل آریو فولاد</span></a>'
    for n, t, p in MENU_ITEMS:
        ceo = '<span class="ceo">مدیرعامل</span>' if n == 'AdminUsers' else ''
        side += f'<a href="@{n}" class="{"on" if n == active else ""}">{ic(p, 19)}{t}{ceo}</a>'
    side += f'<a class="out" href="/admin/logout" style="margin-top:auto">خروج</a>'
    return (f'<div class="adm"><nav class="side" aria-label="منوی پنل">{side}</nav><main class="main" id="content">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><h1 style="margin:0;font-size:26px;font-weight:800">{title}</h1><p style="margin:2px 0 0;color:var(--muted);font-size:14px">{sub}</p></div>{action}</div>{body}</main></div>'
            '<div class="toast" role="status">ذخیره شد (نمایشی)</div>')


def field(label, control, hint=''):
    h = f'<small>{hint}</small>' if hint else ''
    return f'<label class="f">{label}{control}{h}</label>'


def inp(value='', kind='text', ph='', ltr=False):
    d = ' dir="ltr"' if ltr else ''
    return f'<input class="in" type="{kind}" value="{value}" placeholder="{ph}"{d}>'


def area(value='', rows=4, ph=''):
    return f'<textarea class="in" rows="{rows}" placeholder="{ph}">{value}</textarea>'


def save(t='ذخیره', cls='p'):
    return f'<button type="button" class="b {cls}" data-toast>{t}</button>'


def thumb(name, alt):
    return img(name + '-mobile', alt, 'width:64px;height:64px;object-fit:cover;border-radius:12px;flex:none')


def upload(hint):
    return f'<label class="drop-zone">{ic(I_UP, 30, "var(--primary-hover)")}<b>انتخاب عکس</b><span style="font-size:13px;color:var(--muted)">{hint}</span><input type="file" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px"></label>'


def named(name, kind, auto):
    return f'<input class="in" name="{name}" type="{kind}" autocomplete="{auto}" dir="ltr" required>'


def admin_login():
    return (f'<main class="login" id="content"><form class="card" method="post" action="/admin/login" style="width:100%;max-width:380px;display:flex;flex-direction:column;gap:16px;padding:30px;align-items:stretch">'
            f'<div style="display:flex;flex-direction:column;align-items:center;gap:10px">{logo(92)}<h1 style="margin:0;font-size:22px;font-weight:800">ورود به پنل مدیریت</h1></div>'
            f'{field("نام کاربری", named("username", "text", "username"))}{field("رمز عبور", named("password", "password", "current-password"), "رمز را فراموش کرده‌اید؟ از مدیرعامل بخواهید رمز تازه بدهد.")}<p id="err" role="alert" style="margin:0;color:#FF8F80;font-size:13px;display:none">نام کاربری یا رمز درست نیست.</p><button type="submit" class="b p">ورود</button></form><script>if(location.search.indexOf("error")>-1)document.getElementById("err").style.display="block"</script></main>')


def admin_home():
    tiles = ''.join(f'<a class="tile" href="@{h}">{ic(p, 30, "var(--primary-hover)", 1.5)}<b style="font-size:18px">{t}</b><span style="font-size:13px;color:var(--muted)">{d}</span></a>' for h, p, t, d in (
        ('AdminArticleForm', I_PLUS, 'نوشتن مقاله‌ی جدید', 'عنوان، عکس و متن؛ سه قدم ساده'),
        ('AdminPrices', I_PRICE, 'به‌روزرسانی قیمت‌ها', 'عددها را عوض کنید و ذخیره بزنید'),
        ('AdminProducts', I_BOX, 'ویرایش محصولات', 'عکس و توضیح هر محصول'),
        ('AdminPages', I_TEXT, 'ویرایش متن صفحه‌ها', 'درباره ما و بازرگانی')))
    rows = ''.join(f'<div class="row">{thumb(a["image"], a["title"])}<span style="flex:1;min-width:160px;font-weight:700">{a["title"]}<br><small style="font-weight:400;color:var(--muted)">{fa_date(a["date"])}</small></span><span class="tag">منتشر شده</span><a class="b s" href="@AdminArticleForm">ویرایش</a></div>' for a in ALL[:3])
    return shell('AdminHome', 'سلام، خوش آمدید', 'چه کاری می‌خواهید انجام دهید؟', f'<div class="grid">{tiles}</div><section class="card"><h2 style="margin:0 0 6px;font-size:18px">آخرین مقاله‌ها</h2>{rows}</section>')


def admin_articles():
    rows = ''.join(f'<div class="row">{thumb(a["image"], a["title"])}<span style="flex:1;min-width:180px;font-weight:700">{a["title"]}<br><small style="font-weight:400;color:var(--muted)">{fa_date(a["date"])}</small></span><span class="tag">منتشر شده</span><a class="b s" href="@AdminArticleForm">ویرایش</a><button type="button" class="b s d" data-del>حذف</button></div>' for a in ALL)
    return shell('AdminArticles', 'مقالات', 'جدیدترین‌ها بالای فهرست هستند', f'<section class="card">{field("جستجو", inp(ph="بخشی از عنوان را بنویسید", kind="search"))}<div style="margin-top:10px">{rows}</div></section>', f'<a class="b p" href="@AdminArticleForm">{ic(I_PLUS, 18)}مقاله‌ی جدید</a>')


def admin_article_form():
    steps = (('۱', 'عنوان و خلاصه', field('عنوان مقاله', inp(ph='مثلاً: کاربرد میلگرد در ساختمان')) + field('خلاصه', area(rows=2, ph='یک یا دو جمله'), 'همین متن زیر کارت مقاله دیده می‌شود.')),
             ('۲', 'عکس مقاله', upload('هر اندازه‌ای باشد، خودش برش می‌خورد و سبک می‌شود.') + field('توضیح عکس (برای گوگل)', inp(ph='در عکس چه چیزی دیده می‌شود؟'))),
             ('۳', 'متن مقاله', '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="b s">تیتر</button><button type="button" class="b s">متن ساده</button><button type="button" class="b s">عکس داخل متن</button></div>' + area(rows=9, ph='متن را اینجا بنویسید')))
    body = ''.join(f'<section class="card step"><b>{n}</b><div><h2 style="margin:0;font-size:18px">{t}</h2>{c}</div></section>' for n, t, c in steps)
    body += f'<div style="display:flex;gap:10px;flex-wrap:wrap">{save("انتشار مقاله")}{save("ذخیره‌ی پیش‌نویس", "")}<a class="b" href="@AdminArticles">انصراف</a></div>'
    return shell('AdminArticles', 'مقاله‌ی جدید', 'سه قدم ساده؛ تا «انتشار» را نزنید در سایت دیده نمی‌شود', body)


def admin_products():
    cards = ''.join(f'<section class="card" style="display:flex;flex-direction:column;gap:12px">{img(f + "-mobile", al, "width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px")}{field("نام محصول", inp(n))}{field("درباره‌ی محصول", area(info, 3))}<div style="display:flex;gap:8px;flex-wrap:wrap">{save()}<button type="button" class="b">عوض‌کردن عکس</button><a class="b" href="@AdminPrices">قیمت‌ها</a></div></section>' for (n, f, al), info in ((PRODUCTS[c['product']], PRODUCT_INFO[c['product']]) for c in CATS))
    return shell('AdminProducts', 'محصولات', 'هر محصول جدید، تب قیمت و صفحه‌ی خودش را در سایت می‌گیرد', f'<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">{cards}</div>', f'<a class="b p" href="@AdminPrices">{ic(I_PLUS, 18)}محصول (دسته‌ی) جدید</a>')


def switch(on):
    return f'<label class="sw"><input type="checkbox" class="avail" aria-label="موجود است"{" checked" if on else ""}><span></span><em></em></label>'


def price_row(r=None):
    r = r or {'grade': '', 'size': '', 'irr': '', 'usd': '', 'irrPrev': 0, 'usdPrev': 0, 'available': True}
    cell = lambda label, cls, value, extra='': f'<td data-l="{label}"><input class="in {cls}" aria-label="{label}" value="{value}"{extra}></td>'
    prevs, changes = '', ''
    for cur, t, _ in CURRENCIES:
        prev = r[cur + 'Prev'] or 0
        prevs += f'<span style="display:block;white-space:nowrap">{t}: {money(prev, cur) if prev else "—"}</span>'
        changes += f'<span class="cg" data-k="{cur}" style="display:block;white-space:nowrap">{t}: {change(r[cur], prev) if prev else "—"}</span>'
    if r.get('irrPrev'):
        prevs += f'<details><summary>تاریخچه</summary><span>{fa_date(r["date"])}: {money(r["irr"])}</span><span>{fa_date(r["prevDate"])}: {money(r["irrPrev"])}</span></details>'
    return (f'<tr data-irr="{r["irrPrev"] or 0}" data-usd="{r["usdPrev"] or 0}">{cell("نوع", "grade", r["grade"])}{cell("سایز", "size", r["size"])}'
            f'{cell("قیمت ریالی", "price irr", money(r["irr"]) if r["irr"] else "", " inputmode=numeric")}{cell("قیمت دلاری", "price usd", money(r["usd"], "usd") if r["usd"] else "", " inputmode=decimal")}'
            f'<td data-l="قیمت قبلی">{prevs}</td><td data-l="تغییر">{changes}</td><td data-l="موجودی">{switch(r["available"])}</td><td><button type="button" class="b s d" data-del>حذف</button></td></tr>')


def factory_block(fac=None):
    fac = fac or {'name': '', 'rows': [None]}
    head = ''.join(f'<th>{t}</th>' for t in ('نوع', 'سایز', 'قیمت ریالی', 'قیمت دلاری', 'قیمت قبلی', 'تغییر', 'موجودی', ''))
    return (f'<div class="fac"><div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:8px"><label class="f" style="flex:1;max-width:360px">نام کارخانه<input class="in fname" value="{fac["name"]}" placeholder="مثلاً: ذوب آهن"></label>'
            f'<button type="button" class="b s d" data-delfac>حذف کارخانه</button></div><div class="scroll"><table class="tbl ptbl"><thead><tr>{head}</tr></thead><tbody>{"".join(price_row(r) for r in fac["rows"])}</tbody></table></div>'
            f'<button type="button" class="b s" data-addrow style="margin-top:10px">{ic(I_PLUS, 16)}ردیف جدید</button></div>')


def admin_prices():
    radios = ''.join(f'<input type="radio" name="atab" id="at-{c["key"]}" class="ptr"{" checked" if i == 0 else ""}>' for i, c in enumerate(CATS))
    labels = ''.join(f'<label for="at-{c["key"]}">{c["name"]}</label>' for c in CATS)
    panels = ''
    for c in CATS:
        panels += (f'<section class="card apanel" id="ap-{c["key"]}"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px"><h2 style="margin:0;font-size:18px">قیمت‌های {c["name"]}</h2>'
                   f'<span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="b s" data-rename>تغییر نام دسته</button><button type="button" class="b s d" data-delcat>حذف دسته</button></span></div>'
                   f'<p style="margin:0 0 14px;font-size:13px;color:var(--muted)">نام کارخانه را یک بار بنویسید و سایزها را زیرش وارد کنید. با زدن Enter ردیف بعدی باز می‌شود.</p>'
                   f'<div class="facs">{"".join(factory_block(f) for f in c["factories"])}</div><button type="button" class="b p" data-addfac>{ic(I_PLUS, 16)}کارخانه‌ی جدید</button></section>')
    excel = (f'<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:18px">بارگذاری از اکسل</h2>'
             f'<p style="margin:0;font-size:13px;color:var(--muted)">۱) فایل نمونه را بگیرید. ۲) در اکسل پر کنید. ۳) همین‌جا بارگذاری کنید؛ ردیف‌ها زیر کارخانه‌ی خودشان در دسته‌ی باز اضافه می‌شوند.</p>'
             f'<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="b" data-sample>دریافت فایل نمونه</button><label class="b p">{ic(I_UP, 18)}انتخاب فایل اکسل<input type="file" id="excel" accept=".xlsx,.csv" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></section>')
    body = (f'{excel}<div class="ptabs">{radios}<div class="plabels">{labels}<button type="button" class="b s" data-addcat>{ic(I_PLUS, 15)}دسته‌ی جدید</button></div>{panels}</div>'
            f'<template id="newrow"><table><tbody>{price_row()}</tbody></table></template><template id="newfac">{factory_block()}</template>'
            f'<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">{save("ذخیره‌ی قیمت‌ها")}<span style="font-size:13px;color:var(--muted)">تاریخ و درصد تغییر خودکار ثبت می‌شود.</span></div>{price_note()}')
    return shell('AdminPrices', 'لیست قیمت', 'دسته را انتخاب کنید، بعد قیمت‌ها را زیر هر کارخانه بنویسید', body)


def admin_pages():
    blocks = (('درباره ما', ABOUT_TEXT), ('بازرگانی داخلی', 'تأمین محصولات فولادی و ارسال سریع و مطمئن به سراسر کشور.'), ('بازرگانی خارجی', 'تأمین و صادرات محصولات فولادی به بازارهای خارج از کشور.'))
    body = ''.join(f'<section class="card" style="display:flex;flex-direction:column;gap:12px">{field(t, area(v, 4))}<div>{save()}</div></section>' for t, v in blocks)
    return shell('AdminPages', 'متن صفحه‌ها', 'متن‌های ثابت سایت', body)


def admin_users():
    person = lambda name, role, extra: f'<div class="row"><span style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(210,64,26,.18);font-weight:800">{name[0]}</span><span style="flex:1;min-width:150px;font-weight:700">{name}<br><small style="font-weight:400;color:var(--muted)">{role}</small></span>{extra}</div>'
    rows = person('مدیرعامل', 'دسترسی کامل', '<span class="tag">شما</span>') + person('ادمین نمونه', 'مقالات و محصولات', '<button type="button" class="b s">ویرایش</button><button type="button" class="b s">رمز تازه</button><button type="button" class="b s d" data-del>حذف</button>')
    checks = ''.join(f'<label class="check"><input type="checkbox" {"checked" if i < 2 else ""}>{t}</label>' for i, t in enumerate(('مقالات', 'محصولات', 'لیست قیمت', 'متن صفحه‌ها', 'تنظیمات سایت')))
    new = (f'<form class="card" style="display:flex;flex-direction:column;gap:14px;align-items:stretch"><h2 style="margin:0;font-size:18px">ساخت ادمین جدید</h2><div class="grid">{field("نام و نام خانوادگی", inp())}{field("نام کاربری", inp(ltr=True))}{field("رمز اولیه", inp(kind="password", ltr=True), "دست‌کم ۸ حرف؛ ادمین بار اول عوضش می‌کند.")}</div>'
           f'<div class="f">به کدام بخش‌ها دسترسی داشته باشد؟<div class="checks">{checks}</div></div><div>{save("ساخت ادمین")}</div></form>')
    return shell('AdminUsers', 'ادمین‌ها', 'فقط مدیرعامل این صفحه را می‌بیند', f'<section class="card">{rows}</section>{new}')


def admin_settings():
    a = field('تلگرام', inp(ph='https://t.me/...', ltr=True)) + field('واتساپ', inp(ph='https://wa.me/...', ltr=True)) + field('کانال بله', inp(ph='https://ble.ir/...', ltr=True)) + field('سایت انگلیسی', inp(ph='https://...', ltr=True))
    b = field('تلفن اول', inp('021-77913030', ltr=True)) + field('تلفن دوم', inp('021-77918090', ltr=True)) + field('ایمیل دریافت پیام‌ها', inp('ariofoolad.co@gmail.com', 'email', ltr=True), 'پیام‌های فرم تماس به این نشانی می‌رود.') + field('نشانی', area(ADDRESS, 2))
    body = f'<section class="card" style="display:flex;flex-direction:column;gap:14px"><h2 style="margin:0;font-size:18px">لینک‌ها</h2><div class="grid">{a}</div></section><section class="card" style="display:flex;flex-direction:column;gap:14px"><h2 style="margin:0;font-size:18px">اطلاعات تماس</h2><div class="grid">{b}</div></section><div>{save()}</div>'
    return shell('AdminSettings', 'تنظیمات', 'چیزهایی که در همه‌ی سایت تکرار می‌شوند', body)


ADMIN = [('AdminLogin', 'پنل - ورود', admin_login), ('AdminHome', 'پنل - خانه', admin_home), ('AdminArticles', 'پنل - مقالات', admin_articles),
         ('AdminArticleForm', 'پنل - مقاله‌ی جدید', admin_article_form), ('AdminProducts', 'پنل - محصولات', admin_products), ('AdminPrices', 'پنل - لیست قیمت', admin_prices),
         ('AdminPages', 'پنل - متن صفحه‌ها', admin_pages), ('AdminUsers', 'پنل - ادمین‌ها', admin_users), ('AdminSettings', 'پنل - تنظیمات', admin_settings)]
ADMIN_JS = '''<script>
var FD='۰۱۲۳۴۵۶۷۸۹';
function num(v){return parseFloat(v.replace(/[۰-۹]/g,function(d){return FD.indexOf(d)}).replace('٫','.').replace(/[^0-9.]/g,''))||0}
function fa(s){return String(s).replace(/[0-9]/g,function(d){return FD[d]}).replace(/,/g,'٬').replace('.','٫')}
function calc(tr){[['irr','ریالی'],['usd','دلاری']].forEach(function(k){var p=num(tr.querySelector('.price.'+k[0]).value),o=+tr.dataset[k[0]],c=tr.querySelector('.cg[data-k='+k[0]+']'),h='—';
if(p&&o){var d=(p-o)/o*100;h=d===0?'<span class="chg same">بدون تغییر</span>':'<span class="chg '+(d>0?'up':'down')+'">'+(d>0?'▲ ':'▼ ')+fa(Math.abs(d).toFixed(1))+'٪</span>'}c.innerHTML=k[1]+': '+h})}
function panel(){var r=document.querySelector('[name=atab]:checked');return r&&document.getElementById(r.id.replace('at-','ap-'))}
function newRow(){return document.getElementById('newrow').content.querySelector('tr').cloneNode(true)}
function newFac(name){var f=document.getElementById('newfac').content.querySelector('.fac').cloneNode(true);f.querySelector('.fname').value=name||'';panel().querySelector('.facs').appendChild(f);return f}
function importRow(v){var f=[].filter.call(panel().querySelectorAll('.fac'),function(x){return x.querySelector('.fname').value.trim()===v[0].trim()})[0];
if(!f){f=newFac(v[0].trim());f.querySelector('tbody').innerHTML=''}var tr=newRow();f.querySelector('tbody').appendChild(tr);
[].forEach.call(tr.querySelectorAll('input.in'),function(i,n){i.value=v[n+1]||''});calc(tr)}
addEventListener('input',function(e){if(e.target.classList.contains('price'))calc(e.target.closest('tr'))});
addEventListener('keydown',function(e){var tr=e.key==='Enter'&&e.target.matches('tr input.in')&&e.target.closest('tr');if(!tr)return;e.preventDefault();
var n=newRow();tr.after(n);n.querySelector('.grade').value=tr.querySelector('.grade').value;n.querySelector('.size').focus()});
addEventListener('change',function(e){var t=e.target;
if(t.classList.contains('price')){var n=num(t.value);if(n)t.value=fa(n.toLocaleString('en-US',{maximumFractionDigits:2}))}
if(t.classList.contains('avail'))t.closest('tr').classList.toggle('off',!t.checked);
if(t.id==='excel'&&t.files[0]){var f=t.files[0];if(!/[.]csv$/i.test(f.name)){alert('فعلاً فقط فایل CSV خوانده می‌شود؛ خواندن مستقیم اکسل به‌زودی.');t.value='';return}
var rd=new FileReader();rd.onload=function(){rd.result.split(/\\r?\\n/).slice(1).filter(Boolean).forEach(function(l){importRow(l.split(/[,;\\t]/))});t.value=''};rd.readAsText(f)}});
addEventListener('click',function(e){
var add=e.target.closest('[data-addrow]');if(add){var r0=newRow();add.closest('.fac').querySelector('tbody').appendChild(r0);r0.querySelector('.grade').focus()}
if(e.target.closest('[data-addfac]'))newFac().querySelector('.fname').focus();
var df=e.target.closest('[data-delfac]');if(df&&confirm('این کارخانه و همه‌ی ردیف‌هایش حذف شود؟'))df.closest('.fac').remove();
if(e.target.closest('[data-sample]')){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\ufeffکارخانه,نوع,سایز,قیمت ریالی,قیمت دلاری\\n'],{type:'text/csv'}));a.download='price-sample.csv';a.click()}
if(e.target.closest('[data-addcat]')){var name=(prompt('نام دسته‌ی جدید را بنویسید')||'').trim();if(!name)return;
var k='n'+Date.now(),w=document.querySelector('.ptabs'),lb=w.querySelector('.plabels');
var r=document.createElement('input');r.type='radio';r.name='atab';r.id='at-'+k;r.className='ptr';w.insertBefore(r,lb);
var l=document.createElement('label');l.htmlFor=r.id;l.textContent=name;lb.insertBefore(l,lb.querySelector('[data-addcat]'));
var p=w.querySelector('.apanel').cloneNode(true);p.id='ap-'+k;p.querySelector('h2').textContent='قیمت‌های '+name;p.querySelector('.facs').innerHTML='';w.appendChild(p);r.checked=true;show();newFac()}
if(e.target.closest('[data-rename]')){var r2=document.querySelector('[name=atab]:checked'),l2=document.querySelector('label[for="'+r2.id+'"]'),nn=(prompt('نام تازه‌ی دسته',l2.textContent)||'').trim();if(nn){l2.textContent=nn;panel().querySelector('h2').textContent='قیمت‌های '+nn}}
if(e.target.closest('[data-delcat]')&&confirm('این دسته و همه‌ی قیمت‌هایش حذف شود؟')){var r3=document.querySelector('[name=atab]:checked');document.querySelector('label[for="'+r3.id+'"]').remove();panel().remove();r3.remove();var f2=document.querySelector('[name=atab]');if(f2){f2.checked=true;show()}}
});
function show(){var on=panel();[].forEach.call(document.querySelectorAll('.apanel'),function(p){p.style.display=p===on?'block':'none'});
[].forEach.call(document.querySelectorAll('[name=atab]'),function(r){var l=document.querySelector('label[for="'+r.id+'"]');l.style.background=r.checked?'var(--primary)':'';l.style.color=r.checked?'#fff':''})}
addEventListener('change',function(e){if(e.target.name==='atab')show()});addEventListener('DOMContentLoaded',function(){if(panel())show()});
addEventListener('click',function(e){if(e.target.closest('[data-toast]')){var t=document.querySelector('.toast');t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
var d=e.target.closest('[data-del]');if(d&&confirm('مطمئنید حذف شود؟'))(d.closest('.row')||d.closest('tr')).remove()})</script>'''


ADMIN_CSS += ''.join(f'#at-{c["key"]}:checked~#ap-{c["key"]}{{display:block}}#at-{c["key"]}:checked~.plabels label[for="at-{c["key"]}"]{{background:var(--primary);color:#fff}}\n' for c in CATS)
os.makedirs(OUT + 'admin', exist_ok=True)
for name, label, fn in ADMIN:
    head = f'<title>{label} | آریو فولاد</title><meta name="robots" content="noindex,nofollow"><link rel="icon" type="image/svg+xml" href="/images/favicon.svg">'
    html = page(fn(), head, 900).replace('</style>', ADMIN_CSS + '</style>')
    html = re.sub(r'@(Admin[A-Za-z]+)', r'\1.html', html).replace('</body>', ADMIN_JS + '</body>')
    open(OUT + 'admin/' + name + '.html', 'w').write(html)
