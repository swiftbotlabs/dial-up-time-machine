# Dial-Up Time Machine

An internet nostalgia machine that shows **the real web, not a recreation**. Turn the year dial (1996 to 2012), press **Dial in**, and browse that year's famous sites as they actually were: original pages captured at the time by the Internet Archive and served live by its Wayback Machine, inside period browser chrome that changes with the era.

Built for [poidh bounty #1585: build an internet nostalgia machine](https://poidh.xyz/base/bounty/1585).

- Live: https://apps.swiftbotlab.workers.dev/dialup/
- Source: https://github.com/swiftbotlabs/dial-up-time-machine

## What it does

- **Year dial.** A radio-tuner dial picks the year. Dialling in plays a real dial-up recording (CC0) with a modem terminal log for 1996-2001, or a short always-on broadband hello for 2002-2012. Sound can be switched off.
- **Real archived pages.** Each year offers 4 to 6 famous sites that existed that year. Each loads a specific capture from that year, chosen from the Wayback Machine's index (`tools/lookup.py`, `tools/cdx_fix.py`). Pages are loaded in a sandboxed iframe in the Wayback Machine's `if_` mode (no archive toolbar), so links inside the page stay inside the archive.
- **Era connection speeds.** The page reveals top to bottom at a simulated connection of its year: 28.8k modem (1996-97), 56k modem (1998-2001), DSL (2002-05), cable (2006-12). Press Stop to skip.
- **Period browsers, drawn in CSS.** A grey mid-90s navigator (1996-99), an early-2000s explorer with a blue title bar (2000-06), and a tabbed browser (2007-12). No logos or copied artwork.
- **Your own memories.** Type any address in the location bar and the machine opens the nearest capture of that site from the dialled year.
- **That year in internet history.** Three facts per year, each linked to its source.
- **Fallback.** Big archived pages start showing after 8 seconds even if images are still arriving. If a page has still not finished after 25 seconds, a notice says that if it stays blank the archive didn't answer, and offers the other sites of that year, a retry and a direct Wayback link.
- **Mobile first.** On phones the archived page is scaled to fit; "Tap to zoom 1:1" shows it at its original size with scrolling.

## Run it

Static files, no build step, no dependencies. Serve the folder with any static server, for example:

```
python3 -m http.server 8890
```

Before deploying, replace `OG_BASE_URL` in `index.html` with the site's public base URL (no trailing slash), and `REPO_URL` / `LIVE_URL` with the real links.

For screenshots and testing, `?autoconnect=YEAR` or `?autoconnect=YEAR,N` opens site N of that year without the handshake.

## Privacy and security

No trackers, no analytics, no cookies of our own. A strict Content-Security-Policy allows only our own files, plus frames from `web.archive.org`. Archived pages run in a sandboxed iframe that cannot navigate the top window or open pop-ups.

## Sources

### Archived pages

Every page shown is an archived copy served by the Internet Archive's Wayback Machine (https://web.archive.org). This project is not affiliated with the Internet Archive. Please support it: https://archive.org/donate

| Year | Sites (link to the capture used, capture date) |
|---|---|
| 1996 | [Yahoo!](https://web.archive.org/web/19961128070641/http://www8.yahoo.com/) (19961128), [GeoCities](https://web.archive.org/web/19961022173245/http://www.geocities.com/) (19961022), [AltaVista](https://web.archive.org/web/19960511013133/http://www.altavista.digital.com///) (19960511), [Netscape](https://web.archive.org/web/19961020015116/http://www3.netscape.com/) (19961020) |
| 1997 | [Yahoo!](https://web.archive.org/web/19970630120823/http://www1.yahoo.com/) (19970630), [GeoCities](https://web.archive.org/web/19970702235214/http://www15.geocities.com/) (19970702), [AltaVista](https://web.archive.org/web/19970412071141/http://altavista.digital.com/) (19970412), [eBay](https://web.archive.org/web/19970614001443/http://www.ebay.com/) (19970614) |
| 1998 | [Yahoo!](https://web.archive.org/web/19980703150924/http://www10.yahoo.com/) (19980703), [GeoCities](https://web.archive.org/web/19980425182703/http://geocities.com/) (19980425), [Google](https://web.archive.org/web/19981111184551/http://google.com/) (19981111), [AltaVista](https://web.archive.org/web/19980423064646/http://altavista.digital.com/) (19980423) |
| 1999 | [Yahoo!](https://web.archive.org/web/19990508070818/http://www3.yahoo.com/) (19990508), [Google](https://web.archive.org/web/19990508044928/http://www2.google.com/) (19990508), [Napster](https://web.archive.org/web/19991008215720/http://napster.com/) (19991008), [Amazon.com](https://web.archive.org/web/19990828014913/http://www.amazon.com/?) (19990828), [eBay](https://web.archive.org/web/19990914210630/http://www.ebay.com/?) (19990914), [GeoCities](https://web.archive.org/web/19990224013948/http://www12.geocities.com/) (19990224) |
| 2000 | [Google](https://web.archive.org/web/20000619010423/http://www.google.com/) (20000619), [Yahoo!](https://web.archive.org/web/20000706192913/http://www.yahoo.com/) (20000706), [Napster](https://web.archive.org/web/20000520095021/http://www.napster.com/) (20000520), [eBay](https://web.archive.org/web/20000706192340/http://www.ebay.com/) (20000706) |
| 2001 | [Google](https://web.archive.org/web/20010702035250/http://www.google.com/) (20010702), [Wikipedia](https://web.archive.org/web/20010727112808/http://www.wikipedia.org/) (20010727), [Yahoo!](https://web.archive.org/web/20010702002650/http://www.yahoo.com/) (20010702), [AltaVista](https://web.archive.org/web/20010702034304/http://www.altavista.com/) (20010702) |
| 2002 | [Google](https://web.archive.org/web/20020702204258/http://www.google.com/) (20020702), [Wikipedia](https://web.archive.org/web/20020928181341/http://www.wikipedia.org/) (20020928), [Yahoo!](https://web.archive.org/web/20020702205219/http://www.yahoo.com/) (20020702), [AltaVista](https://web.archive.org/web/20020719005045/http://altavista.com/) (20020719) |
| 2003 | [Google](https://web.archive.org/web/20030623051201/http://www.google.com/) (20030623), [Wikipedia](https://web.archive.org/web/20030612192735/http://www.wikipedia.org/) (20030612), [Amazon.com](https://web.archive.org/web/20031210161012/http://www.amazon.com) (20031210), [Yahoo!](https://web.archive.org/web/20030618011248/http://www.yahoo.com/) (20030618) |
| 2004 | [TheFacebook](https://web.archive.org/web/20040701112527/http://thefacebook.com/) (20040701), [MySpace](https://web.archive.org/web/20040519192432/http://www.myspace.com/) (20040519), [Google](https://web.archive.org/web/20040704065716/http://www.google.com/) (20040704), [Flickr](https://web.archive.org/web/20040701161909/http://flickr.com/) (20040701), [Digg](https://web.archive.org/web/20041209040106/http://digg.com/) (20041209) |
| 2005 | [YouTube](https://web.archive.org/web/20050701080535/http://www.youtube.com/) (20050701), [MySpace](https://web.archive.org/web/20050629094320/http://www.myspace.com/) (20050629), [Digg](https://web.archive.org/web/20050702013254/http://digg.com/) (20050702), [Flickr](https://web.archive.org/web/20050702011717/http://flickr.com/) (20050702), [TheFacebook](https://web.archive.org/web/20050702010335/http://thefacebook.com/) (20050702), [Google](https://web.archive.org/web/20050702073920/http://www.google.com/) (20050702) |
| 2006 | [YouTube](https://web.archive.org/web/20060701054327/http://www.youtube.com/) (20060701), [MySpace](https://web.archive.org/web/20060628220237/http://www.myspace.com/) (20060628), [Digg](https://web.archive.org/web/20060630165144/http://digg.com/) (20060630), [Twitter](https://web.archive.org/web/20060930214639/http://twitter.com/) (20060930), [Wikipedia](https://web.archive.org/web/20060701035604/http://www.wikipedia.org/) (20060701) |
| 2007 | [YouTube](https://web.archive.org/web/20070702141209/http://www.youtube.com/) (20070702), [Facebook](https://web.archive.org/web/20070630042510/http://www.facebook.com/) (20070630), [MySpace](https://web.archive.org/web/20070630151409/http://myspace.com/) (20070630), [Digg](https://web.archive.org/web/20070701121422/http://digg.com/) (20070701), [Twitter](https://web.archive.org/web/20070630155256/http://twitter.com/) (20070630), [Wikipedia](https://web.archive.org/web/20070630230213/http://wikipedia.org/) (20070630) |
| 2008 | [Facebook](https://web.archive.org/web/20080702150317/http://www.facebook.com/) (20080702), [YouTube](https://web.archive.org/web/20080702190938/http://youtube.com/) (20080702), [Twitter](https://web.archive.org/web/20080702151647/http://twitter.com/) (20080702), [Digg](https://web.archive.org/web/20080702194102/http://digg.com/) (20080702), [Wikipedia](https://web.archive.org/web/20080627231933/http://www.wikipedia.org/) (20080627), [MySpace](https://web.archive.org/web/20080702063417/http://www.myspace.com/) (20080702) |
| 2009 | [Facebook](https://web.archive.org/web/20090702021934/http://www.facebook.com/) (20090702), [Twitter](https://web.archive.org/web/20090701230429/http://twitter.com/) (20090701), [YouTube](https://web.archive.org/web/20090702011737/http://www.youtube.com/) (20090702), [reddit](https://web.archive.org/web/20090702035555/http://www.reddit.com/) (20090702), [Wikipedia](https://web.archive.org/web/20090703205641/http://www.wikipedia.org/) (20090703), [Digg](https://web.archive.org/web/20090701210906/http://digg.com/) (20090701) |
| 2010 | [Facebook](https://web.archive.org/web/20100707041838/http://www.facebook.com/) (20100707), [Twitter](https://web.archive.org/web/20100702000625/http://twitter.com//) (20100702), [YouTube](https://web.archive.org/web/20100702001613/http://www.youtube.com/) (20100702), [reddit](https://web.archive.org/web/20100702000718/http://www.reddit.com/) (20100702), [Wikipedia](https://web.archive.org/web/20100701052037/http://www.wikipedia.org/) (20100701), [Google](https://web.archive.org/web/20100702000435/http://www.google.com/) (20100702) |
| 2011 | [Facebook](https://web.archive.org/web/20110701222737/http://www.facebook.com/) (20110701), [Twitter](https://web.archive.org/web/20110701233841/http://twitter.com/) (20110701), [YouTube](https://web.archive.org/web/20110702000453/http://www.youtube.com/) (20110702), [reddit](https://web.archive.org/web/20110701222750/http://www.reddit.com/) (20110701), [Tumblr](https://web.archive.org/web/20110630023337/http://www.tumblr.com/) (20110630), [Google](https://web.archive.org/web/20110701235840/http://www.google.com/) (20110701) |
| 2012 | [Twitter](https://web.archive.org/web/20120701235922/https://twitter.com/) (20120701), [YouTube](https://web.archive.org/web/20120702000432/http://www.youtube.com/) (20120702), [reddit](https://web.archive.org/web/20120702000026/http://www.reddit.com/) (20120702), [Tumblr](https://web.archive.org/web/20120702000305/https://www.tumblr.com/) (20120702) |

Captures were chosen with the Wayback Machine availability API (`https://archive.org/wayback/available`) and the CDX API, closest to 1 July of each year, and only kept when the capture is from that same year.

### Facts

- **1996**: 16.4% of people in the United States used the internet in 1996. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **1996**: Brewster Kahle founded the Internet Archive in May 1996. Its Wayback Machine is serving every page you see here. Source: [Wikipedia: Internet Archive](https://en.wikipedia.org/wiki/Internet_Archive)
- **1996**: Hotmail launched commercially on July 4, 1996, letting people read email from any web browser. Source: [Wikipedia: Outlook.com](https://en.wikipedia.org/wiki/Outlook.com)
- **1997**: 21.6% of people in the United States used the internet in 1997. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **1997**: The term "weblog" was coined by Jorn Barger on December 17, 1997. Source: [Wikipedia: Blog](https://en.wikipedia.org/wiki/Blog)
- **1997**: AuctionWeb renamed its service eBay in September 1997. Source: [Wikipedia: eBay](https://en.wikipedia.org/wiki/EBay)
- **1998**: 30.1% of people in the United States used the internet in 1998. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **1998**: Google was founded in 1998 by Larry Page and Sergey Brin, initially funded by a $100,000 investment from Andy Bechtolsheim in August 1998. Source: [Wikipedia: Google](https://en.wikipedia.org/wiki/Google)
- **1998**: The company that became PayPal was set up in December 1998 by Max Levchin, Peter Thiel and Luke Nosek. Source: [Wikipedia: PayPal](https://en.wikipedia.org/wiki/PayPal)
- **1999**: 35.8% of people in the United States used the internet in 1999. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **1999**: Napster launched in June 1999, created by Shawn Fanning and Sean Parker. Source: [Wikipedia: Napster](https://en.wikipedia.org/wiki/Napster)
- **1999**: Pyra Labs launched Blogger on August 23, 1999. Source: [Wikipedia: Blogger](https://en.wikipedia.org/wiki/Blogger_(service))
- **2000**: 43.1% of people in the United States used the internet in 2000. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **2000**: The dot-com bubble peaked on March 10, 2000, when the NASDAQ Composite index peaked at 5,048. Source: [Wikipedia: Dot-com bubble](https://en.wikipedia.org/wiki/Dot-com_bubble)
- **2000**: Google launched AdWords, its advertising service, in 2000. Source: [Wikipedia: Google Ads](https://en.wikipedia.org/wiki/Google_Ads)
- **2001**: 49.1% of people in the United States used the internet in 2001. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **2001**: Wikipedia launched on January 15, 2001. Source: [Wikipedia: Wikipedia](https://en.wikipedia.org/wiki/Wikipedia)
- **2001**: After copyright lawsuits, Napster was shut down in July 2001. Source: [Wikipedia: Napster](https://en.wikipedia.org/wiki/Napster)
- **2002**: 58.8% of people in the United States used the internet in 2002. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **2002**: The first release of the browser that became Firefox, then named Phoenix, came out on September 23, 2002. Source: [Wikipedia: Firefox](https://en.wikipedia.org/wiki/Firefox)
- **2002**: eBay acquired PayPal on October 3, 2002. Source: [Wikipedia: PayPal](https://en.wikipedia.org/wiki/PayPal)
- **2003**: 61.7% of people in the United States used the internet in 2003. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **2003**: MySpace launched on August 1, 2003. Source: [Wikipedia: MySpace](https://en.wikipedia.org/wiki/Myspace)
- **2003**: Skype released its first public beta on August 29, 2003. Source: [Wikipedia: Skype](https://en.wikipedia.org/wiki/Skype)
- **2004**: 64.8% of people in the United States used the internet in 2004. (Worldwide figures start in 2005.) Source: [World Bank, ITU data: Individuals using the Internet, United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US) ([raw data](https://api.worldbank.org/v2/country/USA/indicator/IT.NET.USER.ZS?date=1996:2004&format=json))
- **2004**: Mark Zuckerberg launched "TheFacebook" on February 4, 2004. Source: [Wikipedia: Facebook](https://en.wikipedia.org/wiki/Facebook)
- **2004**: Gmail launched on April 1, 2004, with 1 GB of storage, far more than rivals offered. Source: [Wikipedia: Gmail](https://en.wikipedia.org/wiki/Gmail)
- **2005**: 15.6% of the world's population used the internet in 2005. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2005**: "Me at the zoo", the first video on YouTube, was uploaded on April 23, 2005. Source: [Wikipedia: Me at the zoo](https://en.wikipedia.org/wiki/Me_at_the_zoo)
- **2005**: Steve Huffman and Alexis Ohanian launched reddit in June 2005. Source: [Wikipedia: reddit](https://en.wikipedia.org/wiki/Reddit)
- **2006**: 17.2% of the world's population used the internet in 2006. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2006**: Twitter, first called twttr, launched in July 2006. Source: [Wikipedia: Twitter](https://en.wikipedia.org/wiki/Twitter)
- **2006**: Google bought YouTube for 1.65 billion US dollars on November 13, 2006. Source: [Wikipedia: YouTube](https://en.wikipedia.org/wiki/YouTube)
- **2007**: 20.2% of the world's population used the internet in 2007. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2007**: The first iPhone went on sale in the United States on June 29, 2007. Source: [Wikipedia: iPhone (1st generation)](https://en.wikipedia.org/wiki/IPhone_(1st_generation))
- **2007**: Tumblr launched in February 2007 and gained 75,000 users within two weeks. Source: [Wikipedia: Tumblr](https://en.wikipedia.org/wiki/Tumblr)
- **2008**: 22.8% of the world's population used the internet in 2008. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2008**: Google Chrome's first public beta came out on September 2, 2008. Source: [Wikipedia: Google Chrome](https://en.wikipedia.org/wiki/Google_Chrome)
- **2008**: Spotify launched in several European markets in October 2008. Source: [Wikipedia: Spotify](https://en.wikipedia.org/wiki/Spotify)
- **2009**: 25.3% of the world's population used the internet in 2009. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2009**: The Bitcoin network started on January 3, 2009, when its first block was mined. Source: [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)
- **2009**: WhatsApp launched in May 2009. Source: [Wikipedia: WhatsApp](https://en.wikipedia.org/wiki/WhatsApp)
- **2010**: 28.4% of the world's population used the internet in 2010. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2010**: The first iPad went on sale in the United States on April 3, 2010. Source: [Wikipedia: iPad (1st generation)](https://en.wikipedia.org/wiki/IPad_(1st_generation))
- **2010**: Instagram launched for iOS in October 2010. Source: [Wikipedia: Instagram](https://en.wikipedia.org/wiki/Instagram)
- **2011**: 30.9% of the world's population used the internet in 2011. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2011**: Twitch launched in public beta on June 6, 2011. Source: [Wikipedia: Twitch](https://en.wikipedia.org/wiki/Twitch_(service))
- **2011**: Google+ launched on June 28, 2011. Source: [Wikipedia: Google+](https://en.wikipedia.org/wiki/Google+)
- **2012**: 33.3% of the world's population used the internet in 2012. Source: [World Bank, ITU data: Individuals using the Internet, World](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=1W) ([raw data](https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?date=2005:2012&format=json))
- **2012**: Facebook went public on Nasdaq on May 18, 2012. Source: [Wikipedia: Initial public offering of Facebook](https://en.wikipedia.org/wiki/Initial_public_offering_of_Facebook)
- **2012**: On December 21, 2012, "Gangnam Style" became the first YouTube video to reach a billion views. Source: [Wikipedia: Gangnam Style](https://en.wikipedia.org/wiki/Gangnam_Style)

The World Bank series "Individuals using the Internet (% of population)" (IT.NET.USER.ZS) is based on ITU data. It has no worldwide aggregate before 2005, so 1996-2004 show the United States figure and 2005-2012 the world figure.

### Media and fonts

- Modem sound: "Dial up connection (short)", Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Dial_up_connection_(short).oga (from PDSounds), CC0 1.0. See `assets/LICENSE-dialup.txt`.
- Fonts: VT323 (The VT323 Project Authors) and Silkscreen (The Silkscreen Project Authors), SIL Open Font License 1.1, bundled from Google Fonts. See `assets/fonts/OFL.txt`.

## Licence

Code: MIT, see `LICENSE`. Made by Swift Bot Labs.
