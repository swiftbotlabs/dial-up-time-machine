/* Dial-Up Time Machine. Plain JS, no dependencies.
   Every page shown comes from https://web.archive.org (the Internet Archive's Wayback Machine). */
(function () {
  "use strict";

  var DATA = window.NOSTALGIA_DATA || [];
  var FIRST = 1996, LAST = 2012;
  var LOAD_TIMEOUT_MS = 25000;
  var SOFT_REVEAL_MS = 8000;
  var $ = function (id) { return document.getElementById(id); };

  var el = {
    browser: $("browser"), tbTitle: $("tbTitle"), tabs: $("tabs"), links: $("links"),
    addr: $("addr"), addrForm: $("addrForm"), back: $("backBtn"), fwd: $("fwdBtn"),
    reload: $("reloadBtn"), home: $("homeBtn"), stop: $("stopBtn"),
    viewport: $("viewport"), scaler: $("scaler"), frame: $("frame"), curtain: $("curtain"),
    intro: $("intro"), introDial: $("introDial"), introYear: $("introYear"),
    hs: $("handshake"), termLog: $("termLog"), skipHs: $("skipHs"),
    fail: $("fail"), failMsg: $("failMsg"), failSites: $("failSites"), showAnyway: $("showAnyway"), failLink: $("failLink"), retry: $("retryBtn"),
    status: $("status"), speed: $("speed"), zoom: $("zoomBtn"), wbLink: $("wbLink"),
    lcdYear: $("lcdYear"), leds: $("leds"), modemLine: $("modemLine"), dial: $("dialBtn"),
    ticks: $("ticks"), needle: $("needle"), range: $("yearRange"), prev: $("prevYear"), next: $("nextYear"),
    facts: $("facts"), factsYear: $("factsYear"), snapinfo: $("snapinfo"),
    sound: $("soundBtn"), audio: $("dialAudio"), mfav: document.querySelector(".m-fav")
  };

  var state = {
    dialYear: 1999,       // year on the dial
    year: null,           // year we are connected to
    cur: null,            // current entry {year, idx} or {year, url}
    hist: [], hIdx: -1,
    zoomed: false,
    sound: true,
    loadToken: 0,
    timer: null,
    reveal: null,
    hsTimers: []
  };

  function yearData(y) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].year === y) return DATA[i];
    return null;
  }
  function era(y) { return y <= 1999 ? "netscape" : (y <= 2006 ? "ie" : "tabs"); }
  function nativeWidth(y) { var e = era(y); return e === "netscape" ? 800 : (e === "ie" || y < 2010 ? 1024 : 1200); }
  function conn(y) {
    if (y <= 1997) return { name: "28.8k modem", short: "28.8k", kBps: 3.4, reveal: 7000, dial: true, connect: "CONNECT 28800/ARQ/V34/LAPM/V42BIS", num: "555-0196" };
    if (y <= 2001) return { name: "56k modem", short: "56k", kBps: 5.3, reveal: 5000, dial: true, connect: "CONNECT 49333/ARQ/V90/LAPM/V42BIS", num: "555-0156" };
    if (y <= 2005) return { name: "768k DSL", short: "DSL", kBps: 90, reveal: 2200, dial: false };
    return { name: "6 Mbit cable", short: "Cable", kBps: 700, reveal: 1100, dial: false };
  }
  function pageKB(y) { return y <= 1999 ? 48 : (y <= 2006 ? 160 : 420); }

  /* ---------- tuner ---------- */
  function buildTicks() {
    var narrow = el.ticks.clientWidth < 620;
    el.ticks.innerHTML = "";
    for (var y = FIRST; y <= LAST; y++) {
      var t = document.createElement("div");
      t.className = "tick" + (y === state.dialYear ? " sel" : "");
      t.style.left = ((y - FIRST) / (LAST - FIRST) * 100) + "%";
      var showLabel = !narrow || (y - FIRST) % 4 === 0;
      if (showLabel) {
        var b = document.createElement("b");
        b.textContent = narrow ? "'" + String(y).slice(2) : String(y);
        t.appendChild(b);
      } else {
        t.className += " minor";
      }
      el.ticks.appendChild(t);
    }
    placeNeedle();
  }
  function placeNeedle() {
    var w = el.ticks.clientWidth;
    var x = 30 + (state.dialYear - FIRST) / (LAST - FIRST) * w;
    el.needle.style.left = x + "px";
  }
  function setDialYear(y, fromRange) {
    y = Math.max(FIRST, Math.min(LAST, y | 0));
    state.dialYear = y;
    if (!fromRange) el.range.value = String(y);
    el.range.setAttribute("aria-valuetext", String(y));
    el.lcdYear.textContent = String(y);
    el.introYear.textContent = String(y);
    var c = conn(y);
    el.modemLine.textContent = state.year === y ? connectedLine(y) : c.name + (c.dial ? ": ready to dial" : ": ready");
    el.dial.textContent = state.year === y ? "Redial " + y : "Dial in to " + y;
    var ticks = el.ticks.children;
    for (var i = 0; i < ticks.length; i++) ticks[i].classList.toggle("sel", (FIRST + i) === y);
    placeNeedle();
    renderFacts(y);
  }
  function connectedLine(y) { var c = conn(y); return c.dial ? "Online: " + c.connect.replace("CONNECT ", "") : "Online: " + c.name + ", always on"; }

  /* ---------- facts ---------- */
  function renderFacts(y) {
    var d = yearData(y);
    el.factsYear.textContent = String(y);
    el.facts.innerHTML = "";
    if (!d) return;
    d.facts.forEach(function (f) {
      var li = document.createElement("li");
      if (f.num) { var n = document.createElement("span"); n.className = "big-num"; n.textContent = f.num; li.appendChild(n); }
      li.appendChild(document.createTextNode(f.t));
      var s = document.createElement("span"); s.className = "src";
      s.appendChild(document.createTextNode("Source: "));
      var a = document.createElement("a"); a.href = f.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = f.src;
      s.appendChild(a);
      if (f.url2) {
        s.appendChild(document.createTextNode(" ("));
        var a2 = document.createElement("a"); a2.href = f.url2; a2.target = "_blank"; a2.rel = "noopener noreferrer"; a2.textContent = f.src2 || "data";
        s.appendChild(a2); s.appendChild(document.createTextNode(")"));
      }
      li.appendChild(s);
      el.facts.appendChild(li);
    });
  }

  /* ---------- browser chrome ---------- */
  function applyEra(y) {
    var e = era(y);
    el.browser.classList.remove("era-netscape", "era-ie", "era-tabs");
    el.browser.classList.add("era-" + e);
    el.addr.previousElementSibling.textContent = e === "netscape" ? "Location:" : "Address";
    if (el.mfav) el.mfav.textContent = e === "netscape" ? "Bookmarks" : "Favorites";
    el.speed.textContent = conn(y).name;
    buildSiteButtons(y);
    layout();
  }
  function buildSiteButtons(y) {
    var d = yearData(y); var e = era(y);
    el.links.innerHTML = ""; el.tabs.innerHTML = "";
    if (!d) return;
    if (e !== "tabs") {
      var lab = document.createElement("span"); lab.className = "lb-label";
      lab.textContent = e === "netscape" ? "Bookmarks:" : "Links";
      el.links.appendChild(lab);
      el.links.hidden = false;
    } else {
      el.links.hidden = true;
    }
    d.sites.forEach(function (s, i) {
      if (e === "tabs") {
        var t = document.createElement("button");
        t.type = "button"; t.className = "tab"; t.setAttribute("role", "tab");
        t.textContent = s.name; t.title = s.name + " in " + y;
        t.addEventListener("click", function () { go({ year: y, idx: i }, true); });
        el.tabs.appendChild(t);
      } else {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = s.name; b.title = s.name + " in " + y;
        b.addEventListener("click", function () { go({ year: y, idx: i }, true); });
        el.links.appendChild(b);
      }
    });
  }
  function markCurrent() {
    var idx = state.cur && state.cur.idx != null ? state.cur.idx : -1;
    Array.prototype.forEach.call(el.links.querySelectorAll("button"), function (b, i) { b.setAttribute("aria-current", i === idx ? "true" : "false"); });
    Array.prototype.forEach.call(el.tabs.querySelectorAll(".tab"), function (t, i) { t.setAttribute("aria-selected", i === idx ? "true" : "false"); });
  }
  function updateNavButtons() {
    el.back.disabled = state.hIdx <= 0;
    el.fwd.disabled = state.hIdx >= state.hist.length - 1;
    el.reload.disabled = el.home.disabled = !state.cur;
  }

  /* ---------- layout / zoom ---------- */
  function layout() {
    var y = state.year || state.dialYear;
    var nw = nativeWidth(y);
    var vw = el.viewport.clientWidth, vh = el.viewport.clientHeight;
    if (!vw || !vh) return;
    var scale = Math.min(1, vw / nw);
    if (scale >= 0.999) {
      el.zoom.parentNode.hidden = true;
      state.zoomed = false; el.viewport.classList.remove("zoomed");
      el.frame.style.width = vw + "px"; el.frame.style.height = vh + "px";
      el.scaler.style.transform = "none";
      return;
    }
    el.zoom.parentNode.hidden = false;
    if (state.zoomed) {
      el.viewport.classList.add("zoomed");
      el.frame.style.width = nw + "px"; el.frame.style.height = vh + "px";
      el.scaler.style.transform = "none";
      el.zoom.textContent = "Fit width"; el.zoom.setAttribute("aria-pressed", "true");
    } else {
      el.viewport.classList.remove("zoomed");
      el.frame.style.width = nw + "px"; el.frame.style.height = Math.ceil(vh / scale) + "px";
      el.scaler.style.transform = "scale(" + scale.toFixed(4) + ")";
      el.zoom.textContent = "Tap to zoom 1:1"; el.zoom.setAttribute("aria-pressed", "false");
    }
  }

  /* ---------- loading pages ---------- */
  function entryUrl(en) {
    if (en.url) return en.url;
    return yearData(en.year).sites[en.idx].url;
  }
  function entryTs(en) {
    if (en.url) return String(en.year) + "0701";
    return yearData(en.year).sites[en.idx].ts;
  }
  function entryName(en) {
    if (en.url) return en.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return yearData(en.year).sites[en.idx].name;
  }
  function waybackUrl(en, raw) {
    return "https://web.archive.org/web/" + entryTs(en) + (raw ? "if_" : "") + "/" + entryUrl(en);
  }
  function fmtTs(ts) {
    var m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return parseInt(ts.slice(6, 8), 10) + " " + m[parseInt(ts.slice(4, 6), 10) - 1] + " " + ts.slice(0, 4) + ", " + ts.slice(8, 10) + ":" + ts.slice(10, 12) + " UTC";
  }

  function go(en, push) {
    if (state.year !== en.year) { state.year = en.year; applyEra(en.year); setDialYear(en.year); }
    if (push) {
      state.hist = state.hist.slice(0, state.hIdx + 1);
      state.hist.push(en); state.hIdx = state.hist.length - 1;
    }
    state.cur = en;
    markCurrent(); updateNavButtons();
    load(en);
  }

  function stopReveal(done) {
    if (state.reveal) { cancelAnimationFrame(state.reveal.raf); state.reveal = null; }
    el.curtain.classList.remove("run");
    el.curtain.style.top = "0";
    if (done) setDone();
  }
  function setDone() {
    if (!state.loaded) { el.status.textContent = "Waiting for the last pieces from web.archive.org..."; return; }
    el.browser.classList.remove("busy");
    el.status.textContent = era(state.year) === "netscape" ? "Document: Done" : "Done";
  }

  function load(en) {
    var token = ++state.loadToken;
    clearTimeout(state.timer); clearTimeout(state.softTimer);
    stopReveal(false);
    state.loaded = false; state.revealStarted = false;
    el.fail.hidden = true; el.intro.hidden = true;
    var name = entryName(en);
    var e = era(en.year);
    el.tbTitle.textContent = e === "netscape" ? "Navigator - [" + name + "]" : name + " - Web Browser";
    el.addr.value = entryUrl(en);
    el.wbLink.href = waybackUrl(en, false);
    el.failLink.href = waybackUrl(en, false);
    el.browser.classList.add("busy");
    el.status.textContent = "Contacting host: web.archive.org...";
    el.curtain.classList.add("run");
    el.curtain.style.top = "0";
    renderSnapInfo(en);
    try { history.replaceState(null, "", "#" + en.year + (en.idx != null ? "/" + en.idx : "")); } catch (err) { /* ignore */ }

    var t0 = performance.now();
    el.frame.onload = function () {
      if (token !== state.loadToken) return;
      if (!el.frame.getAttribute("src")) return;
      window.__loadMs = Math.round(performance.now() - t0);
      state.loaded = true;
      clearTimeout(state.timer); clearTimeout(state.softTimer);
      if (!state.revealStarted) startReveal(en, token);
      else if (!state.reveal) setDone();
    };
    el.frame.setAttribute("src", waybackUrl(en, true));
    // Big archived pages can keep loading images for a long time: start showing the page anyway.
    state.softTimer = setTimeout(function () {
      if (token === state.loadToken && !state.revealStarted) startReveal(en, token);
    }, SOFT_REVEAL_MS);
    state.timer = setTimeout(function () {
      if (token !== state.loadToken || state.loaded) return;
      showFail(en, "The Wayback Machine is still sending " + name + " after " + (LOAD_TIMEOUT_MS / 1000) + " seconds. Old pages often wait on images that were never archived, so the page may already be readable above.");
    }, LOAD_TIMEOUT_MS);
  }

  function showFail(en, msg) {
    clearTimeout(state.timer);
    el.failMsg.textContent = msg;
    el.failSites.innerHTML = "";
    var d = en && yearData(en.year);
    if (d) d.sites.forEach(function (s, i) {
      if (en.idx === i) return;
      var b = document.createElement("button");
      b.type = "button"; b.textContent = s.name;
      b.addEventListener("click", function () { go({ year: en.year, idx: i }, true); });
      el.failSites.appendChild(b);
    });
    el.fail.hidden = false;
  }

  function startReveal(en, token) {
    state.revealStarted = true;
    var c = conn(en.year), total = pageKB(en.year), dur = c.reveal;
    var t0 = performance.now();
    var label = "Simulated " + c.short + ": ";
    state.reveal = { raf: 0 };
    var chunk = c.dial ? 0.045 : 0.02;
    function frame(now) {
      if (token !== state.loadToken || !state.reveal) return;
      var p = Math.min(1, (now - t0) / dur);
      var stepped = c.dial ? Math.floor(p / chunk) * chunk : p;  // modems arrive in bursts
      el.curtain.style.top = (stepped * 100).toFixed(2) + "%";
      var kb = Math.round(total * p);
      el.status.textContent = label + kb + " KB of " + total + " KB (" + c.kBps + " KB/s)";
      if (p >= 1) { stopReveal(true); return; }
      state.reveal.raf = requestAnimationFrame(frame);
    }
    state.reveal.raf = requestAnimationFrame(frame);
  }

  function renderSnapInfo(en) {
    el.snapinfo.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = entryName(en);
    el.snapinfo.appendChild(document.createTextNode("Now showing: "));
    el.snapinfo.appendChild(b);
    el.snapinfo.appendChild(document.createElement("br"));
    el.snapinfo.appendChild(document.createTextNode(en.url ? "Nearest capture to July " + en.year + "." : "Captured " + fmtTs(entryTs(en)) + "."));
    el.snapinfo.appendChild(document.createTextNode(" "));
    var a = document.createElement("a");
    a.href = waybackUrl(en, false); a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = "View this capture on the Wayback Machine";
    el.snapinfo.appendChild(a);
  }

  /* ---------- the dial-in handshake ---------- */
  function clearHs() { state.hsTimers.forEach(clearTimeout); state.hsTimers = []; }
  function setLeds(on) {
    Array.prototype.forEach.call(el.leds.children, function (i) { i.classList.toggle("on", on.indexOf(i.getAttribute("data-l")) >= 0); });
  }
  var ledBlink = null;
  function blinkData(onIt) {
    clearInterval(ledBlink);
    if (!onIt) return;
    ledBlink = setInterval(function () {
      var base = ["HS", "AA", "CD", "OH", "MR", "TR"];
      if (Math.random() > .4) base.push("RD");
      if (Math.random() > .6) base.push("SD");
      setLeds(base);
    }, 140);
  }

  function dialIn(y) {
    clearHs();
    stopAudio();
    clearTimeout(state.timer);
    state.loadToken++;
    stopReveal(false);
    el.intro.hidden = true; el.fail.hidden = true;
    var c = conn(y);
    var lines, total;
    state.year = null; state.cur = null;
    applyEra(y);
    el.tbTitle.textContent = e3(y);
    el.addr.value = "";
    el.status.textContent = c.dial ? "Dialling..." : "Connecting...";
    el.termLog.textContent = "";
    el.hs.hidden = false;
    el.hs.classList.toggle("noisy", c.dial);
    el.skipHs.textContent = "Skip handshake";
    el.modemLine.textContent = c.dial ? "Dialling..." : "Connecting...";
    if (c.dial) {
      lines = [[0, "ATZ"], [400, "OK"], [900, "ATDT " + c.num], [2200, "RINGING"], [3600, "Handshaking with the year " + y + "..."], [6500, "Negotiating speed..."], [8800, c.connect], [9400, "Welcome to " + y + "."]];
      total = 9800;
      setLeds(["MR", "TR", "OH"]);
      state.hsTimers.push(setTimeout(function () { setLeds(["MR", "TR", "OH", "HS", "AA"]); }, 3600));
      state.hsTimers.push(setTimeout(function () { blinkData(true); }, 8800));
      playAudio();
    } else {
      lines = [[0, "Ethernet link: up"], [500, "DHCP: lease received"], [1000, "Broadband in " + y + ": always on. No dialling needed."], [1600, "Welcome to " + y + "."]];
      total = 2100;
      blinkData(true);
    }
    lines.forEach(function (l) {
      state.hsTimers.push(setTimeout(function () { el.termLog.textContent += (el.termLog.textContent ? "\n" : "") + l[1]; }, l[0]));
    });
    state.hsTimers.push(setTimeout(function () { finishDial(y); }, total));
  }
  function e3(y) { return era(y) === "netscape" ? "Navigator" : "Web Browser"; }
  function finishDial(y) {
    clearHs(); stopAudio();
    el.hs.hidden = true;
    blinkData(true);
    state.hist = []; state.hIdx = -1;
    state.year = null;
    go({ year: y, idx: 0 }, true);
    el.modemLine.textContent = connectedLine(y);
    el.dial.textContent = "Redial " + y;
  }
  function playAudio() {
    if (!state.sound) return;
    try { el.audio.currentTime = 0; var p = el.audio.play(); if (p && p.catch) p.catch(function () { /* autoplay refused: stay silent */ }); } catch (err) { /* ignore */ }
  }
  function stopAudio() { try { el.audio.pause(); } catch (err) { /* ignore */ } }

  /* ---------- address bar ---------- */
  function parseAddress(v) {
    v = String(v || "").trim().slice(0, 200);
    v = v.replace(/^https?:\/\//i, "");
    var m = /^([A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+)(\/[A-Za-z0-9._~!$&'()*+,;=:@%\/?#-]*)?$/.exec(v);
    if (!m) return null;
    var host = m[1].toLowerCase();
    if (!/[a-z]/.test(host.split(".").pop())) return null;   // no bare IP addresses
    return "http://" + host + (m[3] || "/");
  }

  /* ---------- events ---------- */
  el.range.addEventListener("input", function () { setDialYear(parseInt(el.range.value, 10), true); });
  el.prev.addEventListener("click", function () { setDialYear(state.dialYear - 1); });
  el.next.addEventListener("click", function () { setDialYear(state.dialYear + 1); });
  el.dial.addEventListener("click", function () { dialIn(state.dialYear); });
  el.introDial.addEventListener("click", function () { dialIn(state.dialYear); });
  el.skipHs.addEventListener("click", function () { finishDial(state.dialYear); });
  el.back.addEventListener("click", function () { if (state.hIdx > 0) { state.hIdx--; go(state.hist[state.hIdx], false); } });
  el.fwd.addEventListener("click", function () { if (state.hIdx < state.hist.length - 1) { state.hIdx++; go(state.hist[state.hIdx], false); } });
  el.reload.addEventListener("click", function () { if (state.cur) load(state.cur); });
  el.retry.addEventListener("click", function () { if (state.cur) load(state.cur); });
  el.home.addEventListener("click", function () { if (state.year) go({ year: state.year, idx: 0 }, true); });
  el.stop.addEventListener("click", function () {
    clearTimeout(state.timer); clearTimeout(state.softTimer);
    state.revealStarted = true; state.loaded = true;   // like a real Stop button: show what has arrived
    stopReveal(true);
  });
  el.showAnyway.addEventListener("click", function () { el.fail.hidden = true; });
  el.zoom.addEventListener("click", function () { state.zoomed = !state.zoomed; layout(); });
  el.sound.addEventListener("click", function () {
    state.sound = !state.sound;
    el.sound.setAttribute("aria-pressed", state.sound ? "true" : "false");
    el.sound.textContent = state.sound ? "Sound: on" : "Sound: off";
    if (!state.sound) stopAudio();
  });
  el.addrForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var y = state.year || state.dialYear;
    var u = parseAddress(el.addr.value);
    if (!u) { el.status.textContent = "That address doesn't look like a web site (try geocities.com)"; return; }
    if (!state.year) { state.year = null; }
    var d = yearData(y), idx = null;
    if (d) d.sites.forEach(function (s, i) { if (s.url.replace(/\/$/, "") === u.replace(/\/$/, "")) idx = i; });
    go(idx != null ? { year: y, idx: idx } : { year: y, url: u }, true);
  });
  window.addEventListener("resize", function () { buildTicks(); layout(); });
  if (window.ResizeObserver) new ResizeObserver(function () { layout(); }).observe(el.viewport);

  /* ---------- start ---------- */
  var start = 1999;
  var hm = /^#(\d{4})(?:\/(\d))?$/.exec(location.hash || "");
  if (hm && +hm[1] >= FIRST && +hm[1] <= LAST) start = +hm[1];
  applyEra(start);
  buildTicks();
  setDialYear(start);
  setLeds([]);
  updateNavButtons();
  el.status.textContent = "Not connected. Press Dial in.";
  // Test hook: ?autoconnect=YEAR[,site] skips the handshake (used for screenshots).
  var am = /[?&]autoconnect=(\d{4})(?:,(\d))?/.exec(location.search);
  if (am && +am[1] >= FIRST && +am[1] <= LAST) {
    var ay = +am[1], si = am[2] ? +am[2] : 0;
    setDialYear(ay);
    var ad = yearData(ay);
    if (ad && si < ad.sites.length) { blinkData(true); go({ year: ay, idx: si }, true); el.modemLine.textContent = connectedLine(ay); el.dial.textContent = "Redial " + ay; }
  }
})();
