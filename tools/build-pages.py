#!/usr/bin/env python3
"""안내 글(guide/*.html)과 소개·개인정보처리방침·문의 페이지, sitemap.xml을 만든다.

원본: tools/pages/*.html. 맨 위 주석에 title·desc·kind·date·type(guide|page)을 적는다.
  저장소 폴더에서: python3 tools/build-pages.py
도메인을 연결하면 SITE만 바꾸고 다시 실행한다.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://gamechodae.co.kr/'
NAME = '게임초대장'
VER = '20261203a'
ADS = 'ca-pub-5781805498180631'
KIND_NAMES = {
    'yearend': '연말 모임 초대장', 'newyear': '신년 모임 초대장', 'xmas': '크리스마스 파티 초대장',
    'seollal': '설 연휴 모임 초대장', 'chuseok': '추석 모임 초대장', 'bungae': '번개 모임 초대장',
    'gather': '모임 초대장', 'wedding': '결혼식 청첩장', 'notice': '결혼 알림장',
}


def read_src():
    pages = []
    d = os.path.join(ROOT, 'tools/pages')
    for fn in sorted(os.listdir(d)):
        if not fn.endswith('.html'):
            continue
        s = open(os.path.join(d, fn), encoding='utf-8').read()
        m = re.match(r'\s*<!--(.*?)-->\s*', s, re.S)
        meta = dict(re.findall(r'^\s*(\w+):\s*(.+?)\s*$', m.group(1), re.M))
        meta['slug'] = fn[:-5]
        meta['body'] = s[m.end():].strip()
        meta.setdefault('type', 'guide')
        meta['order'] = int(meta.get('order', 99))
        pages.append(meta)
    return pages


def head(title, desc, url, depth, ld=None):
    up = '../' * depth
    ld_tag = f'\n  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>' if ld else ''
    return f'''<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(desc)}">
  <link rel="canonical" href="{url}">
  <link rel="alternate" type="application/rss+xml" title="{NAME} 가이드" href="{SITE}rss.xml">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{url}">
  <meta property="og:site_name" content="{NAME}">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(desc)}">
  <meta property="og:image" content="{SITE}assets/og/home.png?v=4">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#fff3f5">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/icon/icon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icon/icon-512.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="/assets/icon/icon-180.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dongle:wght@400;700&display=swap">
  <link rel="stylesheet" href="{up}css/invite.css?v={VER}">
  <link rel="stylesheet" href="{up}css/make.css?v={VER}">
  <link rel="stylesheet" href="{up}css/site.css?v={VER}">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADS}" crossorigin="anonymous"></script>{ld_tag}
</head>
<body class="maker">
  <header class="mk-head">
    <a class="mk-home" href="{up}index.html">{NAME}</a>
    <nav class="mk-nav"><a href="{up}guide/">초대장 가이드</a><a href="{up}make.html">만들기</a></nav>
    <div class="hg"><a href="https://nyangtrain.com/" target="_blank" rel="noopener"><img src="/assets/games/nyangtrain.svg" alt="" width="24" height="24">냥이 꼬리기차</a><a href="https://myolong.github.io/haru/" target="_blank" rel="noopener"><img src="/assets/games/bungeo.svg" alt="" width="24" height="24">붕어빵 사장님</a><a href="https://myolong.github.io/parking/" target="_blank" rel="noopener"><img src="/assets/games/parking.svg" alt="" width="24" height="24">주차의 신</a></div>
  </header>
'''


def footer(depth):
    up = '../' * depth
    return f'''  <footer class="site-foot">
    <nav class="foot-kinds"><b>초대장 만들기</b>{''.join(f'<a href="{up}kind.html?k={k}">{v}</a>' for k, v in KIND_NAMES.items())}</nav>
    <nav class="foot-kinds"><b>많이 보는 글</b><a href="{up}guide/how-to-use.html">사용법</a><a href="{up}guide/wedding-invite-message.html">청첩장 인사말</a><a href="{up}guide/wedding-send-message.html">청첩장 보낼 때 인사말</a><a href="{up}guide/yearend-invite-message.html">송년회 초대 문구</a><a href="{up}guide/seollal-family-message.html">설날 가족 모임 안내</a><a href="{up}guide/split-bill-guide.html">모임비 N빵 정산</a></nav>
    <nav><a href="{up}about.html">사이트 소개</a><a href="{up}guide/">초대장 가이드</a><a href="{up}split.html">단톡방 정산기</a><a href="{up}privacy.html">개인정보처리방침</a><a href="{up}contact.html">문의</a></nav>
    <div class="other-game"><p>쉬는 시간에 한 판</p><div class="og-btns"><a href="https://nyangtrain.com/" target="_blank" rel="noopener"><img src="/assets/games/nyangtrain.svg" alt="" width="34" height="34"><span><b>냥이 꼬리기차</b></span></a><a href="https://myolong.github.io/haru/" target="_blank" rel="noopener"><img src="/assets/games/bungeo.svg" alt="" width="34" height="34"><span><b>붕어빵 사장님</b></span></a><a href="https://myolong.github.io/parking/" target="_blank" rel="noopener"><img src="/assets/games/parking.svg" alt="" width="34" height="34"><span><b>주차의 신</b></span></a></div></div>
    <p>© 2026 {NAME}. 게임을 깨면 열리는 무료 모바일 초대장.</p>
  </footer>
'''


FOOTER_RE = re.compile(r'  <footer class="site-foot">.*?</footer>\n', re.S)


def answer_box(text):
    """글 맨 위 '핵심 답' 상자. AI 답변·검색 요약이 첫 문단을 가장 많이 인용하므로 답을 먼저 보여 준다."""
    return f'      <p class="g-answer"><b>핵심 답</b>{html.escape(text)}</p>\n' if text else ''


def llms_txt(guides):
    """AI가 사이트 구성을 한 번에 파악하도록 돕는 /llms.txt (llmstxt.org 형식)."""
    out = [f'# {NAME}', '', '> 받은 사람이 30초 안팎의 미니게임을 깨면 열리는 무료 모바일 초대장 만들기 사이트입니다. 송년회·신년회·크리스마스·설·추석 모임·번개·결혼식 초대장을 가입 없이 1~2분 만에 만들어 카카오톡 링크로 보내고, 회비 계좌·지도·참석 여부까지 한 링크에 담습니다.', '']
    out += [
        '- 초대장 종류 9가지, 미니게임 6가지(받기, 블록 쌓기, 물총 쏘기, 케이크 탑 쌓기, 두더지 톡톡, 문제 맞히기). 세 번 넘게 실패하면 쉬워지고, 결혼식 청첩장·결혼 알림장은 게임을 건너뛸 수 있습니다.',
        '- 회원 가입과 이름·전화번호 수집이 없고, 초대장 내용은 링크 안에 담깁니다. 손님이 여는 초대장 화면에는 광고가 없습니다.',
        '- 인용할 때는 해당 페이지 주소를 출처로 남겨 주세요. 문의: salimdict.help@gmail.com',
        '',
        '## 도구',
        '',
        f'- [초대장 만들기]({SITE}make.html): 종류 고르기 → 날짜·장소·인사말 → 캐릭터 꾸미기 → 게임 고르기 순서로 무료 모바일 초대장을 만듭니다.',
        f'- [단톡방 정산기 · N빵 계산기]({SITE}split.html): 항목별로 나눌 사람과 낸 사람을 골라 술값·2차·택시비를 나누고, 최소 송금으로 누가 누구에게 보낼지 정리합니다. 서버 저장 없이 결과를 링크로 공유합니다.',
    ]
    out.insert(-1 if out[-1] == '' else len(out), f'- [마음 뽑기]({SITE}maeum.html): 손잡이를 돌려 오늘 할 작은 다정함을 뽑고, 쪽지를 캡슐이나 하루 하나씩 뽑는 선물 뽑기통에 담아 링크로 보내는 무료 놀이입니다.')
    out += [f'- [{v} 예시]({SITE}kind.html?k={k})' for k, v in KIND_NAMES.items()]
    out += ['', '## 초대장 가이드', '']
    out += [f"- [{g['title']}]({SITE}guide/{g['slug']}.html): {g.get('answer') or g['desc']}" for g in guides]
    out += ['', '## 사이트 정보', '', f'- [사이트 소개]({SITE}about.html)', f'- [문의]({SITE}contact.html)', '']
    return '\n'.join(out)


def main():
    pages = read_src()
    guides = sorted([p for p in pages if p['type'] == 'guide'], key=lambda p: (p['order'], p['slug']))
    os.makedirs(os.path.join(ROOT, 'guide'), exist_ok=True)
    # 안내 글
    for i, g in enumerate(guides):
        url = f"{SITE}guide/{g['slug']}.html"
        ld = {'@context': 'https://schema.org', '@type': 'Article', 'headline': g['title'], 'description': g['desc'],
              'datePublished': g['date'], 'dateModified': g.get('updated', g['date']), 'inLanguage': 'ko',
              'author': {'@type': 'Organization', 'name': NAME}, 'publisher': {'@type': 'Organization', 'name': NAME},
              'mainEntityOfPage': url}
        if g.get('answer'):
            ld['abstract'] = g['answer']
        kind = g.get('kind')
        cta = ''
        if kind == 'split':
            cta = '''      <aside class="g-cta">
        <p><b>단톡방 정산기</b>, 술 안 마신 사람 빼고 N빵까지 1분이면 끝나요.</p>
        <a class="btn primary" href="../split.html">정산기 바로 쓰기</a>
      </aside>
'''
        elif kind in KIND_NAMES:
            cta = f'''      <aside class="g-cta">
        <p><b>{KIND_NAMES[kind]}</b>, 문구만 고르면 1분이면 끝나요.</p>
        <a class="btn primary" href="../make.html?k={kind}">무료로 만들기</a>
        <a class="btn" href="../kind.html?k={kind}">예시 보기</a>
      </aside>
'''
        others = [o for o in guides if o is not g]
        same = [o for o in others if o.get('kind') == kind]
        rest = [others[(i + k) % len(others)] for k in range(len(others))]
        rel = []
        for o in same + rest:
            if o not in rel:
                rel.append(o)
        rel = rel[:5]
        rel_html = ''.join(f'<li><a href="{o["slug"]}.html">{html.escape(o["title"])}</a></li>' for o in rel)
        upd = f' · 수정 {g["updated"]}' if g.get('updated') else ''
        out = head(f"{g['title']} | {NAME}", g['desc'], url, 1, ld) + f'''  <main class="site guide-page">
    <a class="back" href="./">‹ 초대장 가이드 전체</a>
    <article class="guide">
      <h1>{html.escape(g['title'])}</h1>
      <p class="g-date">작성 {g['date']}{upd}</p>
{answer_box(g.get('answer'))}{g['body']}
{cta}    </article>
    <section class="g-rel"><h2>함께 보면 좋은 글</h2><ul>{rel_html}</ul></section>
  </main>
''' + footer(1) + '</body>\n</html>\n'
        open(os.path.join(ROOT, 'guide', g['slug'] + '.html'), 'w', encoding='utf-8').write(out)
    # 가이드 목록
    items = ''.join(f'<li><a href="{g["slug"]}.html"><b>{html.escape(g["title"])}</b><small>{html.escape(g["desc"])}</small></a></li>' for g in guides)
    out = head(f'초대장 가이드 - 모임 초대 문구·공지·회비 안내 예시 | {NAME}', '송년회·신년회·크리스마스·명절 모임·번개·결혼식 초대 문구와 모임 공지, 회비 안내, 참석 여부 받는 법을 예시와 함께 정리했어요.', f'{SITE}guide/', 1) + f'''  <main class="site guide-page">
    <section class="intro"><h1>초대장 가이드</h1><p>초대 문구 예시부터 공지·회비·참석 여부 받기까지, 모임 준비에 바로 쓰는 글을 모았어요.</p></section>
    <nav class="g-kinds"><b>종류별 초대장 예시</b>{''.join(f'<a class="chip" href="../kind.html?k={k}">{v}</a>' for k, v in KIND_NAMES.items())}</nav>
    <ul class="g-list">{items}</ul>
  </main>
''' + footer(1) + '</body>\n</html>\n'
    open(os.path.join(ROOT, 'guide', 'index.html'), 'w', encoding='utf-8').write(out)
    open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf-8').write(llms_txt(guides))
    # 소개·개인정보·문의
    for p in [p for p in pages if p['type'] == 'page']:
        url = f"{SITE}{p['slug']}.html"
        pld = None
        if p['slug'] == 'about':
            pld = {'@context': 'https://schema.org', '@type': 'AboutPage', 'name': p['title'], 'url': url, 'inLanguage': 'ko',
                   'about': {'@type': 'Organization', '@id': SITE + '#org', 'name': NAME, 'url': SITE,
                             'logo': SITE + 'assets/icon/icon-512.png', 'email': 'salimdict.help@gmail.com'}}
        out = head(f"{p['title']} | {NAME}", p['desc'], url, 0, pld) + f'''  <main class="site guide-page">
    <article class="guide">
      <h1>{html.escape(p['title'])}</h1>
{p['body']}
    </article>
  </main>
''' + footer(0) + '</body>\n</html>\n'
        open(os.path.join(ROOT, p['slug'] + '.html'), 'w', encoding='utf-8').write(out)
    # 기존 페이지에 바닥글 넣기(있으면 바꾸기)
    for fn in ['index.html', 'kind.html', 'make.html', 'split.html']:
        f = os.path.join(ROOT, fn)
        s = open(f, encoding='utf-8').read()
        s = FOOTER_RE.sub('', s)
        s = s.replace('  </main>\n', '  </main>\n' + footer(0), 1)
        open(f, 'w', encoding='utf-8').write(s)
    # RSS(가이드 글, 최신순)
    from email.utils import format_datetime
    from datetime import datetime, timezone, timedelta
    KST = timezone(timedelta(hours=9))
    def rfc(d):
        return format_datetime(datetime.strptime(d, '%Y-%m-%d').replace(hour=9, tzinfo=KST))
    feed = sorted(guides, key=lambda g: (g.get('updated', g['date']), -g['order']), reverse=True)
    items = ''.join(f"""    <item>
      <title>{html.escape(g['title'])}</title>
      <link>{SITE}guide/{g['slug']}.html</link>
      <guid isPermaLink="true">{SITE}guide/{g['slug']}.html</guid>
      <description>{html.escape(g['desc'])}</description>
      <pubDate>{rfc(g['date'])}</pubDate>
    </item>
""" for g in feed)
    last = max(g.get('updated', g['date']) for g in guides)
    rss = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>{NAME} 가이드</title>
    <link>{SITE}guide/</link>
    <description>모임 초대 문구, 공지·회비 안내, 참석 여부 받는 법을 정리한 글</description>
    <language>ko</language>
    <lastBuildDate>{rfc(last)}</lastBuildDate>
    <atom:link href="{SITE}rss.xml" rel="self" type="application/rss+xml"/>
{items}  </channel>
</rss>
"""
    open(os.path.join(ROOT, 'rss.xml'), 'w', encoding='utf-8').write(rss)
    # 첫 화면에 RSS 알림 링크
    f = os.path.join(ROOT, 'index.html')
    s = open(f, encoding='utf-8').read()
    tag = f'  <link rel="alternate" type="application/rss+xml" title="{NAME} 가이드" href="{SITE}rss.xml">\n'
    if 'application/rss+xml' not in s:
        s = s.replace('  <link rel="canonical"', tag + '  <link rel="canonical"', 1)
        open(f, 'w', encoding='utf-8').write(s)
    # 사이트맵
    sm = open(os.path.join(ROOT, 'sitemap.xml'), encoding='utf-8').read()
    keep = [u for u in re.findall(r'<url>.*?</url>', sm) if '/guide/' not in u and not re.search(r'/(about|privacy|contact)\.html', u)]
    add = [f'<url><loc>{SITE}guide/</loc><lastmod>{max(g.get("updated", g["date"]) for g in guides)}</lastmod></url>']
    add += [f'<url><loc>{SITE}guide/{g["slug"]}.html</loc><lastmod>{g.get("updated", g["date"])}</lastmod></url>' for g in guides]
    add += [f'<url><loc>{SITE}{p["slug"]}.html</loc><lastmod>{p.get("updated", p["date"])}</lastmod></url>' for p in pages if p['type'] == 'page']
    out = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  {u}\n' for u in keep + add) + '</urlset>\n'
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(out)
    print(f'guides {len(guides)}, pages {len([p for p in pages if p["type"] == "page"])}')


if __name__ == '__main__':
    main()
