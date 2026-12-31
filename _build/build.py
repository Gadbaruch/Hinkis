#!/usr/bin/env python3
"""Writes everything AI and search engines read, from one list: _build/facts.json.

    python3 _build/build.py          from the root of the site

It writes llms.txt, llms-full.txt and sitemap.xml, and the block between
<!-- facts --> and <!-- /facts --> in the pages (address, preview, JSON-LD).
Change a fact in facts.json and run it. Never edit those by hand.
TEN's own guide (ten/llms.txt, ten/about/) is written in the TEN repo.
"""
import html, json, os, re

SITE = 'https://gadbaruch.com/'
F = json.load(open('_build/facts.json'))
P, GAD = F['person'], {'@id': SITE + '#gad'}
PROJECTS = [p for g in F['groups'] for p in g['projects']]
read = lambda f: open(f, encoding='utf-8').read()
def write(f, s):
    if not os.path.exists(f) or read(f) != s:
        open(f, 'w', encoding='utf-8').write(s); print('wrote', f)
where = lambda p: p.get('url') or SITE + p['page']
def find(pattern, s):
    m = re.search(pattern, s)
    return html.unescape(m[1]).strip() if m else ''
def text(s):
    """The readable text of a piece of a page, as markdown."""
    s = re.sub(r'<(script|style|svg|button)\b[\s\S]*?</\1>', '', s)
    s = re.sub(r'<h([1-6])[^>]*>', lambda m: '\n\n' + '#' * min(6, int(m[1]) + 2) + ' ', s)
    s = re.sub(r'<li[^>]*>', '\n- ', s)
    s = re.sub(r'</?(p|div|section|blockquote|ul|ol|h[1-6]|figure|table|tr)\b[^>]*>', '\n\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s))
    s = re.sub(r'[ \t\r\f]+', ' ', '\n'.join(l.strip() for l in s.split('\n')))
    s = re.sub(r'(?<!\n)\n(?!\n|- )', ' ', s)
    return re.sub(r' +([,.;:])', r'\1', re.sub(r'\n{3,}', '\n\n', s)).strip()

# ── Records and articles come from their own pages ───────────
music = json.loads(re.search(r'ld\+json">(.*?)</script>', read('music/index.html'))[1])
RECORDS = [i['item'] for g in music['@graph'] if 'mainEntity' in g for i in g['mainEntity']['itemListElement']]
def article(slug):
    s = read(f'ideas/{slug}/index.html')
    return ({'url': f'{SITE}ideas/{slug}/', 'page': f'ideas/{slug}/',
        'name': find(r'<h1[^>]*>([\s\S]*?)</h1>', s), 'what': find(r'name="description" content="([^"]*)"', s),
        'date': find(r'article-date">(\d{4}(?:-\d\d)*)', s), 'html': s})
ARTICLES = [article(a) for a in F['articles']]

# ── JSON-LD ──────────────────────────────────────────────────
def person(full):
    d = {'@type': 'Person', **GAD, 'name': P['name'], 'url': SITE}
    if full: d.update(alternateName=P['hebrew'], jobTitle=P['job'], description=P['short'],
        image=SITE + 'assets/images/about/share.jpg', sameAs=P['sameAs'],
        knowsAbout=['Music production', 'Electronic music', 'Music software', 'Virtual reality music', 'Live looping', 'Interactive installations'])
    return d
def node(p):
    if p['type'] == 'none': return None
    kind = {'Performance': 'CreativeWork'}.get(p['type'], p['type'])
    d = {'@type': kind, '@id': p.get('ref') or SITE + '#' + p['id'], 'name': p['name'], 'description': p['what'], 'url': where(p)}
    same = [u for n, u in p.get('links', {}).items() if n not in ('A live show', 'Video of the XR show', 'Index for AI', 'TEN for agents', 'Manual')]
    if same: d['sameAs'] = same
    if kind == 'MusicGroup': d.update(genre=p['genre'], foundingDate=p['founded'], foundingLocation='Berlin', founder=GAD,
        album=[{'@type': 'MusicAlbum', 'name': r['name'], 'datePublished': r['datePublished'], 'url': r['url']} for r in RECORDS if r['byArtist']['name'] == p['name']])
    elif kind in ('Organization',): d['founder'] = GAD
    elif kind == 'Brand': pass
    elif kind == 'Service': d['provider'] = GAD
    elif p['id'] in ('jambl', 'patchworld'): d['contributor'] = GAD      # made by a company, not by Gad alone
    else: d['creator'] = GAD
    if p.get('maker'): d['publisher'] = {'@type': 'Organization', 'name': 'FUMU', 'url': SITE + 'fumu/'}
    if 'Application' in kind: d.update(applicationCategory='MultimediaApplication', operatingSystem=p['os'])
    if kind == 'VideoGame': d['gamePlatform'] = 'Web browser'
    if p.get('price') == 'Free' and kind != 'WebSite': d['isAccessibleForFree'] = True
    return d
def by(id): return next(p for p in PROJECTS if p['id'] == id)
def ld(*nodes): return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': [n for n in nodes if n]}, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ── Pages ────────────────────────────────────────────────────
def stamp(page, image, *nodes):
    f = page + 'index.html'; s = read(f)
    s = re.sub(r'[ \t]*<!-- facts -->[\s\S]*?<!-- /facts -->\n', '', s)
    title, desc = find(r'<title>([^<]*)', s), find(r'name="description"\s+content="([^"]*)"', s)
    e = lambda x: html.escape(x, quote=True)
    out = []
    if 'rel="canonical"' not in s: out.append(f'<link rel="canonical" href="{SITE}{page}" />')
    if 'og:title' not in s:
        out += [f'<meta property="og:title" content="{e(title)}" />', f'<meta property="og:description" content="{e(desc)}" />', f'<meta property="og:url" content="{SITE}{page}" />']
    if 'og:image' not in s and image:
        out.append(f'<meta property="og:image" content="{SITE}{image}" />')
        if 'twitter:card' not in s: out.append('<meta name="twitter:card" content="summary_large_image" />')
    if nodes: out.append(ld(*nodes))
    block = '    <!-- facts -->\n' + ''.join('    ' + l + '\n' for l in out) + '    <!-- /facts -->\n'
    s, n = re.subn(r'[ \t]*</head>', lambda m: block + m[0], s, count=1)
    assert n, f + ' has no </head>'
    write(f, s)
me = person(False)
FUMU_TOOLS = [node(p) for p in PROJECTS if p.get('maker') == 'fumu']
stamp('', 'assets/images/share.jpg', {'@type': 'WebSite', '@id': SITE + '#site', 'name': P['name'], 'url': SITE, 'about': GAD, 'inLanguage': 'en'}, person(True), *[node(p) for p in PROJECTS])
stamp('about/', None, {'@type': 'ProfilePage', 'url': SITE + 'about/', 'mainEntity': GAD}, person(True))
stamp('apps/', None, me, *[node(p) for g in F['groups'] if g['id'] == 'use' for p in g['projects']])
stamp('live/', None, me, *[node(by(i)) for i in ('patchy', 'dirty-honkers', 'voice-of-gad', 'workshops', 'polyjam')])
stamp('fumu/', None, me, node(by('fumu')), *FUMU_TOOLS)
stamp('fumu/infinite-crate/', 'assets/images/infinite-crate-hero.jpg', me, node(by('infinite-crate')))
stamp('polyjam/', 'assets/images/polyjam-hero.jpg', me, node(by('polyjam')))
stamp('music/dirty-honkers/', None, me, node(by('dirty-honkers')))
stamp('music/voice-of-gad/', None, me, node(by('voice-of-gad')))
GAMES = {'odd-day': None, 'hero-glyph': None, 'adam-stone': 'games', 'cyber-ball': 'games'}
for g in GAMES:
    stamp(by(g)['page'], 'assets/images/games/' + g + '.jpg' if os.path.exists(f'assets/images/games/{g}.jpg') else None, me, node(by(g)))
for a in ARTICLES:
    stamp(a['page'], None, me, {'@type': 'Article', 'headline': a['name'], 'description': a['what'], 'url': a['url'],
        'author': GAD, 'inLanguage': 'en', **({'datePublished': a['date']} if a['date'] else {})})

# ── llms.txt: short, by what someone wants. llms-full.txt: everything in one file ─
def line(p):
    bits = [p['what'], p['role'] + '.' if p['role'] else '', p.get('os', '') and 'Runs on: ' + p['os'] + '.', (p.get('price', '') + (', ' + p['status'] if p.get('status') else '') + '.') if p.get('price') else '']
    return f"- [{p['name']}]({where(p)}): " + ' '.join(b for b in [bits[0], 'Gad: ' + bits[1][0].lower() + bits[1][1:], *bits[2:]] if b)
short = f"""# {P['name']}

> {P['short']}

The name in Hebrew: {P['hebrew']}. This is the official website. Everything below in one file, with the articles in full: {SITE}llms-full.txt
"""
for g in F['groups']:
    short += f"\n## {g['title']}\n\n" + '\n'.join(line(p) for p in g['projects']) + '\n'
    if g['id'] == 'use':
        short += '\nTo make music for someone in TEN, start with [TEN for agents](https://gadbaruch.com/ten/about/agents.md).\n'
short += '\n## Read\n\n' + '\n'.join(f"- [{a['name']}]({a['url']}): {a['what']}" for a in ARTICLES) + '\n'
short += f"\n## About and contact\n\n- [About Gad]({SITE}about/)\n- [Write to Gad]({SITE}#contact): shows, workshops, records, apps, press\n" + '\n'.join('- ' + u for u in P['sameAs']) + '\n'
write('llms.txt', short)

full = f"# {P['name']}\n\nThe whole site in one file. Short version: {SITE}llms.txt\n\n" + '\n\n'.join(P['long']) + '\n'
for g in F['groups']:
    full += f"\n## {g['title']}\n"
    for p in g['projects']:
        full += f"\n### {p['name']}\n\n{p['what']}\n\n- Gad's role: {p['role']}\n- Address: {where(p)}\n"
        for k, n in (('os', 'Runs on'), ('price', 'Price'), ('status', 'Status')):
            if p.get(k): full += f'- {n}: {p[k]}\n'
        if p.get('maker'): full += '- Made by: FUMU\n'
        full += ''.join(f'- {x}\n' for x in p.get('facts', [])) + ''.join(f'- {n}: {u}\n' for n, u in p.get('links', {}).items())
        if p.get('records'):
            full += '\n' + ''.join(f"- {r['datePublished']}: {r['name']}, by {r['byArtist']['name']}. {r['url']}\n" for r in RECORDS)
full += '\n## Articles\n'
for a in ARTICLES:
    h = a['html']
    body = '\n\n'.join(m[0] for m in (re.search(r'<p class="article-lead"[\s\S]*?</p>', h), re.search(r'<div class="article-body"[\s\S]*?</article>', h)) if m)
    body = re.split(r'<p[^>]*>\s*Continue reading|<a class="idea-card', body)[0]   # not the teasers for other articles
    full += f"\n### {a['name']}\n\n{a['url']}{', ' + a['date'] if a['date'] else ''}\n\n" + text(body) + '\n'
write('llms-full.txt', full)

# ── sitemap.xml ──────────────────────────────────────────────
pages = ['', 'apps/', 'live/', 'music/', 'games/', 'about/', 'music/dirty-honkers/', 'music/voice-of-gad/', 'polyjam/', 'fumu/', 'fumu/infinite-crate/',
         'ten/', 'ten/about/'] + [by(g)['page'] for g in GAMES] + [a['page'] for a in ARTICLES]
for p in pages:
    s = read(p + 'index.html')
    assert not re.search(r'http-equiv="refresh"|<meta[^>]*noindex', s[:20000]), p + ' is a redirect or hidden from search'
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Written by _build/build.py -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{SITE}{p}</loc></url>\n' for p in pages) + '</urlset>\n')
