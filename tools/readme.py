import json
s=open('app/data.js').read(); d=json.loads(s[s.index('['):s.rindex(']')+1])
rows=[]
for y in d:
    sites=", ".join(f"[{x['name']}](https://web.archive.org/web/{x['ts']}/{x['url']}) ({x['ts'][:8]})" for x in y['sites'])
    rows.append(f"| {y['year']} | {sites} |")
facts=[]
for y in d:
    for f in y['facts']:
        t=(f.get('num','')+' '+f['t']).strip()
        facts.append(f"- **{y['year']}**: {t} Source: [{f['src']}]({f['url']})" + (f" ([raw data]({f['url2']}))" if f.get('url2') else ""))
tpl=open('tools/README.tpl.md').read()
open('app/README.md','w').write(tpl.replace('{{SITES}}',"\n".join(rows)).replace('{{FACTS}}',"\n".join(facts)))
print("ok")
