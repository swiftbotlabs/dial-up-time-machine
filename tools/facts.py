import json
W="https://en.wikipedia.org/wiki/"
US="https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US"
WL="https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W"
us={1996:16.4,1997:21.6,1998:30.1,1999:35.8,2000:43.1,2001:49.1,2002:58.8,2003:61.7,2004:64.8}
wl={2005:15.6,2006:17.2,2007:20.2,2008:22.8,2009:25.3,2010:28.4,2011:30.9,2012:33.3}
def num(y):
    if y in us: return {"num":f"{us[y]}%","t":f"of people in the United States used the internet in {y}. (Worldwide figures start in 2005.)","src":"World Bank, ITU data: Individuals using the Internet, United States","url":US,"src2":"raw data","url2":"https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json"}
    return {"num":f"{wl[y]}%","t":f"of the world's population used the internet in {y}.","src":"World Bank, ITU data: Individuals using the Internet, World","url":WL,"src2":"raw data","url2":"https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json"}
def wp(t,title,label=None): return {"t":t,"src":"Wikipedia: "+(label or title.replace('_',' ')),"url":W+title}
F={
1996:[wp("Brewster Kahle founded the Internet Archive in May 1996. Its Wayback Machine is serving every page you see here.","Internet_Archive"),wp("Hotmail launched commercially on July 4, 1996, letting people read email from any web browser.","Outlook.com")],
1997:[wp("The term \"weblog\" was coined by Jorn Barger on December 17, 1997.","Blog"),wp("AuctionWeb renamed its service eBay in September 1997.","EBay","eBay")],
1998:[wp("Google was founded in 1998 by Larry Page and Sergey Brin, initially funded by a $100,000 investment from Andy Bechtolsheim in August 1998.","Google"),wp("The company that became PayPal was set up in December 1998 by Max Levchin, Peter Thiel and Luke Nosek.","PayPal")],
1999:[wp("Napster launched in June 1999, created by Shawn Fanning and Sean Parker.","Napster"),wp("Pyra Labs launched Blogger on August 23, 1999.","Blogger_(service)","Blogger")],
2000:[wp("The dot-com bubble peaked on March 10, 2000, when the NASDAQ Composite index peaked at 5,048.","Dot-com_bubble"),wp("Google launched AdWords, its advertising service, in 2000.","Google_Ads")],
2001:[wp("Wikipedia launched on January 15, 2001.","Wikipedia"),wp("After copyright lawsuits, Napster was shut down in July 2001.","Napster")],
2002:[wp("The first release of the browser that became Firefox, then named Phoenix, came out on September 23, 2002.","Firefox"),wp("eBay acquired PayPal on October 3, 2002.","PayPal")],
2003:[wp("MySpace launched on August 1, 2003.","Myspace","MySpace"),wp("Skype released its first public beta on August 29, 2003.","Skype")],
2004:[wp("Mark Zuckerberg launched \"TheFacebook\" on February 4, 2004.","Facebook"),wp("Gmail launched on April 1, 2004, with 1 GB of storage, far more than rivals offered.","Gmail")],
2005:[wp("\"Me at the zoo\", the first video on YouTube, was uploaded on April 23, 2005.","Me_at_the_zoo"),wp("Steve Huffman and Alexis Ohanian launched reddit in June 2005.","Reddit","reddit")],
2006:[wp("Twitter, first called twttr, launched in July 2006.","Twitter"),wp("Google bought YouTube for 1.65 billion US dollars on November 13, 2006.","YouTube")],
2007:[wp("The first iPhone went on sale in the United States on June 29, 2007.","IPhone_(1st_generation)","iPhone (1st generation)"),wp("Tumblr launched in February 2007 and gained 75,000 users within two weeks.","Tumblr")],
2008:[wp("Google Chrome's first public beta came out on September 2, 2008.","Google_Chrome"),wp("Spotify launched in several European markets in October 2008.","Spotify")],
2009:[wp("The Bitcoin network started on January 3, 2009, when its first block was mined.","Bitcoin"),wp("WhatsApp launched in May 2009.","WhatsApp")],
2010:[wp("The first iPad went on sale in the United States on April 3, 2010.","IPad_(1st_generation)","iPad (1st generation)"),wp("Instagram launched for iOS in October 2010.","Instagram")],
2011:[wp("Twitch launched in public beta on June 6, 2011.","Twitch_(service)","Twitch"),wp("Google+ launched on June 28, 2011.","Google+")],
2012:[wp("Facebook went public on Nasdaq on May 18, 2012.","Initial_public_offering_of_Facebook","Initial public offering of Facebook"),wp("On December 21, 2012, \"Gangnam Style\" became the first YouTube video to reach a billion views.","Gangnam_Style")],
}
out={str(y):[num(y)]+F[y] for y in range(1996,2013)}
json.dump(out,open("work/facts.json","w"),indent=1,ensure_ascii=False)
print(sum(len(v) for v in out.values()))
