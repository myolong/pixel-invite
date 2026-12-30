"""짧은 링크 저장소(Supabase)와 사이트가 살아 있는지 확인한다. 읽기만 하고 아무것도 저장하지 않는다.
이상이 있으면 이유를 출력하고 1로 끝난다. 주소와 공개 키는 js/rsvp.js에서 읽는다."""
import json, os, re, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = os.environ.get('SITE', 'https://gamechodae.co.kr/')
PROBE = 'NByIj1hs'  # 2026-12-30에 만든 점검용 캡슐. 지우면 점검이 실패한다
WAIT = float(os.environ.get('WAIT', '20'))
js = open(os.path.join(ROOT, 'js/rsvp.js'), encoding='utf-8').read()
API = os.environ.get('API') or re.search(r"URL_ = '([^']+)'", js)[1]
KEY = re.search(r"KEY = '([^']+)'", js)[1]


def call(url, body=None):
    h = {'User-Agent': 'link-check', 'apikey': KEY, 'Content-Type': 'application/json'} if body else {'User-Agent': 'link-check'}
    req = urllib.request.Request(url, json.dumps(body).encode() if body else None, h)
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode()


def links():
    code = json.loads(call(f'{API}/rest/v1/rpc/link_get', {'p_id': PROBE}))
    if not re.match(r'^[zj]\.', code or ''):
        raise ValueError('점검용 링크의 내용이 비어 있음')


def rsvp():
    if not isinstance(json.loads(call(f'{API}/rest/v1/rpc/rsvp_list', {'p_invite': 'AAAAAAAAAAAA', 'p_key': None})), list):
        raise ValueError('명단 응답 모양이 다름')


def site():
    for f in ['', 'make.html', 'maeum.html', 'maeum-card.html', 'maeum-gift.html']:
        call(SITE + f)


bad = 0
for name, fn in [('짧은 링크', links), ('참석 명단', rsvp), ('사이트 화면', site)]:
    for i in range(3):
        try:
            fn()
            print(f'- {name}: 정상')
            break
        except Exception as e:
            err = f'{type(e).__name__}: {e}'
            if i < 2:
                time.sleep(WAIT)
    else:
        bad = 1
        print(f'- {name}: 안 됨 ({err})')
sys.exit(bad)
