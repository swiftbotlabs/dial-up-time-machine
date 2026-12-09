import json, time, urllib.request, urllib.parse, sys
p=sys.argv[1]; res=json.load(open(p)); n=0
for k,v in list(res.items()):
    y,s=k.split("|")
    if v and v.get("ts","")[:4]==y: continue
    host = s if s.startswith("altavista.digital") else "www."+s
    q=urllib.parse.urlencode({"url":host+"/","from":y,"to":y,"filter":"statuscode:200","collapse":"timestamp:6","output":"json","limit":"12"})
    u="https://web.archive.org/cdx/search/cdx?"+q
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"nostalgia-builder/1.0"}),timeout=40) as r:
            rows=json.load(r)
        rows=rows[1:]
        if rows:
            pick=rows[len(rows)//2]
            res[k]={"ts":pick[1],"url":"http://web.archive.org/web/%s/%s"%(pick[1],pick[2]),"status":"200","orig":pick[2],"alts":[r[1] for r in rows][:6]}
        else: res[k]={}
    except Exception as e:
        print("ERR",k,type(e).__name__,flush=True)
    n+=1; print(k, res[k].get("ts") if res[k] else res[k], flush=True)
    json.dump(res,open(p,"w"),indent=1); time.sleep(1.5)
print("requests",n)
