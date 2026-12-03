"""Publish only explicitly curated docs/PUBLIC.md from each product."""
import base64, html, json, pathlib, subprocess
root=pathlib.Path(__file__).resolve().parent
names=['core','code','studio','mcp','projects','personal']
titles={'core':'Core','code':'Code','studio':'Studio','mcp':'MCP','projects':'Projects','personal':'Personal · Kotyk'}
def get(path):
    return json.loads(subprocess.check_output(['gh','api',path],encoding='utf-8'))
def render(md):
    parts=[]
    for line in md.splitlines():
        if line.startswith('# '): parts.append('<h1>'+html.escape(line[2:])+'</h1>')
        elif line.startswith('## '): parts.append('<h2>'+html.escape(line[3:])+'</h2>')
        elif line.strip(): parts.append('<p>'+html.escape(line)+'</p>')
    return '\n'.join(parts)
def page(title,body,current=''):
    nav=''.join(f'<a href="{n}.html"'+(' aria-current="page"' if n==current else '')+'>'+titles[n]+'</a>' for n in names)
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(title)+' | Aidford</title><link rel="stylesheet" href="../assets/site.css"><link rel="icon" href="../assets/logo.svg"></head><body><header><a class="brand" href="../"><img src="../assets/logo.svg" alt="">aidford<span>.</span></a><nav><a href="../#products">Products</a><a href="./">Docs</a><a href="https://github.com/aidford">GitHub ↗</a></nav></header><main class="doc-layout"><aside class="doc-nav"><a href="./">Overview</a>'+nav+'</aside><article class="doc">'+body+'</article></main><footer><small>Public documentation · development preview</small><a href="../">Home ↗</a></footer></body></html>'
out=root/'docs';out.mkdir(exist_ok=True)
pages={}
for n in names:
    commit=get(f'repos/aidford/{n}/commits/main')['sha']
    blob=get(f'repos/aidford/{n}/contents/docs/PUBLIC.md?ref={commit}')
    md=base64.b64decode(blob['content']).decode('utf-8')
    if not md.startswith('# Aidford '): raise ValueError(n+' missing public document heading')
    source=f'https://github.com/aidford/{n}/blob/{commit}/docs/PUBLIC.md'
    pages[n]=page(titles[n],render(md)+f'<h2>Source</h2><p><a href="{source}">Canonical repository document ↗</a> · revision <code>{commit[:12]}</code>. Private repositories require access.</p>',n)
for n,content in pages.items(): (out/(n+'.html')).write_text(content,encoding='utf-8')
index='<div class="eyebrow">DOCUMENTATION / 06 PRODUCTS</div><h1>Build with Aidford.</h1><p>Canonical documentation lives in each product repository. This portal contains generated public documentation snapshots; internal documentation and private data are not published.</p>'+''.join(f'<a class="tile" href="{n}.html"><strong>{titles[n]} ↗</strong>Overview, setup, boundaries and development status</a>' for n in names)
(out/'index.html').write_text(page('Documentation',index),encoding='utf-8')
print('Generated six documentation pages and index')
