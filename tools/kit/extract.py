"""Pulls the Kit para aplicar content out of plantillas-posgrado.html into kit.json.
Run from the repo root: python3 tools/kit/extract.py"""
import json
from bs4 import BeautifulSoup, NavigableString

s = BeautifulSoup(open('plantillas-posgrado.html', encoding='utf-8').read(), 'html.parser')


def segs(node):
    """Inline content -> list of {t, ph, b, h} segments, with '\n' kept as its own segment."""
    out = []
    for c in node.children:
        if isinstance(c, NavigableString):
            out.append({'t': str(c)})
        elif 'ph' in (c.get('class') or []):
            out.append({'t': c.get_text(), 'ph': True})
        elif 'cv-h' in (c.get('class') or []):
            out.append({'t': '\n'}); out.append({'t': c.get_text(), 'h': True}); out.append({'t': '\n'})
        elif c.name in ('strong', 'b'):
            out.append({'t': c.get_text(), 'b': True})
        else:
            out.extend(segs(c))
    return out


def lines(node):
    """Split segments into lines on newlines."""
    res, cur = [], []
    for sg in segs(node):
        if sg.get('ph') or sg.get('h') or sg.get('b'):
            cur.append(sg); continue
        parts = sg['t'].split('\n')
        for i, p in enumerate(parts):
            if i:
                res.append(cur); cur = []
            if p:
                cur.append({'t': p})
    res.append(cur)
    return res


def lists(scope):
    return [{'t': c.select_one('.req-title').get_text(strip=True),
             'items': [segs(li) for li in c.select('li')]} for c in s.select(scope + ' .req-card')]


def tpls(scope):
    return [{'head': [x.get_text(strip=True) for x in t.select('.template-head span')],
             'lines': lines(t.select_one('.template-body'))} for t in s.select(scope + ' .template')]


lead = lambda scope: s.select_one(scope + ' .lead-p').get_text(' ', strip=True)
table = s.select_one('#cv table')
data = {
    'cv': {'lead': lead('#cv'), 'lists': lists('#cv'),
           'table': {'head': [th.get_text(strip=True) for th in table.select('th')],
                     'rows': [[segs(td) for td in tr.select('td')] for tr in table.select('tbody tr')]},
           'tpl': tpls('#cv')[0]},
    'correo': {'lead': lead('#correo'), 'lists': lists('#correo'), 'tpl': tpls('#correo')},
    'documentos': {'lead': lead('#documentos'), 'lists': lists('#documentos'),
                   'notes': [{'label': n.select_one('.block-label').get_text(strip=True) if n.select_one('.block-label') else '',
                              'p': segs(n.select_one('p'))} for n in s.select('#documentos .notice')]},
    'cartas': {'lead': lead('#cartas'),
               'steps': [{'t': x.select_one('.step-title').get_text(strip=True), 'd': x.select_one('.step-desc').get_text(strip=True)}
                         for x in s.select('#cartas .roadmap-step')]},
}
json.dump(data, open('tools/kit/kit.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
