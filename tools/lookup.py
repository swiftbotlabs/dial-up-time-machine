import json, time, urllib.request, urllib.parse, sys, os
SITES = {
1996:["yahoo.com","geocities.com","altavista.digital.com","amazon.com","netscape.com","cnn.com"],
1997:["yahoo.com","geocities.com","altavista.digital.com","amazon.com","ebay.com","hotmail.com"],
1998:["yahoo.com","geocities.com","google.com","amazon.com","ebay.com","excite.com"],
1999:["yahoo.com","google.com","napster.com","amazon.com","ebay.com","geocities.com"],
2000:["google.com","yahoo.com","ask.com","napster.com","amazon.com","ebay.com"],
2001:["google.com","wikipedia.org","yahoo.com","amazon.com","ebay.com","altavista.com"],
2002:["google.com","wikipedia.org","yahoo.com","amazon.com","friendster.com","ebay.com"],
2003:["google.com","myspace.com","friendster.com","wikipedia.org","amazon.com","yahoo.com"],
2004:["thefacebook.com","myspace.com","google.com","flickr.com","wikipedia.org","digg.com"],
2005:["youtube.com","myspace.com","digg.com","flickr.com","thefacebook.com","google.com"],
2006:["youtube.com","myspace.com","facebook.com","digg.com","twitter.com","wikipedia.org"],
2007:["youtube.com","facebook.com","myspace.com","digg.com","twitter.com","wikipedia.org"],
2008:["facebook.com","youtube.com","twitter.com","digg.com","wikipedia.org","myspace.com"],
2009:["facebook.com","twitter.com","youtube.com","reddit.com","wikipedia.org","digg.com"],
2010:["facebook.com","twitter.com","youtube.com","reddit.com","wikipedia.org","google.com"],
2011:["facebook.com","twitter.com","youtube.com","reddit.com","tumblr.com","google.com"],
2012:["facebook.com","twitter.com","youtube.com","pinterest.com","reddit.com","tumblr.com"],
}
out_path = sys.argv[1]
res = json.load(open(out_path)) if os.path.exists(out_path) else {}
n=0
for y, sites in SITES.items():
    for s in sites:
        k=f"{y}|{s}"
        if k in res and res[k] is not None: continue
        u="https://archive.org/wayback/available?"+urllib.parse.urlencode({"url":"www."+s if not s.startswith("altavista.digital") else s,"timestamp":f"{y}0701"})
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"nostalgia-builder/1.0"}),timeout=30) as r:
                d=json.load(r)
            c=d.get("archived_snapshots",{}).get("closest")
            res[k]= {"ts":c["timestamp"],"url":c["url"],"status":c.get("status")} if c else {}
        except Exception as e:
            print("ERR",k,type(e).__name__, flush=True); res[k]=None
        n+=1
        print(k, res[k] and res[k].get("ts"), flush=True)
        json.dump(res,open(out_path,"w"),indent=1)
        time.sleep(1.2)
print("requests",n)
