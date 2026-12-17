var Gh = {};
const x = "u" > typeof window ? window : void 0,
    qe = "u" > typeof globalThis ? globalThis : x,
    je = qe ? .navigator,
    C = qe ? .document,
    ce = qe ? .location,
    Ai = qe ? .fetch,
    Zo = qe ? .XMLHttpRequest && "withCredentials" in new qe.XMLHttpRequest ? qe.XMLHttpRequest : void 0,
    Ga = qe ? .AbortController,
    qh = qe ? .CompressionStream,
    Ve = je ? .userAgent,
    si = typeof globalThis < "u" ? globalThis : x;
si && typeof self > "u" && (si.self = si), si && typeof File > "u" && (si.File = function() {});
const q = x ? ? {},
    Wh = "0.13.1",
    Dt = {
        DEBUG: !1,
        LIB_VERSION: Wh,
        LIB_NAME: "browser-common"
    };
var xt = (function(e) {
        return e.AnonymousId = "anonymous_id", e.DistinctId = "distinct_id", e.Props = "props", e.EnablePersonProcessing = "enable_person_processing", e.PersonMode = "person_mode", e.FeatureFlagDetails = "feature_flag_details", e.FeatureFlags = "feature_flags", e.FeatureFlagPayloads = "feature_flag_payloads", e.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", e.BootstrapFeatureFlags = "bootstrap_feature_flags", e.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", e.OverrideFeatureFlags = "override_feature_flags", e.Queue = "queue", e.AiQueue = "ai_queue", e.AiCaptureQueue = "ai_capture_queue", e.LogsQueue = "logs_queue", e.OptedOut = "opted_out", e.SessionId = "session_id", e.SessionStartTimestamp = "session_start_timestamp", e.SessionLastTimestamp = "session_timestamp", e.PersonProperties = "person_properties", e.GroupProperties = "group_properties", e.InstalledAppBuild = "installed_app_build", e.InstalledAppVersion = "installed_app_version", e.SessionReplay = "session_replay", e.PushRegistered = "push_registered", e.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", e.SurveyLastSeenDate = "survey_last_seen_date", e.SurveysInProgress = "surveys_in_progress", e.SurveysSeen = "surveys_seen", e.Surveys = "surveys", e.RemoteConfig = "remote_config", e.FlagsEndpointWasHit = "flags_endpoint_was_hit", e.DeviceId = "device_id", e
    })({}),
    po = (function(e) {
        return e.GZipJS = "gzip-js", e.Base64 = "base64", e
    })({});
const Vh = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
    Jh = ["token"];

function B(e, t) {
    return e.indexOf(t) !== -1
}
const js = function(e) {
        return e.trim()
    },
    fo = function(e) {
        return e.replace(/^\$/, "")
    };

function Zu(e) {
    var t;
    const s = [];
    return (t = JSON.stringify(e, function(i, r) {
        if (typeof r == "bigint") return r.toString();
        if (typeof r != "function" && typeof r != "symbol") {
            if (r instanceof Error) return {
                name: r.name,
                message: r.message,
                stack: r.stack
            };
            if (r && typeof r == "object") {
                for (; s.length > 0 && s[s.length - 1] !== this;) s.pop();
                if (s.includes(r)) return "[Circular]";
                s.push(r)
            }
            return r
        }
    })) !== null && t !== void 0 ? t : "null"
}
const Qu = Object.prototype,
    Gr = Qu.hasOwnProperty,
    qr = Qu.toString,
    M = Array.isArray || function(e) {
        return qr.call(e) === "[object Array]"
    },
    ge = e => typeof e == "function",
    V = e => e === Object(e) && !M(e),
    Ze = e => {
        if (V(e)) {
            for (const t in e)
                if (Gr.call(e, t)) return !1;
            return !0
        }
        return !1
    },
    k = e => e === void 0,
    G = e => qr.call(e) == "[object String]",
    wi = e => G(e) && e.trim().length === 0,
    _e = e => e === null,
    W = e => k(e) || _e(e),
    xe = e => qr.call(e) == "[object Number]" && e == e,
    At = e => xe(e) && e > 0,
    Ke = e => qr.call(e) === "[object Boolean]",
    Kh = e => B(Vh, e),
    Xh = e => B(Jh, e);

function ec(e) {
    return e === null || typeof e != "object"
}

function xr(e, t) {
    return {}.toString.call(e) === `[object ${t}]`
}

function Js(e) {
    switch ({}.toString.call(e)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
            return !0;
        default:
            return tc(e, Error)
    }
}

function Qo(e) {
    return "u" > typeof Event && tc(e, Event)
}

function tc(e, t) {
    try {
        return e instanceof t
    } catch {
        return !1
    }
}
const Yh = [!0, "true", 1, "1", "yes"],
    yn = e => B(Yh, e),
    Zh = [!1, "false", 0, "0", "no"];

function qa(e, t, s, i, r, n, o) {
    try {
        var a = e[n](o),
            l = a.value
    } catch (u) {
        return void s(u)
    }
    a.done ? t(l) : Promise.resolve(l).then(i, r)
}

function de(e) {
    return function() {
        var t = this,
            s = arguments;
        return new Promise(function(i, r) {
            var n = e.apply(t, s);

            function o(l) {
                qa(n, i, r, o, a, "next", l)
            }

            function a(l) {
                qa(n, i, r, o, a, "throw", l)
            }
            o(void 0)
        })
    }
}
const Qh = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "lightpanda", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
    Xi = new Map,
    Wa = function(e, t = []) {
        if (!e) return !1;
        const s = (function(o, a) {
                let l = "";
                for (let u = 0; a.length > u; u++) {
                    const c = a[u];
                    l += c.length + ":" + c
                }
                return o.length + ":" + o + "|" + a.length + ":" + l
            })(e, t),
            i = Xi.get(s);
        if (i !== void 0) return i;
        const r = e.toLowerCase(),
            n = Qh.concat(t).some(o => r.indexOf(o.toLowerCase()) !== -1);
        return 256 > Xi.size || Xi.clear(), Xi.set(s, n), n
    };

function Et(e, t, s, i, r) {
    return t > s && (i.warn("min cannot be greater than max."), t = s), xe(e) ? e > s ? (i.warn(" cannot be  greater than max: " + s + ". Using max value instead."), s) : t > e ? (i.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (i.warn(" must be a number. using max or fallback. max: " + s + ", fallback: " + r), Et(r ? ? s, t, s, i))
}
var ep = class {
    constructor(e) {
        this.C = {}, this.I = e.I, this.A = Et(e.bucketSize, 0, 100, e.R), this.O = Et(e.refillRate, 0, this.A, e.R), this.$ = Et(e.refillInterval, 0, 864e5, e.R)
    }
    F(e, t) {
        const s = Math.floor((t - e.lastAccess) / this.$);
        s > 0 && (e.tokens = Math.min(e.tokens + s * this.O, this.A), e.lastAccess = e.lastAccess + s * this.$)
    }
    consumeRateLimit(e) {
        var t;
        const s = Date.now(),
            i = String(e);
        let r = this.C[i];
        return r ? this.F(r, s) : (r = {
            tokens: this.A,
            lastAccess: s
        }, this.C[i] = r), r.tokens === 0 || (r.tokens--, r.tokens === 0 && ((t = this.I) === null || t === void 0 || t.call(this, e)), r.tokens === 0)
    }
    stop() {
        this.C = {}
    }
};
const Ii = "Mobile",
    Mi = "Android",
    vo = "Tablet",
    sc = "Android Tablet",
    ic = "iPad",
    rc = "Apple Watch",
    pr = "Safari",
    Wr = "BlackBerry",
    nc = "Samsung Internet",
    fr = "Chrome",
    oc = "Chrome iOS",
    ac = "Internet Explorer",
    lc = "Internet Explorer Mobile",
    uc = "Opera",
    cc = "Microsoft Edge",
    vr = "Firefox",
    dc = "Firefox iOS",
    kr = "Nintendo",
    Sr = "PlayStation",
    Vr = "Xbox",
    hc = "Android Mobile",
    pc = "Mobile Safari",
    bn = "Windows",
    fc = "Windows Phone",
    Va = "Nokia",
    go = "Ouya",
    vc = "Generic tablet",
    _o = "Konqueror",
    gc = "Oculus Browser",
    _c = "Vivaldi",
    mc = "Yandex",
    yc = "Whale",
    bc = "DuckDuckGo",
    wc = "Pale Moon",
    xc = "Waterfox",
    mo = "Brave",
    kc = "Claude",
    Sc = "Codex",
    Ec = "ChatGPT",
    $c = "Google Search App",
    wn = new RegExp("Version/(\\d+(\\.\\d+)?)"),
    xn = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
    tp = new RegExp(Vr, "i"),
    sp = new RegExp("PlayStation \\w+", "i"),
    ip = new RegExp("Nintendo \\w+", "i"),
    ea = new RegExp("BlackBerry|PlayBook|BB10", "i"),
    rp = {
        "NT3.51": "NT 3.11",
        "NT4.0": "NT 4.0",
        "5.0": "2000",
        5.1: "XP",
        5.2: "XP",
        "6.0": "Vista",
        6.1: "7",
        6.2: "8",
        6.3: "8.1",
        6.4: "10",
        "10.0": "10"
    },
    Pc = function(e, t, s, i) {
        return t = t || "", (function(n) {
            return n ? .brave ? mo : null
        })(s) || (i ? .detectGoogleSearchApp && B(e, "GSA/") ? $c : B(e, " OPR/") && B(e, "Mini") ? "Opera Mini" : B(e, " OPR/") ? uc : ea.test(e) ? Wr : B(e, "IEMobile") || B(e, "WPDesktop") ? lc : B(e, "OculusBrowser") ? gc : B(e, "SamsungBrowser") ? nc : B(e, "Edge") || B(e, "Edg/") ? cc : B(e, "Vivaldi/") ? _c : B(e, "YaBrowser/") ? mc : B(e, "Whale/") ? yc : B(e, "DuckDuckGo/") || B(e, "Ddg/") ? bc : B(e, "Claude/") ? kc : B(e, "Codex/") ? Sc : B(e, "ChatGPT/") ? Ec : B(e, "FBIOS") ? "Facebook Mobile" : B(e, "UCWEB") || B(e, "UCBrowser") ? "UC Browser" : B(e, "CriOS") ? oc : B(e, "CrMo") || B(e, fr) ? fr : B(e, Mi) && B(e, pr) ? hc : B(e, "FxiOS") ? dc : B(e.toLowerCase(), _o.toLowerCase()) ? _o : B(e, "Brave/") ? mo : ((n, o) => o && B(o, "Apple") || (function(a) {
            return B(a, pr) && !B(a, fr) && !B(a, Mi)
        })(n))(e, t) ? B(e, Ii) ? pc : pr : B(e, "PaleMoon/") ? wc : B(e, "Waterfox/") ? xc : B(e, vr) ? vr : B(e, "MSIE") || B(e, "Trident/") ? ac : B(e, "Gecko") ? vr : "")
    },
    np = {
        [lc]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [cc]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [fr]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [oc]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [pr]: [wn],
        [pc]: [wn],
        [uc]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [vr]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [dc]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [_o]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Wr]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), wn],
        [hc]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [nc]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [gc]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [_c]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [mc]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [yc]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [mo]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [kc]: [xn],
        [Sc]: [xn],
        [Ec]: [xn],
        [bc]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [wc]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [xc]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [$c]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [ac]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
    },
    op = function(e, t, s, i) {
        const r = Pc(e, t, s, i),
            n = np[r];
        if (k(n)) return null;
        for (let o = 0; n.length > o; o++) {
            const a = e.match(n[o]);
            if (a) return parseFloat(a[a.length - 2])
        }
        return null
    },
    Ja = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), e => [Vr, e && e[1] || ""]],
        [new RegExp(kr, "i"), [kr, ""]],
        [new RegExp(Sr, "i"), [Sr, ""]],
        [ea, [Wr, ""]],
        [new RegExp(bn, "i"), (e, t) => {
            if (/Phone/.test(t) || /WPDesktop/.test(t)) return [fc, ""];
            if (new RegExp(Ii).test(t) && !/IEMobile\b/.test(t)) return ["Windows Mobile", ""];
            const s = /Windows NT ([0-9.]+)/i.exec(t);
            if (s && s[1]) {
                let i = rp[s[1]] || "";
                return /arm/i.test(t) && (i = "RT"), [bn, i]
            }
            return [bn, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, e => e && e[3] ? ["iOS", [e[3], e[4], e[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, e => {
            let t = "";
            return e && e.length >= 3 && (t = k(e[2]) ? e[3] : e[2]), ["watchOS", t]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), e => e && e[2] ? [Mi, [e[2], e[3], e[4] || "0"].join(".")] : [Mi, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, e => {
            const t = ["Mac OS X", ""];
            return e && e[1] && (t[1] = [e[1], e[2], e[3] || "0"].join(".")), t
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
    ],
    Tc = function(e) {
        for (let t = 0; Ja.length > t; t++) {
            const [s, i] = Ja[t], r = s.exec(e), n = r && (ge(i) ? i(r, e) : i);
            if (n) return n
        }
        return ["", ""]
    },
    Oc = function(e) {
        return ip.test(e) ? kr : sp.test(e) ? Sr : tp.test(e) ? Vr : new RegExp(go, "i").test(e) ? go : new RegExp("(Windows Phone|WPDesktop)", "i").test(e) ? fc : /iPad/.test(e) ? ic : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? rc : ea.test(e) ? Wr : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : new RegExp(Va, "i").test(e) ? Va : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(Ii).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? Mi : sc : new RegExp("(pda|Mobile)", "i").test(e) ? "Generic mobile" : new RegExp(vo, "i").test(e) && !new RegExp("Tablet pc", "i").test(e) ? vc : ""
    },
    ap = function(e, t) {
        var s;
        const i = Oc(e);
        return i === ic || i === sc || i === "Kobo" || i === "Kindle Fire" || i === vc ? vo : i === kr || i === Vr || i === Sr || i === go ? "Console" : i === rc ? "Wearable" : i ? Ii : t ? .userAgentDataPlatform === "Android" && ((s = t ? .maxTouchPoints) !== null && s !== void 0 ? s : 0) > 0 ? 600 > Math.min((r = t ? .screenWidth) !== null && r !== void 0 ? r : 0, (n = t ? .screenHeight) !== null && n !== void 0 ? n : 0) / ((o = t ? .devicePixelRatio) !== null && o !== void 0 ? o : 1) ? Ii : vo : "Desktop";
        var r, n, o
    },
    kn = /\bFBAV\/(\d+(?:\.\d+)*)/i,
    Ka = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", kn],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", kn],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", kn],
        [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
        [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
        [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
        [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
        [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
        [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
        [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
        [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
        [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
        [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
        [/\bNAVER\(inapp; search;/i, "Naver", /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i],
        [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
    ],
    yo = "[Truncated]",
    Bi = "[Unserializable]";

function Is(e) {
    let t = "";
    for (let s = 0; e.length > s; s++) {
        const i = e.charCodeAt(s);
        if (55296 > i || i > 56319) t += 56320 > i || i > 57343 ? e[s] : "�";
        else {
            const r = e.charCodeAt(s + 1);
            56320 > r || r > 57343 ? t += "�" : (t += e[s] + e[s + 1], s++)
        }
    }
    return t
}

function Fc(e, t) {
    if (!t) return e;
    let s = [];
    try {
        s = Object.keys(t)
    } catch {
        s = []
    }
    for (const i of s) {
        let r;
        try {
            r = t[i]
        } catch {
            r = Bi
        }
        Object.defineProperty(e, i, {
            value: r,
            enumerable: !0,
            writable: !0,
            configurable: !0
        })
    }
    return e
}
const Sn = 3e5;
var Rc = class {
    record(e) {
        if (e.kind === "too-large") return;
        if (e.kind !== "retry-later") return void this.reset();
        if (!e.retryAfterMs) return;
        const t = this.isOpen(),
            s = Date.now(),
            i = Math.min(e.retryAfterMs, Sn);
        if (!t) return this.ts = s, void(this.es = s + i);
        this.es = Math.max(this.es, Math.min(s + i, this.ts + Sn))
    }
    remainingMs() {
        const e = Date.now();
        if (this.ts - 5e3 > e) return this.reset(), 0;
        const t = Math.min(Sn, Math.max(0, this.es - e));
        return t === 0 && this.reset(), t
    }
    isOpen() {
        return this.remainingMs() > 0
    }
    reset() {
        this.es = 0, this.ts = 0
    }
    constructor() {
        this.es = 0, this.ts = 0
    }
};
const lp = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function Xa(e, t) {
    return typeof(s = e) == "string" && lp.test(s) ? e : t();
    var s
}

function Cc(e, t) {
    const s = new Error(t);
    try {
        Object.defineProperty(s, "name", {
            value: e,
            writable: !0,
            enumerable: !0,
            configurable: !0
        })
    } catch {}
    return s
}

function Vt(e) {
    return e && e.split("#")[0]
}

function Ya(e) {
    try {
        return e()
    } catch {
        return
    }
}

function Ac(e, t) {
    const s = setTimeout(e, t);
    return s != null && s.unref && s ? .unref(), s
}

function Za(e, t, s) {
    return Ic.apply(this, arguments)
}

function Ic() {
    return (Ic = de(function*(e, t, s) {
        let i;
        try {
            return yield Promise.race([e, new Promise((r, n) => {
                i = Ac(() => {
                    try {
                        s ? .(), r()
                    } catch (o) {
                        n(o)
                    }
                }, t)
            })])
        } finally {
            clearTimeout(i)
        }
    })).apply(this, arguments)
}

function xi(e) {
    return xi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, xi(e)
}

function up(e, t, s) {
    return (t = (function(i) {
        var r = (function(n) {
            if (xi(n) != "object" || !n) return n;
            var o = n[Symbol.toPrimitive];
            if (o !== void 0) {
                var a = o.call(n, "string");
                if (xi(a) != "object") return a;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(n)
        })(i);
        return xi(r) == "symbol" ? r : r + ""
    })(t)) in e ? Object.defineProperty(e, t, {
        value: s,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = s, e
}

function Qa(e, t) {
    var s = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var i = Object.getOwnPropertySymbols(e);
        t && (i = i.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable
        })), s.push.apply(s, i)
    }
    return s
}

function v(e) {
    for (var t = 1; arguments.length > t; t++) {
        var s = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Qa(Object(s), !0).forEach(function(i) {
            up(e, i, s[i])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(s)) : Qa(Object(s)).forEach(function(i) {
            Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(s, i))
        })
    }
    return e
}
let ii, el, tl, ws;

function cp(e) {
    var t;
    const s = globalThis._posthogChunkIds,
        i = globalThis._debugIds;
    if (!s && !i) return;
    const r = s ? Object.keys(s) : [],
        n = i ? Object.keys(i) : [];
    if (ws && sl(s, r, el) && sl(i, n, tl)) return ws;
    el = s ? v({}, s) : void 0, tl = i ? v({}, i) : void 0, ws = {}, (t = ii) !== null && t !== void 0 || (ii = {});
    const o = (a, l) => {
        for (const c of a) {
            const p = l[c];
            if (!p) continue;
            const d = ii ? .[c];
            if (d) {
                ws[d] = p;
                continue
            }
            const h = e(c);
            for (let g = h.length - 1; g >= 0; g--) {
                var u;
                const m = (u = h[g]) === null || u === void 0 ? void 0 : u.filename;
                if (m) {
                    ws[m] = p, ii[c] = m;
                    break
                }
            }
        }
    };
    return i && o(n, i), s && o(r, s), ws
}

function sl(e, t, s) {
    return e && s ? t.length === Object.keys(s).length && t.every(i => e[i] === s[i]) : e === s
}
var dp = class {
    constructor(e, t, s = []) {
        this.coercers = e, this.stackParser = t, this.modifiers = s
    }
    buildFromUnknown(e, t = {}) {
        const s = t && t.mechanism || {
                handled: !0,
                type: "generic"
            },
            i = this.buildCoercingContext(s, t, 0).apply(e),
            r = this.buildParsingContext(t),
            n = this.parseStacktrace(i, r);
        return {
            $exception_list: this.convertToExceptionList(n, s),
            $exception_level: "error"
        }
    }
    modifyFrames(e) {
        var t = this;
        return de(function*() {
            for (const s of e) s.stacktrace && s.stacktrace.frames && M(s.stacktrace.frames) && (s.stacktrace.frames = yield t.applyModifiers(s.stacktrace.frames));
            return e
        })()
    }
    coerceFallback(e) {
        var t;
        return {
            type: "Error",
            value: "Unknown error",
            stack: (t = e.syntheticException) === null || t === void 0 ? void 0 : t.stack,
            synthetic: !0
        }
    }
    parseStacktrace(e, t) {
        var s;
        let i, r;
        if (e.cause != null && (i = this.parseStacktrace(e.cause, t)), e.stack != "" && e.stack != null) try {
            r = this.applyChunkIds(this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap)
        } catch {}
        return v(v({}, e), {}, {
            cause: i,
            stack: r,
            errors: (s = e.errors) === null || s === void 0 ? void 0 : s.map(n => this.parseStacktrace(n, t))
        })
    }
    applyChunkIds(e, t) {
        return e.map(s => (s.filename && t && (s.chunk_id = t[s.filename]), s))
    }
    applyCoercers(e, t) {
        for (const s of this.coercers)
            if (s.match(e)) return s.coerce(e, t);
        return this.coerceFallback(t)
    }
    applyModifiers(e) {
        var t = this;
        return de(function*() {
            let s = e;
            for (const i of t.modifiers) s = yield i(s);
            return s
        })()
    }
    convertToExceptionList(e, t) {
        const s = [],
            i = (r, n, o) => {
                var a;
                const l = s.length,
                    u = n === void 0 ? v(v({
                        type: typeof t.type == "string" && t.type.length > 0 ? t.type : "generic"
                    }, typeof t.handled == "boolean" ? {
                        handled: t.handled
                    } : t.handled === void 0 ? {
                        handled: !0
                    } : {}), {}, {
                        synthetic: typeof t.synthetic == "boolean" ? t.synthetic : r.synthetic,
                        exception_id: l
                    }) : {
                        type: "chained",
                        source: o,
                        synthetic: r.synthetic,
                        exception_id: l,
                        parent_id: n
                    },
                    c = {
                        type: r.type,
                        value: r.value,
                        mechanism: u
                    };
                r.stack && (c.stacktrace = {
                    type: "raw",
                    frames: r.stack
                }), s.push(c), r.cause && i(r.cause, l, "cause");
                for (const p of (a = r.errors) !== null && a !== void 0 ? a : []) i(p, l, "member")
            };
        return i(e), s
    }
    buildParsingContext(e) {
        var t;
        return {
            chunkIdMap: cp(this.stackParser),
            skipFirstLines: (t = e.skipFirstLines) !== null && t !== void 0 ? t : 1
        }
    }
    getAggregateErrors(e) {
        try {
            if (Js(e)) {
                let s = Object.getPrototypeOf(e);
                for (let i = 0; s && 100 > i; i++) {
                    var t;
                    const r = (t = Object.getOwnPropertyDescriptor(s, "constructor")) === null || t === void 0 ? void 0 : t.value;
                    if (typeof r == "function" && r.name === "AggregateError") {
                        const n = e.errors;
                        return M(n) ? n : void 0
                    }
                    s = Object.getPrototypeOf(s)
                }
            }
        } catch {}
    }
    buildCoercingContext(e, t, s = 0) {
        let i = 0,
            r = 0,
            n = !1;
        const o = new Set,
            a = [],
            l = {},
            u = (d, h, g = 0) => {
                const m = c(h, g),
                    _ = m.apply;
                if (m.apply = R => {
                        a.push(d);
                        try {
                            return _(R)
                        } finally {
                            a.pop()
                        }
                    }, g > 4 || g > 0 && a.indexOf(d) !== -1) return this.coerceFallback(m);
                const y = typeof d == "object" && d !== null || typeof d == "function";
                if (g === 0 && i >= 50 || y && o.has(d)) return;
                y && o.add(d), g === 0 && i++;
                const b = this.getAggregateErrors(d);
                let w, P;
                n || (n = !!b);
                try {
                    if (w = this.applyCoercers(d, m), !w) throw l
                } catch (R) {
                    if (R === l) return void(g === 0 && i--);
                    if (!n) throw R;
                    w = this.coerceFallback(m)
                }
                if (!b || i >= 50) return w;
                try {
                    P = b.length
                } catch {
                    return w
                }
                if (!Number.isInteger(P) || 0 > P || P > 4294967295) return w;
                const E = [];
                for (let R = 0; 50 > i && 1e3 > r && P > R; R++) {
                    let T;
                    r++;
                    try {
                        T = m.next(b[R])
                    } catch {
                        i++, T = this.coerceFallback(c(h + 1))
                    }
                    T && E.push(T)
                }
                return v(v({}, w), {}, {
                    errors: E
                })
            },
            c = (d, h = 0) => v(v({}, t), {}, {
                syntheticException: d == 0 ? t.syntheticException : void 0,
                mechanism: d == 0 ? e : {},
                apply(g) {
                    const m = u(g, d, h + 1);
                    if (!m) throw l;
                    return m
                },
                next: g => u(g, d + 1)
            }),
            p = c(s);
        return v(v({}, p), {}, {
            apply: d => {
                var h;
                return (h = u(d, s)) !== null && h !== void 0 ? h : this.coerceFallback(p)
            }
        })
    }
};
const hp = /^([a-z][a-z0-9.+-]+):/i,
    pp = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

function fp(e) {
    if (!e || e === "<anonymous>") return !1;
    const t = hp.exec(e);
    return !t || pp.includes(t[1].toLowerCase())
}

function bo(e, t, s, i, r) {
    const n = {
        platform: e,
        filename: t,
        function: s === "<anonymous>" ? "?" : s,
        in_app: fp(t)
    };
    return k(i) || (n.lineno = i), k(r) || (n.colno = r), n
}
const Mc = (e, t) => {
        const s = e.indexOf("safari-extension") !== -1,
            i = e.indexOf("safari-web-extension") !== -1;
        return s || i ? [e.indexOf("@") !== -1 ? e.split("@")[0] : "?", s ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t]
    },
    vp = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
    gp = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
    _p = /\((\S*)(?::(\d+))(?::(\d+))\)/,
    mp = (e, t) => {
        const s = vp.exec(e);
        if (s) {
            const [, r, n, o] = s;
            return bo(t, r, "?", +n, +o)
        }
        const i = gp.exec(e);
        if (i) {
            if (i[2] && i[2].indexOf("eval") === 0) {
                const o = _p.exec(i[2]);
                o && (i[2] = o[1], i[3] = o[2], i[4] = o[3])
            }
            const [r, n] = Mc(i[1] || "?", i[2]);
            return bo(t, n, r, i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0)
        }
    },
    yp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
    bp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
    wp = (e, t) => {
        const s = yp.exec(e);
        if (s) {
            if (s[3] && s[3].indexOf(" > eval") > -1) {
                const n = bp.exec(s[3]);
                n && (s[1] = s[1] || "eval", s[3] = n[1], s[4] = n[2], s[5] = "")
            }
            let i = s[3],
                r = s[1] || "?";
            return [r, i] = Mc(r, i), bo(t, i, r, s[4] ? +s[4] : void 0, s[5] ? +s[5] : void 0)
        }
    },
    il = /\(error: (.*)\)/;

function ta(e, t) {
    return e.filename === t.filename && e.function === t.function && e.module === t.module && e.lineno === t.lineno && e.colno === t.colno
}

function xp(e) {
    for (let t = 1; 10 >= t; t++) {
        const s = e.length - 2 * t;
        if (0 > s) break;
        let i = !0;
        for (let r = 0; t > r; r++)
            if (!ta(e[s + r], e[s + t + r])) {
                i = !1;
                break
            }
        if (i) {
            for (let r = 0; t > r; r++) e[s + r] = e[s + t + r];
            return e.length = s + t, {
                start: s,
                length: t
            }
        }
    }
}

function kp(e, t) {
    const s = t.start + t.length,
        i = Dc(e, t);
    i && e.splice(s + i === e.length ? s : t.start, i)
}

function Lc(e, t) {
    let s = t.start;
    for (; s > 0 && ta(e[s - 1], e[s - 1 + t.length]);) s--;
    return t.start - s
}

function Dc(e, t) {
    const s = t.start + t.length;
    let i = s;
    for (; e.length > i && ta(e[i], e[i - t.length]);) i++;
    return i - s
}

function Sp(e, t) {
    const s = t[0];
    let i = e.length - (s ? Lc(e, s) : 0);
    for (const r of t) i -= Dc(e, r);
    return i
}

function Ep(e, t, s) {
    for (let i = 0; e.length > i; i++) {
        const r = e[(t + i) % e.length],
            n = e[(s + i) % e.length];
        if (r !== n) return n > r
    }
    return !1
}
var $p = class {
        match(e) {
            return this.isDOMException(e) || this.isDOMError(e)
        }
        coerce(e, t) {
            const s = G(e.stack);
            return {
                type: this.getType(e),
                value: this.getValue(e),
                stack: s ? e.stack : void 0,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: !1
            }
        }
        getType(e) {
            return this.isDOMError(e) ? "DOMError" : "DOMException"
        }
        getValue(e) {
            const t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
            return e.message ? `${t}: ${e.message}` : t
        }
        isDOMException(e) {
            return xr(e, "DOMException")
        }
        isDOMError(e) {
            return xr(e, "DOMError")
        }
    },
    Pp = class {
        match(e) {
            return Js(e)
        }
        coerce(e, t) {
            var s;
            const i = this.getStack(e),
                r = i === void 0 ? (s = t.syntheticException) === null || s === void 0 ? void 0 : s.stack : void 0,
                n = !!r;
            return {
                type: this.getType(e),
                value: this.getMessage(e, t),
                stack: i ? ? r,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: n
            }
        }
        getType(e) {
            return e.name || e.constructor.name
        }
        getMessage(e, t) {
            const s = e.message;
            return String(s.error && typeof s.error.message == "string" ? s.error.message : s)
        }
        getStack(e) {
            try {
                const t = e.stacktrace;
                if (typeof t == "string" && t.length > 0) return t;
                const s = e.stack;
                return typeof s == "string" && s.length > 0 ? s : void 0
            } catch {
                return
            }
        }
    },
    Tp = class {
        match(e) {
            return !!xr(e, "ErrorEvent") && (e.error != null || this.Sr(e))
        }
        coerce(e, t) {
            var s;
            if (e.error != null) return t.apply(e.error);
            const i = t.apply(e.message);
            return v(v({}, i), {}, {
                stack: (s = this._r(e)) !== null && s !== void 0 ? s : i.stack,
                synthetic: !0
            })
        }
        Sr(e) {
            return G(e.message) && e.message.length > 0
        }
        _r(e) {
            var t, s;
            const i = e,
                r = (t = i.lineno) !== null && t !== void 0 ? t : 0,
                n = (s = i.colno) !== null && s !== void 0 ? s : 0;
            if (G(i.filename) && i.filename.length !== 0 && r !== 0) return `Error
    at ${i.filename}:${r}:${n}`
        }
    };
const Op = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
var Fp = class {
    match(e) {
        return typeof e == "string"
    }
    coerce(e, t) {
        var s;
        const [i, r] = this.getInfos(e);
        return {
            type: i ? ? "Error",
            value: r ? ? e,
            stack: (s = t.syntheticException) === null || s === void 0 ? void 0 : s.stack,
            synthetic: !0
        }
    }
    getInfos(e) {
        let t = "Error",
            s = e;
        const i = e.match(Op);
        return i && (t = i[1], s = i[2]), [t, s]
    }
};
const Rp = ["fatal", "error", "warning", "log", "info", "debug"];

function Bc(e, t = 40) {
    const s = Object.keys(e);
    if (s.sort(), !s.length) return "[object has no keys]";
    let i = "";
    for (const r of s) {
        const n = i ? `${i}, ${r}` : r;
        if (n.length > t) break;
        i = n
    }
    return i
}
var Cp = class {
        match(e) {
            return typeof e == "object" && e !== null
        }
        coerce(e, t) {
            var s, i;
            const r = this.getErrorPropertyFromObject(e);
            return r ? t.apply(r) : {
                type: this.getType(e),
                value: this.getValue(e),
                stack: (s = this.getStack(e)) !== null && s !== void 0 ? s : (i = t.syntheticException) === null || i === void 0 ? void 0 : i.stack,
                level: this.isSeverityLevel(e.level) ? e.level : "error",
                synthetic: !0
            }
        }
        getType(e) {
            if (Qo(e)) return e.constructor.name;
            const t = "name" in e ? e.name : void 0;
            return G(t) && !wi(t) ? t : "Error"
        }
        getValue(e) {
            if ("name" in e && typeof e.name == "string") {
                let s = `'${e.name}' captured as exception`;
                return "message" in e && typeof e.message == "string" && (s += ` with message: '${e.message}'`), s
            }
            if ("message" in e && typeof e.message == "string") return e.message;
            const t = this.getObjectClassName(e);
            return `${t&&t!=="Object"?`'${t}'`:"Object"} captured as exception with keys: ${Bc(e)}`
        }
        isSeverityLevel(e) {
            return G(e) && !wi(e) && Rp.indexOf(e) >= 0
        }
        getStack(e) {
            try {
                return G(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : G(e.stack) && e.stack.length > 0 ? e.stack : void 0
            } catch {
                return
            }
        }
        getErrorPropertyFromObject(e) {
            for (const t in e)
                if ({}.hasOwnProperty.call(e, t)) {
                    const s = e[t];
                    if (Js(s)) return s
                }
        }
        getObjectClassName(e) {
            try {
                const t = Object.getPrototypeOf(e);
                return t ? t.constructor.name : void 0
            } catch {
                return
            }
        }
    },
    Ap = class {
        match(e) {
            return Qo(e)
        }
        coerce(e, t) {
            var s;
            const i = e.constructor.name;
            return {
                type: i,
                value: `${i} captured as exception with keys: ${Bc(e)}`,
                stack: (s = t.syntheticException) === null || s === void 0 ? void 0 : s.stack,
                synthetic: !0
            }
        }
    },
    Ip = class {
        match(e) {
            return ec(e)
        }
        coerce(e, t) {
            var s;
            return {
                type: "Error",
                value: `Primitive value captured as exception: ${String(e)}`,
                stack: (s = t.syntheticException) === null || s === void 0 ? void 0 : s.stack,
                synthetic: !0
            }
        }
    },
    Mp = class {
        match(e) {
            return xr(e, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(e)
        }
        isCustomEventWrappingRejection(e) {
            if (!Qo(e)) return !1;
            try {
                const t = e.detail;
                return t != null && typeof t == "object" && "reason" in t
            } catch {
                return !1
            }
        }
        coerce(e, t) {
            var s;
            const i = this.getUnhandledRejectionReason(e);
            return ec(i) ? {
                type: "UnhandledRejection",
                value: `Non-Error promise rejection captured with value: ${String(i)}`,
                stack: (s = t.syntheticException) === null || s === void 0 ? void 0 : s.stack,
                synthetic: !0
            } : t.apply(i)
        }
        getUnhandledRejectionReason(e) {
            try {
                if ("reason" in e) return e.reason;
                if ("detail" in e && e.detail != null && typeof e.detail == "object" && "reason" in e.detail) return e.detail.reason
            } catch {}
            return e
        }
    };
const Er = "$message",
    $r = "$timestamp",
    Lp = new Set([Er, $r]),
    En = {
        enabled: !0,
        max_bytes: 32768
    };

function Pr(e) {
    var t;
    return e ? {
        enabled: (t = e.enabled) !== null && t !== void 0 ? t : En.enabled,
        max_bytes: Bp(e.max_bytes, En.max_bytes)
    } : v({}, En)
}
var Dp = class {
    constructor(e) {
        this.ns = [], this.ss = 0, this.Br = Pr(e)
    }
    setConfig(e) {
        this.Br = Pr(e), this.rs()
    }
    add(e) {
        const t = (function(i) {
            let r;
            try {
                r = Zu(i)
            } catch {
                return
            }
            try {
                const n = JSON.parse(r);
                if (!V(n)) return;
                const o = n,
                    a = o[Er],
                    l = o[$r];
                return !G(a) || a.trim().length === 0 || !G(l) && !xe(l) ? void 0 : {
                    step: o,
                    json: r
                }
            } catch {
                return
            }
        })(e);
        if (!t) return;
        const s = (function(i) {
            if ("u" > typeof TextEncoder) return new TextEncoder().encode(i).length;
            const r = encodeURIComponent(i);
            let n = 0;
            for (let o = 0; r.length > o; o++) r[o] === "%" ? (n += 1, o += 2) : n += 1;
            return n
        })(t.json);
        s > this.Br.max_bytes || (this.ns.push({
            step: t.step,
            bytes: s
        }), this.ss += s, this.rs())
    }
    getAttachable() {
        return this.ns.map(e => e.step)
    }
    clear() {
        this.ns = [], this.ss = 0
    }
    size() {
        return this.ns.length
    }
    rs() {
        for (; this.ss > this.Br.max_bytes && this.ns.length > 0;) {
            const e = this.ns.shift();
            e && (this.ss -= e.bytes)
        }
    }
};

function Bp(e, t) {
    if (!xe(e) || e === 1 / 0 || e === -1 / 0) return t;
    const s = Math.floor(e);
    return 0 > s ? t : s
}
const rl = e => {
    if (typeof e != "string") return e;
    try {
        return JSON.parse(e)
    } catch {
        return e
    }
};

function nl(e) {
    return typeof e == "string" || e
}

function ol(e) {
    return typeof e == "string" ? e : void 0
}
const Np = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
    Nc = "NativeGzipValidationError",
    wo = e => e.length >= 2 && e[0] === 31 && e[1] === 139,
    al = (e, t) => e === po.GZipJS || t === po.GZipJS || t === "gzip",
    ll = e => !(!e || typeof e != "object") && ("name" in e ? String(e.name) : "") === "NotReadableError";
let ri;
const Yi = e => {
    throw Cc(Nc, `Native gzip produced invalid output: ${e}`)
};
let ul = 0,
    cl = !1;
const jp = (function() {
    var e = de(function*(t, s) {
        18 > t.size && Yi("too-short");
        const i = new Uint8Array(yield t.slice(0, 10).arrayBuffer());
        wo(i) && i[2] === 8 || Yi("invalid-header");
        const r = new DataView(yield t.slice(t.size - 8).arrayBuffer()),
            n = s.length >>> 0;
        r.getUint32(4, !0) !== n && Yi("invalid-size"), (cl || 3 > ul) && (r.getUint32(0, !0) !== (o => {
            const a = (() => {
                if (ri) return ri;
                ri = [];
                for (let u = 0; 256 > u; u++) {
                    let c = u;
                    for (let p = 0; 8 > p; p++) c = 1 & c ? 3988292384 ^ c >>> 1 : c >>> 1;
                    ri[u] = c >>> 0
                }
                return ri
            })();
            let l = 4294967295;
            for (let u = 0; o.length > u; u++) l = a[255 & (l ^ o[u])] ^ l >>> 8;
            return (4294967295 ^ l) >>> 0
        })(s) && (cl = !0, Yi("invalid-crc")), ul++)
    });
    return function(t, s) {
        return e.apply(this, arguments)
    }
})();

function xo() {
    return xo = de(function*(e, t = !0, s) {
        try {
            const r = new TextEncoder().encode(e),
                n = new globalThis.CompressionStream("gzip"),
                o = n.writable.getWriter(),
                a = o.write(r).then(() => o.close()).catch((i = de(function*(c) {
                    try {
                        yield o.abort(c)
                    } catch {}
                    throw c
                }), function(c) {
                    return i.apply(this, arguments)
                })),
                l = new Response(n.readable).blob(),
                [u] = yield Promise.all([l, a]);
            return yield jp(u, r), u
        } catch (r) {
            if (s ? .rethrow) throw r;
            return t && console.error("Failed to gzip compress data", r), null
        }
        var i
    }), xo.apply(this, arguments)
}

function jc(e, t) {
    if (e == null) return {};
    var s, i, r = (function(o, a) {
        if (o == null) return {};
        var l = {};
        for (var u in o)
            if ({}.hasOwnProperty.call(o, u)) {
                if (a.includes(u)) continue;
                l[u] = o[u]
            }
        return l
    })(e, t);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (i = 0; n.length > i; i++) t.includes(s = n[i]) || {}.propertyIsEnumerable.call(e, s) && (r[s] = e[s])
    }
    return r
}
const Ge = "[redacted]",
    Hp = /^[A-Za-z0-9+/\n\r]+=*$/,
    zp = /^[A-Za-z0-9_-]+={0,2}$/,
    Up = /[-_]/,
    Gp = /^data:[^,\s]*;base64,/i,
    qp = /^[A-Za-z0-9+/_-]+={0,2}$/,
    Wp = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
    Vp = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
    Hc = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
    Jp = /[\s<>"]/,
    zc = new RegExp(Hc.source, "i"),
    Uc = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
    Kp = new RegExp(`^${Uc.source}`, "i"),
    Xp = new RegExp(Uc.source, "gi"),
    Yp = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
    Zp = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
    Qp = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
    ef = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
    tf = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
    sf = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
    rf = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
    dl = /\d+/g,
    nf = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
    of = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

function ko(e) {
    return (function(t) {
        return Vp.test(t)
    })(e) || Yp.test(e) || Zp.test(e)
}

function $n(e) {
    return e.split("&", 129).length > 128
}

function af(e, t, s) {
    return ko(e) || t.includes(";") && (function(i) {
        return i.split(";").some(r => ko(r.split("=", 1)[0]))
    })(t) ? Ge : zc.test(t) ? s ? sa(t, {
        allowNestedUrls: !1,
        stripPunctuation: !0
    }) : Ge : t
}

function Gc(e, t) {
    const s = new URLSearchParams;
    let i = !1,
        r = !1;
    for (const [n, o] of new URLSearchParams(e)) {
        const a = Tr(n),
            l = Tr(o);
        i || (i = a !== n || l !== o);
        const u = af(a, l, t);
        i || (i = u !== l), r = ko(a) || u !== l, s.append(a, u)
    }
    return {
        changed: i,
        lastFieldSensitive: r,
        serialized: s.toString()
    }
}

function hl(e, t) {
    if (!e.includes("=")) return {
        value: lf(e, t),
        lastFieldSensitive: !1
    };
    const s = Gc(e, t);
    return {
        value: s.changed ? s.serialized : e,
        lastFieldSensitive: s.lastFieldSensitive
    }
}

function lf(e, t) {
    return t ? sa(e, {
        allowNestedUrls: !1,
        stripPunctuation: !0
    }) : zc.test(e) ? Ge : e
}

function uf(e, t, s) {
    return e === "#" ? !t.fragment && (t.fragment = !0) : e === "?" && (t.fragment ? s !== "=" && !t.fragmentQuery && (t.fragmentQuery = !0) : !t.query && (t.query = !0))
}

function Pn(e, t) {
    var s;
    if (e.length > 8192 && Kp.test(e)) return Ge;
    const {
        address: i,
        suffix: r
    } = t.stripPunctuation ? (function(_) {
        let y = _.length;
        for (; y > 0 && ".,;:!?)]}'".includes(_[y - 1]);) y--;
        return {
            address: _.slice(0, y),
            suffix: _.slice(y)
        }
    })(e) : {
        address: e,
        suffix: ""
    };
    let n;
    try {
        n = new URL(i)
    } catch {
        return Ge + r
    }
    const o = n.search.slice(1),
        a = n.hash !== "",
        l = (function(_) {
            const y = _.slice(1),
                b = y.indexOf("?");
            return 0 > b ? {
                head: y,
                tail: null
            } : {
                head: y.slice(0, b),
                tail: y.slice(b + 1)
            }
        })(n.hash);
    if ($n(o) || $n(l.head) || $n((s = l.tail) !== null && s !== void 0 ? s : "")) return Ge + r;
    let u = !1;
    (n.username || n.password) && (n.username = Ge, n.password = "", u = !0);
    const c = Gc(o, t.allowNestedUrls);
    c.changed && (n.search = c.serialized, u = !0);
    const p = hl(l.head, t.allowNestedUrls),
        d = l.tail === null ? null : (h = l.tail, p.lastFieldSensitive ? {
            value: h === "" ? "" : Ge,
            lastFieldSensitive: !0
        } : hl(h, t.allowNestedUrls));
    var h;
    const g = d === null ? p.value : `${p.value}?${d.value}`;
    g !== n.hash.slice(1) && (n.hash = g, u = !0);
    const m = a ? d ? ? p : c;
    return (u ? Tr(n.toString()) : i) + (m.lastFieldSensitive ? "" : r)
}

function sa(e, t) {
    return e.replace(Hc, s => (function(i, r) {
        const n = (function(l) {
            if (!l.includes("://")) return [];
            const u = [...l.matchAll(Xp)].map(m => m.index),
                c = [],
                p = {
                    query: !1,
                    fragment: !1,
                    fragmentQuery: !1
                };
            let d = 0,
                h = !1,
                g = "";
            for (let m = 0; l.length > m && u.length > d; m++) {
                u[d] === m && (m > 0 && g !== "=" && c.push(m), d++);
                const _ = l[m];
                uf(_, p, g) ? (g = _, h = !0) : h && "=&".includes(_) && (g = _)
            }
            return c
        })(i);
        if (n.length === 0) return Pn(i, r);
        let o = "",
            a = 0;
        for (const l of n) o += Pn(i.slice(a, l), v(v({}, r), {}, {
            stripPunctuation: !1
        })), a = l;
        return o + Pn(i.slice(a), r)
    })(s, v(v({}, t), {}, {
        stripPunctuation: t.stripPunctuation && s.length !== e.length
    })))
}

function Tr(e) {
    return e.replace(Wp, Ge)
}

function qc(e, t) {
    return (function(s) {
        return s.length >= 10240 && (Hp.test(s) || (function(i) {
            const r = Gp.exec(i);
            if (!r) return !1;
            let n;
            try {
                n = decodeURIComponent(i.slice(r[0].length))
            } catch {
                return !1
            }
            return qp.test(n.replace(/[\r\n]/g, ""))
        })(s) || Up.test(s) && zp.test(s))
    })(e) ? "[binary data redacted - not supported by PostHog MCP analytics]" : (function(s, i, r) {
        const n = 4 * r.maxStringLength;
        if (s.length > n) {
            const o = i(s.slice(0, (function(a, l) {
                let u = l;
                for (; u > 0 && !Jp.test(a[u - 1]);) u--;
                return u
            })(s, n)));
            if (o.length >= 2 * r.maxStringLength) return o + r.truncationSuffix
        }
        return i(s)
    })(e, s => (function(i) {
        return sa(i, {
            allowNestedUrls: !0,
            stripPunctuation: !0
        })
    })((function(i) {
        let r = i.replace(Qp, " ");
        return r = r.replace(ef, Ge), r = r.replace(tf, Ge), r = r.replace(sf, `$1${Ge}`), r = (function(n) {
            let o = "",
                a = 0;
            for (let l = fl(n, 0); l !== null; l = fl(n, l[1])) o += n.slice(a, l[0]) + hf(n.slice(l[0], l[1])), a = l[1];
            return o + n.slice(a)
        })(r), r = r.replace(rf, Ge), r = r.replace(nf, `$1${Ge}`), r = r.replace( of , `$1${Ge}`), r
    })(Tr(s))), t)
}

function cf(e) {
    let t = 0,
        s = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let r = e.charCodeAt(i) - 48;
        if (0 > r || r > 9) return !1;
        s && (r *= 2, r > 9 && (r -= 9)), t += r, s = !s
    }
    return t % 10 == 0
}

function Or(e, t) {
    const s = e.charCodeAt(t);
    return s >= 48 && 57 >= s
}

function pl(e, t) {
    const s = e.charCodeAt(t);
    return Or(e, t) || s === 95 || s >= 65 && 90 >= s || s >= 97 && 122 >= s
}

function df(e, t) {
    let s = t;
    for (; Or(e, s);) s++;
    return s
}

function fl(e, t) {
    for (let s = t; e.length > s; s++) {
        if (!Or(e, s) || pl(e, s - 1)) continue;
        let i = 0,
            r = -1,
            n = s;
        for (;;) {
            const o = df(e, n);
            if (i += o - n, 13 > i || pl(e, o) || (r = o), n = o + 1, !" ./-".includes(e.charAt(o)) || !Or(e, n)) break
        }
        if (r >= 0) return [s, r];
        s = n - 1
    }
    return null
}

function hf(e) {
    const t = [];
    for (let n = dl.exec(e); n !== null; n = dl.exec(e)) t.push({
        digits: n[0],
        start: n.index,
        end: n.index + n[0].length
    });
    let s = "",
        i = 0,
        r = 0;
    for (; t.length > r;) {
        let n = "",
            o = -1;
        for (let a = r; t.length > a && (n += t[a].digits, 19 >= n.length); a++) n.length >= 13 && cf(n) && (o = a);
        0 > o ? r++ : (s += e.slice(i, t[r].start) + Ge, i = t[o].end, r = o + 1)
    }
    return s + e.slice(i)
}
const pf = {}.propertyIsEnumerable;

function Fr(e, t) {
    try {
        return Wc(e, t, {
            ancestors: new WeakSet,
            remainingNodes: 1e4
        }, 0)
    } catch {
        return []
    }
}

function ia(e, t, s, i) {
    if (0 >= s.remainingNodes) return {
        stringValue: yo
    };
    if (s.remainingNodes--, Ke(e)) return {
        boolValue: e
    };
    if (typeof e == "bigint") return (function(r, n) {
        const o = r.toString(),
            a = BigInt("9223372036854775808");
        return r >= a || -a > r ? (n ? .debug(`Attribute ${o} is outside the int64 range; encoding it as a string`), {
            stringValue: o
        }) : {
            intValue: o
        }
    })(e, t);
    if (typeof e == "number") {
        if (!Number.isFinite(e)) return {
            stringValue: String(e)
        };
        if (Number.isInteger(e)) {
            if (Number.isSafeInteger(e)) return {
                intValue: String(e)
            };
            if (typeof BigInt > "u") return {
                stringValue: String(e)
            };
            const r = BigInt(e).toString();
            return e >= 9223372036854776e3 || -9223372036854776e3 > e ? (t ? .debug(`Attribute ${r} is outside the int64 range; encoding it as a string`), {
                stringValue: r
            }) : {
                intValue: r
            }
        }
        return {
            doubleValue: e
        }
    }
    if (typeof e == "string") return {
        stringValue: Is(e)
    };
    if (typeof e == "function") return {
        stringValue: "[Function]"
    };
    if (typeof e == "symbol") return {
        stringValue: String(e)
    };
    if (typeof e == "object" && e !== null) {
        if (s.ancestors.has(e)) return {
            stringValue: "[Circular]"
        };
        if (i >= 20) return {
            stringValue: yo
        };
        if (e instanceof Date) {
            const r = e.getTime(),
                n = Number.isFinite(r) ? e.toISOString() : String(e);
            return {
                stringValue: typeof n == "string" ? Is(n) : String(n)
            }
        }
        s.ancestors.add(e);
        try {
            try {
                const r = e.toJSON;
                if (typeof r == "function") return ia(r.call(e), t, s, i + 1)
            } catch {}
            return M(e) ? {
                arrayValue: {
                    values: ff(e, t, s, i + 1)
                }
            } : {
                kvlistValue: {
                    values: Wc(e, t, s, i + 1)
                }
            }
        } finally {
            s.ancestors.delete(e)
        }
    }
    return {
        stringValue: Is(String(e))
    }
}

function ff(e, t, s, i) {
    const r = [],
        n = Math.min(e.length, 1e3);
    let o = 0;
    for (; n > o && s.remainingNodes > 0; o++) try {
        const a = o in e ? e[o] : void 0;
        if (W(a)) continue;
        r.push(ia(a, t, s, i))
    } catch {
        r.push({
            stringValue: Bi
        })
    }
    return e.length > o && r.push({
        stringValue: yo
    }), r
}

function Wc(e, t, s, i) {
    const r = [];
    for (const n in e)
        if (pf.call(e, n)) {
            if (!n) {
                t ? .debug("Dropping an attribute with an empty key");
                continue
            }
            if (r.length >= 1e3 || 0 >= s.remainingNodes) {
                t ? .debug("Attributes truncated: the value exceeds the OTLP encoder budget");
                break
            }
            try {
                const o = e[n];
                if (_e(o) || k(o)) continue;
                r.push({
                    key: Is(n),
                    value: ia(o, t, s, i)
                })
            } catch {
                r.push({
                    key: Is(n),
                    value: {
                        stringValue: Bi
                    }
                })
            }
        }
    return r
}

function Vc(e, t, s) {
    return v(v(v(v({}, Fc({}, e.resourceAttributes)), {}, {
        "service.name": e.serviceName || "unknown_service"
    }, e.environment && {
        "deployment.environment": e.environment
    }), e.serviceVersion && {
        "service.version": e.serviceVersion
    }), {}, {
        "telemetry.sdk.name": t,
        "telemetry.sdk.version": s
    })
}
const vf = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

function Jc(e, t) {
    const s = Fc({}, e),
        i = {};
    for (const r of vf)({}).hasOwnProperty.call(s, r) && (i[r] = s[r], delete s[r]);
    return [...Fr(s, t), ...Fr(i, t)]
}
const vl = {
        darwin: "macOS",
        win32: "Windows",
        cygwin: "Windows",
        linux: "Linux",
        android: "Android",
        freebsd: "FreeBSD",
        openbsd: "OpenBSD",
        netbsd: "NetBSD",
        sunos: "SunOS",
        aix: "AIX",
        haiku: "Haiku",
        "Mac OS X": "macOS"
    },
    Kc = {
        text: "INFO",
        number: 9
    },
    gf = {
        trace: {
            text: "TRACE",
            number: 1
        },
        debug: {
            text: "DEBUG",
            number: 5
        },
        info: Kc,
        warn: {
            text: "WARN",
            number: 13
        },
        error: {
            text: "ERROR",
            number: 17
        },
        fatal: {
            text: "FATAL",
            number: 21
        }
    };

function _f(e) {
    try {
        return Is(String(e))
    } catch {
        return Bi
    }
}

function mf(e, t, s, i) {
    const r = e.level || "info",
        {
            text: n,
            number: o
        } = gf[r] || Kc,
        a = (function(d = Date.now()) {
            return String(d) + "000000"
        })(xe(i) ? i : void 0),
        l = {};
    t.distinctId && (l.posthogDistinctId = t.distinctId), t.sessionId && (l.sessionId = t.sessionId), t.windowId && (l["window.id"] = t.windowId), W(t.sessionStartTimestamp) || (l.sessionStartTimestamp = String(t.sessionStartTimestamp)), W(t.lastActivityTimestamp) || (l.lastActivityTimestamp = String(t.lastActivityTimestamp)), t.currentUrl && (l["url.full"] = t.currentUrl), t.screenName && (l["screen.name"] = t.screenName), t.appState && (l["app.state"] = t.appState), t.activeFeatureFlags && t.activeFeatureFlags.length > 0 && (l.feature_flags = t.activeFeatureFlags);
    const u = v({}, l),
        c = e.attributes;
    if (c) {
        let d = [];
        try {
            d = Object.keys(c)
        } catch {
            d = []
        }
        for (const h of d) {
            let g;
            try {
                g = c[h]
            } catch {
                g = Bi
            }
            Object.defineProperty(u, h, {
                value: g,
                enumerable: !0,
                writable: !0,
                configurable: !0
            })
        }
    }
    const p = {
        timeUnixNano: a,
        observedTimeUnixNano: a,
        severityNumber: o,
        severityText: n,
        body: {
            stringValue: _f(e.body)
        },
        attributes: Fr(u, s)
    };
    return e.trace_id && (p.traceId = e.trace_id), e.span_id && (p.spanId = e.span_id), k(e.trace_flags) || (p.flags = e.trace_flags), p
}

function Xc(e, t, s) {
    return Vc(e, t, s)
}

function Yc(e, t, s, i) {
    return {
        resourceLogs: [{
            resource: {
                attributes: Jc(t)
            },
            scopeLogs: [{
                scope: {
                    name: s,
                    version: i
                },
                logRecords: e
            }]
        }]
    }
}
var Zc = class {
    constructor(e) {
        this.ls = e, this.us = 0
    }
    get pending() {
        return !!this.cs
    }
    arm(e) {
        this.clear(), this.us = Date.now() + e, this.cs = Ac(() => {
            this.cs = void 0, this.ls()
        }, e)
    }
    armNoEarlierThan(e) {
        this.cs && Date.now() + e <= this.us || this.arm(e)
    }
    clear() {
        this.cs && (clearTimeout(this.cs), this.cs = void 0)
    }
};

function Qc() {
    return .75 + .5 * Math.random()
}

function ed(e, t, s, i) {
    const r = Math.min(Math.max(0, t - 1), 6),
        n = e * Math.pow(2, r);
    return Math.round(Math.min(n, Math.max(i, e)) * s)
}
var yf = class {
    constructor(e, t, s, i, r, n = () => Promise.resolve(), o, a = () => !1) {
        var l;
        this._instance = e, this.Br = t, this.R = s, this.hs = i, this.ds = r, this.vs = n, this.fs = o, this.ps = a, this.gs = new Zc(() => this.ys()), this.bs = null, this._s = 0, this.ws = 0, this.ks = null, this.Ss = new Rc, this.xs = 0, this.$s = 1, this.Cs = 0, this.Ts = 0, this.Ms = !1, this.Is = t.maxBufferSize, this.Es = Math.max((l = t.maxQueueSize) !== null && l !== void 0 ? l : t.maxBufferSize, t.maxBufferSize), this.As = t.flushIntervalMs, this.Rs = t.maxBatchRecordsPerPost, this.Ps = t.rateCapWindowMs, this.Os = t.maxLogsPerInterval
    }
    clearQueue() {
        this.ws++, this._instance.setPersistedProperty(xt.LogsQueue, [])
    }
    get throttled() {
        return this.Ss.isOpen()
    }
    reset() {
        this.gs.clear(), this.Cs = 0, this.Ts = 0, this.Ms = !1, this.xs = 0, this.$s = 1, this.Ss.reset(), this.Rs = this.Br.maxBatchRecordsPerPost
    }
    onReconnect() {
        this.xs = 0, this.$s = 1, this.Ss.isOpen() ? this.Fs() && this.Ls() : this.ys()
    }
    captureLog(e, t) {
        var s;
        if (this._instance.isDisabled || this._instance.optedOut || !e ? .body) return;
        const i = this.Ds(e);
        if (i === null) return;
        if (!i.body) return void this.R.info("Log was rejected in beforeSend function");
        if (!this.Ns()) return;
        const r = {
            record: mf(i, (s = t ? .context) !== null && s !== void 0 ? s : this.hs(), this.R, t ? .occurredAtMs)
        };
        this.ds(() => this.js(r))
    }
    Ds(e) {
        const t = this.Br.beforeSend;
        if (!t) return e;
        const s = M(t) ? t : [t];
        let i = e;
        for (const r of s) try {
            const n = r(i);
            if (!n) return this.R.info("Log was rejected in beforeSend function"), null;
            i = n
        } catch (n) {
            return this.R.error("Error in beforeSend function for log:", n), null
        }
        return i
    }
    Ns() {
        if (this.Os === void 0) return !0;
        const e = Date.now(),
            t = e - this.Cs;
        return this.Ps > t && t >= 0 || (this.Cs = e, this.Ts = 0, this.Ms = !1), this.Os > this.Ts ? (this.Ts++, !0) : (this.Ms || (this.R.warn(`captureLog dropping logs: exceeded ${this.Os} logs per ${this.Ps}ms`), this.Ms = !0), !1)
    }
    flush() {
        var e = this;
        return de(function*() {
            if (!e._instance.isDisabled) return e.bs || (e.bs = e.qs().finally(() => {
                e.bs = null
            })), e.bs
        })()
    }
    qs() {
        var e = this;
        return de(function*() {
            var t;
            if (e.gs.clear(), e.Bs()) return;
            let s = (t = e._instance.getPersistedProperty(xt.LogsQueue)) !== null && t !== void 0 ? t : [];
            if (s.length === 0) return;
            const i = s.length;
            let r = 0;
            for (; s.length > 0 && i > r;) {
                var n, o;
                if (e.Bs()) return;
                const a = e.ws;
                e._s = 0;
                const l = Math.min(s.length, e.Rs),
                    u = s.slice(0, l),
                    c = Yc(u.map(d => d.record), e.zs(), (n = e.fs) !== null && n !== void 0 ? n : e._instance.getLibraryId(), e._instance.getLibraryVersion()),
                    p = yield e._instance.Hs(c);
                if (e.ws !== a) return;
                if (p.kind === "too-large" && u.length > 1) e.Rs = Math.max(1, Math.floor(u.length / 2)), e.R.warn(`Logs batch of size ${u.length} was too large for the ingestion endpoint, reducing batch size to ${e.Rs}`);
                else if (e.Ss.record(p), e.gs.pending && e.gs.arm(Math.max(e.As, e.Ss.remainingMs())), p.kind === "retry-later" || (p.kind === "too-large" ? e.R.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : p.kind === "ok" && e.Br.maxBatchRecordsPerPost > e.Rs && (e.Rs = Math.min(e.Br.maxBatchRecordsPerPost, e.Rs + 1)), yield e.Us(u.length), s = (o = e._instance.getPersistedProperty(xt.LogsQueue)) !== null && o !== void 0 ? o : [], r += u.length, p.kind === "fatal")) throw p.error
            }
        })()
    }
    Bs() {
        return !!this.ps() && (this.Fs() && this.clearQueue(), !0)
    }
    Us(e) {
        var t = this;
        return de(function*() {
            var s;
            const i = Math.max(0, e - t._s),
                r = (s = t._instance.getPersistedProperty(xt.LogsQueue)) !== null && s !== void 0 ? s : [];
            t._instance.setPersistedProperty(xt.LogsQueue, r.slice(i)), yield t.vs()
        })()
    }
    zs() {
        return Xc(this.Br, this._instance.getLibraryId(), this._instance.getLibraryVersion())
    }
    js(e) {
        var t;
        if (this._instance.optedOut) return;
        const s = (t = this._instance.getPersistedProperty(xt.LogsQueue)) !== null && t !== void 0 ? t : [];
        this.Es > s.length || (s.shift(), this._s++, this.R.info("Logs queue is full, dropping oldest record.")), s.push(e), this._instance.setPersistedProperty(xt.LogsQueue, s), this.Is > s.length || this.Ss.isOpen() ? this.Ls() : this.ys()
    }
    Ls() {
        this.gs.pending || this.gs.arm(Math.max(this.As, this.Ss.remainingMs()))
    }
    Ws() {
        return Math.max(ed(this.As, this.xs, this.$s, 3e4), this.Ss.remainingMs())
    }
    Fs() {
        const e = this._instance.getPersistedProperty(xt.LogsQueue);
        return !!e && e.length > 0
    }
    shutdown(e) {
        var t = this;
        return de(function*() {
            t.gs.clear();
            const s = t.flush().catch(() => {});
            e !== void 0 ? yield Za(s, e): yield s
        })()
    }
    flushWithTimeout(e) {
        var t = this;
        return de(function*() {
            const s = t.flush();
            yield Za(s, e, () => {
                s.catch(() => {})
            })
        })()
    }
    flushInBackground() {
        if (this.ks) return this.ks;
        const e = this.flush().then(() => {
            this.xs = 0, this.$s = 1
        }, t => {
            this.xs++, this.$s = Qc(), this.R.error("PostHog logs flush failed:", t)
        }).finally(() => {
            this.ks === e && (this.ks = null), !this._instance.isDisabled && this.Fs() && this.gs.armNoEarlierThan(this.Ws())
        });
        return this.ks = e, e
    }
    ys() {
        this.flushInBackground()
    }
};
const bf = /^[0-9a-f]+$/;

function gl(e, t, s) {
    return typeof e == "string" && e.length === t && e !== s && bf.test(e)
}
const wf = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/,
    xf = "00",
    Zi = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

function So(e) {
    return String(e) + "000000"
}

function Tn(e, t, s, i) {
    let r = "";
    return i && (r = Object.keys(i).sort().map(n => `${JSON.stringify(n)}:${JSON.stringify(i[n])}`).join(",")), `${e}\0${t}\0${s??""}\0${r}`
}
var kf = class {
    constructor(e, t, s) {
        this._instance = e, this.Br = t, this.R = s, this.Gs = new Map, this.gs = new Zc(() => this.flush().catch(i => {
            this.R.error("Metrics flush failed:", i)
        })), this.bs = null, this.Vs = null, this.Qs = !1, this.Js = new Map, this.Zs = new Set, this.Ks = new Map, this.Ys = new Set, this.Xs = !1, this.Ss = new Rc, this.xs = 0, this.$s = 1, this.$o = 0
    }
    count(e, t = 1, s) {
        this.To({
            name: e,
            type: "count",
            value: t,
            unit: s ? .unit,
            attributes: s ? .attributes
        })
    }
    gauge(e, t, s) {
        this.To({
            name: e,
            type: "gauge",
            value: t,
            unit: s ? .unit,
            attributes: s ? .attributes
        })
    }
    histogram(e, t, s) {
        this.To({
            name: e,
            type: "histogram",
            value: t,
            unit: s ? .unit,
            attributes: s ? .attributes,
            bounds: M(s ? .bounds) ? s.bounds.slice() : s ? .bounds
        })
    }
    flush() {
        var e = this;
        const t = this.bs,
            s = (function() {
                var i = de(function*() {
                    t && (yield t.catch(() => {})), yield e.Mo()
                });
                return function() {
                    return i.apply(this, arguments)
                }
            })()().finally(() => {
                this.bs === s && (this.bs = null)
            });
        return this.bs = s, s
    }
    flushCoalesced() {
        var e, t;
        return this.Io() ? (e = this.bs) !== null && e !== void 0 ? e : Promise.resolve() : (this.Vs || (this.Vs = ((t = this.bs) !== null && t !== void 0 ? t : Promise.resolve()).catch(() => {}).then(() => (this.Vs = null, this.Io() ? void 0 : this.flush()))), this.Vs)
    }
    Io() {
        return this.xs > 0 || this.Ss.remainingMs() > 0
    }
    drainWindow() {
        if (this.Gs.size === 0) return null;
        const e = this.Gs;
        return this.Eo(), this.Ao(e)
    }
    reset() {
        this.$o++, this.Ss.reset(), this.xs = 0, this.$s = 1, this.gs.clear(), this.bs = null, this.Vs = null, this.Eo(), this.Ks = new Map, this.Xs = !1
    }
    Eo() {
        this.Gs = new Map, this.Qs = !1, this.Js = new Map, this.Zs = new Set, this.Ys = new Set
    }
    To(e) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const t = this.Ds(e);
        if (t === null) return;
        if (!t.name || typeof t.name != "string") return void this.R.warn("Dropping metric with empty name");
        if (typeof t.value != "number" || !Number.isFinite(t.value)) return void this.R.warn(`Dropping metric '${t.name}': value must be a finite number`);
        if (t.type !== "count" && t.type !== "gauge" && t.type !== "histogram") return void this.R.warn(`Dropping metric '${t.name}': unknown type '${String(t.type)}'`);
        if (t.type === "count" && 0 > t.value) return void this.R.warn(`Dropping count '${t.name}': counters are monotonic, value must be >= 0`);
        let s, i;
        try {
            s = t.attributes ? v({}, t.attributes) : void 0, i = Tn(t.type, t.name, t.unit, s)
        } catch (l) {
            return void this.R.warn(`Dropping metric '${t.name}': attributes could not be serialized`, l)
        }
        let r, n = this.Gs.get(i);
        if (!n && !this.Ro() || t.type === "histogram" && (r = this.Po(t.name, t.unit, t.bounds), !r)) return;
        n || (n = {
            name: t.name,
            type: t.type,
            unit: t.unit,
            attributes: s,
            windowStartMs: Date.now(),
            hist: r && Sf(r)
        }, this.Gs.set(i, n));
        const o = this.Js.get(t.name);
        o === void 0 ? this.Js.set(t.name, t.type) : o === t.type || this.Zs.has(t.name) || (this.Zs.add(t.name), this.R.warn(`Metric name '${t.name}' is already used as a ${o}; recording it as a ${t.type} too will blend both series in charts. Use a distinct name.`)), this.Oo(n, t.value);
        const a = this.Fo();
        a && (n.exemplar = v(v({}, a), {}, {
            value: t.value,
            timeMs: Date.now()
        })), this.Ls()
    }
    Fo() {
        try {
            var e, t;
            const s = (function(i) {
                const r = (function(o) {
                    if (typeof o != "string") return;
                    const a = wf.exec(o.trim());
                    if (!a) return;
                    const [, l, u, c, p, d] = a;
                    return l === "ff" || l === "00" && d || !(function(h) {
                        return gl(h, 32, "00000000000000000000000000000000")
                    })(u) || !(function(h) {
                        return gl(h, 16, "0000000000000000")
                    })(c) ? void 0 : {
                        version: l,
                        traceId: u,
                        spanId: c,
                        flags: p
                    }
                })(i);
                return r && {
                    traceId: r.traceId,
                    spanId: r.spanId,
                    flags: (n = r.flags, 1 & parseInt(n, 16) ? "01" : xf)
                };
                var n
            })((e = (t = this._instance).getActiveSpan) === null || e === void 0 || (e = e.call(t)) === null || e === void 0 ? void 0 : e.traceparent());
            if (s && s.flags === "01") return {
                traceId: s.traceId,
                spanId: s.spanId
            }
        } catch {}
    }
    Ro() {
        return this.Br.maxSeriesPerFlush > this.Gs.size || (this.Qs || (this.Qs = !0, this.R.warn(`Metric series cap reached (${this.Br.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
    }
    Po(e, t, s) {
        if (s !== void 0 && !(function(o) {
                if (!M(o) || o.length === 0) return !1;
                for (let a = 0; o.length > a; a++)
                    if (!Number.isFinite(o[a]) || a > 0 && o[a - 1] >= o[a]) return !1;
                return !0
            })(s)) return void this.R.warn(`Dropping histogram '${e}': bounds must be a non-empty array of finite, strictly increasing numbers`);
        const i = Tn("histogram", e, t, void 0),
            r = this.Ks.get(i);
        if (r) return this.Lo(e, i, r, s), r;
        if (this.Ks.size >= this.Br.maxSeriesPerFlush) return this.Xs || (this.Xs = !0, this.R.warn(`Histogram bounds limit reached (${this.Br.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`)), s && !_l(s, Zi) ? void 0 : Zi;
        const n = s ? s.slice() : Zi;
        return this.Ks.set(i, n), n
    }
    Lo(e, t, s, i) {
        _l(s, i ? ? Zi) || this.Ys.has(t) || (this.Ys.add(t), this.R.warn(`Histogram '${e}' already uses the bounds [${s.join(", ")}]; samples that pass different bounds are recorded in those buckets.`))
    }
    Oo(e, t) {
        switch (e.type) {
            case "count":
                var s;
                e.total = ((s = e.total) !== null && s !== void 0 ? s : 0) + t;
                break;
            case "gauge":
                e.last = t;
                break;
            case "histogram":
                {
                    const i = e.hist;i.count += 1,
                    i.sum += t,
                    i.min = Math.min(i.min, t),
                    i.max = Math.max(i.max, t),
                    i.bucketCounts[(function(r, n) {
                        for (let o = 0; n.length > o; o++)
                            if (n[o] >= r) return o;
                        return n.length
                    })(t, i.bounds)] += 1;
                    break
                }
        }
    }
    Ds(e) {
        const t = this.Br.beforeSend;
        if (!t) return e;
        const s = M(t) ? t : [t];
        let i = e;
        for (const r of s) try {
            const n = r(i);
            if (!n) return this.R.info("Metric was rejected in beforeSend function"), null;
            i = n
        } catch (n) {
            return this.R.error("Error in beforeSend function for metric:", n), null
        }
        return i
    }
    Ls() {
        this.gs.pending || this.gs.arm(this.Ws())
    }
    Ws() {
        return Math.max(ed(this.Br.flushIntervalMs, this.xs, this.$s, 3e4), this.Ss.remainingMs())
    }
    Mo() {
        var e = this;
        return de(function*() {
            if (e.gs.clear(), e.Gs.size === 0) return;
            const t = e.Gs;
            e.Eo();
            const s = e.$o,
                i = yield e._instance.Do(e.Ao(t));
            if (s === e.$o) switch (e.Ss.record(i), i.kind === "retry-later" ? (e.xs++, e.$s = Qc()) : (e.xs = 0, e.$s = 1), e.gs.pending && e.gs.arm(e.Ws()), i.kind) {
                case "ok":
                    return;
                case "retry-later":
                    return e.No(t), void e.gs.armNoEarlierThan(e.Ws());
                case "too-large":
                    return void e.R.warn("Metrics batch exceeded the server size limit and was dropped");
                case "fatal":
                    return void e.R.error("Failed to send metrics batch:", i.error)
            }
        })()
    }
    Ao(e) {
        return t = this.jo(e), s = (function(n, o, a) {
            return Vc(n, o, a)
        })(this.Br, this._instance.getLibraryId(), this._instance.getLibraryVersion()), i = this._instance.getLibraryId(), r = this._instance.getLibraryVersion(), {
            resourceMetrics: [{
                resource: {
                    attributes: Jc(s)
                },
                scopeMetrics: [{
                    scope: {
                        name: i,
                        version: r
                    },
                    metrics: t
                }]
            }]
        };
        var t, s, i, r
    }
    jo(e) {
        const t = So(Date.now()),
            s = new Map;
        for (const o of e.values()) {
            var i;
            const a = Tn(o.type, o.name, o.unit, void 0);
            let l = s.get(a);
            l || (l = v({
                name: o.name
            }, o.unit && {
                unit: o.unit
            }), o.type === "count" ? l.sum = {
                aggregationTemporality: 1,
                isMonotonic: !0,
                dataPoints: []
            } : o.type === "gauge" ? l.gauge = {
                dataPoints: []
            } : l.histogram = {
                aggregationTemporality: 1,
                dataPoints: []
            }, s.set(a, l));
            const u = Fr((i = o.attributes) !== null && i !== void 0 ? i : {}, this.R),
                c = So(o.windowStartMs),
                p = Ef(o.exemplar);
            if (o.type === "count") {
                var r;
                const d = v({
                    attributes: u,
                    startTimeUnixNano: c,
                    timeUnixNano: t,
                    asDouble: (r = o.total) !== null && r !== void 0 ? r : 0
                }, p);
                l.sum.dataPoints.push(d)
            } else if (o.type === "gauge") {
                var n;
                const d = v({
                    attributes: u,
                    timeUnixNano: t,
                    asDouble: (n = o.last) !== null && n !== void 0 ? n : 0
                }, p);
                l.gauge.dataPoints.push(d)
            } else {
                const d = o.hist,
                    h = v({
                        attributes: u,
                        startTimeUnixNano: c,
                        timeUnixNano: t,
                        count: d.count,
                        sum: d.sum,
                        min: d.min,
                        max: d.max,
                        bucketCounts: d.bucketCounts,
                        explicitBounds: d.bounds
                    }, p);
                l.histogram.dataPoints.push(h)
            }
        }
        return Array.from(s.values())
    }
    No(e) {
        for (const [r, n] of e) {
            var t;
            const o = this.Gs.get(r);
            if (o) switch (o.windowStartMs = Math.min(o.windowStartMs, n.windowStartMs), o.exemplar = (t = o.exemplar) !== null && t !== void 0 ? t : n.exemplar, o.type) {
                case "count":
                    var s, i;
                    o.total = ((s = o.total) !== null && s !== void 0 ? s : 0) + ((i = n.total) !== null && i !== void 0 ? i : 0);
                    break;
                case "gauge":
                    break;
                case "histogram":
                    {
                        const a = o.hist,
                            l = n.hist;a.count += l.count,
                        a.sum += l.sum,
                        a.min = Math.min(a.min, l.min),
                        a.max = Math.max(a.max, l.max);
                        for (let u = 0; a.bucketCounts.length > u; u++) a.bucketCounts[u] += l.bucketCounts[u];
                        break
                    }
            } else this.Ro() && this.Gs.set(r, n)
        }
    }
};

function _l(e, t) {
    if (e === t) return !0;
    if (e.length !== t.length) return !1;
    for (let s = 0; e.length > s; s++)
        if (e[s] !== t[s]) return !1;
    return !0
}

function Sf(e) {
    return {
        bounds: e,
        count: 0,
        sum: 0,
        min: 1 / 0,
        max: -1 / 0,
        bucketCounts: new Array(e.length + 1).fill(0)
    }
}

function Ef(e) {
    return e ? {
        exemplars: [{
            filteredAttributes: [],
            timeUnixNano: So(e.timeMs),
            asDouble: e.value,
            traceId: e.traceId,
            spanId: e.spanId
        }]
    } : {}
}
const td = (e, {
        debugEnabled: t
    } = {}) => {
        const s = {
            N(i, ...r) {
                let n;
                try {
                    n = typeof window > "u" ? void 0 : window
                } catch {
                    return
                }
                n && (Dt.DEBUG || n.POSTHOG_DEBUG || t) && !k(n.console) && n.console && ("__rrweb_original__" in n.console[i] ? n.console[i].__rrweb_original__ : n.console[i])(e, ...r)
            },
            debug(...i) {
                s.N("debug", ...i)
            },
            info(...i) {
                s.N("log", ...i)
            },
            warn(...i) {
                s.N("warn", ...i)
            },
            error(...i) {
                s.N("error", ...i)
            },
            critical(...i) {
                console.error(e, ...i)
            },
            uninitializedWarning(i) {
                s.error(`You must initialize PostHog before calling ${i}`)
            },
            createLogger: (i, r) => td(`${e} ${i}`, r)
        };
        return s
    },
    F = td("[PostHog.js]"),
    ve = (e, t) => F.createLogger(e, t),
    $f = {
        "conversations.js": "sha384-oAejv5s/09pcsJfgqP1jymjv5fl8GEw6mZI8YBQOOJ2DYc7vQUqFajQ6u/afuVBn",
        "crisp-chat-integration.js": "sha384-qVSPPiM5PHJlVNpiLPyETnf0VXOGevtCqjm2K8EmWnKpLQnY/TMu+iLJ8wWLW8iA",
        "dead-clicks-autocapture.js": "sha384-+WOUHLYfulxlnu9CZVlOAeJv3+4bn45d4fioYdJUuzaoiM8ax0ht8QX40J2Fp14f",
        "exception-autocapture.js": "sha384-F/fSZE+cj7O//TRJ+JCQlJGTD5o2XBCDsPXuE1eA7HcBSkFklSQFzyOt2eKBo+iL",
        "intercom-integration.js": "sha384-gWEoUxf+HEPSZ4GZthxep/3LlEectgXxzj8uWkW7dnvRRV6AKkHXtZEmcb0OqOvn",
        "lazy-recorder.js": "sha384-+SHUN/zCSEpZKF6MIx9ArzWQ0vET29Xl7kVpiH5PhyGLjXPaZNJXVGb0g4VCm9Ni",
        "logs.js": "sha384-HGXa+FeVH5JwY3bwubM1EJrP+LG95rh6oU9TbtzHZLs1ECpl5mCXv5FcYF8SgNjk",
        "product-tours.js": "sha384-AxPSB2uUloFM3lwE+tuKuG8hqbz1Kq5RslkgQWrrkBHSCvYp583FcRWgIE6Kwj+M",
        "recorder.js": "sha384-88LswkBOqtAt/RoXzLE7k7Mu58QaEmmnL+18tkw1RT7WaOZPxnbzUoMnHBC+TsPB",
        "surveys.js": "sha384-mkj77uCxsKE5Amwl3eZ7LosN2XerRQgrshLqCYc2al5OjbkCUqr93M8bSNBnjV7d",
        "tracing-headers.js": "sha384-kiUbaGGMgA6klTPefqr6nHeeTCejdA62XyCxqOySP2gLNe+wl/TDX0KflMiSMNJ2",
        "web-vitals-soft-navs.js": "sha384-recN8i2tLQWaeNtCAnErAmFlgg4+33FAHvs8l84aE+SHr6oqLAPwhFVZdP4SfKT6",
        "web-vitals-with-attribution-soft-navs.js": "sha384-f9L4YQQre9lKeUzyvy2Kt4dHLIXECipeMmbr7SPQAOqLi+ZCHbh1I1g/OwsK/zrp",
        "web-vitals-with-attribution.js": "sha384-QVSLDmgzPE1K6g6gBB8QKx/YDQbI2ot0gAcajFIAkGf34SWA3oe6m+WzcmbzpVjD",
        "web-vitals.js": "sha384-wNvgQ2MIesvfVwpUOblaIO/5weiMjR0Ld1eSNtW14MURV24BwfW8Svo6TsBJ3Bk9"
    },
    Pf = /^sha384-[A-Za-z0-9+/]{64}$/;
let sd;
const ct = e => {
        var t;
        return e ? .config.require_subresource_integrity ? e.__loadExternalDependency : (t = q.__PosthogExtensions__) === null || t === void 0 ? void 0 : t.loadExternalDependency
    },
    Eo = ve("[ExternalScriptsLoader]"),
    Rr = e => {
        const t = C ? .querySelectorAll("script");
        if (t) {
            for (let s = 0; t.length > s; s++)
                if (t[s].src === e || t[s].getAttribute("src") === e) return t[s]
        }
    },
    ki = (e, t, s) => {
        s ? Eo.critical(t) : Eo.warn(t), e(t)
    },
    os = (e, t, s, i) => {
        if (e.config.disable_external_dependency_loading) return Eo.warn(`${t} was requested but loading of external scripts is disabled.`), s("Loading of external scripts is disabled");
        const r = () => {
                if (C ? .removeEventListener("DOMContentLoaded", r), e.config.disable_external_dependency_loading) return s("Loading of external scripts is disabled");
                if (!C) return s("document not found");
                let o = C.createElement("script");
                if (o.type = "text/javascript", o.crossOrigin = "anonymous", i && (o.integrity = i), o.src = t, o.onload = u => {
                        o.__posthog_loading_callback_fired = !0, s(void 0, u)
                    }, o.onerror = u => {
                        o.__posthog_loading_error = u, s(u)
                    }, e.config.prepare_external_dependency_script && (o = e.config.prepare_external_dependency_script(o)), !o) return s("prepare_external_dependency_script returned null");
                if (i && (!o.src || o.integrity !== i || o.crossOrigin !== "anonymous")) return ki(s, `prepare_external_dependency_script must keep src, integrity and crossOrigin 'anonymous' for ${t}`, !0);
                if (e.config.disable_external_dependency_loading) return s("Loading of external scripts is disabled");
                const a = Rr(o.src);
                if (a) {
                    if (a.integrity !== o.integrity || a.crossOrigin !== o.crossOrigin || a.nonce !== o.nonce) return s("Existing script conflicts with prepared script policy");
                    if (a.__posthog_loading_callback_fired) return s();
                    const u = a.__posthog_loading_error;
                    return u ? s(u) : (a.addEventListener("load", c => {
                        a.__posthog_loading_callback_fired = !0, s(void 0, c)
                    }), void a.addEventListener("error", c => {
                        a.__posthog_loading_error = c, s(c)
                    }))
                }
                if (!C.body) return n();
                if (e.config.external_scripts_inject_target === "head") C.head.appendChild(o);
                else {
                    const u = C.querySelectorAll("body > script");
                    var l;
                    u.length > 0 ? (l = u[0].parentNode) === null || l === void 0 || l.insertBefore(o, u[0]) : C.body.appendChild(o)
                }
            },
            n = () => {
                C ? .addEventListener("DOMContentLoaded", r)
            };
        C ? .body || Rr(t) ? r() : n()
    },
    On = {},
    ml = (e, t) => {
        let s = `/static/${t}.js?v=${e.version}`;
        return t === "toolbar" && (s = `${s}&t=${Math.floor(Date.now()/3e5)*3e5}`), e.requestRouter.endpointFor("assets", s)
    };
q.__PosthogExtensions__ = q.__PosthogExtensions__ || {};
const yl = (e, t, s) => {
    if (e.config.require_subresource_integrity) {
        if (t === "remote-config" || t === "toolbar") return ki(s, `${t} can't be integrity-verified, so it is not loaded with require_subresource_integrity`);
        if (!C || !("integrity" in C.createElement("script"))) return ki(s, "This browser does not support Subresource Integrity", !0);
        const r = `${t}.js`,
            n = $f[r];
        return G(n) && Pf.test(n) ? void os(e, e.requestRouter.endpointFor("assets", `/static/${e.version}/${r}`), s, n) : ki(s, `No integrity hash for ${r}`, !0)
    }
    if (t === "remote-config") {
        const r = e.requestRouter.endpointFor("assets", `/array/${e.config.token}/config.js`);
        return void os(e, r, s)
    }
    const i = e.config.strict_script_versioning;
    if (i) {
        const r = e.requestRouter.endpointFor("assets", `/static/${e.version}/${t}.js`),
            n = On[r];
        if (i === "fallback" && n) {
            if (Rr(n)) return void os(e, n, s);
            delete On[r]
        }
        return void os(e, r, i === "fallback" ? (o, a) => {
            if (o)
                if (typeof o == "string") s(o);
                else {
                    var l;
                    const u = ml(e, t);
                    On[r] = u;
                    const c = Rr(r);
                    c == null || (l = c.parentNode) === null || l === void 0 || l.removeChild(c), os(e, u, s)
                }
            else s(void 0, a)
        } : s)
    }
    os(e, ml(e, t), s)
};
sd = yl, q.__PosthogExtensions__.loadExternalDependency = yl, q.__PosthogExtensions__.loadSiteApp = (e, t, s) => {
    if (e.config.require_subresource_integrity) return ki(s, `Site apps can't be integrity-verified, so ${t} is not loaded with require_subresource_integrity`);
    const i = e.requestRouter.endpointFor("api", t);
    os(e, i, s)
}, Dt.DEBUG = !1, Dt.LIB_VERSION = "1.454.2", Dt.LIB_NAME = "web";
var Ye = Dt;
const $o = "$early_access_features",
    kt = "$active_feature_flags",
    Je = "$feature_flag_details",
    Li = "$feature_flag_errors",
    Jt = "$feature_flag_evaluated_at",
    us = "$feature_flag_request_id",
    Si = "$minimal_flag_called_events",
    st = "$enabled_feature_flags",
    qt = "$stored_group_properties",
    Wt = "$stored_person_properties",
    St = "$flag_call_reported",
    vi = "$flag_call_reported_session_id",
    Xe = "$feature_flag_payloads",
    gt = "$override_feature_flags",
    zt = "$override_feature_flag_payloads",
    Ms = "visibilitychange",
    id = "$autocapture_disabled_server_side",
    gi = "$surveys",
    Cr = "$surveys_loaded_at",
    Po = "PostHog loadExternalDependency extension not found.",
    To = "$surveys_activated",
    gr = "$surveys_activated_session",
    _r = "$surveys_activated_timestamps",
    Tf = "$people_distinct_id",
    ut = "distinct_id",
    ra = "$device_id",
    Fn = "$device_model",
    Ar = "__alias",
    Of = "__cmpns",
    bl = "$fbc",
    Ls = "$fbc_persistence",
    wl = "$fbp",
    Ei = "$fbp_persistence",
    Oo = "__timers",
    Fo = "$heatmaps_enabled_server_side",
    Ro = "$exception_capture_enabled_server_side",
    rd = "$error_tracking_suppression_rules",
    Co = "$error_tracking_capture_extension_exceptions",
    Ao = "$web_vitals_enabled_server_side",
    na = "$dead_clicks_enabled_server_side",
    oa = "$product_tours_enabled_server_side",
    nd = "$logs_capture_enabled_server_side",
    od = "$web_vitals_allowed_metrics",
    $i = "$session_recording_remote_config",
    Ff = "$session_recording_enabled_server_side",
    Rf = "$replay_sample_rate",
    Cf = "$replay_override_sampling",
    Af = "$replay_override_linked_flag",
    If = "$replay_override_url_trigger",
    Mf = "$replay_override_event_trigger",
    Rs = "$sesid",
    aa = "$session_is_sampled",
    Lf = "$session_past_minimum_duration",
    Df = "$session_recording_url_trigger_activated_session",
    Bf = "$session_recording_event_trigger_activated_session",
    Nf = "$debug_first_full_snapshot_timestamp",
    jf = "$sess_rec_flush_size",
    ad = "$groups",
    Io = "ph_product_tours",
    Hf = "$product_tours_activated",
    zf = "$product_tours_activated_session",
    Uf = "$conversations_widget_session_id",
    Gf = "$conversations_ticket_id",
    qf = "$conversations_widget_state",
    Wf = "$conversations_user_traits",
    Ue = "$user_state",
    Mo = "$client_session_props",
    ld = "$capture_rate_limit",
    ud = "$initial_campaign_params",
    cd = "$initial_referrer_info",
    Cs = "$initial_person_info",
    la = "$epp",
    Rn = "$posthog_cookieless",
    dd = "$cookieless_mode",
    Lo = "$sdk_debug_extensions_init_method",
    Do = "$sdk_debug_extensions_init_time_ms",
    ua = "$sdk_debug_recording_script_not_loaded",
    ca = "$sdk_debug_replay_stale_config",
    hd = "$sdk_debug_replay_event_trigger_status",
    pd = "$sdk_debug_replay_linked_flag_trigger_status",
    fd = "$sdk_debug_replay_matched_recording_trigger_groups",
    vd = "$sdk_debug_replay_pending_trigger_conditions",
    gd = "$sdk_debug_replay_remote_trigger_matching_config",
    _d = "$sdk_debug_replay_trigger_groups_count",
    md = "$sdk_debug_replay_url_trigger_status",
    Vf = "$session_recording_start_reason",
    Lt = "anonymous",
    mr = "identified",
    yd = "identified_only",
    Ir = "beforeunload",
    da = "$pageview",
    xl = "$pageleave",
    bd = "$identify",
    kl = "$groupidentify";

function ls(e, t) {
    M(e) && e.forEach(t)
}

function ne(e, t) {
    if (!W(e))
        if (M(e)) e.forEach(t);
        else if ((s => s instanceof FormData)(e)) e.forEach((s, i) => t(s, i));
    else
        for (const s in e) Gr.call(e, s) && t(e[s], s)
}
const fe = function(e, ...t) {
    for (const s of t)
        for (const i in s) s[i] !== void 0 && (e[i] = s[i]);
    return e
};

function yr(e) {
    const t = Object.keys(e);
    let s = t.length;
    const i = new Array(s);
    for (; s--;) i[s] = [t[s], e[t[s]]];
    return i
}
const Jf = function(e) {
        return function(...t) {
            try {
                return e.apply(this, t)
            } catch (s) {
                F.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), F.critical(s)
            }
        }
    },
    ha = function(e) {
        const t = {};
        return ne(e, function(s, i) {
            (G(s) && s.length > 0 || xe(s)) && (t[i] = s)
        }), t
    };

function wd(e) {
    const t = v({}, e);
    for (const s of ["name", "message", "stack", "cause", "errors"]) try {
        s in e && (t[s] = e[s])
    } catch {}
    return t
}
const Kf = ["herokuapp.com", "vercel.app", "netlify.app"];

function Xf(e) {
    const t = e ? .hostname;
    if (!G(t)) return !1;
    const s = t.split(".").slice(-2).join(".");
    for (const i of Kf)
        if (s === i) return !1;
    return !0
}

function se(e, t, s, i) {
    const {
        capture: r = !1,
        passive: n = !0
    } = i ? ? {};
    e ? .addEventListener(t, s, {
        capture: r,
        passive: n
    })
}

function Cn(e) {
    return e.name === "ph_toolbar_internal"
}
const Pi = e => {
    if (C) {
        try {
            const t = e + "=",
                s = C.cookie.split(";").filter(i => i.length);
            for (let i = 0; s.length > i; i++) {
                let r = s[i];
                for (; r.charAt(0) == " ";) r = r.substring(1, r.length);
                if (r.indexOf(t) === 0) return decodeURIComponent(r.substring(t.length, r.length))
            }
        } catch {}
        return null
    }
};
var Yf = class Bo {
        constructor(t) {
            if (this.bytes = t, t.length !== 16) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(t, s, i, r) {
            if (!Number.isInteger(t) || !Number.isInteger(s) || !Number.isInteger(i) || !Number.isInteger(r) || 0 > t || 0 > s || 0 > i || 0 > r || t > 0xffffffffffff || s > 4095 || i > 1073741823 || r > 4294967295) throw new RangeError("invalid field value");
            const n = new Uint8Array(16);
            return n[0] = t / Math.pow(2, 40), n[1] = t / Math.pow(2, 32), n[2] = t / Math.pow(2, 24), n[3] = t / Math.pow(2, 16), n[4] = t / 256, n[5] = t, n[6] = 112 | s >>> 8, n[7] = s, n[8] = 128 | i >>> 24, n[9] = i >>> 16, n[10] = i >>> 8, n[11] = i, n[12] = r >>> 24, n[13] = r >>> 16, n[14] = r >>> 8, n[15] = r, new Bo(n)
        }
        toString() {
            let t = "";
            for (let s = 0; this.bytes.length > s; s++) t = t + (this.bytes[s] >>> 4).toString(16) + (15 & this.bytes[s]).toString(16), s !== 3 && s !== 5 && s !== 7 && s !== 9 || (t += "-");
            if (t.length !== 36) throw new Error("Invalid UUIDv7 was generated");
            return t
        }
        clone() {
            return new Bo(this.bytes.slice(0))
        }
        equals(t) {
            return this.compareTo(t) === 0
        }
        compareTo(t) {
            for (let s = 0; 16 > s; s++) {
                const i = this.bytes[s] - t.bytes[s];
                if (i !== 0) return Math.sign(i)
            }
            return 0
        }
    },
    Zf = class {
        generate() {
            const e = this.generateOrAbort();
            if (!k(e)) return e; {
                this.Mt = 0;
                const t = this.generateOrAbort();
                if (k(t)) throw new Error("Could not generate UUID after timestamp reset");
                return t
            }
        }
        generateOrAbort() {
            const e = (() => {
                const t = Date.now();
                return xe(t) && isFinite(t) ? Math.min(Math.max(Math.floor(t), 0), 0xffffffffffff) : 0
            })();
            if (e > this.Mt) this.Mt = e, this.Tt();
            else {
                if (this.Mt >= e + 1e4) return;
                this.It++, this.It > 4398046511103 && (this.Mt++, this.Tt())
            }
            return Yf.fromFieldsV7(this.Mt, Math.trunc(this.It / Math.pow(2, 30)), this.It & Math.pow(2, 30) - 1, this.At.nextUint32())
        }
        Tt() {
            this.It = 1024 * this.At.nextUint32() + (1023 & this.At.nextUint32())
        }
        constructor() {
            this.Mt = 0, this.It = 0, this.At = new Qf
        }
    };
const Sl = e => {
    if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
    for (let t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
    return e
};
let El;
var Qf = class {
    nextUint32() {
        var e;
        return this.Rt.length > this.Et || (((e = El) !== null && e !== void 0 ? e : El = "u" > typeof window && !k(window.crypto) && crypto.getRandomValues ? t => {
            try {
                return crypto.getRandomValues(t)
            } catch {
                return Sl(t)
            }
        } : Sl)(this.Rt), this.Et = 0), this.Rt[this.Et++]
    }
    constructor() {
        this.Rt = new Uint32Array(8), this.Et = 1 / 0
    }
};
let $l;
const _t = () => ev().toString(),
    ev = () => ($l || ($l = new Zf)).generate();
let ni = "";
const tv = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
let xs = null;
const he = {
    Ot() {
        if (!_e(xs)) return xs;
        if (xs = !1, C) try {
            const e = `__ph_cookie_support_${_t()}`;
            he.$t(e, "xyz"), xs = Pi(e) === '"xyz"', he.Dt(e)
        } catch {
            xs = !1
        }
        return xs
    },
    Ft(e) {
        F.error("cookieStore error: " + e)
    },
    Lt: Pi,
    Pt(e) {
        let t;
        try {
            t = JSON.parse(he.Lt(e)) || {}
        } catch {}
        return t
    },
    $t(e, t, s, i, r) {
        if (!C) return !1;
        try {
            let n = "",
                o = "";
            const a = (function(u, c) {
                if (c) {
                    let p = (function(d, h = C) {
                        if (ni) return ni;
                        if (!h || ["localhost", "127.0.0.1"].includes(d)) return "";
                        const g = d.split(".");
                        let m = Math.min(g.length, 8);
                        const _ = "dmn_chk_" + _t();
                        for (; !ni && m--;) {
                            const y = g.slice(m).join("."),
                                b = _ + "=1;domain=." + y + ";path=/";
                            h.cookie = b + ";max-age=3", h.cookie.includes(_) && (h.cookie = b + ";max-age=0", ni = y)
                        }
                        return ni
                    })(u);
                    if (!p) {
                        const d = (h => {
                            const g = h.match(tv);
                            return g ? g[0] : ""
                        })(u);
                        d !== p && F.info("Warning: cookie subdomain discovery mismatch", d, p), p = d
                    }
                    return p ? "; domain=." + p : ""
                }
                return ""
            })(C.location.hostname, i);
            if (s) {
                const u = new Date;
                u.setTime(u.getTime() + 864e5 * s), n = "; expires=" + u.toUTCString()
            }
            r && (o = "; secure");
            const l = e + "=" + encodeURIComponent(JSON.stringify(t)) + n + "; SameSite=Lax; path=/" + a + o;
            return l.length > 3686.4 && F.warn("cookieStore warning: large cookie, len=" + l.length), C.cookie = l, !0
        } catch {
            return !1
        }
    },
    Dt(e, t) {
        if (C ? .cookie && (!t || !_e(Pi(e)))) try {
            he.$t(e, "", -1, t)
        } catch {
            return
        }
    }
};
let An = null;
const ie = {
        Ot() {
            if (!_e(An)) return An;
            let e = !0;
            if (k(x)) e = !1;
            else try {
                const t = "__mplssupport__";
                ie.$t(t, "xyz"), ie.Lt(t) !== '"xyz"' && (e = !1), ie.Dt(t)
            } catch {
                e = !1
            }
            return e || F.error("localStorage unsupported; falling back to cookie store"), An = e, e
        },
        Ft(e) {
            F.error("localStorage error: " + e)
        },
        Lt(e) {
            try {
                return x ? .localStorage.getItem(e)
            } catch (t) {
                ie.Ft(t)
            }
            return null
        },
        Pt(e) {
            try {
                return JSON.parse(ie.Lt(e)) || {}
            } catch {}
            return null
        },
        $t(e, t) {
            try {
                return x ? .localStorage.setItem(e, JSON.stringify(t)), !0
            } catch (s) {
                ie.Ft(s)
            }
            return !1
        },
        Dt(e) {
            try {
                x ? .localStorage.removeItem(e)
            } catch (t) {
                ie.Ft(t)
            }
        }
    },
    In = [Wt, kt, st, Je, Xe, us, Jt, Li, St],
    Ut = [ra, ut, Rs, aa, la, Cs, Ls, Ue],
    Mr = e => e + "_cpm",
    sv = ["__proto__", "constructor", "prototype"],
    Qi = e => {
        if (!V(e)) return {};
        const t = {};
        return Object.keys(e).forEach(s => {
            sv.indexOf(s) === -1 && (t[s] = e[s])
        }), t
    },
    er = (e, t = []) => {
        const s = {};
        return [...Ut, ...t].forEach(i => {
            const r = e[i];
            k(r) || _e(r) || r === "" || (s[i] = r)
        }), s
    },
    xd = e => {
        let t = 5381,
            s = 2166136261;
        for (let i = 0; e.length > i; i++) {
            const r = e.charCodeAt(i);
            t = 33 * t ^ r, s = Math.imul(s ^ r, 16777619)
        }
        return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (s >>> 0).toString(36)
    },
    Pl = (e, t) => ({
        p: t,
        f: xd(JSON.stringify(e))
    }),
    Tl = (e, t) => {
        if (!t) return {
            properties: [],
            isValid: !1
        };
        try {
            const s = he.Pt(Mr(e)),
                i = s ? .f === xd(t) && M(s.p);
            return {
                properties: i ? s.p : [],
                isValid: i
            }
        } catch {
            return {
                properties: [],
                isValid: !1
            }
        }
    },
    Mn = (e, t) => t + "|" + (he.Lt(Mr(e)) || ""),
    ks = {},
    br = {
        Ot: () => !0,
        Ft(e) {
            F.error("memoryStorage error: " + e)
        },
        Lt: e => e in ks ? ks[e] : null,
        Pt: e => e in ks ? ks[e] : null,
        $t: (e, t) => (ks[e] = t, !0),
        Dt(e) {
            delete ks[e]
        }
    };
let ts = null;
const ae = {
    Ot() {
        if (!_e(ts)) return ts;
        if (ts = !0, k(x)) ts = !1;
        else try {
            const e = "__support__";
            ae.$t(e, "xyz"), ae.Lt(e) !== '"xyz"' && (ts = !1), ae.Dt(e)
        } catch {
            ts = !1
        }
        return ts
    },
    Ft(e) {
        F.error("sessionStorage error: ", e)
    },
    Lt(e) {
        try {
            return x ? .sessionStorage.getItem(e)
        } catch (t) {
            ae.Ft(t)
        }
        return null
    },
    Pt(e) {
        try {
            return JSON.parse(ae.Lt(e)) || null
        } catch {}
        return null
    },
    $t(e, t) {
        try {
            return x ? .sessionStorage.setItem(e, JSON.stringify(t)), !0
        } catch (s) {
            ae.Ft(s)
        }
        return !1
    },
    Dt(e) {
        try {
            x ? .sessionStorage.removeItem(e)
        } catch (t) {
            ae.Ft(t)
        }
    }
};
var iv = class {
    constructor(e) {
        this._instance = e
    }
    get Br() {
        return this._instance.config
    }
    get consent() {
        return this.Wa() ? 0 : this.Ga
    }
    isOptedOut() {
        return this.Br.cookieless_mode === "always" || this.isRejected() || this.consent === -1 && this.Br.cookieless_mode === "on_reject"
    }
    isOptedIn() {
        return !this.isOptedOut()
    }
    isExplicitlyOptedOut() {
        return this.consent === 0
    }
    isRejected() {
        return this.consent === 0 || this.consent === -1 && this.Br.opt_out_capturing_by_default
    }
    optInOut(e) {
        this.Va.$t(this.Qa, e ? 1 : 0, this.Br.cookie_expiration, this.Br.cross_subdomain_cookie, this.Br.secure_cookie)
    }
    reset() {
        this.Va.Dt(this.Qa, this.Br.cross_subdomain_cookie)
    }
    get Qa() {
        const {
            token: e,
            opt_out_capturing_cookie_prefix: t,
            consent_persistence_name: s
        } = this._instance.config;
        return s || (t ? t + e : "__ph_opt_in_out_" + e)
    }
    get Ga() {
        const e = this.Va.Lt(this.Qa);
        return yn(e) ? 1 : B(Zh, e) ? 0 : -1
    }
    get Va() {
        const e = this.Br.opt_out_capturing_persistence_type,
            t = e === "localStorage" ? ie : he,
            s = t.Ot() ? t : br;
        if (!this.Ja || this.Ja !== s) {
            this.Ja = s;
            const i = e === "localStorage" ? he : ie;
            i.Lt(this.Qa) && (this.Ja.Lt(this.Qa) || this.optInOut(yn(i.Lt(this.Qa))), i.Dt(this.Qa, this.Br.cross_subdomain_cookie))
        }
        return this.Ja
    }
    Wa() {
        return !!this.Br.respect_dnt && [je ? .doNotTrack, je ? .msDoNotTrack, q.doNotTrack, je ? .globalPrivacyControl].some(e => yn(e))
    }
};

function kd(e, t) {
    var s;
    const i = e == null || (s = e.config) === null || s === void 0 ? void 0 : s.get_current_url;
    if (!ge(i)) return t;
    try {
        const r = i(t);
        return G(r) && r ? r : t
    } catch (r) {
        return F.error("Error in get_current_url, falling back to window.location.href", r), t
    }
}

function Ol(e) {
    var t;
    return e instanceof Element && (e.id === "__POSTHOG_TOOLBAR__" || !!(!((t = e.closest) === null || t === void 0) && t.call(e, ".toolbar-global-fade-container")))
}

function et(e) {
    return !!e && e.nodeType === 1
}

function Re(e, t) {
    return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
}

function Sd(e) {
    return !!e && e.nodeType === 3
}

function Hs(e) {
    return !!e && e.nodeType === 11 && et(e.host)
}

function pa(e) {
    return e ? js(e).split(/\s+/) : []
}

function Fl(e, t) {
    const s = (function(i) {
        var r;
        const n = typeof window > "u" ? void 0 : window,
            o = n == null || (r = n.location) === null || r === void 0 ? void 0 : r.href;
        return k(o) ? void 0 : kd(i, o)
    })(t);
    return !!(s && e && e.some(i => s.match(i)))
}

function cs(e) {
    let t = "";
    switch (typeof e.className) {
        case "string":
            t = e.className;
            break;
        case "object":
            t = (e.className && "baseVal" in e.className ? e.className.baseVal : null) || e.getAttribute("class") || "";
            break;
        default:
            t = ""
    }
    return pa(t)
}

function Ed(e) {
    return W(e) ? null : js(e).split(/(\s+)/).filter(t => Ds(t)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
}

function Di(e) {
    let t = "";
    return Kt(e) && !zs(e) && e.childNodes && e.childNodes.length && ne(e.childNodes, function(s) {
        var i;
        Sd(s) && s.textContent && (t += (i = Ed(s.textContent)) !== null && i !== void 0 ? i : "")
    }), js(t)
}

function Ti(e) {
    var t;
    return k(e.target) ? e.srcElement || null : !((t = e.target) === null || t === void 0) && t.shadowRoot ? e.composedPath()[0] || null : e.target || null
}
const fa = ["a", "button", "form", "input", "select", "textarea", "label"];

function _i(e, t) {
    const s = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector;
    try {
        return !!s && s.call(e, t)
    } catch {
        return !1
    }
}

function No(e, t) {
    if (k(t)) return !0;
    for (const s of e)
        if (t.some(i => _i(s, i))) return !0;
    return !1
}

function rv(e) {
    const t = e.parentNode;
    return !(!t || !et(t)) && t
}
const tr = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
    $d = ["next", "previous", "prev", ">", "<", "→", "←", "›", "‹", "»", "«", "▶", "◀", "❯", "❮"],
    va = [...$d, "+", "-", "−", "–"],
    Rl = va.length + 10,
    nv = ["button", "a", "input", "select", "textarea", "label"],
    ov = ["button", "link", "tab", "menuitem", "option"],
    Cl = (e, t) => /[a-z0-9]/i.test(t) ? B(va, t) ? new RegExp(`\\b${t}\\b`).test(e) : e.includes(t) : e === t,
    av = e => B(nv, e.tagName.toLowerCase()) || B(ov, (e.getAttribute("role") || "").toLowerCase());

function Ln(e) {
    let t = "",
        s = "";
    const i = o => {
        et(o) && Kt(o) && !zs(o) && (t += ` ${Di(o)}`, s = s || o.getAttribute("aria-label") || "", ne(o.childNodes, i))
    };
    i(e), t = js(t.replace(/\s+/g, " "));
    const r = (Ds(t) ? t : "").toLowerCase(),
        n = e.getAttribute("aria-label") || (r ? "" : s);
    return {
        safeText: r,
        ariaLabel: js(n).toLowerCase()
    }
}
const Al = [".ph-no-rageclick", ".ph-no-capture"],
    lv = ["", "text", "search", "email", "password", "url", "tel", "number"];

function Pd(e, t) {
    if (!(!(typeof window > "u") && window) || ga(e)) return !1;
    let s, i, r;
    var n, o;
    if (Ke(t) ? (s = !!t && Al, i = void 0, r = !1) : (s = (n = t ? .css_selector_ignorelist) !== null && n !== void 0 ? n : Al, i = t ? .content_ignorelist, r = (o = t ? .ignore_text_selection) !== null && o !== void 0 && o), s === !1 || r && (function(u) {
            return !(!u || !et(u)) && (!!Re(u, "textarea") || (Re(u, "input") ? B(lv, (u.getAttribute("type") || "").toLowerCase()) : (function(c) {
                var p;
                if (c.isContentEditable) return !0;
                const d = (p = c.getAttribute) === null || p === void 0 ? void 0 : p.call(c, "contenteditable");
                return d === "true" || d === ""
            })(u)))
        })(e)) return !1;
    const {
        targetElementList: a,
        isComplete: l
    } = Td(e, !1);
    return !(!l || i && (function(u, {
        safeText: c,
        ariaLabel: p
    }) {
        let d;
        if (u === !0) d = $d;
        else {
            if (!M(u)) return !1;
            if (u.length > Rl) return F.error(`[PostHog] content_ignorelist array cannot exceed ${Rl} items. Use css_selector_ignorelist for more complex matching.`), !1;
            d = u.map(h => h.toLowerCase())
        }
        return d.some(h => Cl(c, h) || Cl(p, h))
    })(i, (function(u, c) {
        for (const d of c)
            if (av(d)) return Ln(d);
        for (const d of c) {
            try {
                var p;
                if (((p = window) === null || p === void 0 ? void 0 : p.getComputedStyle(d).getPropertyValue("cursor")) !== "pointer") break
            } catch {
                break
            }
            const h = Ln(d);
            if (h.safeText || h.ariaLabel) return h
        }
        return Ln(u)
    })(e, a)) || No(a, s))
}
const ga = e => !e || Re(e, "html") || !et(e),
    Td = (e, t) => {
        const s = typeof window > "u" ? void 0 : window;
        if (!s || ga(e)) return {
            parentIsUsefulElement: !1,
            targetElementList: [],
            isComplete: !1
        };
        let i = !1;
        const r = [e];
        let n = e;
        const o = new Set([e]);
        for (; !Re(n, "body");) {
            const a = n.assignedSlot || n.parentNode,
                l = Hs(a) ? a.host : a && et(a) ? a : null;
            if (!l) break;
            if (o.has(l) || o.size >= 1e3) return {
                parentIsUsefulElement: i,
                targetElementList: r,
                isComplete: !1
            };
            if (o.add(l), Hs(a)) r.push(l), n = l;
            else {
                if (t || fa.indexOf(l.tagName.toLowerCase()) > -1) i = !0;
                else try {
                    const u = s.getComputedStyle(l);
                    u && u.getPropertyValue("cursor") === "pointer" && (i = !0)
                } catch {}
                r.push(l), n = l
            }
        }
        return {
            parentIsUsefulElement: i,
            targetElementList: r,
            isComplete: !0
        }
    };

function Od(e) {
    const t = new Set;
    let s = 0,
        i = e;
    for (; i;) {
        if (s++ >= 1e3 || t.has(i)) return !0;
        t.add(i);
        const r = cs(i);
        if (B(r, "ph-sensitive") || B(r, "ph-no-capture")) return !0;
        const n = i.assignedSlot || i.parentNode;
        i = Hs(n) ? n.host : n && et(n) ? n : null
    }
    return !1
}

function Kt(e) {
    if (Od(e)) return !1;
    if (B(cs(e), "ph-include")) return !0;
    const t = e.type || "";
    if (G(t)) switch (t.toLowerCase()) {
        case "hidden":
        case "password":
            return !1
    }
    const s = e.name || e.id || "";
    return !G(s) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(s.replace(/[^a-zA-Z0-9]/g, ""))
}

function zs(e) {
    return !!(Re(e, "input") && !["button", "checkbox", "submit", "reset"].includes(e.type) || Re(e, "select") || Re(e, "textarea") || e.getAttribute("contenteditable") === "true")
}
const Il = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
    Ml = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
    uv = [16, 15, 14, 13],
    cv = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
    Ll = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
    Dl = /[0-9A-Za-z_]/;

function dv(e) {
    let t = 0,
        s = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let r = e.charCodeAt(i) - 48;
        s && (r *= 2, r > 9 && (r -= 9)), t += r, s = !s
    }
    return t % 10 == 0
}

function Ds(e, t = !0) {
    return !(W(e) || G(e) && (e = js(e), (t ? Il.test((e || "").replace(/[- ]/g, "")) : (function(s) {
        let i;
        for (Ml.lastIndex = 0; i = Ml.exec(s);) {
            const r = i[2];
            if (!r) continue;
            const n = r.replace(/[- ]/g, "");
            for (let o = 0; n.length > o; o++)
                for (const a of uv) {
                    const l = o + a;
                    if (n.length >= l) {
                        const u = n.slice(o, l);
                        if (Il.test(u) && dv(u)) return !0
                    }
                }
        }
        return !1
    })(e)) || (t ? cv.test(e) : (function(s) {
        let i;
        for (Ll.lastIndex = 0; i = Ll.exec(s);) {
            const r = i[1],
                n = i[3];
            if (!(r && n && Dl.test(r) && Dl.test(n))) return !0
        }
        return !1
    })(e))))
}

function Bl(e) {
    let t = Di(e);
    return t = `${t} ${Fd(e)}`.trim(), Ds(t) ? t : ""
}

function Fd(e) {
    let t = "";
    return e && e.childNodes && e.childNodes.length && ne(e.childNodes, function(s) {
        var i;
        if (s && ((i = s.tagName) === null || i === void 0 ? void 0 : i.toLowerCase()) === "span") try {
            const r = Di(s);
            t = `${t} ${r}`.trim(), s.childNodes && s.childNodes.length && (t = `${t} ${Fd(s)}`.trim())
        } catch (r) {
            F.error("[AutoCapture]", r)
        }
    }), t
}

function Nl(e) {
    return e.replace(/"|\\"/g, '\\"')
}

function hv(e) {
    const t = e.attr__class;
    if (t) return M(t) ? t : pa(t)
}
const sr = ve("[Dead Clicks]"),
    pv = () => !0,
    fv = e => {
        var t;
        const s = !!(!((t = e.instance.persistence) === null || t === void 0) && t.get_property(na)),
            i = e.instance.config.capture_dead_clicks;
        return Ke(i) ? i : !!V(i) || s
    };
var jl = class {
    get lazyLoadedDeadClicksAutocapture() {
        return this.Za
    }
    constructor(e, t, s) {
        this.instance = e, this.isEnabled = t, this.onCapture = s, this.startIfEnabledOrStop()
    }
    onRemoteConfig(e) {
        if (!e.ok) return;
        const t = e.config;
        "captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({
            [na]: t.captureDeadClicks
        }), this.startIfEnabledOrStop())
    }
    startIfEnabledOrStop() {
        this.isEnabled(this) ? this.Ka(() => {
            this.Ya()
        }) : this.stop()
    }
    Ka(e) {
        var t, s;
        !((t = q.__PosthogExtensions__) === null || t === void 0) && t.initDeadClicksAutocapture ? e() : (s = ct(this.instance)) === null || s === void 0 || s(this.instance, "dead-clicks-autocapture", i => {
            i ? sr.error("failed to load script", i) : e()
        })
    }
    Ya() {
        var e;
        if (C) {
            if (!this.Za && (!((e = q.__PosthogExtensions__) === null || e === void 0) && e.initDeadClicksAutocapture)) {
                const t = V(this.instance.config.capture_dead_clicks) ? v({}, this.instance.config.capture_dead_clicks) : {};
                t.__onCapture = this.onCapture, this.onCapture && (t.capture_dead_swipes = !1), this.Za = q.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t), this.Za.start(C), sr.info("starting...")
            }
        } else sr.error("`document` not found. Cannot start.")
    }
    stop() {
        this.Za && (this.Za.stop(), this.Za = void 0, sr.info("stopping..."))
    }
};
const oi = ve("[SegmentIntegration]");

function Hl(e, t, s = !0) {
    const i = e.config.segment;
    if (!i) return t();
    const {
        analytics: r,
        filterProperties: n
    } = (a => ge(a.register))(o = i) ? {
        analytics: o
    } : o;
    var o;
    (function(a, l, u, c) {
        const p = h => {
                const g = () => h.anonymousId() || _t();
                a.config.get_device_id = g, c && h.id() && (a.register({
                    distinct_id: h.id(),
                    $device_id: g()
                }), a.persistence.set_property(Ue, mr)), u(c ? void 0 : h.anonymousId() || void 0)
            },
            d = l.user();
        "then" in d && ge(d.then) ? d.then(p) : p(d)
    })(e, r, a => {
        r.register(((l, u, {
            filterProperties: c
        } = {}) => {
            typeof Promise < "u" && Promise.resolve || oi.warn("This browser does not have Promise support, and can not use the segment integration");
            const p = (d, h) => {
                if (!h) return d;
                const g = !!u && d.event.anonymousId === u && !d.event.userId;
                g || d.event.userId || d.event.anonymousId === l.get_distinct_id() || (oi.info("No userId set, resetting PostHog"), l.reset()), g || (u = void 0), d.event.userId && d.event.userId !== l.get_distinct_id() && (oi.info("UserId set, identifying with PostHog"), l.identify(d.event.userId));
                let m = l.calculateEventProperties(h, d.event.properties);
                if (!W(c)) {
                    const _ = d.event.properties || {},
                        y = {};
                    for (const w of Object.keys(m)) Gr.call(_, w) || (y[w] = m[w]);
                    const b = ((w, P) => {
                        const E = M(w) ? w : [w];
                        let R = v({}, P);
                        for (const T of E) try {
                            if (R = T(R), W(R)) return null
                        } catch (O) {
                            return oi.error("Error in Segment filterProperties:", O), null
                        }
                        return R
                    })(c, y);
                    if (W(b)) return d;
                    m = b
                }
                return d.event.properties = Object.assign({}, m, d.event.properties), d
            };
            return {
                name: "PostHog JS",
                type: "enrichment",
                version: "1.0.0",
                isLoaded() {
                    return !0
                },
                load() {
                    return Promise.resolve()
                },
                track(d) {
                    return p(d, d.event.event)
                },
                page(d) {
                    return p(d, da)
                },
                identify(d) {
                    return p(d, bd)
                },
                screen(d) {
                    return p(d, "$screen")
                }
            }
        })(e, a, {
            filterProperties: n
        })).then(() => {
            t()
        }, l => {
            oi.error("Failed to register the Segment integration", l), t()
        })
    }, s)
}
const Rd = "posthog-js";

function Cd(e, {
    organization: t,
    projectId: s,
    prefix: i,
    severityAllowList: r = ["error"],
    sendExceptionsToPostHog: n = !0
} = {}) {
    return o => {
        var a, l, u, c, p;
        if (r !== "*" && !r.includes(o.level) || !e.__loaded) return o;
        o.tags || (o.tags = {});
        const d = e.requestRouter.endpointFor("ui", `/project/${e.config.token}/person/${e.get_distinct_id()}`);
        o.tags["PostHog Person URL"] = d, e.sessionRecordingStarted() && (o.tags["PostHog Recording URL"] = e.get_session_replay_url({
            withTimestamp: !0
        }));
        const h = ((a = o.exception) === null || a === void 0 ? void 0 : a.values) || [],
            g = h.map(y => v(v({}, y), {}, {
                stacktrace: y.stacktrace ? v(v({}, y.stacktrace), {}, {
                    type: "raw",
                    frames: (y.stacktrace.frames || []).map(b => v(v({}, b), {}, {
                        platform: "web:javascript"
                    }))
                }) : void 0
            })),
            m = {
                $exception_message: ((l = h[0]) === null || l === void 0 ? void 0 : l.value) || o.message,
                $exception_type: (u = h[0]) === null || u === void 0 ? void 0 : u.type,
                $exception_level: o.level,
                $exception_list: g,
                $sentry_event_id: o.event_id,
                $sentry_exception: o.exception,
                $sentry_exception_message: ((c = h[0]) === null || c === void 0 ? void 0 : c.value) || o.message,
                $sentry_exception_type: (p = h[0]) === null || p === void 0 ? void 0 : p.type,
                $sentry_tags: o.tags
            };
        var _;
        return t && s && (m.$sentry_url = (i || "https://sentry.io/organizations/") + t + "/issues/?project=" + s + "&query=" + o.event_id), n && ((_ = e.exceptions) === null || _ === void 0 || _.sendExceptionEvent(m)), o
    }
}
var vv = class {
        constructor(e, t, s, i, r, n) {
            this.name = Rd, this.setupOnce = function(o) {
                o(Cd(e, {
                    organization: t,
                    projectId: s,
                    prefix: i,
                    severityAllowList: r,
                    sendExceptionsToPostHog: n == null || n
                }))
            }
        }
    },
    zl = class {
        constructor(e) {
            this.Xa = (t, s, i) => {
                i && (i.noSessionId || i.activityTimeout || i.sessionPastMaximumLength || i.crossTabAdoption) && (F.info("[PageViewManager] Session rotated, clearing pageview state", {
                    sessionId: t,
                    changeReason: i
                }), this.tu = void 0, this._instance.scrollManager.resetContext())
            }, this._instance = e, this.eu()
        }
        eu() {
            var e;
            this.iu = (e = this._instance.sessionManager) === null || e === void 0 ? void 0 : e.onSessionId(this.Xa)
        }
        destroy() {
            var e;
            (e = this.iu) === null || e === void 0 || e.call(this), this.iu = void 0
        }
        doPageView(e, t) {
            var s;
            const i = this.nu(e, t);
            return this.tu = {
                pathname: (s = x ? .location.pathname) !== null && s !== void 0 ? s : "",
                pageViewId: t,
                timestamp: e
            }, this._instance.scrollManager.resetContext(), i
        }
        doPageLeave(e) {
            var t;
            return this.nu(e, (t = this.tu) === null || t === void 0 ? void 0 : t.pageViewId)
        }
        doEvent() {
            var e;
            return {
                $pageview_id: (e = this.tu) === null || e === void 0 ? void 0 : e.pageViewId
            }
        }
        nu(e, t) {
            const s = this.tu;
            if (!s) return {
                $pageview_id: t
            };
            let i = {
                $pageview_id: t,
                $prev_pageview_id: s.pageViewId
            };
            const r = this._instance.scrollManager.getContext();
            if (r && !this._instance.config.disable_scroll_properties) {
                let {
                    maxScrollHeight: n,
                    lastScrollY: o,
                    maxScrollY: a,
                    maxContentHeight: l,
                    lastContentY: u,
                    maxContentY: c
                } = r;
                if (!(k(n) || k(o) || k(a) || k(l) || k(u) || k(c))) {
                    n = Math.ceil(n), o = Math.ceil(o), a = Math.ceil(a), l = Math.ceil(l), u = Math.ceil(u), c = Math.ceil(c);
                    const p = n > 1 ? Et(o / n, 0, 1, F) : 1,
                        d = n > 1 ? Et(a / n, 0, 1, F) : 1,
                        h = l > 1 ? Et(u / l, 0, 1, F) : 1,
                        g = l > 1 ? Et(c / l, 0, 1, F) : 1;
                    i = fe(i, {
                        $prev_pageview_last_scroll: o,
                        $prev_pageview_last_scroll_percentage: p,
                        $prev_pageview_max_scroll: a,
                        $prev_pageview_max_scroll_percentage: d,
                        $prev_pageview_last_content: u,
                        $prev_pageview_last_content_percentage: h,
                        $prev_pageview_max_content: c,
                        $prev_pageview_max_content_percentage: g
                    })
                }
            }
            return s.pathname && (i.$prev_pageview_pathname = s.pathname), s.timestamp && (i.$prev_pageview_duration = (e.getTime() - s.timestamp.getTime()) / 1e3), i
        }
    };
const ai = ["flags", "surveys"],
    gv = {
        [Tf]: {
            exposure: "hidden"
        },
        [Ar]: {
            exposure: "hidden"
        },
        [Of]: {
            exposure: "hidden"
        },
        [Oo]: {
            exposure: "hidden"
        },
        [Ls]: {
            exposure: "hidden"
        },
        [Ei]: {
            exposure: "hidden"
        },
        [id]: {
            exposure: "event"
        },
        [Fo]: {
            exposure: "hidden"
        },
        [nd]: {
            exposure: "hidden"
        },
        [Ro]: {
            exposure: "event"
        },
        [rd]: {
            exposure: "hidden"
        },
        [Co]: {
            exposure: "event"
        },
        [Ao]: {
            exposure: "event"
        },
        [na]: {
            exposure: "event"
        },
        [oa]: {
            exposure: "hidden"
        },
        [od]: {
            exposure: "event"
        },
        [$i]: {
            exposure: "hidden"
        },
        [Ff]: {
            exposure: "hidden"
        },
        [Rs]: {
            exposure: "hidden"
        },
        [aa]: {
            exposure: "event"
        },
        [Rf]: {
            exposure: "event",
            shouldSkipFromEventProperties: e => _e(e)
        },
        [Lf]: {
            exposure: "event"
        },
        [Df]: {
            exposure: "event"
        },
        [Bf]: {
            exposure: "event"
        },
        [Nf]: {
            exposure: "event"
        },
        [jf]: {
            exposure: "hidden"
        },
        [st]: {
            exposure: "hidden",
            storageGroup: "flags"
        },
        [kt]: {
            exposure: "hidden",
            storageGroup: "flags"
        },
        [$o]: {
            exposure: "hidden"
        },
        [Je]: {
            exposure: "hidden",
            storageGroup: "flags"
        },
        [Xe]: {
            exposure: "hidden",
            storageGroup: "flags"
        },
        [us]: {
            exposure: "hidden",
            storageGroup: "flags",
            volatile: !0
        },
        [Si]: {
            exposure: "hidden",
            storageGroup: "flags"
        },
        [gt]: {
            exposure: "hidden"
        },
        [zt]: {
            exposure: "hidden"
        },
        [Wt]: {
            exposure: "hidden"
        },
        [qt]: {
            exposure: "hidden"
        },
        [gi]: {
            exposure: "hidden",
            storageGroup: "surveys"
        },
        [Cr]: {
            exposure: "hidden",
            storageGroup: "surveys",
            volatile: !0
        },
        [To]: {
            exposure: "event"
        },
        [gr]: {
            exposure: "hidden"
        },
        [_r]: {
            exposure: "hidden"
        },
        [Io]: {
            exposure: "hidden"
        },
        [Hf]: {
            exposure: "hidden"
        },
        [zf]: {
            exposure: "hidden"
        },
        [Uf]: {
            exposure: "event"
        },
        [Gf]: {
            exposure: "event"
        },
        [qf]: {
            exposure: "event"
        },
        [Wf]: {
            exposure: "event"
        },
        [St]: {
            exposure: "hidden"
        },
        [vi]: {
            exposure: "hidden"
        },
        [ad]: {
            exposure: "event"
        },
        [Li]: {
            exposure: "hidden"
        },
        [Jt]: {
            exposure: "hidden",
            storageGroup: "flags",
            volatile: !0
        },
        [Ue]: {
            exposure: "hidden"
        },
        [Mo]: {
            exposure: "hidden"
        },
        [ld]: {
            exposure: "hidden"
        },
        [ud]: {
            exposure: "hidden"
        },
        [cd]: {
            exposure: "hidden"
        },
        [Cs]: {
            exposure: "hidden"
        },
        [la]: {
            exposure: "hidden"
        },
        [Cf]: {
            exposure: "event"
        },
        [Af]: {
            exposure: "event"
        },
        [If]: {
            exposure: "event"
        },
        [Mf]: {
            exposure: "event"
        },
        [Lo]: {
            exposure: "event"
        },
        [Do]: {
            exposure: "event"
        },
        [ua]: {
            exposure: "hidden"
        },
        [ca]: {
            exposure: "hidden"
        },
        [hd]: {
            exposure: "hidden"
        },
        [pd]: {
            exposure: "hidden"
        },
        [fd]: {
            exposure: "hidden"
        },
        [vd]: {
            exposure: "hidden"
        },
        [gd]: {
            exposure: "hidden"
        },
        [_d]: {
            exposure: "hidden"
        },
        [md]: {
            exposure: "hidden"
        },
        [Vf]: {
            exposure: "event"
        }
    },
    _v = [
        ["$posthog_sr_group_event_trigger_", {
            exposure: "hidden"
        }],
        ["$posthog_sr_group_url_trigger_", {
            exposure: "hidden"
        }],
        ["$posthog_sr_group_sampling_", {
            exposure: "hidden"
        }]
    ],
    De = e => {
        const t = gv[e];
        if (t) return t;
        for (const [s, i] of _v)
            if (e.indexOf(s) === 0) return i
    };

function _a() {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
        return
    }
}
const mt = e => {
        const t = typeof document > "u" ? void 0 : document,
            s = t ? .createElement("a");
        return k(s) ? null : (s.href = e, s)
    },
    Ad = () => {
        try {
            return "u" > typeof window && window.navigator.onLine !== !1
        } catch {
            return !1
        }
    },
    Id = (e, t) => e >= t && Ad(),
    Md = (e, t, s, i) => {
        if (e === 0) {
            if (Ad()) {
                const r = t + 1;
                return r === s && i(), r
            }
            return t
        }
        return 0
    },
    As = (e, t) => {
        try {
            let s;
            return JSON.stringify(e, (i, r) => {
                var n;
                return Js(r) ? ((n = s) !== null && n !== void 0 || (s = new WeakMap), s.has(r) || s.set(r, wd(r)), s.get(r)) : typeof r == "bigint" ? r.toString() : r
            }, t)
        } catch {
            return Zu(e)
        }
    },
    ds = function(e, t) {
        const s = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let i;
        for (let r = 0; s.length > r; r++) {
            const n = s[r].split(/=(.*)/);
            if (n[0] === t) {
                i = n;
                break
            }
        }
        if (!M(i) || 2 > i.length) return ""; {
            let r = i[1].replace(/\+/g, " ");
            try {
                r = decodeURIComponent(r)
            } catch {
                F.error("Skipping decoding for malformed query param: " + r)
            }
            return r
        }
    },
    Us = function(e, t, s) {
        if (!e || !t || !t.length) return e;
        const i = e.split(/#(.*)/),
            r = i[1],
            n = (i[0] || "").split(/\?(.*)/),
            o = n[1],
            a = n[0],
            l = (o || "").split("&"),
            u = [];
        for (let p = 0; l.length > p; p++) {
            const d = l[p].split("?");
            let h = 0;
            for (; d.length > h && !t.includes(d[h].split("=")[0]);) h++;
            u.push(d.length > h ? d.slice(0, h).concat(d[h].split("=")[0] + "=" + s).join("?") : l[p])
        }
        let c = a;
        return o != null && (c += "?" + u.join("&")), r != null && (c += "#" + r), c
    },
    Lr = function(e, t) {
        const s = e.match(new RegExp(t + "=([^&]*)"));
        return s ? s[1] : null
    },
    Ld = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx"],
    Dd = ["ScCid", "SsCid"],
    Ul = {
        sccid: Dd
    },
    Gs = [...Ld, ...Dd, "sscid"],
    mv = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Ld],
    qs = "<masked>",
    yv = ["li_fat_id"];

function Bd(e, t, s) {
    if (!C) return {};
    const i = t ? [...Gs, ...s || []] : [],
        r = Nd(Us(C.URL, i, qs), e),
        n = (function() {
            const o = {};
            return ne(yv, function(a) {
                const l = Pi(a);
                o[a] = l || null
            }), o
        })();
    return fe(n, r)
}

function Nd(e, t) {
    const s = mv.concat(t || []),
        i = {};
    return ne(s, function(r) {
        let n = ds(e, r);
        !n && Gr.call(Ul, r) && ls(Ul[r], function(o) {
            n = n || ds(e, o)
        }), i[r] = n || null
    }), i
}

function jd(e) {
    const t = (function(r) {
            return r ? r.search("https?://(.*)google.([^/?]*)") === 0 ? "google" : r.search("https?://(.*)bing.com") === 0 ? "bing" : r.search("https?://(.*)yahoo.com") === 0 ? "yahoo" : r.search("https?://(.*)duckduckgo.com") === 0 ? "duckduckgo" : null : null
        })(e),
        s = t != "yahoo" ? "q" : "p",
        i = {};
    if (!_e(t)) {
        i.$search_engine = t;
        const r = C ? ds(C.referrer, s) : "";
        r.length && (i.ph_keyword = r)
    }
    return i
}

function Hd() {
    return navigator.language || navigator.userLanguage
}

function bv() {
    const e = Hd();
    return typeof e == "string" ? e.split("-")[0] : void 0
}
const Dr = "$direct";

function zd() {
    return C ? .referrer || Dr
}

function Ud(e, t, s = !1) {
    const i = e ? [...Gs, ...t || []] : [],
        r = s ? Vt(ce ? .href) : ce ? .href,
        n = r ? .substring(0, 1e3);
    return {
        r: zd().substring(0, 1e3),
        u: n ? Us(n, i, qs) : void 0
    }
}

function Gd(e, t = !1, s, i) {
    var r;
    const {
        r: n,
        u: o
    } = e, a = t ? Vt(o) : o, l = a && s ? Us(a, [...Gs, ...i || []], qs) : a, u = {
        $referrer: n,
        $referring_domain: n == null ? void 0 : n == Dr ? Dr : (r = mt(n)) === null || r === void 0 ? void 0 : r.host
    };
    if (l) {
        u.$current_url = l;
        const c = mt(l);
        u.$host = c ? .host, u.$pathname = c ? .pathname, fe(u, Nd(l))
    }
    if (n) {
        const c = jd(n);
        fe(u, c)
    }
    return u
}

function wv() {
    try {
        return new Date().getTimezoneOffset()
    } catch {
        return
    }
}
const xv = {
        flags: Jt,
        surveys: Cr
    },
    kv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
    ir = e => `${e}_cookie_identity_change_pending`,
    rr = e => {
        let t = "",
            s = 0;
        for (const i of e) {
            const r = encodeURIComponent(JSON.stringify(i).slice(1, -1)).length;
            if (s + r > 1e3) break;
            t += i, s += r
        }
        return t
    },
    Te = "main",
    It = [st, kt, Je, Xe, us, Jt, Si, Wt],
    Dn = e => It.indexOf(e) !== -1,
    mi = [Ls, Ei],
    Gl = e => mi.indexOf(e) !== -1,
    Ot = (e, t) => {
        try {
            return JSON.stringify(e) === JSON.stringify(t)
        } catch {
            return e === t
        }
    },
    Ss = e => {
        if (!e) return {};
        const t = JSON.parse(e);
        return V(t) ? t : {}
    },
    ql = (e, t) => {
        ne(e, (s, i) => {
            const r = De(i);
            r && r.exposure !== "event" || {}.hasOwnProperty.call(t, i) || delete e[i]
        })
    };
var Bn = class {
    constructor(e, t, s = !0, i = !e.cookieless_mode) {
        if (this.su = {}, this.ru = !1, this.ou = !1, this.lu = !1, this.au = !1, this.uu = !1, this.cu = new Map, this.hu = !1, this.du = !1, this.vu = !1, this.fu = new Set, this.pu = new Set, this.Br = e, this.gu = s, this.props = {}, this.mu = void 0, this.yu = (r => {
                let n = "";
                return r.token && (n = r.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), r.persistence_name ? "ph_" + r.persistence_name : "ph_" + n + "_posthog"
            })(e), this.gi = e.disable_persistence || !!t, this.Va = this.bu(e), this.lu = this._u(e), this.load(i), this.wu(), e.debug && F.info("Persistence loaded", e.persistence, v({}, this.props)), this.update_config(e, e, t), this.save(), x) {
            const r = () => this.flush();
            se(x, "beforeunload", r, {
                capture: !1
            }), se(x, "pagehide", r, {
                capture: !1
            }), this.ku = n => {
                if (this.ru && (!n.storageArea || n.storageArea === x ? .localStorage) && n.key)
                    if (n.key !== this.yu) {
                        if (this.lu) {
                            const o = ai.find(a => n.key === this.Su(a));
                            o && this.xu(n.key, o)
                        }
                    } else this.xu(n.key, Te)
            }, se(x, "storage", this.ku)
        }
    }
    reconcileFeatureFlagsBeforeMerge() {
        return !(this.gi || this.uu || this.hu) && this.$u()
    }
    markCrossTabFeatureFlagChanges(e) {
        Object.entries(e).forEach(([t, s]) => {
            const i = this.cu.get(t);
            if (!Dn(t) || i === !0) return;
            if (s === !0) return void this.Cu(t, !0);
            const r = new Set(i || []);
            s.forEach(n => r.add(n)), r.size && this.Cu(t, r)
        })
    }
    onCrossTabFeatureFlagChange(e) {
        return this.pu.add(e), () => this.pu.delete(e)
    }
    destroy() {
        this.ku && x && (x.removeEventListener("storage", this.ku), this.ku = void 0), this.pu.clear()
    }
    xu(e, t, s = !0) {
        if (this.gi) return !1;
        let i, r;
        try {
            if (r = ie.Lt(e), _e(r)) {
                const a = this.Tu(t);
                return a.storageValue = null, t !== Te ? a.persisted = !1 : this.Mu({}), !1
            }
            i = Ss(r)
        } catch {
            return !1
        }
        t === Te && this.Mu(i);
        const n = t === Te ? i : ie.Pt(this.yu);
        if (n && this.Iu(n)) return !1;
        const o = this.Eu(i, t, s);
        return t === Te && this.lu && !Ot(this.Au().main, i) || this.Ru(i, t, !0, r), o
    }
    Iu(e) {
        const t = this.props[ut],
            s = e[ut];
        return !k(t) && !k(s) && t !== s
    }
    Ru(e, t, s, i) {
        const r = this.Tu(t);
        r.storageValue = i, t !== Te && (r.persisted = s);
        try {
            r.fingerprint = this.Pu(e, t)
        } catch {
            r.fingerprint = void 0
        }
    }
    Eu(e, t, s) {
        let i = !1;
        return It.forEach(r => {
            var n;
            const o = (n = De(r)) === null || n === void 0 ? void 0 : n.storageGroup;
            if (t === Te && this.lu && o || t !== Te && o !== t) return;
            const a = r in e,
                l = this.Ou(r, a ? e[r] : void 0),
                u = this.cu.has(r) ? r in this.props : a;
            u === r in this.props && Ot(l, this.props[r]) || (u ? this.Fu(r, l, !1) : this.Lu(r, !1), i = !0)
        }), i && s && this.pu.forEach(r => r()), i
    }
    Mu(e) {
        const t = this.ou && this.Br.cookieWinsOnConflict ? [...Ut, ...this.Br.cookie_persisted_properties || []] : [];
        mi.forEach(s => {
            this.fu.has(s) || t.indexOf(s) !== -1 || (s in e ? Ot(e[s], this.props[s]) || this.Fu(s, e[s], !1) : s in this.props && this.Lu(s, !1))
        })
    }
    Du() {
        return this.ou && this.ru && !this.Br.cookieWinsOnConflict
    }
    Nu() {
        if (!this.Du()) return;
        let e, t;
        try {
            e = he.Lt(this.yu) || void 0
        } catch {
            return
        }
        if (e && e !== this.ju) {
            this.ju = e;
            try {
                t = Qi(JSON.parse(e))
            } catch {
                return
            }
            mi.forEach(s => {
                !(s in t) || s in this.props || this.fu.has(s) || this.Fu(s, t[s], !1)
            })
        }
    }
    qu(e) {
        if (this.Du()) try {
            const t = JSON.stringify(er(e, this.Br.cookie_persisted_properties || [])),
                s = he.Lt(this.yu) || void 0;
            s === t && (this.ju = s)
        } catch {}
    }
    $u() {
        if (!this.ru) return !1;
        try {
            this.vu = !1;
            const e = ie.Lt(this.yu),
                t = this.Tu(Te);
            let s, i = !1,
                r = !1;
            if (e !== t.storageValue)
                if (_e(e)) G(t.storageValue) && this.Mu({}), t.storageValue = null;
                else {
                    if (s = Ss(e), this.Mu(s), this.vu = !this.du && this.Iu(s), this.vu) return !1;
                    r = this.Eu(s, Te, !1), !this.lu || Ot(this.Au().main, s) ? this.Ru(s, Te, !0, e) : t.storageValue = e, i = !0
                }
            return this.lu && ai.forEach(n => {
                const o = ie.Lt(this.Su(n)),
                    a = this.Tu(n),
                    l = s || {},
                    u = i && It.some(p => {
                        var d;
                        return ((d = De(p)) === null || d === void 0 ? void 0 : d.storageGroup) === n && p in l
                    });
                if (o === a.storageValue && !u) return;
                if (_e(o)) return a.storageValue = null, a.persisted = !1, void(u && (r = this.Eu(l, n, !1) || r));
                const c = Ss(o);
                r = this.Eu(c, n, !1) || r, this.Ru(c, n, !0, o)
            }), r
        } catch {
            return !1
        }
    }
    Cu(e, t) {
        this.cu.set(e, t);
        const s = De(e);
        s ? .volatile || (this.Tu((this.lu ? s ? .storageGroup : void 0) || Te).fingerprint = void 0, this.Bu(e))
    }
    zu() {
        It.forEach(e => this.cu.set(e, !0))
    }
    wu() {
        if (this.ru) try {
            const e = ie.Lt(this.yu),
                t = Ss(e);
            this.Tu(Te).storageValue = e, It.forEach(s => {
                var i;
                const r = this.lu ? (i = De(s)) === null || i === void 0 ? void 0 : i.storageGroup : void 0,
                    n = r ? ie.Lt(this.Su(r)) : null;
                if (r) {
                    const a = this.Tu(r);
                    a.storageValue = n, a.persisted = !_e(n)
                }
                const o = r && !_e(n) ? Ss(n) : t;
                s in this.props ? this.Hu(s, o[s], this.props[s]) : s in o && this.Cu(s, !0)
            })
        } catch {}
    }
    Ou(e, t) {
        const s = this.cu.get(e);
        if (!s) return t;
        if (s === !0) return this.props[e];
        if (e === "$active_feature_flags") {
            const n = new Set(M(t) ? t : []),
                o = new Set(M(this.props[e]) ? this.props[e] : []);
            return s.forEach(a => o.has(a) ? n.add(a) : n.delete(a)), Array.from(n)
        }
        const i = V(t) ? v({}, t) : {},
            r = V(this.props[e]) ? this.props[e] : {};
        return s.forEach(n => {
            n in r ? i[n] = r[n] : delete i[n]
        }), i
    }
    Hu(e, t, s) {
        if (!Dn(e)) return;
        const i = this.cu.get(e);
        if (i === !0) return;
        let r = t;
        if (this.ru) try {
            var n;
            const a = this.lu ? (n = De(e)) === null || n === void 0 ? void 0 : n.storageGroup : void 0,
                l = a ? this.Su(a) : this.yu;
            r = Ss(ie.Lt(l))[e]
        } catch {}
        const o = new Set(i || []);
        if (e === "$active_feature_flags") {
            if (!k(t) && !M(t) || !k(r) && !M(r) || !M(s)) return void this.Cu(e, !0);
            const a = new Set(t || []),
                l = new Set(r || []),
                u = new Set(s);
            new Set([...a, ...u]).forEach(c => {
                a.has(c) !== u.has(c) && o.add(c)
            }), o.forEach(c => {
                l.has(c) === u.has(c) && o.delete(c)
            })
        } else {
            if (!V(s)) return void(Ot(r, s) ? this.cu.delete(e) : this.Cu(e, !0)); {
                if (!k(t) && !V(t) || k(t) && Ze(s) && k(r)) return void this.Cu(e, !0);
                const a = V(t) ? t : {},
                    l = V(r) ? r : {};
                new Set([...Object.keys(a), ...Object.keys(s)]).forEach(u => {
                    u in a == u in s && Ot(a[u], s[u]) || o.add(u)
                }), o.forEach(u => {
                    u in l == u in s && Ot(l[u], s[u]) && o.delete(u)
                })
            }
        }
        o.size ? this.Cu(e, o) : this.cu.delete(e)
    }
    Uu() {
        var e;
        const t = (e = this.Br) === null || e === void 0 ? void 0 : e.persistence_save_debounce_ms;
        return xe(t) && t > 0 ? t : 0
    }
    Wu(e) {
        if (this.Br.cookieWinsOnConflict && this.Br.persistence.toLowerCase() === "localstorage+cookie")
            if (e) try {
                const t = er(e, this.Br.cookie_persisted_properties || []),
                    s = Pl(t, this.Br.cookie_persisted_properties || []),
                    i = JSON.stringify(t) + "|" + JSON.stringify(s),
                    r = he.Lt(this.yu) || void 0;
                r && Mn(this.yu, r) === i && (this.Gu = i, this.Vu = r)
            } catch {} else try {
                const t = he.Lt(this.yu) || void 0;
                this.Gu = t ? Mn(this.yu, t) : void 0, this.Vu = t
            } catch {}
    }
    syncCookieProperties() {
        return this.Qu(this.Br)
    }
    Qu(e, t = !1) {
        if (this.gi && !t || this.uu || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return !1;
        let s;
        try {
            s = he.Lt(this.yu) || void 0
        } catch {}
        if (!s || s === this.Vu) return !1;
        const i = Mn(this.yu, s);
        let r;
        try {
            r = Qi(JSON.parse(s))
        } catch {
            return !1
        }
        if ((he.Lt(this.yu) || void 0) !== s) return !1;
        this.Gu = i, this.Vu = s;
        const n = Tl(this.yu, s),
            o = [...Ut, ...n.properties],
            a = {};
        if (Object.keys(r).forEach(m => {
                const _ = r[m];
                (k(_) || _e(_) || _ === "" || m === "$user_state" && _ !== "anonymous" && _ !== "identified") && (a[m] = !0, delete r[m])
            }), Ze(r)) return !1;
        const l = "distinct_id" in r || r.$user_state === "anonymous" || r.$user_state === "identified",
            u = this.props,
            c = u[ut],
            p = u[Ue],
            d = fe({}, u);
        [...Ut, ...e.cookie_persisted_properties || []].forEach(m => {
            if (o.indexOf(m) !== -1 && !(m in r) && !a[m] && (l || m !== "distinct_id" && m !== "$user_state")) {
                const _ = d[m];
                (n.isValid || Ut.indexOf(m) === -1 || _ !== !1 && _ !== 0) && delete d[m]
            }
        }), this.props = fe(d, r), It.forEach(m => {
            const _ = m in this.props;
            m in u === _ && Ot(u[m], this.props[m]) || (_ ? this.Hu(m, u[m], this.props[m]) : this.Cu(m, !0))
        }), !l || "$user_state" in r || "$user_state" in this.props || this.Fu(Ue, Lt);
        const h = this.props[ut],
            g = this.props[Ue];
        return !l || h === c && g === p || (this.du = !0, this.au = !0, ae.$t(ir(this.yu), !0), this.Lu(Wt), this.Lu(kt), this.Lu(st), this.Lu(Je), this.Lu(Xe), this.Lu(us), this.Lu(Jt), this.Lu(Li), this.Lu(St), g !== "anonymous" || p !== "identified" && r.$user_state !== "anonymous" && (k(c) || h === c) || (ql(this.props, r), this.Lu(qt)), g === "identified" ? this.props.$user_id = h : delete this.props.$user_id, this.Lu(Ar)), !0
    }
    consumeCookieIdentityChange() {
        const e = ir(this.yu),
            t = this.au || !!ae.Lt(e);
        return this.au = !1, t && ae.Dt(e), t
    }
    Ju(e = !1) {
        return !(this.uu || this.gi && !e || !this.Br.cookieWinsOnConflict || this.Br.persistence.toLowerCase() !== "localstorage+cookie" || (this.uu = !0, 0))
    }
    Zu() {
        this.uu && (k(this.Ku) || (clearTimeout(this.Ku), this.Ku = void 0), delete this.su[Te], this.Yu(!0))
    }
    Xu(e = !0) {
        if (this.uu) try {
            e ? this.Zu() : k(this.Ku) || (clearTimeout(this.Ku), this.Ku = void 0)
        } finally {
            this.uu = !1
        }
    }
    isDisabled() {
        return !!this.gi
    }
    bu(e) {
        kv.indexOf(e.persistence.toLowerCase()) === -1 && (F.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
        const t = ((o = [], a = !1, l = () => !1) => {
            const u = [...Ut, ...o];
            return v(v({}, ie), {}, {
                Pt(c) {
                    try {
                        let d, h = {};
                        try {
                            d = he.Lt(c) || void 0, h = d ? Qi(JSON.parse(d)) : {}
                        } catch {}
                        const g = JSON.parse(ie.Lt(c) || "{}");
                        let m;
                        if (a) {
                            const _ = Tl(c, d),
                                y = [...Ut, ..._.properties],
                                b = {};
                            Object.keys(h).forEach(P => {
                                const E = h[P];
                                _e(E) || E === "" || P === "$user_state" && E !== "anonymous" && E !== "identified" || (b[P] = E)
                            });
                            const w = "distinct_id" in b || b.$user_state === "anonymous" || b.$user_state === "identified";
                            if (Object.keys(b).length > 0) {
                                var p;
                                const P = g[ut],
                                    E = (p = g.$user_state) !== null && p !== void 0 ? p : Lt;
                                u.forEach(R => {
                                    if (y.indexOf(R) !== -1 && !(R in h) && (w || R !== "distinct_id" && R !== "$user_state")) {
                                        const T = g[R];
                                        (_.isValid || Ut.indexOf(R) === -1 || T !== !1 && T !== 0) && delete g[R]
                                    }
                                }), !w || "$user_state" in h || "$user_state" in g || (g[Ue] = Lt), !w || ("distinct_id" in b ? b[ut] : g[ut]) === P && ("$user_state" in b ? b[Ue] : g[Ue]) === E || (In.forEach(R => delete g[R]), b.$user_state === "identified" && "distinct_id" in b ? g.$user_id = b[ut] : delete g.$user_id, b.$user_state !== "identified" && (delete g[ad], delete g[qt]), delete g.__alias)
                            }
                            m = fe(g, b)
                        } else m = fe(h, g);
                        return l() || ie.$t(c, m), m
                    } catch {}
                    return null
                },
                $t(c, p, d, h, g, m) {
                    const _ = ie.$t(c, p, void 0, void 0, m);
                    try {
                        const y = er(p, o);
                        if (Object.keys(y).length) {
                            if (a) {
                                const b = Mr(c),
                                    w = Pl(y, o);
                                if (he.$t(b, w, d, h, g, m), he.Lt(b) !== JSON.stringify(w)) {
                                    he.Dt(b, h);
                                    const P = er(p);
                                    return he.$t(c, P, d, h, g, m), _
                                }
                            }
                            he.$t(c, y, d, h, g, m)
                        }
                    } catch (y) {
                        ie.Ft(y)
                    }
                    return _
                },
                Dt(c, p) {
                    try {
                        x ? .localStorage.removeItem(c), he.Dt(c, p), he.Dt(Mr(c), p)
                    } catch (d) {
                        ie.Ft(d)
                    }
                }
            })
        })(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this.gi);
        let s, i = !1,
            r = !1;
        const n = e.persistence.toLowerCase();
        return n === "localstorage" && ie.Ot() ? (s = ie, r = !0) : n === "localstorage+cookie" && t.Ot() ? (s = t, r = !0, i = !0) : n === "sessionstorage" && ae.Ot() ? s = ae : n === "memory" ? s = br : n === "cookie" && he.Ot() ? (s = he, i = !0) : t.Ot() ? (s = t, r = !0, i = !0) : he.Ot() ? (s = he, i = !0) : s = br, this.ru = r, this.ou = i, s
    }
    Su(e) {
        return `${this.yu}__${e}`
    }
    _u(e) {
        return this.ru && !!e.split_storage
    }
    properties() {
        const e = {};
        return ne(this.props, (t, s) => {
            const i = De(s);
            if (!i || i.exposure === "event") {
                var r;
                if (!(i == null || (r = i.shouldSkipFromEventProperties) === null || r === void 0) && r.call(i, t)) return;
                e[s] = t
            }
        }), e
    }
    load(e = !1) {
        if (this.gi && !e) return;
        const t = this.Br.cookieWinsOnConflict && this.Br.persistence.toLowerCase() === "localstorage+cookie",
            s = t ? ie.Pt(this.yu) : null;
        let i = {};
        if (t) try {
            i = Qi(he.Pt(this.yu)), ne(i, (a, l) => {
                (k(a) || _e(a) || a === "") && delete i[l]
            })
        } catch {}
        const r = this.Va.Pt(this.yu);
        if (r && (this.props = fe({}, r)), this.lu && this.tc(), t && r) {
            var n, o;
            const a = s ? .[ut],
                l = (n = s ? .$user_state) !== null && n !== void 0 ? n : Lt,
                u = r[ut],
                c = (o = r.$user_state) !== null && o !== void 0 ? o : Lt;
            if (u !== a || c !== l) {
                this.au = !0, this.gi || ae.$t(ir(this.yu), !0);
                const p = fe({}, this.props);
                In.forEach(h => delete p[h]), c !== "anonymous" || l !== "identified" && i.$user_state !== "anonymous" && (k(a) || u === a) || (ql(p, i), delete p[qt]), this.props = p;
                const d = new Set;
                In.forEach(h => {
                    var g;
                    const m = (g = De(h)) === null || g === void 0 ? void 0 : g.storageGroup;
                    m && d.add(m)
                }), d.forEach(h => {
                    if (this.gi) return;
                    const g = {};
                    ne(this.props, (m, _) => {
                        var y;
                        ((y = De(_)) === null || y === void 0 ? void 0 : y.storageGroup) === h && (g[_] = m)
                    }), Ze(g) ? (ie.Dt(this.Su(h)), this.su[h] = {}) : ie.$t(this.Su(h), g) && (this.su[h] = {
                        persisted: !0,
                        fingerprint: this.Pu(g, h)
                    })
                })
            }
        }
        ae.Lt(ir(this.yu)) && (this.au = !0)
    }
    tc() {
        for (const e of ai) {
            const t = ie.Pt(this.Su(e));
            if (t && !Ze(t)) {
                const s = this.Tu(e);
                s.persisted = !0, this.ec(e) || (s.fingerprint = this.Pu(t, e)), this.nc(e, t) || fe(this.props, t)
            }
        }
    }
    ec(e) {
        return Object.keys(this.props).some(t => {
            var s;
            return ((s = De(t)) === null || s === void 0 ? void 0 : s.storageGroup) === e
        })
    }
    nc(e, t) {
        const s = xv[e];
        if (!s) return !1;
        const i = t[s],
            r = this.props[s];
        return xe(i) && xe(r) && r > i
    }
    refreshKey(e) {
        this.sc([e])
    }
    sc(e) {
        if (this.gi) return;
        let t, s = !1;
        const i = () => (s || (t = this.Va.Pt(this.yu), s = !0), t);
        e.forEach(r => {
            var n;
            if (this.fu.has(r)) return;
            const o = this.lu ? (n = De(r)) === null || n === void 0 ? void 0 : n.storageGroup : void 0,
                a = o ? ie.Pt(this.Su(o)) : i();
            if (a && r in a) this.Fu(r, a[r], !1);
            else {
                if (o) {
                    const l = i();
                    if (l && r in l) return void this.Fu(r, l[r], !1)
                }
                this.Lu(r, !1)
            }
        })
    }
    refreshMetaIdentifiers() {
        this.gi || (this.rc() ? this.oc() : this.sc(mi))
    }
    oc() {
        const e = this.lc();
        (k(e) || e !== this.ac) && (this.sc(mi), this.uc(e))
    }
    uc(e = this.lc()) {
        this.ac = this.fu.size === 0 ? e : void 0
    }
    refreshMetaIdentifiersBeforeCapture() {
        this.gi || this.uu || (this.rc() || this.Nu(), this.oc())
    }
    rc() {
        return this.Va === he || this.Va === ae || this.Va === br
    }
    lc() {
        const e = this.Va.Lt(this.yu);
        return G(e) ? e : void 0
    }
    save() {
        if (this.gi) return;
        const e = this.Uu();
        e > 0 ? k(this.Ku) && (this.Ku = setTimeout(() => {
            this.Ku = void 0, this.Yu()
        }, e)) : this.Yu()
    }
    flush() {
        k(this.Ku) || (clearTimeout(this.Ku), this.Ku = void 0, this.Yu())
    }
    Yu(e = !1) {
        if (this.gi || this.uu && !e) return;
        e || (this.syncCookieProperties(), this.rc() && this.refreshMetaIdentifiers());
        const t = !e && !this.hu;
        t || (this.vu = !1);
        const s = !!t && this.$u();
        if (this.vu) return void(this.Br.debug && F.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (e || this.Nu(), this.lu) return this.cc(), void(s && this.pu.forEach(r => r()));
        const i = this.hc(this.Va, this.yu, this.props, Te);
        i === "written" && (this.Wu(this.props), this.qu(this.props)), i !== "failed" && (this.cu.clear(), this.du = !1, this.fu.clear()), i === "written" && this.uc(), s && this.pu.forEach(r => r())
    }
    cc() {
        const {
            main: e,
            groups: t
        } = this.Au(), s = this.hc(this.Va, this.yu, e, Te);
        s === "written" && (this.Wu(e), this.qu(e)), s !== "failed" && (this.du = !1, this.fu.clear(), It.forEach(r => {
            var n;
            !((n = De(r)) === null || n === void 0) && n.storageGroup || this.cu.delete(r)
        })), s === "written" && this.uc();
        for (const r of ai) {
            var i;
            const n = t[r];
            if (Ze(n) && !(!((i = this.su[r]) === null || i === void 0) && i.persisted)) {
                It.forEach(a => {
                    var l;
                    ((l = De(a)) === null || l === void 0 ? void 0 : l.storageGroup) === r && this.cu.delete(a)
                });
                continue
            }
            const o = this.hc(ie, this.Su(r), n, r);
            o !== "failed" && It.forEach(a => {
                const l = De(a);
                l ? .storageGroup !== r || o !== "written" && l.volatile || this.cu.delete(a)
            })
        }
    }
    Au() {
        const e = {},
            t = {
                flags: {},
                surveys: {}
            };
        return ne(this.props, (s, i) => {
            var r;
            const n = (r = De(i)) === null || r === void 0 ? void 0 : r.storageGroup;
            n ? t[n][i] = s : e[i] = s
        }), {
            main: e,
            groups: t
        }
    }
    Pu(e, t) {
        if (t === Te) return JSON.stringify(e) + "|" + this.dc + "|" + this.vc + "|" + this.fc;
        const s = {};
        return ne(e, (i, r) => {
            var n;
            s[r] = !((n = De(r)) === null || n === void 0) && n.volatile ? "__volatile__" : i
        }), JSON.stringify(s)
    }
    hc(e, t, s, i) {
        const r = this.Tu(i);
        if (i !== Te && !r.dirty && !k(r.fingerprint)) return "skipped";
        let n;
        try {
            if (n = this.Pu(s, i), n === r.fingerprint) return r.dirty = !1, "skipped"
        } catch {
            n = void 0
        }
        return e.$t(t, s, this.dc, this.vc, this.fc, this.Br.debug) ? (r.dirty = !1, i !== Te && (r.persisted = !0), k(n) || (r.fingerprint = n), this.ru && (r.storageValue = ie.Lt(t)), "written") : (this.Br.debug && F.warn(`failed to persist storage entry "${t}"; will retry on next save`), "failed")
    }
    remove({
        keepGroupEntries: e = !1
    } = {}) {
        if (this.zu(), k(this.Ku) || (clearTimeout(this.Ku), this.Ku = void 0), this.Va.Dt(this.yu, !1), this.Va.Dt(this.yu, !0), !e && this.gu)
            for (const t of ai) ie.Dt(this.Su(t));
        e ? delete this.su[Te] : this.su = {}, this.Gu = void 0, this.Vu = void 0, this.ju = void 0
    }
    clear() {
        this.remove(), this.props = {}
    }
    register_once(e, t, s) {
        if (V(e)) {
            this.syncCookieProperties(), k(t) && (t = "None"), this.dc = k(s) ? this.gc : s;
            let i = !1;
            if (ne(e, (r, n) => {
                    this.props.hasOwnProperty(n) && this.props[n] !== t || (this.Fu(n, r), i = !0)
                }), i) return this.save(), !0
        }
        return !1
    }
    register(e, t) {
        if (V(e)) {
            this.syncCookieProperties(), this.dc = k(t) ? this.gc : t;
            let s = !1;
            if (ne(e, (i, r) => {
                    e.hasOwnProperty(r) && (this.props[r] !== i || V(i) || M(i)) && (this.Fu(r, i), s = !0)
                }), s) return this.save(), !0
        }
        return !1
    }
    unregister(e) {
        this.syncCookieProperties();
        const t = typeof e == "string" ? [e] : e;
        let s = !1;
        for (const i of t) i in this.props && (this.Lu(i), s = !0);
        s && this.save()
    }
    update_campaign_params() {
        const e = C ? .URL;
        if (e === this.mu) return;
        const t = Bd(this.Br.custom_campaign_params, this.Br.mask_personal_data_properties, this.Br.custom_personal_data_properties),
            s = !Ze(ha(t));
        return s && this.register(t), this.mu = e, s ? t : void 0
    }
    update_search_keyword() {
        this.register((function() {
            const e = C ? .referrer;
            return e ? jd(e) : {}
        })())
    }
    update_referrer_info() {
        var e;
        this.register_once({
            $referrer: zd(),
            $referring_domain: C ? .referrer && ((e = mt(C.referrer)) === null || e === void 0 ? void 0 : e.host) || Dr
        }, void 0)
    }
    set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const e = Ud(this.Br.mask_personal_data_properties, this.Br.custom_personal_data_properties, this.Br.disable_capture_url_hashes);
        this.register_once({
            [Cs]: this.ou ? {
                r: rr(e.r),
                u: e.u ? rr(e.u) : void 0
            } : e
        }, void 0)
    }
    get_initial_props() {
        const e = {};
        ne([cd, ud], s => {
            const i = this.props[s];
            i && ne(i, function(r, n) {
                e["$initial_" + fo(n)] = r
            })
        });
        const t = this.props[Cs];
        if (t) {
            const s = (function(i, r = !1, n, o) {
                const a = Gd(i, r, n, o),
                    l = {};
                return ne(a, function(u, c) {
                    l[`$initial_${fo(c)}`] = u
                }), l
            })(t, this.Br.disable_capture_url_hashes, this.Br.mask_personal_data_properties, this.Br.custom_personal_data_properties);
            fe(e, s)
        }
        return e
    }
    safe_merge(e) {
        return ne(this.props, function(t, s) {
            s in e || (e[s] = t)
        }), e
    }
    update_config(e, t, s) {
        const i = e.persistence !== t.persistence,
            r = !((h, g) => {
                if (h.length !== g.length) return !1;
                const m = [...h].sort(),
                    _ = [...g].sort();
                return m.every((y, b) => y === _[b])
            })(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []),
            n = i || r,
            o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict,
            a = e.disable_persistence || !!s,
            l = !!this.gi && !a;
        a || this.Qu(t, l), this.Br = e, !a && (i || r || o) && (this.Gu = void 0, this.Vu = void 0, this.ju = void 0, this.Qu(v(v({}, e), {}, {
            cookie_persisted_properties: t.cookie_persisted_properties
        }), l));
        const u = n || o ? this.bu(e) : this.Va;
        this.mc();
        const c = this._u(e),
            p = n || c !== this.lu,
            d = !a && (p || e.cross_subdomain_cookie !== this.vc || e.secure_cookie !== this.fc) && this.Ju(l);
        this.hu = p;
        try {
            if (this.gc = this.dc = e.cookie_expiration, this.set_disabled(a), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), p) {
                const h = this.props;
                this.clear(), this.Va = u, this.lu = c, this.props = h, this.save()
            } else o && (this.Va = u, a || (delete this.su[Te], this.Yu()))
        } finally {
            this.hu = !1, d && this.Xu()
        }
    }
    mc() {
        const e = this.props[Cs];
        if (!this.ou || !V(e) || typeof e.r != "string") return;
        const t = rr(e.r),
            s = typeof e.u == "string" ? rr(e.u) : e.u;
        t === e.r && s === e.u || this.Fu(Cs, v(v({}, e), {}, {
            r: t,
            u: s
        }))
    }
    set_disabled(e) {
        this.gi = e, this.gi ? this.remove() : this.save()
    }
    set_cross_subdomain(e) {
        e !== this.vc && (this.vc = e, this.remove({
            keepGroupEntries: !0
        }), this.save())
    }
    set_secure(e) {
        e !== this.fc && (this.fc = e, this.remove({
            keepGroupEntries: !0
        }), this.save())
    }
    set_event_timer(e, t) {
        const s = this.props.__timers || {};
        s[e] = t, this.Fu(Oo, s), this.save()
    }
    remove_event_timer(e) {
        const t = this.props.__timers || {},
            s = t[e];
        return k(s) || (delete t[e], this.Fu(Oo, t), this.save()), s
    }
    get_property(e) {
        return this.props[e]
    }
    set_property(e, t) {
        this.Fu(e, t), this.save()
    }
    Fu(e, t, s = !0) {
        var i;
        const r = this.props[e];
        this.props[e] = t, s && (e !== "distinct_id" && e !== "$user_state" || r === t || (this.du = !0), Gl(e) && !Ot(r, t) && this.fu.add(e), this.Hu(e, r, t), !((i = De(e)) === null || i === void 0) && i.volatile || this.Bu(e))
    }
    Lu(e, t = !0) {
        delete this.props[e], t && (Dn(e) && this.Cu(e, !0), Gl(e) && this.fu.add(e), this.Bu(e))
    }
    Bu(e) {
        var t;
        const s = (t = De(e)) === null || t === void 0 ? void 0 : t.storageGroup;
        s && (this.Tu(s).dirty = !0)
    }
    Tu(e) {
        return this.su[e] || (this.su[e] = {})
    }
};
const rt = {
        GZipJS: "gzip-js",
        Base64: "base64"
    },
    li = {
        Activation: "events",
        Cancellation: "cancelEvents"
    },
    Nn = {
        Popover: "popover",
        API: "api",
        Widget: "widget"
    },
    it = {
        SHOWN: "survey shown",
        DISMISSED: "survey dismissed",
        SENT: "survey sent"
    },
    jn = {
        SURVEY_ID: "$survey_id",
        SURVEY_ITERATION: "$survey_iteration",
        SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date"
    },
    jo = {
        Popover: "popover",
        Inline: "inline"
    };

function nr(e) {
    let t = !0;
    return {
        dispose() {
            if (t) {
                t = !1;
                const s = e();
                s && ge(s.then) && s.then(void 0, () => {})
            }
        }
    }
}
const Sv = {
        SHOWN: "product tour shown"
    },
    Wl = {
        TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date",
        TOUR_TYPE: "$product_tour_type"
    },
    Vl = ve("[RateLimiter]");
var Ev = class {
    constructor(e) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = t => {
            const s = t.text;
            if (s && s.length) try {
                (JSON.parse(s).quota_limited || []).forEach(i => {
                    Vl.info(`${i||"events"} is quota limited.`), this.serverLimits[i] = new Date().getTime() + 6e4
                })
            } catch (i) {
                return void Vl.warn(`could not rate limit - continuing. Error: "${i?.message}"`, {
                    text: s
                })
            }
        }, this.instance = e, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
    }
    get captureEventsPerSecond() {
        var e;
        return ((e = this.instance.config.rate_limiting) === null || e === void 0 ? void 0 : e.events_per_second) || 10
    }
    get captureEventsBurstLimit() {
        var e;
        return Math.max(((e = this.instance.config.rate_limiting) === null || e === void 0 ? void 0 : e.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
    }
    get isClientRateLimited() {
        return 1 > this.yc().tokens
    }
    clientRateLimitContext(e = !1) {
        var t;
        const s = this.yc(),
            i = 1 > s.tokens;
        if (i || e || (s.tokens = Math.max(0, s.tokens - 1)), i && !e) {
            const r = (xe(s.dropped) ? s.dropped : 0) + 1;
            s.dropped = r, !this.lastEventRateLimited && this.bc(r) && (s.dropped = 0)
        }
        return this.lastEventRateLimited = i, (t = this.instance.persistence) === null || t === void 0 || t.set_property("$capture_rate_limit", s), {
            isRateLimited: i,
            remainingTokens: s.tokens
        }
    }
    yc() {
        var e;
        const {
            captureEventsBurstLimit: t,
            captureEventsPerSecond: s
        } = this, i = new Date().getTime(), r = (e = this.instance.persistence) === null || e === void 0 ? void 0 : e.get_property(ld), n = r ? v({}, r) : {
            tokens: t,
            last: i
        };
        return n.tokens += Math.max(0, i - n.last) / 1e3 * s, n.last = Math.max(n.last, i), n.tokens > t && (n.tokens = t), n
    }
    _c(e) {
        const t = this.instance.config.property_denylist;
        return !M(t) || !t.includes(e)
    }
    wc() {
        var e;
        if (this._c("$current_url") && this._c("$pathname") && ce ? .pathname) return `${(e=ce.origin)!==null&&e!==void 0?e:""}${ce.pathname}`
    }
    bc(e) {
        var t, s;
        const {
            captureEventsBurstLimit: i,
            captureEventsPerSecond: r
        } = this, n = this.wc(), o = this._c("$session_id") ? (t = (s = this.instance).get_session_id) === null || t === void 0 ? void 0 : t.call(s) : void 0, a = [`${e} event(s) dropped since the last warning`, n ? `triggered on ${n}` : void 0, o ? `session ${o}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
            $$client_ingestion_warning_message: `posthog-js client rate limited: ${a}. Config is set to ${r} events per second and ${i} events burst limit.`
        }, {
            skip_client_rate_limiting: !0
        })
    }
    isServerRateLimited(e) {
        const t = this.serverLimits[e || "events"] || !1;
        return t !== !1 && new Date().getTime() < t
    }
};
const jt = ve("[RemoteConfig]");
var qd = class {
        constructor(e) {
            this._instance = e
        }
        get remoteConfig() {
            var e;
            return (e = q._POSTHOG_REMOTE_CONFIG) === null || e === void 0 || (e = e[this._instance.config.token]) === null || e === void 0 ? void 0 : e.config
        }
        kc(e) {
            const t = ct(this._instance);
            t ? t(this._instance, "remote-config", () => e(this.remoteConfig)) : e()
        }
        Sc(e) {
            const t = this._instance.__pending_remote_config_callbacks;
            if (t) return void t.push(e);
            const s = [e];
            this._instance.__pending_remote_config_callbacks = s;
            try {
                this._instance._send_request({
                    method: "GET",
                    url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
                    batchKey: "remote_config",
                    fireCallbackOnDrop: !0,
                    callback: i => {
                        this._instance.__pending_remote_config_callbacks = void 0, s.forEach(r => r(i))
                    }
                })
            } catch (i) {
                throw this._instance.__pending_remote_config_callbacks = void 0, i
            }
        }
        load() {
            try {
                if (this.remoteConfig) return jt.info("Using preloaded remote config", this.remoteConfig), void this.xc(this.remoteConfig);
                if (this._instance.$c()) return void jt.warn("Remote config is disabled. Falling back to local config.");
                if (!this._instance.config.opt_in_site_apps) return void this.Sc(e => {
                    this.xc(e.json, e)
                });
                this.kc(e => {
                    if (!e) return jt.info("No config found after loading remote JS config. Falling back to JSON."), void this.Sc(t => {
                        this.xc(t.json, t)
                    });
                    this.xc(e)
                })
            } catch (e) {
                jt.error("Error loading remote config", e), this.xc()
            }
        }
        xc(e, t) {
            !e && t && (t.statusCode === 0 ? t.error || jt.warn("Failed to fetch remote config from PostHog.") : jt.error("Failed to fetch remote config from PostHog."));
            try {
                this._instance.xc(e ? {
                    ok: !0,
                    config: e
                } : {
                    ok: !1
                })
            } catch (i) {
                jt.error("Error applying remote config", i)
            }
            if (e ? .hasFeatureFlags !== !1 && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
                var s;
                (s = this._instance.featureFlags) === null || s === void 0 || s.ensureFlagsLoaded()
            } catch (i) {
                jt.error("Error loading feature flags", i)
            }
        }
    },
    dt = Uint8Array,
    Qe = Uint16Array,
    Ws = Uint32Array,
    ma = new dt([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
    ya = new dt([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
    Jl = new dt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    Wd = function(e, t) {
        for (var s = new Qe(31), i = 0; 31 > i; ++i) s[i] = t += 1 << e[i - 1];
        var r = new Ws(s[30]);
        for (i = 1; 30 > i; ++i)
            for (var n = s[i]; s[i + 1] > n; ++n) r[n] = n - s[i] << 5 | i;
        return [s, r]
    },
    Vd = Wd(ma, 2),
    Ho = Vd[1];
Vd[0][28] = 258, Ho[258] = 28;
for (var Kl = Wd(ya, 0)[1], Jd = new Qe(32768), me = 0; 32768 > me; ++me) {
    var Es = (43690 & me) >>> 1 | (21845 & me) << 1;
    Jd[me] = ((65280 & (Es = (61680 & (Es = (52428 & Es) >>> 2 | (13107 & Es) << 2)) >>> 4 | (3855 & Es) << 4)) >>> 8 | (255 & Es) << 8) >>> 1
}
var Oi = function(e, t, s) {
        for (var i = e.length, r = 0, n = new Qe(t); i > r; ++r) ++n[e[r] - 1];
        var o, a = new Qe(t);
        for (r = 0; t > r; ++r) a[r] = a[r - 1] + n[r - 1] << 1;
        for (o = new Qe(i), r = 0; i > r; ++r) o[r] = Jd[a[e[r] - 1]++] >>> 15 - e[r];
        return o
    },
    hs = new dt(288);
for (me = 0; 144 > me; ++me) hs[me] = 8;
for (me = 144; 256 > me; ++me) hs[me] = 9;
for (me = 256; 280 > me; ++me) hs[me] = 7;
for (me = 280; 288 > me; ++me) hs[me] = 8;
var Br = new dt(32);
for (me = 0; 32 > me; ++me) Br[me] = 5;
var $v = Oi(hs, 9),
    Pv = Oi(Br, 5),
    Kd = function(e) {
        return (e / 8 | 0) + (7 & e && 1)
    },
    Xd = function(e, t, s) {
        (s == null || s > e.length) && (s = e.length);
        var i = new(e instanceof Qe ? Qe : e instanceof Ws ? Ws : dt)(s - t);
        return i.set(e.subarray(t, s)), i
    },
    Ft = function(e, t, s) {
        var i = t / 8 | 0;
        e[i] |= s <<= 7 & t, e[i + 1] |= s >>> 8
    },
    ui = function(e, t, s) {
        var i = t / 8 | 0;
        e[i] |= s <<= 7 & t, e[i + 1] |= s >>> 8, e[i + 2] |= s >>> 16
    },
    Hn = function(e, t) {
        for (var s = [], i = 0; e.length > i; ++i) e[i] && s.push({
            s: i,
            f: e[i]
        });
        var r = s.length,
            n = s.slice();
        if (!r) return [new dt(0), 0];
        if (r == 1) {
            var o = new dt(s[0].s + 1);
            return o[s[0].s] = 1, [o, 1]
        }
        s.sort(function(E, R) {
            return E.f - R.f
        }), s.push({
            s: -1,
            f: 25001
        });
        var a = s[0],
            l = s[1],
            u = 0,
            c = 1,
            p = 2;
        for (s[0] = {
                s: -1,
                f: a.f + l.f,
                l: a,
                r: l
            }; c != r - 1;) a = s[s[p].f > s[u].f ? u++ : p++], l = s[u != c && s[p].f > s[u].f ? u++ : p++], s[c++] = {
            s: -1,
            f: a.f + l.f,
            l: a,
            r: l
        };
        var d = n[0].s;
        for (i = 1; r > i; ++i) n[i].s > d && (d = n[i].s);
        var h = new Qe(d + 1),
            g = zo(s[c - 1], h, 0);
        if (g > t) {
            i = 0;
            var m = 0,
                _ = g - t,
                y = 1 << _;
            for (n.sort(function(E, R) {
                    return h[R.s] - h[E.s] || E.f - R.f
                }); r > i; ++i) {
                var b = n[i].s;
                if (t >= h[b]) break;
                m += y - (1 << g - h[b]), h[b] = t
            }
            for (m >>>= _; m > 0;) {
                var w = n[i].s;
                t > h[w] ? m -= 1 << t - h[w]++ - 1 : ++i
            }
            for (; i >= 0 && m; --i) {
                var P = n[i].s;
                h[P] == t && (--h[P], ++m)
            }
            g = t
        }
        return [new dt(h), g]
    },
    zo = function(e, t, s) {
        return e.s == -1 ? Math.max(zo(e.l, t, s + 1), zo(e.r, t, s + 1)) : t[e.s] = s
    },
    Xl = function(e) {
        for (var t = e.length; t && !e[--t];);
        for (var s = new Qe(++t), i = 0, r = e[0], n = 1, o = function(l) {
                s[i++] = l
            }, a = 1; t >= a; ++a)
            if (e[a] == r && a != t) ++n;
            else {
                if (!r && n > 2) {
                    for (; n > 138; n -= 138) o(32754);
                    n > 2 && (o(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305), n = 0)
                } else if (n > 3) {
                    for (o(r), --n; n > 6; n -= 6) o(8304);
                    n > 2 && (o(n - 3 << 5 | 8208), n = 0)
                }
                for (; n--;) o(r);
                n = 1, r = e[a]
            }
        return [s.subarray(0, i), t]
    },
    ci = function(e, t) {
        for (var s = 0, i = 0; t.length > i; ++i) s += e[i] * t[i];
        return s
    },
    Uo = function(e, t, s) {
        var i = s.length,
            r = Kd(t + 2);
        e[r] = 255 & i, e[r + 1] = i >>> 8, e[r + 2] = 255 ^ e[r], e[r + 3] = 255 ^ e[r + 1];
        for (var n = 0; i > n; ++n) e[r + n + 4] = s[n];
        return 8 * (r + 4 + i)
    },
    Yl = function(e, t, s, i, r, n, o, a, l, u, c) {
        Ft(t, c++, s), ++r[256];
        for (var p = Hn(r, 15), d = p[0], h = p[1], g = Hn(n, 15), m = g[0], _ = g[1], y = Xl(d), b = y[0], w = y[1], P = Xl(m), E = P[0], R = P[1], T = new Qe(19), O = 0; b.length > O; ++O) T[31 & b[O]]++;
        for (O = 0; E.length > O; ++O) T[31 & E[O]]++;
        for (var L = Hn(T, 7), D = L[0], U = L[1], z = 19; z > 4 && !D[Jl[z - 1]]; --z);
        var j, Z, I, J, Q = u + 5 << 3,
            ee = ci(r, hs) + ci(n, Br) + o,
            K = ci(r, d) + ci(n, m) + o + 14 + 3 * z + ci(T, D) + (2 * T[16] + 3 * T[17] + 7 * T[18]);
        if (ee >= Q && K >= Q) return Uo(t, c, e.subarray(l, l + u));
        if (Ft(t, c, 1 + (ee > K)), c += 2, ee > K) {
            j = Oi(d, h), Z = d, I = Oi(m, _), J = m;
            var be = Oi(D, U);
            for (Ft(t, c, w - 257), Ft(t, c + 5, R - 1), Ft(t, c + 10, z - 4), c += 14, O = 0; z > O; ++O) Ft(t, c + 3 * O, D[Jl[O]]);
            c += 3 * z;
            for (var Y = [b, E], Oe = 0; 2 > Oe; ++Oe) {
                var pe = Y[Oe];
                for (O = 0; pe.length > O; ++O) Ft(t, c, be[te = 31 & pe[O]]), c += D[te], te > 15 && (Ft(t, c, pe[O] >>> 5 & 127), c += pe[O] >>> 12)
            }
        } else j = $v, Z = hs, I = Pv, J = Br;
        for (O = 0; a > O; ++O)
            if (i[O] > 255) {
                var te;
                ui(t, c, j[257 + (te = i[O] >>> 18 & 31)]), c += Z[te + 257], te > 7 && (Ft(t, c, i[O] >>> 23 & 31), c += ma[te]);
                var Ae = 31 & i[O];
                ui(t, c, I[Ae]), c += J[Ae], Ae > 3 && (ui(t, c, i[O] >>> 5 & 8191), c += ya[Ae])
            } else ui(t, c, j[i[O]]), c += Z[i[O]];
        return ui(t, c, j[256]), c + Z[256]
    },
    Tv = new Ws([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
    Ov = (function() {
        for (var e = new Ws(256), t = 0; 256 > t; ++t) {
            for (var s = t, i = 9; --i;) s = (1 & s && 3988292384) ^ s >>> 1;
            e[t] = s
        }
        return e
    })(),
    zn = function(e, t, s) {
        for (; s; ++t) e[t] = s, s >>>= 8
    };

function Fv(e, t) {
    t === void 0 && (t = {});
    var s = (function() {
            var p = 4294967295;
            return {
                p(d) {
                    for (var h = p, g = 0; d.length > g; ++g) h = Ov[255 & h ^ d[g]] ^ h >>> 8;
                    p = h
                },
                d() {
                    return 4294967295 ^ p
                }
            }
        })(),
        i = e.length;
    s.p(e);
    var r, n, o, a, l, u = (a = 10 + ((r = t).filename && r.filename.length + 1 || 0), l = 8, (function(p, d, h, g, m, _) {
            var y = p.length,
                b = new dt(g + y + 5 * (1 + Math.floor(y / 7e3)) + m),
                w = b.subarray(g, b.length - m),
                P = 0;
            if (!d || 8 > y)
                for (var E = 0; y >= E; E += 65535) {
                    var R = E + 65535;
                    y > R ? P = Uo(w, P, p.subarray(E, R)) : (w[E] = _, P = Uo(w, P, p.subarray(E, y)))
                } else {
                    for (var T = Tv[d - 1], O = T >>> 13, L = 8191 & T, D = (1 << h) - 1, U = new Qe(32768), z = new Qe(D + 1), j = Math.ceil(h / 3), Z = 2 * j, I = function(Xt) {
                            return (p[Xt] ^ p[Xt + 1] << j ^ p[Xt + 2] << Z) & D
                        }, J = new Ws(25e3), Q = new Qe(288), ee = new Qe(32), K = 0, be = 0, Y = (E = 0, 0), Oe = 0, pe = 0; y > E; ++E) {
                        var te = I(E),
                            Ae = 32767 & E,
                            nt = z[te];
                        if (U[Ae] = nt, z[te] = Ae, E >= Oe) {
                            var Bt = y - E;
                            if ((K > 7e3 || Y > 24576) && Bt > 423) {
                                P = Yl(p, w, 0, J, Q, ee, be, Y, pe, E - pe, P), Y = K = be = 0, pe = E;
                                for (var We = 0; 286 > We; ++We) Q[We] = 0;
                                for (We = 0; 30 > We; ++We) ee[We] = 0
                            }
                            var ot = 2,
                                $t = 0,
                                ps = L,
                                yt = Ae - nt & 32767;
                            if (Bt > 2 && te == I(E - yt))
                                for (var Ni = Math.min(O, Bt) - 1, ye = Math.min(32767, E), Ks = Math.min(258, Bt); ye >= yt && --ps && Ae != nt;) {
                                    if (p[E + ot] == p[E + ot - yt]) {
                                        for (var le = 0; Ks > le && p[E + le] == p[E + le - yt]; ++le);
                                        if (le > ot) {
                                            if (ot = le, $t = yt, le > Ni) break;
                                            var Xs = Math.min(yt, le - 2),
                                                tt = 0;
                                            for (We = 0; Xs > We; ++We) {
                                                var Pt = E - yt + We + 32768 & 32767,
                                                    Ys = Pt - U[Pt] + 32768 & 32767;
                                                Ys > tt && (tt = Ys, nt = Pt)
                                            }
                                        }
                                    }
                                    yt += (Ae = nt) - (nt = U[Ae]) + 32768 & 32767
                                }
                            if ($t) {
                                J[Y++] = 268435456 | Ho[ot] << 18 | Kl[$t];
                                var ht = 31 & Ho[ot],
                                    Zs = 31 & Kl[$t];
                                be += ma[ht] + ya[Zs], ++Q[257 + ht], ++ee[Zs], Oe = E + ot, ++K
                            } else J[Y++] = p[E], ++Q[p[E]]
                        }
                    }
                    P = Yl(p, w, _, J, Q, ee, be, Y, pe, E - pe, P)
                }
            return Xd(b, 0, g + Kd(P) + m)
        })(n = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(n.length)))) : 12 + o.mem, a, l, !0)),
        c = u.length;
    return (function(p, d) {
        var h = d.filename;
        if (p[0] = 31, p[1] = 139, p[2] = 8, p[8] = 2 > d.level ? 4 : d.level == 9 ? 2 : 0, p[9] = 3, d.mtime != 0 && zn(p, 4, Math.floor(new Date(d.mtime || Date.now()) / 1e3)), h) {
            p[3] = 8;
            for (var g = 0; h.length >= g; ++g) p[g + 10] = h.charCodeAt(g)
        }
    })(u, t), zn(u, c - 8, s.d()), zn(u, c - 4, i), u
}
const Rv = !!Zo || !!Ai,
    Yd = new WeakMap,
    Go = "text/plain";
let Un = 0,
    wr = !1;
const Zd = (e, t) => {
        const [s, i] = e.split("#"), [r, n] = s.split("?");
        if (!n) return e;
        const o = n.split("&").filter(a => a.split("=")[0] !== t).join("&");
        return `${r}${o?`?${o}`:""}${i?`#${i}`:""}`
    },
    Jr = (e, t, s = !0) => {
        var i;
        const [r, n] = e.split("?"), o = v({}, t), a = (i = n ? .split("&").map(u => {
            var c;
            const [p, d] = u.split("="), h = s && (c = o[p]) !== null && c !== void 0 ? c : d;
            return delete o[p], `${p}=${h}`
        })) !== null && i !== void 0 ? i : [], l = (function(u, c = "&") {
            let p, d;
            const h = [];
            return ne(u, function(g, m) {
                k(g) || k(m) || m === "undefined" || (p = encodeURIComponent((_ => _ instanceof File)(g) ? g.name : g.toString()), d = encodeURIComponent(m), h[h.length] = d + "=" + p)
            }), h.join(c)
        })(o);
        return l && a.push(l), a.length > 0 ? `${r}?${a.join("&")}` : r
    },
    Gn = e => {
        if (e.pr) return e.pr;
        const {
            data: t,
            compression: s
        } = e;
        if (!t) return;
        if (s === rt.GZipJS) {
            const r = Fv((function(n) {
                var o = n.length;
                if (typeof TextEncoder < "u") return new TextEncoder().encode(n);
                for (var a = new dt(n.length + (n.length >>> 1)), l = 0, u = function(h) {
                        a[l++] = h
                    }, c = 0; o > c; ++c) {
                    if (l + 5 > a.length) {
                        var p = new dt(l + 8 + (o - c << 1));
                        p.set(a), a = p
                    }
                    var d = n.charCodeAt(c);
                    128 > d ? u(d) : 2048 > d ? (u(192 | d >>> 6), u(128 | 63 & d)) : d > 55295 && 57344 > d ? (u(240 | (d = 65536 + (1047552 & d) | 1023 & n.charCodeAt(++c)) >>> 18), u(128 | d >>> 12 & 63), u(128 | d >>> 6 & 63), u(128 | 63 & d)) : (u(224 | d >>> 12), u(128 | d >>> 6 & 63), u(128 | 63 & d))
                }
                return Xd(a, 0, l)
            })(As(t)), {
                mtime: 0
            });
            return {
                contentType: Go,
                body: r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
                estimatedSize: r.byteLength
            }
        }
        if (s === rt.Base64) {
            const r = (function(a) {
                    return a && btoa(encodeURIComponent(a).replace(/%([0-9A-F]{2})/g, (l, u) => String.fromCharCode(parseInt(u, 16))))
                })(As(t)),
                n = e.transport === "sendBeacon",
                o = n ? r : (a => "data=" + encodeURIComponent(typeof a == "string" ? a : As(a)))(r);
            return {
                contentType: n ? Go : "application/x-www-form-urlencoded",
                body: o,
                estimatedSize: new Blob([o]).size
            }
        }
        const i = As(t);
        return {
            contentType: "application/json",
            body: i,
            estimatedSize: new Blob([i]).size
        }
    },
    Qd = e => {
        const t = () => e.transport === "sendBeacon" ? {
            url: Jr(e.url, {
                compression: rt.Base64
            }),
            encodedBody: Gn(v(v({}, e), {}, {
                compression: rt.Base64,
                pr: void 0
            }))
        } : {
            url: Zd(e.url, "compression"),
            encodedBody: Gn(v(v({}, e), {}, {
                compression: void 0,
                pr: void 0
            }))
        };
        let s;
        try {
            s = Gn(e)
        } catch (r) {
            if (al(e.compression, ds(e.url, "compression"))) return F.error("Failed to gzip request body, sending uncompressed payload", r), t();
            throw r
        }
        return s && al(e.compression, ds(e.url, "compression")) && !((i = s.body) instanceof ArrayBuffer ? wo(new Uint8Array(i)) : ArrayBuffer.isView(i) && wo(new Uint8Array(i.buffer, i.byteOffset, i.byteLength))) ? (wr = !0, t()) : {
            url: e.url,
            encodedBody: s
        };
        var i
    },
    eh = e => {
        try {
            return Qd(e)
        } catch (s) {
            var t;
            return F.error(s), void((t = e.callback) === null || t === void 0 || t.call(e, {
                statusCode: 0,
                error: s
            }))
        }
    },
    Cv = (function() {
        var e = de(function*(t) {
            const s = yield(function(r) {
                return xo.apply(this, arguments)
            })(As(t.data), Ye.DEBUG, {
                rethrow: !0
            });
            if (!s) return t;
            const i = yield s.arrayBuffer();
            return v(v({}, t), {}, {
                pr: {
                    contentType: Go,
                    body: i,
                    estimatedSize: i.byteLength
                }
            })
        });
        return function(t) {
            return e.apply(this, arguments)
        }
    })(),
    th = e => Cc("AbortError", "PostHog request timed out" + (e ? ` after ${e}ms` : "")),
    Av = /Failed to fetch|NetworkError|Load failed/i,
    sh = e => e ? .name === "TypeError" && Av.test(e ? .message || ""),
    ih = e => {
        try {
            const t = (function(s, i = Date.now(), r = 3e5) {
                if (typeof s != "string" || !s) return;
                const n = s.trim(),
                    o = /^\d+\s*,/.test(n) ? n.slice(0, n.indexOf(",")).trim() : n;
                if (/^\d+$/.test(o)) {
                    const u = 1e3 * Math.min(Number(o), r / 1e3);
                    return u > 0 ? u : void 0
                }
                if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(o)) return;
                const a = /^\w{3} \w{3} /.test(o) ? o + " GMT" : o,
                    l = Date.parse(a) - i;
                return Number.isFinite(l) && l > 0 ? Math.min(l, r) : void 0
            })(e());
            return k(t) ? void 0 : Math.min(t, 3e4)
        } catch {
            return
        }
    },
    rh = e => {
        var t;
        const s = eh(e);
        if (!s) return;
        const i = new Zo;
        Yd.set(i, !0);
        const {
            url: r,
            encodedBody: n
        } = s;
        i.open(e.method || "GET", r, !0);
        const {
            contentType: o,
            body: a
        } = n ? ? {};
        ne(e.headers, function(u, c) {
            i.setRequestHeader(c, u)
        }), o && i.setRequestHeader("Content-Type", o), e.timeout && (i.timeout = e.timeout);
        let l = !1;
        i.ontimeout = () => {
            l = !0
        }, i.onloadend = () => {
            var u;
            if (l) {
                var c;
                const d = th(e.timeout);
                return F.warn(d), void((c = e.callback) === null || c === void 0 || c.call(e, {
                    statusCode: 0,
                    error: d
                }))
            }
            const p = {
                statusCode: i.status,
                text: i.responseText
            };
            if (i.status === 200) try {
                p.json = JSON.parse(i.responseText)
            } catch {}(u = e.callback) === null || u === void 0 || u.call(e, p, ih(() => i.getResponseHeader("Retry-After")))
        }, (t = e.onSend) === null || t === void 0 || t.call(e, r), i.send(a)
    },
    nh = e => {
        const t = eh(e);
        if (!t) return;
        const {
            url: s,
            encodedBody: i
        } = t, {
            contentType: r,
            body: n,
            estimatedSize: o
        } = i ? ? {}, a = new Headers;
        ne(e.headers, function(m, _) {
            a.append(_, m)
        }), r && a.append("Content-Type", r);
        let l = null,
            u = !1;
        if (Ga) {
            const m = new Ga;
            l = {
                signal: m.signal,
                timeout: setTimeout(() => {
                    u = !0;
                    try {
                        m.abort(th(e.timeout))
                    } catch (_) {
                        p(_)
                    }
                }, e.timeout)
            }
        }
        let c = !1;
        const p = m => {
            var _;
            c || (c = !0, u && m ? .name === "AbortError" || sh(m) ? F.warn(m) : F.error(m), (_ = e.callback) === null || _ === void 0 || _.call(e, {
                statusCode: 0,
                error: m
            }))
        };
        let d = 0;
        const h = () => {
            Un -= d, d = 0, l && clearTimeout(l.timeout)
        };
        try {
            var g;
            const m = v({
                method: e ? .method || "GET",
                headers: a,
                referrerPolicy: "strict-origin",
                body: n,
                signal: l ? .signal
            }, e.fetchOptions);
            (g = e.onSend) === null || g === void 0 || g.call(e, s);
            const _ = o ? ? (k(n) ? 0 : void 0);
            m.keepalive = m.method === "POST" && !e.Ua && m.keepalive !== !1 && m.body === n && !k(_) && _ >= 0 && 52428.8 > Un + _, m.keepalive && (d = _, Un += d), Ai(s, m).then(y => y.text().then(b => {
                var w;
                if (c) return;
                const P = {
                    statusCode: y.status,
                    text: b
                };
                if (y.status === 200) try {
                    P.json = JSON.parse(b)
                } catch (E) {
                    F.error(E)
                }
                c = !0, h(), (w = e.callback) === null || w === void 0 || w.call(e, P, ih(() => y.headers.get("Retry-After")))
            })).catch(y => {
                h(), p(y)
            }).finally(h)
        } catch (m) {
            h(), p(m)
        }
    },
    qo = e => {
        try {
            var t;
            const {
                url: s,
                encodedBody: i
            } = Qd(e), {
                contentType: r,
                body: n,
                estimatedSize: o
            } = i ? ? {};
            if (!n) return;
            const a = n instanceof Blob ? n : new Blob([n], {
                type: r
            });
            if (je.sendBeacon(s, a)) return;
            const l = M(e.data) ? e.data : (t = e.data) === null || t === void 0 ? void 0 : t.batch;
            if (M(l) && l.length > 1 && (o ? ? 0) > 16384) {
                const u = Math.ceil(l.length / 2),
                    c = p => M(e.data) ? p : v(v({}, e.data), {}, {
                        batch: p
                    });
                return qo(v(v({}, e), {}, {
                    data: c(l.slice(0, u))
                })), void qo(v(v({}, e), {}, {
                    data: c(l.slice(u))
                }))
            }
            F.warn(`Beacon of ~${o??0} bytes was rejected by the browser, falling back to ${Ai?"fetch":"XHR"}`), Ai ? nh(v(v({}, e), {}, {
                Ua: !0
            })) : rh(e)
        } catch (s) {
            F.warn("Beacon send failed", s)
        }
    },
    Zl = (e, t, s, i) => {
        const r = i === "query" ? t === "POST" ? "sent_at" : "_" : void 0;
        return Jr(s === rt.GZipJS ? Zd(e, "compression") : e, v(v({}, r ? {
            [r]: Date.now().toString()
        } : {}), s === rt.GZipJS ? {} : {
            compression: s
        }))
    },
    Iv = (() => {
        const e = [];
        return Ai && e.push({
            transport: "fetch",
            method: nh
        }), Zo && e.push({
            transport: "XHR",
            method: rh
        }), je ? .sendBeacon && e.push({
            transport: "sendBeacon",
            method: qo
        }), e
    })();
let oh = !Rv && Ve ? .indexOf("MSIE") === -1 && Ve ? .indexOf("Mozilla") === -1;

function ah(e, t, s) {
    var i, r, n, o;
    s && (t = v(v({}, t), {}, {
        callback: a => s(a)
    })), e.__loaded ? oh ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && ((n = t.callback) === null || n === void 0 || n.call(t, {
        statusCode: 429
    })) : (t.transport = t.transport || e.config.api_transport, t.headers = v(v({}, e.config.request_headers), t.headers), t.compression = t.compression === "best-available" ? (i = e.compression) !== null && i !== void 0 ? i : t.compressionFallback : t.compression, (k(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, (r = t.onDispatch) === null || r === void 0 || r.call(t), ((a, l) => {
        var u, c, p;
        const d = v(v({}, a), {}, {
            callback: l ? ? (y => {
                var b;
                return (b = a.callback) === null || b === void 0 ? void 0 : b.call(a, y)
            })
        });
        d.timeout = d.timeout || 6e4;
        const h = (u = d.transport) !== null && u !== void 0 ? u : "fetch";
        h === "sendBeacon" && k(d.compression) && d.data && (d.compression = rt.Base64), d.method === "POST" && d.data && (d.timestampMode === "capture-body" ? d.data = (y => {
            var b, w;
            const P = (M(y) ? y : [y]).map(R => v(v({}, R), R.timestamp instanceof Date && !isNaN(R.timestamp.getTime()) ? {
                    timestamp: R.timestamp.toISOString()
                } : {})),
                E = P[0];
            return {
                api_key: (b = E == null || (w = E.properties) === null || w === void 0 ? void 0 : w.token) !== null && b !== void 0 ? b : E ? .token,
                batch: P,
                sent_at: new Date().toISOString()
            }
        })(d.data) : d.timestampMode === "body" && (d.data = ((y, b = new Date().toISOString()) => M(y) ? y.map(w => v(v({}, w), {}, {
            sent_at: b
        })) : v(v({}, y), {}, {
            sent_at: b
        }))(d.data))), d.url = Zl(d.url, d.method, d.compression, d.timestampMode);
        const g = Iv.filter(y => !d.disableTransport || !y.transport || !d.disableTransport.includes(y.transport)),
            m = (c = (p = (function(y, b) {
                for (let w = 0; y.length > w; w++)
                    if (b(y[w])) return y[w]
            })(g, y => y.transport === h)) === null || p === void 0 ? void 0 : p.method) !== null && c !== void 0 ? c : g[0].method;
        if (!m) throw new Error("No available transport method");
        const _ = y => {
            try {
                m(y)
            } catch (w) {
                var b;
                sh(w) ? F.warn(w) : F.error(w), (b = d.callback) === null || b === void 0 || b.call(d, {
                    statusCode: 0,
                    error: w
                })
            }
        };
        h !== "sendBeacon" && !d.preferSyncCompression && d.data && d.compression === rt.GZipJS && qh && typeof Promise < "u" && !wr ? Cv(d).then(y => {
            _(y)
        }).catch(y => {
            if (ll(y)) return wr = !0, void _(v(v({}, d), {}, {
                compression: void 0,
                url: Zl(a.url, a.method, void 0, a.timestampMode)
            }));
            (b => {
                if (!b || typeof b != "object") return !1;
                const w = "name" in b ? String(b.name) : "";
                return ll(b) || w === Nc
            })(y) && (wr = !0), _(d)
        }) : _(d)
    })(t, (a, l) => {
        var u, c, p;
        e.rateLimiter.checkForLimiting(a), 400 > a.statusCode || (u = (c = e.config).on_request_error) === null || u === void 0 || u.call(c, a), s ? s(a, l) : (p = t.callback) === null || p === void 0 || p.call(t, a)
    })) : t.fireCallbackOnDrop && ((o = t.callback) === null || o === void 0 || o.call(t, {
        statusCode: 0
    }))
}
var Mv = class {
    constructor(e, t) {
        this.Cc = !0, this.Tc = [], this.Mc = Et(t ? .flush_interval_ms || 3e3, 250, 5e3, F.createLogger("flush interval"), 3e3), this.Ic = e
    }
    enqueue(e) {
        this.Tc.push(e), this.Ec || this.Ac()
    }
    unload() {
        this.Rc();
        const e = this.Tc.length > 0 ? this.Pc() : {},
            t = Object.values(e);
        [...t.filter(s => s.url.indexOf("/e") === 0), ...t.filter(s => s.url.indexOf("/e") !== 0)].map(s => {
            this.Oc(v(v({}, s), {}, {
                callback: void 0
            }), "sendBeacon")
        })
    }
    enable() {
        this.Cc = !1, this.Ac()
    }
    Ac() {
        this.Cc || (this.Ec = setTimeout(() => {
            this.Rc(), this.Fc()
        }, this.Mc))
    }
    Fc() {
        if (this.Tc.length > 0) {
            const e = this.Pc();
            for (const t in e) this.Oc(e[t])
        }
    }
    Oc(e, t) {
        try {
            this.Ic(e, t)
        } catch (s) {
            F.error(s)
        }
    }
    Rc() {
        clearTimeout(this.Ec), this.Ec = void 0
    }
    Pc() {
        const e = {},
            t = {};
        ne(this.Tc, s => {
            var i;
            const r = s,
                n = ((r ? r.batchKey : null) || r.url) + (r.batchGroup ? `:${r.batchGroup}` : "");
            k(e[n]) && (e[n] = v(v({}, r), {}, {
                data: [],
                callback: void 0,
                fireCallbackOnDrop: void 0
            }), t[n] = []), (i = e[n].data) === null || i === void 0 || i.push(r.data), r.callback && t[n].push(r.callback)
        });
        for (const s in t) {
            const i = t[s];
            i.length && (e[s].callback = r => {
                for (const n of i) n(r)
            })
        }
        return this.Tc = [], e
    }
};
const Lv = ["retriesPerformedSoFar"];
var Dv = class {
        constructor(e) {
            this._instance = e, this.Lc = !1, this.Dc = 3e3, this.Tc = [], this.Tc = [], this.Nc = !0, this.resume()
        }
        resume() {
            if (!k(x) && "onLine" in x.navigator) {
                if (this.Nc = x.navigator.onLine, this.jc) return;
                this.jc = () => {
                    this.Nc = !0, this.Fc()
                }, this.qc = () => {
                    this.Nc = !1
                }, se(x, "online", this.jc), se(x, "offline", this.qc)
            }
        }
        get length() {
            return this.Tc.length
        }
        retriableRequest(e, t) {
            let {
                retriesPerformedSoFar: s
            } = e, i = jc(e, Lv);
            At(s) && (i.url = Jr(i.url, {
                retry_count: s
            })), ah(this._instance, t ? v(v({}, i), {}, {
                transport: t
            }) : i, (r, n) => {
                var o;
                if (r.statusCode !== 200 && (400 > r.statusCode || r.statusCode >= 500)) {
                    if ((r.statusCode === 0 ? 3 : 10) > (s ? ? 0)) return void this.js(v({
                        retriesPerformedSoFar: s
                    }, i), n);
                    r.statusCode === 0 && F.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${s??0} retries.`)
                }(o = i.callback) === null || o === void 0 || o.call(i, r)
            })
        }
        js(e, t) {
            const s = e.retriesPerformedSoFar || 0;
            e.retriesPerformedSoFar = s + 1;
            const i = Math.max((function(o) {
                    const a = 3e3 * Math.pow(2, o),
                        l = a / 2,
                        u = Math.min(18e5, a),
                        c = (Math.random() - .5) * (u - l);
                    return Math.ceil(u + c)
                })(s), t ? ? 0),
                r = Date.now() + i;
            this.Tc.push({
                retryAt: r,
                requestOptions: e
            });
            let n = `Enqueued failed request for retry in ${i}`;
            navigator.onLine || (n += " (Browser is offline)"), F.warn(n), this.Lc || (this.Lc = !0, this.Bc())
        }
        Bc() {
            if (this.zc && clearTimeout(this.zc), this.Tc.length === 0) return this.Lc = !1, void(this.zc = void 0);
            this.zc = setTimeout(() => {
                this.Nc && this.Tc.length > 0 && this.Fc(), this.Bc()
            }, this.Dc)
        }
        Fc() {
            const e = Date.now(),
                t = [],
                s = this.Tc.filter(i => e > i.retryAt || (t.push(i), !1));
            if (this.Tc = t, s.length > 0)
                for (const {
                        requestOptions: i
                    } of s) this.retriableRequest(i)
        }
        unload() {
            this.zc && (clearTimeout(this.zc), this.zc = void 0), this.Lc = !1, k(x) || (this.jc && (x.removeEventListener("online", this.jc), this.jc = void 0), this.qc && (x.removeEventListener("offline", this.qc), this.qc = void 0));
            for (const {
                    requestOptions: e
                } of this.Tc) try {
                this._instance._send_request(v(v({}, e), {}, {
                    callback: M(e.data) ? void 0 : e.callback,
                    transport: "sendBeacon"
                }))
            } catch (t) {
                F.error(t)
            }
            this.Tc = []
        }
    },
    Bv = class {
        constructor(e) {
            this._instance = e, this.Hc = () => {
                var t, s, i, r;
                this.Uc || (this.Uc = {});
                const n = this.scrollElement(),
                    o = this.scrollY(),
                    a = n ? Math.max(0, n.scrollHeight - n.clientHeight) : 0,
                    l = o + (n ? .clientHeight || 0),
                    u = n ? .scrollHeight || 0;
                this.Uc.lastScrollY = Math.ceil(o), this.Uc.maxScrollY = Math.max(o, (t = this.Uc.maxScrollY) !== null && t !== void 0 ? t : 0), this.Uc.maxScrollHeight = Math.max(a, (s = this.Uc.maxScrollHeight) !== null && s !== void 0 ? s : 0), this.Uc.lastContentY = l, this.Uc.maxContentY = Math.max(l, (i = this.Uc.maxContentY) !== null && i !== void 0 ? i : 0), this.Uc.maxContentHeight = Math.max(u, (r = this.Uc.maxContentHeight) !== null && r !== void 0 ? r : 0)
            }
        }
        get Wc() {
            return this._instance.config.scroll_root_selector
        }
        getContext() {
            return this.Uc
        }
        resetContext() {
            const e = this.Uc;
            return this.Uc = void 0, setTimeout(this.Hc, 0), e
        }
        startMeasuringScrollPosition() {
            se(x, "scroll", this.Hc, {
                capture: !0
            }), se(x, "scrollend", this.Hc, {
                capture: !0
            }), se(x, "resize", this.Hc)
        }
        scrollElement() {
            if (this.Wc) {
                const s = M(this.Wc) ? this.Wc : [this.Wc];
                for (const i of s) {
                    var e;
                    const r = x == null || (e = x.document) === null || e === void 0 ? void 0 : e.querySelector(i);
                    if (r) return r
                }
                return
            }
            var t;
            return x == null || (t = x.document) === null || t === void 0 ? void 0 : t.documentElement
        }
        Gc(e) {
            var t, s;
            const i = e === "y" ? "scrollTop" : "scrollLeft";
            if (this.Wc) {
                const r = this.scrollElement();
                return r && r[i] || 0
            }
            return x ? e === "y" ? x.scrollY || x.pageYOffset || ((t = x.document) === null || t === void 0 || (t = t.documentElement) === null || t === void 0 ? void 0 : t.scrollTop) || 0 : x.scrollX || x.pageXOffset || ((s = x.document) === null || s === void 0 || (s = s.documentElement) === null || s === void 0 ? void 0 : s.scrollLeft) || 0 : 0
        }
        scrollY() {
            return this.Gc("y")
        }
        scrollX() {
            return this.Gc("x")
        }
    };
const Nv = e => Ud(e ? .config.mask_personal_data_properties, e ? .config.custom_personal_data_properties, e ? .config.disable_capture_url_hashes);
var Ql = class {
        constructor(e, t, s, i) {
            this.ze = r => {
                const n = this.Vc();
                if (n && n.sessionId === r) return;
                const o = {
                    sessionId: r,
                    props: this.Qc(this._instance)
                };
                this.Jc.register({
                    [Mo]: o
                })
            }, this._instance = e, this.Zc = t, this.Jc = s, this.Qc = i || Nv, this.Zc.onSessionId(this.ze)
        }
        Vc() {
            return this.Jc.props[Mo]
        }
        getSetOnceProps() {
            var e;
            const t = (e = this.Vc()) === null || e === void 0 ? void 0 : e.props;
            return t ? "r" in t ? Gd(t, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
                $referring_domain: t.referringDomain,
                $pathname: t.initialPathName,
                utm_source: t.utm_source,
                utm_campaign: t.utm_campaign,
                utm_medium: t.utm_medium,
                utm_content: t.utm_content,
                utm_term: t.utm_term
            } : {}
        }
        getSessionProps() {
            const e = {};
            return ne(ha(this.getSetOnceProps()), (t, s) => {
                s === "$current_url" && (s = "url"), e[`$session_entry_${fo(s)}`] = t
            }), e
        }
    },
    Nr = class {
        on(e, t) {
            return this.qo[e] || (this.qo[e] = []), this.qo[e].push(t), () => {
                this.qo[e] = this.qo[e].filter(s => s !== t)
            }
        }
        emit(e, t) {
            for (const s of this.qo[e] || []) s(t);
            for (const s of this.qo["*"] || []) s(e, t)
        }
        constructor() {
            this.qo = {}
        }
    };
const $s = ve("[SessionId]"),
    eu = 864e5;
var tu = class {
    on(e, t) {
        return this.Kc.on(e, t)
    }
    constructor(e, t, s) {
        var i;
        if (this.Yc = null, this.Xc = null, this.eh = [], this.ih = void 0, this.nh = !1, this.Kc = new Nr, this.sh = (n, o) => !(!At(n) || !At(o)) && Math.abs(n - o) > this.sessionTimeoutMs, !e.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if (e.config.cookieless_mode === "always") throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this.Br = e.config, this.Jc = e.persistence, this.Ue = void 0, this.Xt = void 0, this._sessionStartTimestamp = null, this.rh = void 0, this._sessionActivityTimestamp = null, this.oh = t || _t, this.ah = s || _t;
        const r = this.Br.persistence_name || this.Br.token;
        if (this._sessionTimeoutMs = 1e3 * Et(this.Br.session_idle_timeout_seconds || 1800, 60, 36e3, $s.createLogger("session_idle_timeout_seconds"), 1800), e.register({
                $configured_session_timeout_ms: this._sessionTimeoutMs
            }), this.uh(), this.hh = "ph_" + r + "_window_id", this.dh = "ph_" + r + "_primary_window_exists", this.fh()) {
            const n = ae.Pt(this.hh),
                o = ae.Pt(this.dh);
            n && !o ? this.Ue = n : ae.Dt(this.hh), ae.$t(this.dh, !0)
        }!((i = this.Br.bootstrap) === null || i === void 0) && i.sessionID && this.setBootstrapSessionId(this.Br.bootstrap.sessionID), this.ph()
    }
    get sessionTimeoutMs() {
        return this._sessionTimeoutMs
    }
    onSessionId(e) {
        return k(this.eh) && (this.eh = []), this.eh.push(e), this.Xt && e(this.Xt, this.Ue), () => {
            this.eh = this.eh.filter(t => t !== e)
        }
    }
    fh() {
        return this.Br.persistence !== "memory" && !this.Jc.gi && ae.Ot()
    }
    gh(e) {
        e !== this.Ue && (this.Ue = e, this.fh() && ae.$t(this.hh, e))
    }
    mh() {
        return this.Ue ? this.Ue : this.fh() ? ae.Pt(this.hh) : null
    }
    yh(e) {
        const t = this.Yc;
        return !_e(t) && !_e(e) && 5e3 > Math.abs(e - t)
    }
    bh(e, t, s) {
        const i = t !== this._sessionActivityTimestamp,
            r = !(e !== this.Xt || s !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = s, this._sessionActivityTimestamp = t, this.Xt = e, r && !i || r && this.yh(t) || (this.Yc = t, this.Jc.register({
            [Rs]: [t, e, s]
        }))
    }
    _h() {
        var e;
        const t = (e = this.Br) === null || e === void 0 ? void 0 : e.persistence_save_debounce_ms;
        return At(t) && t > 0
    }
    wh() {
        this._h() ? this.Jc.refreshKey(Rs) : (this.Jc.flush(), this.Jc.load())
    }
    kh() {
        var e;
        if (_e(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this.Yc) return;
        this.wh();
        const [, t, s] = this.Sh();
        t === this.Xt && s === this._sessionStartTimestamp && (this.Yc = this._sessionActivityTimestamp, this.Jc.register({
            [Rs]: [this._sessionActivityTimestamp, (e = this.Xt) !== null && e !== void 0 ? e : null, this._sessionStartTimestamp]
        }), this.Jc.flush())
    }
    xh() {
        const [e] = this.Sh(), t = At(e) ? e : 0, s = At(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(t, s)
    }
    $h(e) {
        return this.wh(), this.sh(e, this.xh())
    }
    Sh() {
        const e = this.Jc.props[Rs];
        return M(e) && e.length === 2 && e.push(e[0]), e || [0, null, 0]
    }
    resetSessionId() {
        this.Yc = null, this.rh = void 0, clearTimeout(this.Ch), this.Ch = void 0, this.bh(null, null, null)
    }
    setBootstrapSessionId(e, t = !1) {
        const s = ((i, r = new Date().getTime()) => {
            try {
                const n = (o => {
                    const a = o.replace(/-/g, "");
                    if (a.length !== 32) throw new Error("Not a valid UUID");
                    if (a[12] !== "7") throw new Error("Not a UUIDv7");
                    return parseInt(a.substring(0, 12), 16)
                })(i);
                return n > r + 6e4 ? void $s.error("Bootstrap sessionID cannot be in the future") : n
            } catch (n) {
                return void $s.error("Invalid sessionID in bootstrap", n)
            }
        })(e);
        return !k(s) && (t ? this.rh = {
            sessionId: e,
            sessionStartTimestamp: s
        } : this.bh(e, new Date().getTime(), s), !0)
    }
    destroy() {
        this.nh = !0, this.kh(), clearTimeout(this.Ch), this.Ch = void 0, this.ih && x && (x.removeEventListener(Ir, this.ih, {
            capture: !1
        }), this.ih = void 0), this.eh = []
    }
    ph() {
        this.ih = () => {
            this.kh(), this.fh() && ae.Dt(this.dh)
        }, se(x, Ir, this.ih, {
            capture: !1
        })
    }
    checkAndGetSessionAndWindowId(e = !1, t = null, s = !1) {
        if (this.Br.cookieless_mode === "always") throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const i = t || new Date().getTime(),
            r = this.Xt;
        if (s) this.Xc = i;
        else if (_e(this.Xc) || this.Xc > i || i - this.Xc >= 1e3) {
            var n, o;
            (n = (o = this.Jc).syncCookieProperties) === null || n === void 0 || n.call(o), this.Xc = i
        }
        let [, a, l] = this.Sh();
        const u = !k(r) && a !== r,
            c = this.xh();
        let p = this.mh();
        const d = this.rh,
            h = !!d && (d.sessionStartTimestamp > i + 6e4 || i - d.sessionStartTimestamp > eu),
            g = d ? h : At(l) && Math.abs(i - l) > eu;
        let m = !1,
            _ = u,
            y = !a || !!d;
        const b = a;
        let w = !y && !e && this.sh(i, c);
        if (w && (w = this.$h(i), w || $s.info("cross-tab refresh kept the session alive", {
                sessionId: a
            }), [, a, l] = this.Sh(), w || (y = !a || !!d)), y || w || g) {
            _ = !1;
            const T = d && !h;
            a = T ? d.sessionId : this.oh(), p = this.ah(), $s.info("new session ID assigned", {
                sessionId: a,
                windowId: p,
                bootstrapped: !!T,
                changeReason: {
                    noSessionId: y,
                    activityTimeout: w,
                    sessionPastMaximumLength: g
                }
            }), l = T ? d.sessionStartTimestamp : i, this.rh = void 0, m = !0
        } else p || (p = this.ah(), m = !0), _ = _ || a !== b, _ && ($s.info("adopted cross-tab session id", {
            sessionId: a,
            windowId: p
        }), m = !0);
        const P = At(c) && e && !g ? c : i,
            E = At(l) ? l : new Date().getTime();
        this.gh(p), this.bh(a, P, E), e || this.uh();
        const R = {
            noSessionId: y,
            activityTimeout: w,
            sessionPastMaximumLength: g,
            crossTabAdoption: _
        };
        return m && this.eh.forEach(T => T(a, p, R)), {
            sessionId: a,
            windowId: p,
            sessionStartTimestamp: E,
            changeReason: m ? R : void 0,
            lastActivityTimestamp: c
        }
    }
    uh() {
        this.nh || (clearTimeout(this.Ch), this.Ch = setTimeout(() => {
            if (!this.nh)
                if (this.$h(new Date().getTime())) {
                    const e = this.Xt;
                    this.resetSessionId(), this.Kc.emit("forcedIdleReset", {
                        idleSessionId: e
                    })
                } else this.uh()
        }, 1.1 * this.sessionTimeoutMs))
    }
};
const su = Object.freeze(["2026-08-30", "2026-08-29", "2026-06-25", "2026-05-30", "2026-01-30", "2025-11-30", "2025-05-24"]),
    lh = function(e, t) {
        if (!e) return !1;
        const s = e.userAgent;
        if (s && Wa(s, t)) return !0;
        try {
            const i = e ? .userAgentData;
            if (i ? .brands && i.brands.some(r => Wa(r ? .brand, t))) return !0
        } catch {}
        return !!e.webdriver
    };

function uh() {
    return (uh = de(function*() {
        const e = je ? .userAgentData;
        if (e ? .getHighEntropyValues) try {
            const t = yield e.getHighEntropyValues(["model"]), s = t ? .model;
            return G(s) && s.length > 0 ? s : void 0
        } catch (t) {
            return void F.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", t)
        }
    })).apply(this, arguments)
}

function jv(e, t) {
    let s = `$survey_${t}/${e.id}`;
    return e.current_iteration && e.current_iteration > 0 && (s = `$survey_${t}/${e.id}/${e.current_iteration}`), s
}

function ch(e) {
    var t;
    return !!(!((t = e.conditions) === null || t === void 0 || (t = t.events) === null || t === void 0 || (t = t.values) === null || t === void 0) && t.length)
}
const jr = (e, t) => {
        if (!(s => {
                try {
                    new RegExp(s)
                } catch {
                    return !1
                }
                return !0
            })(t)) return !1;
        try {
            return new RegExp(t).test(e)
        } catch {
            return !1
        }
    },
    or = e => e.toLowerCase(),
    dh = {
        exact: (e, t) => t.some(s => e.some(i => s === i)),
        is_not: (e, t) => t.every(s => e.every(i => s !== i)),
        regex: (e, t) => t.some(s => e.some(i => jr(s, i))),
        not_regex: (e, t) => t.every(s => e.every(i => !jr(s, i))),
        icontains: (e, t) => t.map(or).some(s => e.map(or).some(i => s.includes(i))),
        not_icontains: (e, t) => t.map(or).every(s => e.map(or).every(i => !s.includes(i))),
        gt: (e, t) => t.some(s => {
            const i = parseFloat(s);
            return !isNaN(i) && e.some(r => i > parseFloat(r))
        }),
        lt: (e, t) => t.some(s => {
            const i = parseFloat(s);
            return !isNaN(i) && e.some(r => i < parseFloat(r))
        })
    };

function hh(e, t) {
    return !e || Object.entries(e).every(([s, i]) => {
        const r = t ? .[s];
        if (r == null) return !1;
        const n = dh[i.operator];
        return !!n && n(i.values.map(String), [String(r)])
    })
}

function qn(e, t, s) {
    return As({
        distinct_id: e,
        userPropertiesToSet: t,
        userPropertiesToSetOnce: s
    })
}
const Wo = "custom",
    iu = "i.posthog.com",
    Hv = /^\/static\//,
    zv = ["/s/", "/e/", "/i/"];
var Uv = class {
    constructor(e) {
        this.Th = {}, this.instance = e
    }
    get apiHost() {
        const e = this.instance.config.api_host.trim().replace(/\/$/, "");
        return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e
    }
    get flagsApiHost() {
        const e = this.instance.config.flags_api_host;
        return e ? e.trim().replace(/\/$/, "") : this.apiHost
    }
    get uiHost() {
        var e;
        let t = (e = this.instance.config.ui_host) === null || e === void 0 ? void 0 : e.replace(/\/$/, "");
        return t || (t = this.apiHost.replace(`.${iu}`, ".posthog.com")), t === "https://app.posthog.com" ? "https://us.posthog.com" : t
    }
    get region() {
        return this.Th[this.apiHost] || (this.Th[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Wo), this.Th[this.apiHost]
    }
    Mh(e) {
        if (!Hv.test(e)) return;
        const t = this.instance.config.asset_host;
        return typeof t == "string" && t.trim().replace(/\/$/, "") || void 0
    }
    Ih(e) {
        const t = mt(e);
        return t ? t.protocol + "//" + t.host + t.pathname : void 0
    }
    Eh(e, t, s) {
        if (e === "ui") return s;
        let i = s;
        const r = this.instance.config.rewriteRequestPath;
        if (r) {
            var n;
            const o = ((n = mt(s)) === null || n === void 0 ? void 0 : n.href) || s;
            i = r(new URL(o)).toString()
        }
        if (r && e === "api" && zv.some(o => t.indexOf(o) === 0)) {
            const o = this.Ih(i);
            if (o) {
                const a = this.apiHost;
                let l = this.Ah;
                l ? .apiHost === a && l.rewriteRequestPath === r || (l = {
                    apiHost: a,
                    rewriteRequestPath: r,
                    urls: new Set
                }, this.Ah = l), l.urls.add(o)
            }
        }
        return i
    }
    isIngestionEndpoint(e) {
        const t = this.Ah,
            s = this.Ih(e);
        return t ? .apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!s && t.urls.has(s)
    }
    endpointFor(e, t = "") {
        if (t && (t = t[0] === "/" ? t : `/${t}`), e === "ui") return this.Eh(e, t, this.uiHost + t);
        if (e === "flags") return this.Eh(e, t, this.flagsApiHost + t);
        if (e === "assets") {
            const i = this.Mh(t);
            if (i) return this.Eh(e, t, `${i}${t}`)
        }
        if (this.region === Wo) return this.Eh(e, t, this.apiHost + t);
        const s = iu + t;
        switch (e) {
            case "assets":
                return this.Eh(e, t, `https://${this.region}-assets.${s}`);
            case "api":
                return this.Eh(e, t, `https://${this.region}.${s}`)
        }
    }
};
const re = ve("[Surveys]"),
    ph = e => {
        try {
            const t = (s => ((i, r) => `seenSurvey_${(function(n){return n.current_iteration&&n.current_iteration>0?`${n.id}_${n.current_iteration}`:n.id})(r)}`)(0, s))(e);
            if (localStorage.getItem(t)) return;
            localStorage.setItem(t, "true")
        } catch (t) {
            re.error("Failed to persist survey seen state", t)
        }
    },
    Gv = [Nn.Popover, Nn.Widget, Nn.API],
    qv = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: jo.Popover
    },
    Wv = ve("[PostHog ExternalIntegrations]"),
    Vv = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
    };
var Jv = class {
        constructor(e) {
            this._instance = e
        }
        Ka(e, t) {
            var s;
            (s = ct(this._instance)) === null || s === void 0 || s(this._instance, e, i => {
                if (i) return Wv.error("failed to load script", i);
                t()
            })
        }
        startIfEnabledOrStop() {
            var e;
            for (const [r, n] of Object.entries((e = this._instance.config.integrations) !== null && e !== void 0 ? e : {})) {
                var t, s, i;
                n && !(!((t = q.__PosthogExtensions__) === null || t === void 0 || (t = t.integrations) === null || t === void 0) && t[r]) && this.Ka(Vv[r], () => {
                    var o;
                    (o = q.__PosthogExtensions__) === null || o === void 0 || (o = o.integrations) === null || o === void 0 || (o = o[r]) === null || o === void 0 || o.start(this._instance)
                }), !n && (!((s = q.__PosthogExtensions__) === null || s === void 0 || (s = s.integrations) === null || s === void 0) && s[r]) && ((i = q.__PosthogExtensions__) === null || i === void 0 || (i = i.integrations) === null || i === void 0 || (i = i[r]) === null || i === void 0 || i.stop())
            }
        }
    },
    fh = class {
        constructor(e) {
            this.disabled = e === !1;
            const t = V(e) ? e : {};
            this.thresholdPx = t.threshold_px || 30, this.timeoutMs = t.timeout_ms || 1e3, this.clickCount = t.click_count || 3, this.clicks = []
        }
        isRageClick(e, t, s) {
            if (this.disabled) return !1;
            const i = this.clicks[this.clicks.length - 1];
            if (i && Math.abs(e - i.x) + Math.abs(t - i.y) < this.thresholdPx && this.timeoutMs > s - i.timestamp) {
                if (this.clicks.push({
                        x: e,
                        y: t,
                        timestamp: s
                    }), this.clicks.length === this.clickCount) return !0
            } else this.clicks = [{
                x: e,
                y: t,
                timestamp: s
            }];
            return !1
        }
    };
const Vo = () => typeof window > "u" ? void 0 : window,
    di = () => typeof document > "u" ? void 0 : document,
    Wn = "$copy_autocapture",
    Kv = ["password", "hidden", "file", "checkbox", "button", "submit", "reset", "image"],
    ar = ve("[AutoCapture]");

function Vn(e, t) {
    return t.length > e ? t.slice(0, e) + "..." : t
}

function Xv(e) {
    if (e.previousElementSibling) return e.previousElementSibling;
    let t = e;
    do t = t.previousSibling; while (t && !et(t));
    return t
}

function Yv(e, {
    e: t,
    maskAllElementAttributes: s,
    maskAllText: i,
    elementAttributeIgnoreList: r,
    elementsChainAsString: n,
    disableCaptureUrlHashes: o
}) {
    var a, l;
    if (!et(e)) return {
        props: {}
    };
    const u = [e],
        c = new Set([e]);
    let p = e;
    for (; !Re(p, "body") && 1e3 > u.length;) {
        const R = p.assignedSlot || p.parentNode,
            T = Hs(R) ? R.host : R && et(R) ? R : null;
        if (!T || c.has(T)) break;
        c.add(T), u.push(T), p = T
    }
    const d = t.type === "click" && e.namespaceURI === "http://www.w3.org/2000/svg" ? u.findIndex(R => Re(R, "button") || Re(R, "a")) : -1;
    d > 0 && (i = i || u.slice(0, d + 1).some(R => !Kt(R) || zs(R)));
    const h = [],
        g = {};
    let m, _ = !1,
        y = !1;
    if (ne(u, R => {
            const T = Kt(R);
            if (T && Re(R, "a") && !s && !r ? .includes("href")) {
                const O = R.getAttribute("href");
                _ = !!(T && O && Ds(O)) && (o ? Vt(O) : O)
            }
            B(cs(R), "ph-no-capture") && (y = !0), h.push((function(O, L, D, U, z = !1) {
                const j = O.tagName.toLowerCase(),
                    Z = {
                        tag_name: j
                    };
                fa.indexOf(j) > -1 && !D && (Z.$el_text = j.toLowerCase() === "a" || j.toLowerCase() === "button" ? Vn(1024, Bl(O)) : Vn(1024, Di(O)));
                const I = cs(O);
                L || U ? .includes("class") || 0 >= I.length || (Z.classes = I.filter(function(K) {
                    return K !== ""
                })), ne(Od(O) ? [] : O.attributes, function(K) {
                    var be;
                    if ((!zs(O) || ["name", "id", "class", "aria-label"].indexOf(K.name) !== -1) && !U ? .includes(K.name) && !L && Ds(K.value) && (!G(be = K.name) || be.substring(0, 10) !== "_ngcontent" && be.substring(0, 7) !== "_nghost")) {
                        let Y = K.value;
                        K.name === "class" && (Y = pa(Y).join(" ")), Z["attr__" + K.name] = Vn(1024, K.name === "href" && z ? Vt(Y) : Y)
                    }
                });
                let J = 1,
                    Q = 1,
                    ee = O;
                for (; ee = Xv(ee);) J++, ee.tagName === O.tagName && Q++;
                return Z.nth_child = J, Z.nth_of_type = Q, Z
            })(R, s, i, r, o)), ne((function(O) {
                if (!Kt(O)) return {};
                const L = {};
                return ne(O.attributes, function(D) {
                    if (D.name && D.name.indexOf("data-ph-capture-attribute") === 0) {
                        const U = D.name.replace("data-ph-capture-attribute-", ""),
                            z = D.value;
                        U && z && Ds(z) && (L[U] = z)
                    }
                }), L
            })(R), (O, L) => {
                ({}).hasOwnProperty.call(g, L) || (g[L] = O)
            })
        }), y) return {
        props: {},
        explicitNoCapture: y
    };
    if (d > 0 && (e = u[d], h.splice(0, d)), i || (h[0].$el_text = Re(e, "a") || Re(e, "button") ? Bl(e) : Di(e)), _) {
        var b, w;
        h[0].attr__href = _;
        const R = (b = mt(_)) === null || b === void 0 ? void 0 : b.host,
            T = (w = Vo()) === null || w === void 0 || (w = w.location) === null || w === void 0 ? void 0 : w.host;
        R && T && R !== T && (m = _)
    }
    return {
        props: fe((E = t.type, {
            $event_type: E,
            $ce_version: 1
        }), n ? {} : {
            $elements: h
        }, {
            $elements_chain: (P = h, M(P) ? (function(R) {
                return R.map(T => {
                    var O, L;
                    let D = "";
                    if (T.tag_name && (D += T.tag_name), T.attr_class) {
                        T.attr_class.sort();
                        for (const j of T.attr_class) D += `.${j.replace(/"/g,"")}`
                    }
                    const U = v(v(v(v({}, T.text ? {
                            text: T.text
                        } : {}), {}, {
                            "nth-child": (O = T.nth_child) !== null && O !== void 0 ? O : 0,
                            "nth-of-type": (L = T.nth_of_type) !== null && L !== void 0 ? L : 0
                        }, T.href ? {
                            href: T.href
                        } : {}), T.attr_id ? {
                            attr_id: T.attr_id
                        } : {}), T.attributes),
                        z = {};
                    return yr(U).sort(([j], [Z]) => (function(I, J) {
                        return J > I ? -1 : I > J ? 1 : 0
                    })(j, Z)).forEach(([j, Z]) => z[Nl(j.toString())] = Nl(Z.toString())), D += ":", D += yr(z).map(([j, Z]) => `${j}="${Z}"`).join(""), D
                }).join(";")
            })((function(R) {
                return R.map(T => {
                    var O, L;
                    const D = {
                        text: (O = T.$el_text) === null || O === void 0 ? void 0 : O.slice(0, 400),
                        tag_name: T.tag_name,
                        href: (L = T.attr__href) === null || L === void 0 ? void 0 : L.slice(0, 2048),
                        attr_class: hv(T),
                        attr_id: T.attr__id,
                        nth_child: T.nth_child,
                        nth_of_type: T.nth_of_type,
                        attributes: {}
                    };
                    return yr(T).filter(([U]) => U.indexOf("attr__") === 0).forEach(([U, z]) => D.attributes[U] = z), D
                })
            })(P)) : "")
        }, !((a = h[0]) === null || a === void 0) && a.$el_text ? {
            $el_text: (l = h[0]) === null || l === void 0 ? void 0 : l.$el_text
        } : {}, m && t.type === "click" ? {
            $external_click_url: m
        } : {}, g),
        target: e
    };
    var P, E
}
const vh = "autocapture";
var Zv = class {
    Sa() {
        this.xa = void 0, clearTimeout(this.$a), this.$a = void 0
    }
    Ca(e) {
        var t;
        if (!Kt(e)) return !0;
        const s = (t = this.Ta().css_selector_ignorelist) !== null && t !== void 0 ? t : tr,
            i = new Set;
        let r = e;
        for (; r;) {
            if (i.size >= 1e3 || i.has(r)) return !0;
            i.add(r);
            const n = r,
                o = cs(n);
            if (B(o, "ph-no-capture") || B(o, "ph-sensitive") || zs(n) || s.some(l => _i(n, l))) return !0;
            const a = r.assignedSlot || r.parentNode;
            r = Hs(a) ? a.host : a && et(a) ? a : null
        }
        return !1
    }
    Ma(e) {
        if (!this.isEnabled || e.type === "pointercancel") return void this.Sa();
        if (e.type === "pointerdown") {
            var t;
            this.Sa();
            const i = Ti(e);
            return void(e.isPrimary && e.button === 0 && !e.ctrlKey && i && et(i) && (this.xa = {
                target: i,
                excluded: this.Ca(i),
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                released: !1,
                distinctId: (t = this.Gl) === null || t === void 0 ? void 0 : t.distinctId
            }))
        }
        const s = this.xa;
        s && (e.pointerId !== s.id || Math.abs(e.clientX - s.x) > 5 || Math.abs(e.clientY - s.y) > 5 ? this.Sa() : e.type === "pointerup" && (s.released = !0, this.$a = setTimeout(() => this.Sa(), 0)))
    }
    Ia(e) {
        var t;
        const s = this.xa;
        this.Sa();
        const i = Ti(e);
        if (s ? .released && s.target.isConnected && s.distinctId === ((t = this.Gl) === null || t === void 0 ? void 0 : t.distinctId) && e.pointerId === s.id && (e.detail > 0 || e.pointerType === "touch" || e.pointerType === "pen") && e.button === 0 && 5 >= Math.abs(e.clientX - s.x) && 5 >= Math.abs(e.clientY - s.y) && i && (Re(i, "html") || Re(i, "body"))) {
            var r, n, o;
            if (s.excluded) return null;
            const a = (r = this.Ta().css_selector_ignorelist) !== null && r !== void 0 ? r : tr;
            return [i, (n = di()) === null || n === void 0 ? void 0 : n.documentElement, (o = di()) === null || o === void 0 ? void 0 : o.body].some(l => {
                if (!l) return !1;
                const u = cs(l);
                return B(u, "ph-no-capture") || B(u, "ph-sensitive") || !Kt(l) || zs(l) || a.some(c => _i(l, c))
            }) ? null : s.target
        }
    }
    constructor(e) {
        this.Jl = e, this.name = vh, this.Ea = !1, this.Aa = null, this.Ra = !1, this.Pa = new Map, this.Oa = !1, this.Br = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
        }, this.Ai = !1, this.Jl.refresh(this.Br), this.rageclicks = new fh(this.Br.rageclick), this.Fa = null
    }
    setup(e) {
        this.La(), this.Gl = e;
        const t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
        this.Ai ? t.dispose() : (this.la = t, this.startIfEnabled())
    }
    dispose() {
        var e;
        this.Ai || (this.Ai = !0, this.Gl = void 0, (e = this.la) === null || e === void 0 || e.dispose(), this.la = void 0, this.Pa.clear(), this.Fa = null, this.Da())
    }
    Ta() {
        return this.Jl.refresh(this.Br), this.Br
    }
    La() {
        var e, t;
        return this.Ta(), this.Br.url_allowlist = (e = this.Br.url_allowlist) === null || e === void 0 ? void 0 : e.map(s => new RegExp(s)), this.Br.url_ignorelist = (t = this.Br.url_ignorelist) === null || t === void 0 ? void 0 : t.map(s => new RegExp(s)), this.Br
    }
    Na() {
        const e = Vo(),
            t = di();
        if (!this.isBrowserSupported()) return void ar.info("Disabling Automatic Event Collection because this browser is not supported");
        if (!e || !t) return;
        this.ja = e, this.qa = t;
        const s = this.Ba = i => {
            i = i || e ? .event;
            try {
                if (i.type === "blur") return void this.Sa();
                if (i.type.indexOf("pointer") === 0) return void this.Ma(i);
                const r = i.type === "click" ? this.Ia(i) : void 0;
                if (_e(r)) return;
                this.za(i, "$autocapture", r)
            } catch (r) {
                ar.error("Failed to capture event", r)
            }
        };
        if (se(e, "blur", s), se(t, "submit", s, {
                capture: !0
            }), se(t, "change", s, {
                capture: !0
            }), se(t, "click", s, {
                capture: !0
            }), ne(["pointerdown", "pointermove", "pointerup", "pointercancel"], i => {
                se(t, i, s, {
                    capture: !0
                })
            }), this.Ta().capture_copied_text) {
            const i = this.Ha = r => {
                r = r || e ? .event;
                try {
                    this.za(r, Wn)
                } catch (n) {
                    ar.error("Failed to capture clipboard event", n)
                }
            };
            se(t, "copy", i, {
                capture: !0
            }), se(t, "cut", i, {
                capture: !0
            }), se(t, "paste", i, {
                capture: !0
            })
        }
    }
    Da() {
        const e = this.ja,
            t = this.qa;
        this.Sa(), this.Ba && (e ? .removeEventListener("blur", this.Ba), ne(["pointerdown", "pointermove", "pointerup", "pointercancel"], s => {
            t ? .removeEventListener(s, this.Ba, !0)
        }), t ? .removeEventListener("submit", this.Ba, !0), t ? .removeEventListener("change", this.Ba, !0), t ? .removeEventListener("click", this.Ba, !0), this.Ba = void 0), this.Ha && (t ? .removeEventListener("copy", this.Ha, !0), t ? .removeEventListener("cut", this.Ha, !0), t ? .removeEventListener("paste", this.Ha, !0), this.Ha = void 0), this.ja = void 0, this.qa = void 0, this.Ea = !1
    }
    startIfEnabled() {
        this.isEnabled || this.Sa(), !this.Ai && this.Gl && this.isEnabled && !this.Ea && (this.Na(), this.Ea = !0)
    }
    onRemoteConfig(e) {
        if (this.Ai) return;
        if (this.Ra = !0, !e.ok) return void this.startIfEnabled();
        const t = e.config;
        t.elementsChainAsString && (this.Oa = t.elementsChainAsString);
        const s = t.autocapture_opt_out;
        var i;
        Ke(s) && ((i = this.Gl) === null || i === void 0 || i.kv.set("$autocapture_disabled_server_side", s), this.Aa = s), this.startIfEnabled()
    }
    setElementSelectors(e, t = this) {
        if (this.Ai) return;
        e.size ? this.Pa.set(t, new Set(e)) : this.Pa.delete(t);
        const s = new Set;
        this.Pa.forEach(i => {
            i.forEach(r => s.add(r))
        }), this.Fa = s
    }
    getElementSelectors(e, t) {
        var s;
        const i = [];
        return (s = this.Fa) === null || s === void 0 || s.forEach(r => {
            var n;
            const o = (n = di()) === null || n === void 0 ? void 0 : n.querySelectorAll(r);
            o ? .forEach(a => {
                e !== a && t !== a || B(i, r) || i.push(r)
            })
        }), i
    }
    get isEnabled() {
        var e, t;
        if (this.Ai) return !1;
        const s = (e = this.Gl) === null || e === void 0 ? void 0 : e.kv.get(id),
            i = this.Aa,
            r = this.Ta();
        if (!r.remoteRequestsDisabled && !this.Ra) return !1;
        const n = r.remoteRequestsDisabled && !this.Ra;
        if (_e(i) && !Ke(s) && !n) return !1;
        const o = (t = this.Aa) !== null && t !== void 0 ? t : !!s;
        return !!r.enabled && !o
    }
    za(e, t = "$autocapture", s) {
        if (!this.isEnabled) return void this.Sa();
        let i = s || Ti(e);
        Sd(i) && (i = i.parentNode || null);
        const r = this.La();
        var n;
        t === "$autocapture" && e.type === "click" && e instanceof MouseEvent && r.rageclick && (!((n = this.rageclicks) === null || n === void 0) && n.isRageClick(e.clientX, e.clientY, e.timeStamp || new Date().getTime())) && Pd(i, r.rageclick) && this.za(e, "$rageclick", s);
        const o = t === Wn,
            a = o ? v(v({}, r), {}, {
                dom_event_allowlist: void 0
            }) : r;
        if (i && (function(d, h, g, m, _, y) {
                var b;
                const w = typeof window > "u" ? void 0 : window;
                if (!w || ga(d) || g ? .url_allowlist && !Fl(g.url_allowlist, y) || g ? .url_ignorelist && Fl(g.url_ignorelist, y)) return !1;
                if (g ? .dom_event_allowlist) {
                    const O = g.dom_event_allowlist;
                    if (O && !O.some(L => h.type === L)) return !1
                }
                const {
                    parentIsUsefulElement: P,
                    targetElementList: E,
                    isComplete: R
                } = Td(d, m);
                if (!R || !(function(O, L) {
                        const D = L ? .element_allowlist;
                        if (k(D)) return !0;
                        for (const U of O)
                            if (D.some(z => U.tagName.toLowerCase() === z)) return !0;
                        return !1
                    })(E, g) || !No(E, g ? .css_selector_allowlist) || No(E, (b = g ? .css_selector_ignorelist) !== null && b !== void 0 ? b : tr)) return !1;
                try {
                    const O = w.getComputedStyle(d);
                    if (O && O.getPropertyValue("cursor") === "pointer" && h.type === "click") return !0
                } catch {}
                const T = d.tagName.toLowerCase();
                switch (T) {
                    case "html":
                        return !1;
                    case "form":
                        return (_ || ["submit"]).indexOf(h.type) >= 0;
                    case "input":
                    case "select":
                    case "textarea":
                        return (_ || ["change", "click"]).indexOf(h.type) >= 0;
                    default:
                        return P ? (_ || ["click"]).indexOf(h.type) >= 0 : (_ || ["click"]).indexOf(h.type) >= 0 && (fa.indexOf(T) > -1 || d.getAttribute("contenteditable") === "true")
                }
            })(i, e, a, o, o ? ["copy", "cut", "paste"] : void 0, {
                config: {
                    get_current_url: r.getCurrentUrl
                }
            })) {
            var l;
            const {
                props: d,
                explicitNoCapture: h,
                target: g
            } = Yv(i, {
                e,
                maskAllElementAttributes: r.maskAllElementAttributes,
                maskAllText: r.maskAllText,
                elementAttributeIgnoreList: r.element_attribute_ignorelist,
                elementsChainAsString: this.Oa,
                disableCaptureUrlHashes: r.disableCaptureUrlHashes
            });
            if (h) return !1;
            const m = this.getElementSelectors(i, g);
            if (m && m.length > 0 && (d.$element_selectors = m), t === Wn) {
                const _ = e.type || "clipboard";
                if (_ !== "paste") {
                    var u, c;
                    const y = (u = Vo()) === null || u === void 0 || (u = u.getSelection()) === null || u === void 0 ? void 0 : u.toString(),
                        b = Ed(y);
                    if (!b) return !1;
                    d.$selected_content = b, d.$clipboard_text_length = (c = y ? .length) !== null && c !== void 0 ? c : 0
                }
                d.$copy_type = _
            }
            if (t === "$autocapture" && e.type === "change" && r.capture_value_css_selector_allowlist && !r.maskAllText && (Re(p = i, "input") ? !B(Kv, p.type) : Re(p, "textarea") || Re(p, "select") && !p.multiple) && (function(_, y) {
                    var b;
                    if (!Kt(_)) return !1;
                    const w = (b = y.css_selector_ignorelist) !== null && b !== void 0 ? b : tr,
                        P = new Set;
                    let E = _;
                    for (Re(_, "select") && (E = _.options[_.selectedIndex] || _); E;) {
                        const R = E,
                            T = cs(R);
                        if (P.size >= 1e3 || P.has(E) || B(T, "ph-sensitive") || B(T, "ph-no-capture") || w.some(L => _i(R, L))) return !1;
                        P.add(E);
                        const O = E.assignedSlot || E.parentNode;
                        E = Hs(O) ? O.host : O && et(O) ? O : null
                    }
                    return !0
                })(i, r) && !i.querySelector(".ph-no-capture, .ph-sensitive")) {
                const _ = r.capture_value_css_selector_allowlist;
                let y = !1;
                try {
                    y = ge(_) ? !!_(i) : M(_) && _.some(b => _i(i, b))
                } catch (b) {
                    ar.error("capture_value_css_selector_allowlist threw", b)
                }
                y && (d.$input_value = i.value)
            }
            return (l = this.Gl) === null || l === void 0 || l.capture(t, d), !0
        }
        var p
    }
    isBrowserSupported() {
        var e;
        return ge((e = di()) === null || e === void 0 ? void 0 : e.querySelectorAll)
    }
};
const gh = "featureFlags",
    _h = "logs",
    Bs = () => {
        var e;
        return !(x == null || (e = x.performance) === null || e === void 0) && e.now ? x.performance.now() : Date.now()
    },
    lr = [],
    Jo = [50, 75, 100, 150, 200, 300, 400, 500, 750, 1e3, 1500, 2e3, 3e3, 5e3, 1e4],
    ru = [5, 10, 25, ...Jo];
var Qv = class {
        constructor(e) {
            this._instance = e
        }
        initialize() {}
        get(e) {
            const t = this._instance.persistence;
            if (typeof e == "string") return t ? .get_property(e);
            const s = {};
            for (const i of e) {
                const r = t ? .get_property(i);
                k(r) || (s[i] = r)
            }
            return s
        }
        set(e, t) {
            var s;
            (s = this._instance.persistence) === null || s === void 0 || s.register(typeof e == "string" ? {
                [e]: t
            } : e)
        }
        remove(e) {
            var t;
            (t = this._instance.persistence) === null || t === void 0 || t.unregister(e)
        }
    },
    eg = class {
        constructor(e) {
            this.instance = e, this.R = F, this.kv = new Qv(e), this.onSession = t => nr(this.instance.onSessionId(s => {
                try {
                    t(s)
                } catch (i) {
                    this.R.error("Browser extension session listener failed", i)
                }
            })), this.onEvent = t => nr(this.instance._addCaptureHook((s, i) => {
                if (i) try {
                    t({
                        event: s,
                        properties: i.properties
                    })
                } catch (r) {
                    this.R.error("Browser extension event listener failed", r)
                }
            })), this.onRemoteConfig = t => {
                const s = r => {
                        try {
                            t(r)
                        } catch (n) {
                            this.R.error("Browser extension remote config listener failed", n)
                        }
                    },
                    i = this.instance.mr.on("extensionsRemoteConfig", s);
                return this.instance.gr && s(this.instance.gr), nr(i)
            }
        }
        get logger() {
            return this.R
        }
        get distinctId() {
            return this.instance.get_distinct_id()
        }
        get anonymousId() {
            var e;
            return (e = this.instance.get_property("$device_id")) !== null && e !== void 0 ? e : this.distinctId
        }
        get deviceId() {
            const e = this.instance.get_property(ra);
            return typeof e == "string" ? e : void 0
        }
        get library() {
            return {
                name: Ye.LIB_NAME,
                version: Ye.LIB_VERSION
            }
        }
        get initialPersonProperties() {
            var e, t;
            return (e = (t = this.instance.persistence) === null || t === void 0 ? void 0 : t.get_initial_props()) !== null && e !== void 0 ? e : {}
        }
        get groups() {
            return this.instance.getGroups()
        }
        get session() {
            try {
                var e, t, s, i, r;
                const n = (e = this.instance.sessionManager) === null || e === void 0 ? void 0 : e.checkAndGetSessionAndWindowId(!0);
                return {
                    sessionId: (t = n ? .sessionId) !== null && t !== void 0 ? t : "",
                    windowId: (s = n ? .windowId) !== null && s !== void 0 ? s : "",
                    sessionStartTimestamp: (i = n ? .sessionStartTimestamp) !== null && i !== void 0 ? i : 0,
                    lastActivityTimestamp: (r = n ? .lastActivityTimestamp) !== null && r !== void 0 ? r : 0
                }
            } catch {
                return {
                    sessionId: "",
                    windowId: "",
                    sessionStartTimestamp: 0,
                    lastActivityTimestamp: 0
                }
            }
        }
        get isOptedOut() {
            return this.instance.has_opted_out_capturing()
        }
        get canCapture() {
            return ge(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get isRateLimited() {
            var e;
            return !!(!((e = this.instance.rateLimiter) === null || e === void 0) && e.isClientRateLimited)
        }
        get projectToken() {
            return this.instance.config.token
        }
        getExtension(e) {
            let t;
            switch (e) {
                case gh:
                case "featureFlagsCommon":
                    t = this.instance.featureFlags;
                    break;
                case _h:
                    t = this.instance.logs;
                    break;
                case "surveys":
                    t = this.instance.surveys;
                    break;
                case vh:
                    t = this.instance.autocapture
            }
            return t
        }
        capture(e, t, s) {
            if (!s) return this.yr(this.instance.capture(e, t));
            const i = v({
                timestamp: s.timestamp,
                uuid: s.uuid,
                $set: s.set,
                $set_once: s.setOnce
            }, s.delivery === "unload" ? {
                transport: "sendBeacon",
                send_instantly: !0
            } : {});
            return this.yr(this.instance.capture(e, t, i))
        }
        yr(e) {
            var t;
            return !k(e) || !(!((t = this.instance.rateLimiter) === null || t === void 0) && t.lastEventRateLimited)
        }
        registerDynamicEventProperties(e) {
            return nr(this.instance.br(e))
        }
        sendRequest(e) {
            var t = this;
            return de(function*(s, i = {}) {
                var r;
                const n = (r = i.target) !== null && r !== void 0 ? r : "api",
                    o = i.query ? Jr(s, i.query) : s,
                    a = t.instance.requestRouter.endpointFor(n, o),
                    l = {
                        method: i.method,
                        url: a,
                        data: i.body,
                        headers: i.headers,
                        timeout: i.timeoutMs,
                        fireCallbackOnDrop: !0,
                        transport: i.transport,
                        compression: i.compression,
                        compressionFallback: i.target === "flags" && i.compression === "best-available" ? po.Base64 : void 0,
                        timestampMode: i.sentAt
                    };
                return n === "api" && s === "/i/v1/logs" && (l.batchKey = "logs"), i.transport === "sendBeacon" ? (t.instance._send_request(l), {
                    statusCode: 202
                }) : new Promise(u => {
                    var c;
                    if (l.callback = u, n === "flags" && ((c = t.instance.config.metrics) === null || c === void 0 ? void 0 : c.flags)) {
                        let p, d;
                        l.onDispatch = () => {
                            p = Bs()
                        }, l.onSend = h => {
                            d = (g => {
                                try {
                                    return (m => {
                                        var _;
                                        const y = x ? .PerformanceObserver,
                                            b = (_ = mt(m)) === null || _ === void 0 ? void 0 : _.href;
                                        if (!y || !b) return;
                                        const w = Bs(),
                                            P = {
                                                name: b,
                                                before: 1 / 0,
                                                inFlight: !0
                                            };
                                        let E, R, T, O = 1 / 0,
                                            L = !1;
                                        const D = () => {
                                            L || (L = !0, clearTimeout(T), j.disconnect(), lr.splice(lr.indexOf(P), 1))
                                        };
                                        let U = !1;
                                        const z = Z => {
                                                for (const I of Z) {
                                                    const J = I.startTime;
                                                    I.name !== b || (U ? w >= J : w > J) || J >= P.before || E && J >= E.startTime || (E = I)
                                                }
                                                if (E && R && O >= E.startTime) {
                                                    const I = R;
                                                    D(), I(E)
                                                }
                                            },
                                            j = new y(Z => z(Z.getEntriesByName(b, "resource")));
                                        j.observe({
                                            entryTypes: ["resource"]
                                        });
                                        for (const Z of lr) Z.name === b && (Z.before = Math.min(Z.before, w), U = U || Z.inFlight);
                                        return lr.push(P), {
                                            take(Z, I) {
                                                L || (O = Z, P.inFlight = !1, R = I, T = setTimeout(D, 5e3), ge(j.takeRecords) && z(j.takeRecords()))
                                            },
                                            stop: D
                                        }
                                    })(g)
                                } catch {
                                    return
                                }
                            })(h)
                        }, l.callback = h => {
                            if (u(h), k(p)) return;
                            const g = p,
                                m = Bs();
                            try {
                                const _ = ((y, b) => {
                                    var w, P;
                                    const E = b.statusCode || void 0,
                                        R = {
                                            "server.address": ((w = (P = mt(y)) === null || P === void 0 ? void 0 : P.hostname) !== null && w !== void 0 ? w : y).replace(/^\[(.*)\]$/, "$1")
                                        };
                                    E && (R["http.response.status_code"] = E);
                                    const T = ((L, D) => L ? 400 > L ? void 0 : String(L) : D ? .name === "AbortError" ? "timeout" : "_OTHER")(E, b.error);
                                    T && (R["error.type"] = T);
                                    const O = _a();
                                    return O && (R["client.timezone"] = O), R
                                })(a, h);
                                if (t.wr("posthog.flags.request.duration", m - g, Jo, _), h.statusCode && d) return void d.take(m, y => t.kr(y, g, m, _))
                            } catch (_) {
                                F.error("Failed to record the /flags request timing", _)
                            }
                            d ? .stop()
                        }
                    }
                    t.instance._send_request(l)
                })
            }).apply(this, arguments)
        }
        kr(e, t, s, i) {
            if (e.responseEnd >= e.startTime) try {
                const r = Math.min(e.responseEnd, s);
                this.wr("posthog.flags.request.pre_send_duration", e.startTime - t, ru, i), this.wr("posthog.flags.request.network_duration", r - e.startTime, Jo, i), this.wr("posthog.flags.request.main_thread_duration", s - r, ru, i)
            } catch (r) {
                F.error("Failed to record the /flags request timing split", r)
            }
        }
        wr(e, t, s, i) {
            var r;
            (r = this.instance.metrics) === null || r === void 0 || r.histogram(e, t, {
                unit: "ms",
                attributes: v({}, i),
                bounds: s
            })
        }
    };
const Fi = {};
let Jn = 0;
const Ri = () => {},
    nu = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
    Ps = "Surveys module not available",
    ou = "sanitize_properties is deprecated. Use before_send instead",
    mh = "Invalid value for property_denylist config: ",
    tg = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
    sg = ["$feature_flag_called", "$$heatmap", "$snapshot"],
    au = e => e.charAt(0) === "$" && !B(sg, e),
    ig = /^[A-Za-z0-9_-]{1,400}$/,
    lu = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
    uu = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
    rg = ["token", "distinct_id", dd],
    yi = "posthog",
    ng = [...su].sort()[su.length - 1],
    og = e => {
        const t = {};
        return e && e !== "unset" && ("2025-11-30" > e || (t.strictMinimumDuration = !0), "2026-05-30" > e || (t.canvasCapture = {
            resolutionScale: .6
        }), "2026-06-25" > e || (t.streamNetworkBody = !0), "2026-08-30" > e || (t.captureJsonLd = !0)), t
    },
    Kn = e => {
        var t;
        return v({
            api_host: "https://us.i.posthog.com",
            flags_api_host: null,
            ui_host: null,
            asset_host: null,
            token: "",
            autocapture: !0,
            cross_subdomain_cookie: Xf(C ? .location),
            persistence: "localStorage+cookie",
            persistence_name: "",
            cookie_persisted_properties: [],
            loaded: Ri,
            save_campaign_params: !0,
            custom_campaign_params: [],
            custom_blocked_useragents: [],
            save_referrer: !0,
            capture_pageleave: "if_capture_pageview",
            defaults: e ? ? "unset",
            __preview_deferred_init_extensions: !1,
            __preview_replay_sync_fetch: !0,
            __preview_external_dependency_versioned_paths: !1,
            __preview_cookie_wins_on_conflict: !1,
            debug: ce && G(ce ? .search) && ce.search.indexOf("__posthog_debug=true") !== -1 || !1,
            cookie_expiration: 365,
            upgrade: !1,
            disable_session_recording: !1,
            disable_persistence: !1,
            disable_web_experiments: !0,
            disable_surveys: !1,
            disable_surveys_automatic_display: !1,
            disable_conversations: !1,
            disable_product_tours: !1,
            disableDeviceModel: !1,
            reuseAnonymousId: !1,
            disable_external_dependency_loading: !1,
            strict_script_versioning: "fallback",
            enable_recording_console_log: void 0,
            secure_cookie: (x == null || (t = x.location) === null || t === void 0 ? void 0 : t.protocol) === "https:",
            ip: !1,
            opt_out_capturing_by_default: !1,
            opt_out_persistence_by_default: !1,
            opt_out_useragent_filter: !1,
            opt_out_capturing_persistence_type: "localStorage",
            consent_persistence_name: null,
            opt_out_capturing_cookie_prefix: null,
            opt_in_site_apps: !1,
            property_denylist: [],
            respect_dnt: !1,
            sanitize_properties: null,
            request_headers: {},
            request_batching: !0,
            properties_string_max_length: 65535,
            mask_all_element_attributes: !1,
            mask_all_text: !1,
            mask_personal_data_properties: !1,
            custom_personal_data_properties: [],
            advanced_disable_flags: !1,
            advanced_disable_decide: !1,
            advanced_disable_feature_flags: !1,
            advanced_disable_feature_flags_on_first_load: !1,
            advanced_only_evaluate_survey_feature_flags: !1,
            advanced_feature_flags_dedup_per_session: !1,
            advanced_enable_surveys: !1,
            advanced_disable_toolbar_metrics: !1,
            feature_flag_request_timeout_ms: 3e3,
            feature_flag_request_max_retries: 1,
            surveys_request_timeout_ms: 1e4,
            on_request_error(s) {
                F.error("Bad HTTP status: " + s.statusCode + " " + s.text)
            },
            get_device_id: s => s,
            capture_performance: void 0,
            name: "posthog",
            bootstrap: {},
            disable_compression: !1,
            session_idle_timeout_seconds: 1800,
            person_profiles: yd,
            before_send: void 0,
            get_current_url: void 0,
            request_queue_config: {
                flush_interval_ms: 3e3
            },
            error_tracking: {},
            _onCapture: Ri
        }, (s => ({
            rageclick: s && s >= "2026-05-30" ? {
                content_ignorelist: va,
                ignore_text_selection: !0
            } : !s || "2025-11-30" > s || {
                content_ignorelist: !0
            },
            capture_pageview: !s || "2025-05-24" > s || "history_change",
            session_recording: og(s),
            external_scripts_inject_target: s && s >= "2026-01-30" ? "head" : "body",
            internal_or_test_user_hostname: s && s >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
            persistence_save_debounce_ms: s && s >= "2026-05-30" ? 250 : 0,
            split_storage: !(!s || "2026-05-30" > s),
            detect_google_search_app: !(!s || "2026-05-30" > s),
            disable_capture_url_hashes: !(!s || "2026-06-25" > s),
            cookieWinsOnConflict: !(!s || s === "unset" || "2026-08-29" > s)
        }))(e))
    },
    ag = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
    ],
    cu = e => {
        const t = {};
        for (const [r, n] of ag) k(e[r]) || (t[n] = e[r]);
        const s = fe({}, t, e),
            i = e.__preview_external_dependency_versioned_paths;
        return k(i) || (k(e.strict_script_versioning) && (s.strict_script_versioning = !!i), G(i) && k(e.asset_host) && (s.asset_host = i)), M(e.property_blacklist) && (k(e.property_denylist) ? s.property_denylist = e.property_blacklist : M(e.property_denylist) ? s.property_denylist = [...e.property_blacklist, ...e.property_denylist] : F.error(mh + e.property_denylist)), s
    };
var lg = class {
        constructor() {
            this.__forceAllowLocalhost = !1
        }
        get Rh() {
            return this.__forceAllowLocalhost
        }
        set Rh(e) {
            F.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e
        }
    },
    Ci = class Mt {
        Ph(t) {
            if (!t) return;
            const s = this.Oh.indexOf(t);
            s !== -1 && this.Oh.splice(s, 1)
        }
        Fh(t, s) {
            var i;
            return this.Ph(t), this.Oh.push(s), (i = s.initialize) === null || i === void 0 || i.call(s), s
        }
        Lh() {
            return this.config.cookieless_mode === "always" || this.config.cookieless_mode === "on_reject" && this.consent.isRejected()
        }
        Dh() {
            if (this.Nh || !this.jh || !("capture_pageview" in this.jh) || v(v({}, Mt.__defaultExtensionClasses), this.config.__extensionClasses).historyAutocapture) return;
            const t = this.config.capture_pageview;
            (t === "history_change" || V(t) && (t.path || t.search || t.hash && !this.config.disable_capture_url_hashes)) && (this.Nh = !0, F.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."))
        }
        qh() {
            if (this.Bh || this.config.reuseAnonymousId || this.config.segment || this.Lh()) return;
            const t = this.config.persistence === "memory" || this.config.persistence === "sessionStorage";
            if (!t && !this.config.disable_persistence || this.zh) return;
            let s, i, r;
            t ? (s = `persistence is set to '${this.config.persistence}'`, i = this.config.persistence === "memory" ? "on every page load" : "for every new browser tab or window", r = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (s = "persistence is disabled (disable_persistence is true)", i = "on every page load", r = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this.Bh = !0, console.warn("[PostHog.js]", `${s} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${i}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${r}`)
        }
        Hh() {
            const t = this.persistence;
            if (!t || this.Uh) return;
            if (this.Lh()) return void(this.config.cookieless_mode === "on_reject" && this.get_distinct_id() !== "$posthog_cookieless" && (this.Wh(), this.Gh()));
            if (this.get_distinct_id() !== "$posthog_cookieless") return;
            this.Vh() || t.load(!0);
            const s = this.get_distinct_id();
            if (!s || s === "$posthog_cookieless") {
                const i = this.config.get_device_id(_t());
                this.register({
                    distinct_id: i,
                    $device_id: i
                }), t.set_property(Ue, Lt)
            }
            this.Wh()
        }
        get decideEndpointWasHit() {
            var t, s;
            return (t = (s = this.featureFlags) === null || s === void 0 ? void 0 : s.hasLoadedFlags) !== null && t !== void 0 && t
        }
        get flagsEndpointWasHit() {
            var t, s;
            return (t = (s = this.featureFlags) === null || s === void 0 ? void 0 : s.hasLoadedFlags) !== null && t !== void 0 && t
        }
        constructor() {
            var t;
            this.Qh = !1, this.Jh = !1, this.Zh = !1, this.webPerformance = new lg, this.Kh = !1, this.version = Ye.LIB_VERSION, this.__loadExternalDependency = sd, this.Yh = new Set, this.Xh = "", this.mr = new Nr, this.Oh = [], this.ed = [], this.nd = !1, this.zh = !1, this.Bh = !1, this.Nh = !1, this.Uh = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Kn(), this.SentryIntegration = vv, this.sentryIntegration = i => (function(r, n) {
                const o = Cd(r, n);
                return {
                    name: Rd,
                    processEvent: a => o(a)
                }
            })(this, i), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this.sd = !1, this.rd = null, this.od = null, this.ld = null, this.scrollManager = new Bv(this), this.pageViewManager = new zl(this), this.rateLimiter = new Ev(this), this.requestRouter = new Uv(this), this.consent = new iv(this), this.externalIntegrations = new Jv(this);
            const s = (t = Mt.__defaultExtensionClasses) !== null && t !== void 0 ? t : {};
            this.featureFlags = s.featureFlags && new s.featureFlags(this), this.toolbar = s.toolbar && new s.toolbar(this), this.surveys = s.surveys && new s.surveys(this), this.conversations = s.conversations && new s.conversations(this), this.logs = s.logs && new s.logs(this), this.metrics = s.metrics && new s.metrics(this), this.experiments = s.experiments && new s.experiments(this), this.exceptions = s.exceptions && new s.exceptions(this), this.people = {
                set: (i, r, n) => {
                    const o = G(i) ? {
                        [i]: r
                    } : i;
                    this.setPersonProperties(o), n ? .({})
                },
                set_once: (i, r, n) => {
                    const o = G(i) ? {
                        [i]: r
                    } : i;
                    this.setPersonProperties(void 0, o), n ? .({})
                }
            }, this.on("eventCaptured", i => F.info(`send "${i?.event}"`, i))
        }
        init(t, s, i) {
            if (i && i !== yi) {
                var r;
                const n = (r = Fi[i]) !== null && r !== void 0 ? r : new Mt;
                return n._init(t, s, i), Fi[i] = n, Fi[yi][i] = n, n
            }
            return this._init(t, s, i)
        }
        _init(t, s = {}, i) {
            var r, n, o;
            const a = G(t) ? t.trim() : "";
            if (!a) return F.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
            var l;
            if (this.__loaded) return a !== ((l = this.config) === null || l === void 0 ? void 0 : l.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${a}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
            this.__loaded = !0, this.config = Kn(s.defaults), s.debug = this.ad(s.debug), this.jh = s, this.ud = [], s.person_profiles ? this.od = s.person_profiles : s.process_person && (this.od = s.process_person);
            const u = Kn(s.defaults),
                c = cu(s),
                p = fe({}, u, c, {
                    name: i,
                    token: a
                });
            V(u.rageclick) && V(c.rageclick) && (p.rageclick = fe({}, u.rageclick, c.rageclick)), V(u.session_recording) && V(c.session_recording) && (p.session_recording = fe({}, u.session_recording, c.session_recording)), this.set_config(p), this.config.on_xhr_error && F.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = s.disable_compression ? void 0 : rt.GZipJS;
            const d = this.Vh(),
                h = !this.Lh();
            if (this.persistence = new Bn(this.config, d, !0, h), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new Bn(v(v({}, this.config), {}, {
                    persistence: "sessionStorage"
                }), d, !1, h), this.Xh = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !d && ae.Ot()) {
                const b = ae.Pt(this.Xh);
                M(b) && b.forEach(w => {
                    G(w) && this.Yh.add(w)
                })
            } else ae.Dt(this.Xh);
            const g = v({}, this.persistence.props),
                m = v({}, this.sessionPersistence.props);
            this.register({
                $initialization_time: new Date().toISOString()
            }), this.hd = new Mv((b, w) => this.dd(b, w), this.config.request_queue_config), this.vd = new Dv(this), this.__request_queue = [];
            const _ = this.Lh();
            _ || (this.sessionManager = new tu(this), this.sessionPropsManager = new Ql(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((b, w, P) => {
                (P ? .activityTimeout || P ? .sessionPastMaximumLength || P ? .crossTabAdoption) && this.fd()
            })), this.pd(), this.config.__preview_deferred_init_extensions ? (F.info("Deferring extension initialization to improve startup performance"), this.gd = setTimeout(() => {
                this.gd = void 0, this.md(_)
            }, 0)) : (F.info("Initializing extensions synchronously"), this.md(_)), Ye.DEBUG = Ye.DEBUG || this.config.debug, Ye.DEBUG && F.info("Starting in debug mode", {
                this: this,
                config: s,
                thisC: v({}, this.config),
                p: g,
                s: m
            }), this.config.identity_distinct_id && !(!((r = s.bootstrap) === null || r === void 0) && r.distinctID) && (s.bootstrap = v(v({}, s.bootstrap), {}, {
                distinctID: this.config.identity_distinct_id,
                isIdentifiedID: !0
            }));
            const y = (n = s.bootstrap) === null || n === void 0 ? void 0 : n.distinctID;
            if (this.zh = !!y && !wi(y), (o = s.bootstrap) === null || o === void 0 ? void 0 : o.distinctID) {
                const b = s.bootstrap.distinctID,
                    w = this.get_distinct_id(),
                    P = this.persistence.get_property(Ue);
                if (s.bootstrap.isIdentifiedID && w != null && w !== b && P === "anonymous") this.identify(b);
                else if (s.bootstrap.isIdentifiedID && w != null && w !== b && P === "identified") F.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
                else {
                    const E = this.config.get_device_id(_t()),
                        R = s.bootstrap.isIdentifiedID ? E : b;
                    this.persistence.set_property(Ue, s.bootstrap.isIdentifiedID ? mr : Lt), this.register({
                        distinct_id: b,
                        $device_id: R
                    })
                }
            }
            if (_) this.register_once({
                distinct_id: Rn,
                $device_id: null
            }, "");
            else if (!this.get_distinct_id()) {
                const b = this.config.get_device_id(_t());
                this.register_once({
                    distinct_id: b,
                    $device_id: b
                }, ""), this.persistence.set_property(Ue, Lt)
            }
            return se(x, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
                passive: !1
            }), se(x, "pageshow", b => {
                if (this.Jh = !1, !this.Zh) {
                    var w;
                    if (b.persisted && this.persistence) {
                        const P = this.persistence.get_property(ut),
                            E = this.persistence.get_property(Ue);
                        this.persistence.load(), this.yd() || P === this.persistence.get_property("distinct_id") && E === this.persistence.get_property("$user_state") || this.bd()
                    }(w = this.vd) === null || w === void 0 || w.resume()
                }
            }), s.segment ? Hl(this, () => this._d()) : this._d(), ge(this.config._onCapture) && this.config._onCapture !== Ri && (F.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", b => this.config._onCapture(b.event, b))), this.config.ip && F.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || (function() {
                return uh.apply(this, arguments)
            })().then(b => {
                b && this.register({
                    [Fn]: b
                })
            }).catch(Ri), this
        }
        wd(t) {
            const s = t;
            return G(s.name) && ge(s.setup)
        }
        kd(t, s) {
            var i = this;
            this.wd(t) ? s.push(de(function*() {
                try {
                    yield t.setup(i.Sd())
                } catch (n) {
                    F.error(`Failed to set up extension "${t.name}"`, n);
                    try {
                        var r;
                        yield(r = t.dispose) === null || r === void 0 ? void 0 : r.call(t)
                    } catch (o) {
                        F.error(`Failed to dispose extension "${t.name}"`, o)
                    }
                }
            })) : this.Oh.push(t)
        }
        pd() {
            var t, s, i, r = this;
            const n = (t = (s = this.config.__extensionClasses) === null || s === void 0 ? void 0 : s.featureFlags) !== null && t !== void 0 ? t : (i = Mt.__defaultExtensionClasses) === null || i === void 0 ? void 0 : i.featureFlags;
            var o, a, l;
            if (n)
                if (this.featureFlags && this.featureFlags instanceof n || ((o = this.xd) === null || o === void 0 || o.call(this), this.xd = void 0, this.featureFlags = new n(this)), ge(this.featureFlags.onReloading) && ge(this.featureFlags.setup)) {
                    if (!this.xd) {
                        this.xd = this.featureFlags.onReloading(() => {
                            this.mr.emit("featureFlagsReloading", !0)
                        });
                        const u = this.featureFlags;
                        de(function*() {
                            try {
                                yield u.setup(r.Sd())
                            } catch (c) {
                                F.error("Failed to set up feature flags", c);
                                const p = r.xd;
                                r.xd = void 0;
                                try {
                                    p ? .()
                                } catch (d) {
                                    F.error("Failed to unsubscribe feature flag reloading", d)
                                }
                                try {
                                    yield u.dispose()
                                } catch (d) {
                                    F.error("Failed to dispose feature flags", d)
                                }
                            }
                        })()
                    }
                } else(a = (l = this.featureFlags).initialize) === null || a === void 0 || a.call(l)
        }
        md(t) {
            const s = performance.now(),
                i = v(v({}, Mt.__defaultExtensionClasses), this.config.__extensionClasses),
                r = [];
            var n, o, a, l, u, c, p, d;
            i.exceptions && this.Oh.push(this.exceptions = (n = this.exceptions) !== null && n !== void 0 ? n : new i.exceptions(this)), i.historyAutocapture && this.Oh.push(this.historyAutocapture = new i.historyAutocapture(this)), this.Dh(), i.tracingHeaders && this.Oh.push(this.tracingHeaders = new i.tracingHeaders(this)), i.siteApps && this.Oh.push(this.siteApps = new i.siteApps(this)), i.sessionRecording && !t && this.Oh.push(this.sessionRecording = new i.sessionRecording(this)), i.autocapture && this.kd(this.autocapture = new i.autocapture(this), r), i.surveys && this.kd(this.surveys = (o = this.surveys) !== null && o !== void 0 ? o : new i.surveys(this), r), i.logs && this.kd(this.logs = (a = this.logs) !== null && a !== void 0 ? a : new i.logs(this), r), i.metrics && this.Oh.push(this.metrics = (l = this.metrics) !== null && l !== void 0 ? l : new i.metrics(this)), i.conversations && this.Oh.push(this.conversations = (u = this.conversations) !== null && u !== void 0 ? u : new i.conversations(this)), i.productTours && this.Oh.push(this.productTours = new i.productTours(this)), i.heatmaps && this.Oh.push(this.heatmaps = new i.heatmaps(this)), i.webVitalsAutocapture && this.Oh.push(this.webVitalsAutocapture = new i.webVitalsAutocapture(this)), i.exceptionObserver && this.Oh.push(this.exceptionObserver = new i.exceptionObserver(this)), i.deadClicksAutocapture && this.Oh.push(this.deadClicksAutocapture = new i.deadClicksAutocapture(this, fv)), i.toolbar && this.Oh.push(this.toolbar = (c = this.toolbar) !== null && c !== void 0 ? c : new i.toolbar(this)), i.experiments && this.Oh.push(this.experiments = (p = this.experiments) !== null && p !== void 0 ? p : new i.experiments(this)), i.webMCP && this.Oh.push(this.webMCP = (d = this.webMCP) !== null && d !== void 0 ? d : new i.webMCP(this));
            const h = this.Oh.length > 0 || r.length > 0;
            this.config.disable_scroll_properties || r.unshift(() => {
                this.scrollManager.startMeasuringScrollPosition()
            }), this.Oh.forEach(g => {
                g.initialize && r.push(() => {
                    var m;
                    (m = g.initialize) === null || m === void 0 || m.call(g)
                })
            }), r.push(() => {
                if (this.$d) {
                    const g = this.$d;
                    this.$d = void 0, this.Oh.forEach(m => {
                        var _;
                        return (_ = m.onRemoteConfig) === null || _ === void 0 ? void 0 : _.call(m, g)
                    })
                }
            }), this.Cd(r, s, h)
        }
        Cd(t, s, i) {
            for (var r, n; t.length > 0;) {
                if (this.config.__preview_deferred_init_extensions && performance.now() - s >= 30 && t.length > 0) return void(this.gd = setTimeout(() => {
                    this.gd = void 0, this.Cd(t, s, i)
                }, 0));
                const a = t.shift();
                if (a) try {
                    a()
                } catch (l) {
                    F.error("Error initializing extension:", l)
                }
            }
            const o = Math.round(performance.now() - s);
            i && o > 0 ? this.register_for_session({
                [Lo]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
                [Do]: o
            }) : k((r = this.sessionPersistence) === null || r === void 0 ? void 0 : r.props.$sdk_debug_extensions_init_method) && k((n = this.sessionPersistence) === null || n === void 0 ? void 0 : n.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(Lo), this.unregister_for_session(Do)), this.config.__preview_deferred_init_extensions && F.info(`PostHog extensions initialized (${o}ms)`)
        }
        xc(t) {
            if (!C || !C.body) return F.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
                this.xc(t)
            }, 500);
            if (this.config.__preview_deferred_init_extensions && (this.$d = t), this.gr = t, this.compression = void 0, t.ok) {
                var s;
                const i = t.config;
                i.supportedCompression && !this.config.disable_compression && (this.compression = B(i.supportedCompression, rt.GZipJS) ? rt.GZipJS : B(i.supportedCompression, rt.Base64) ? rt.Base64 : void 0), !((s = i.analytics) === null || s === void 0) && s.endpoint && (this.analyticsDefaultEndpoint = i.analytics.endpoint)
            }
            this.set_config({
                person_profiles: this.od ? this.od : yd
            }), this.mr.emit("extensionsRemoteConfig", t), this.Oh.forEach(i => {
                var r;
                return (r = i.onRemoteConfig) === null || r === void 0 ? void 0 : r.call(i, t)
            })
        }
        _d() {
            try {
                this.config.loaded(this)
            } catch (t) {
                F.critical("`loaded` function failed", t)
            }
            if (this.Td(), this.config.internal_or_test_user_hostname && ce ? .hostname) {
                const t = ce.hostname,
                    s = this.config.internal_or_test_user_hostname;
                (typeof s == "string" ? t === s : s.test(t)) && this.setInternalOrTestUser()
            }
            this.config.capture_pageview && setTimeout(() => {
                (this.consent.isOptedIn() || this.Lh()) && this.Md()
            }, 1), this.Id = new qd(this), this.Id.load()
        }
        Td() {
            var t;
            this.is_capturing() && this.config.request_batching && ((t = this.hd) === null || t === void 0 || t.enable())
        }
        _dom_loaded() {
            this.is_capturing() && ls(this.__request_queue, t => this.dd(t)), this.__request_queue = [], this.Td()
        }
        _handle_unload() {
            var t, s, i, r, n, o;
            this.Jh = !0, (t = this.surveys) === null || t === void 0 || (s = t.handlePageUnload) === null || s === void 0 || s.call(t), (i = this.metrics) === null || i === void 0 || i.flush("sendBeacon"), this.config.request_batching ? (this.Ed() && this.capture(xl), (r = this.logs) === null || r === void 0 || r.flushLogs("sendBeacon"), (n = this.hd) === null || n === void 0 || n.unload(), (o = this.vd) === null || o === void 0 || o.unload()) : this.Ed() && this.capture(xl, null, {
                transport: "sendBeacon"
            })
        }
        _send_request(t) {
            ah(this, t)
        }
        dd(t, s) {
            this.vd ? this.vd.retriableRequest(t, s) : this._send_request(s ? v(v({}, t), {}, {
                transport: s
            }) : t)
        }
        _execute_array(t) {
            Jn++;
            try {
                let s;
                const i = [],
                    r = [],
                    n = [];
                ls(t, a => {
                    if (a)
                        if (s = a[0], M(s)) n.push(a);
                        else if (ge(a)) try {
                        a.call(this)
                    } catch (l) {
                        F.error("Error executing queued PostHog call", a, l)
                    } else M(a) && s === "alias" ? i.push(a) : M(a) && s.indexOf("capture") !== -1 && ge(this[s]) ? n.push(a) : r.push(a)
                });
                const o = function(a, l) {
                    ls(a, function(u) {
                        try {
                            if (M(u[0])) {
                                let c = l;
                                ne(u, function(p) {
                                    c = c[p[0]].apply(c, p.slice(1))
                                })
                            } else l[u[0]].apply(l, u.slice(1))
                        } catch (c) {
                            F.error("Error executing queued PostHog call", u, c)
                        }
                    })
                };
                o(i, this), o(r, this), o(n, this)
            } finally {
                Jn--
            }
        }
        push(t) {
            if (Jn > 0 && M(t) && G(t[0])) {
                const s = Mt.prototype[t[0]];
                return void(ge(s) && s.apply(this, t.slice(1)))
            }
            this._execute_array([t])
        }
        get Ad() {
            return {
                property: bl,
                persistenceKey: Ls,
                cookieName: "_fbc",
                pattern: lu,
                register: (t, s) => {
                    var i;
                    return (i = this.persistence) === null || i === void 0 ? void 0 : i.register({
                        [Ls]: {
                            value: t,
                            delivered: s
                        }
                    })
                },
                unregister: () => {
                    var t;
                    return (t = this.persistence) === null || t === void 0 ? void 0 : t.unregister(Ls)
                }
            }
        }
        get Rd() {
            return {
                property: wl,
                persistenceKey: Ei,
                cookieName: "_fbp",
                pattern: uu,
                register: (t, s) => {
                    var i;
                    return (i = this.persistence) === null || i === void 0 ? void 0 : i.register({
                        [Ei]: {
                            value: t,
                            delivered: s
                        }
                    })
                },
                unregister: () => {
                    var t;
                    return (t = this.persistence) === null || t === void 0 ? void 0 : t.unregister(Ei)
                }
            }
        }
        Pd(t) {
            var s;
            const i = (s = this.persistence) === null || s === void 0 ? void 0 : s.get_property(t.persistenceKey);
            return G(i) && t.pattern.test(i) ? {
                value: i,
                delivered: !1
            } : V(i) && G(i.value) && t.pattern.test(i.value) ? {
                value: i.value,
                delivered: i.delivered === !0
            } : void 0
        }
        Od(t, s, i) {
            return s === i ? .value ? {
                value: s,
                pending: !i.delivered
            } : (t.register(s, !1), {
                value: s,
                pending: !0
            })
        }
        Fd(t) {
            if (!this.config.save_campaign_params || this.Lh()) return;
            const s = Pi(t.cookieName);
            return G(s) && t.pattern.test(s) ? s : void 0
        }
        Ld(t, s, i, r) {
            if (!this.persistence) return;
            const n = this.Ad,
                o = this.Pd(n);
            if (r) return void n.unregister();
            if (i) return G(s) && lu.test(s) ? this.Od(n, s, o) : void n.unregister();
            const a = G(t) && ig.test(t) ? t : void 0,
                l = this.Fd(n);
            return l && ((u, c, p) => {
                const d = u.split(".");
                if (c) return d[3] === c;
                if (!p) return !0;
                const h = p.value.split(".");
                return d[3] === h[3] || Number(d[2]) > Number(h[2])
            })(l, a, o) ? this.Od(n, l, o) : a ? o ? .value.split(".")[3] === a ? {
                value: o.value,
                pending: !o.delivered
            } : this.Od(n, `fb.1.${Date.now()}.${a}`, o) : o ? {
                value: o.value,
                pending: !o.delivered
            } : void 0
        }
        Dd(t, s, i) {
            if (!this.persistence) return;
            const r = this.Rd,
                n = this.Pd(r);
            if (i) return void r.unregister();
            if (s) return G(t) && uu.test(t) ? this.Od(r, t, n) : void r.unregister();
            const o = this.Fd(r);
            return o ? this.Od(r, o, n) : n ? {
                value: n.value,
                pending: !n.delivered
            } : void 0
        }
        Nd(t) {
            if (!this.persistence) return;
            const s = ({
                    channel: r,
                    value: n
                }) => {
                    const o = this.Pd(r);
                    return o ? .value === n && !o.delivered
                },
                i = t.filter(s);
            i.length && (this.persistence.refreshMetaIdentifiers(), i.filter(s).forEach(({
                channel: r,
                value: n
            }) => r.register(n, !0)))
        }
        capture(t, s, i) {
            var r, n, o;
            if (!(this.__loaded && this.persistence && this.sessionPersistence && this.hd)) return void F.uninitializedWarning("posthog.capture");
            if (!this.is_capturing()) return void F.info(`Event "${t}" was not captured because capturing is disabled (opted out or consent pending).`);
            if (k(t) || !G(t)) return void F.error("No event name provided to posthog.capture");
            if (this.Hh(), t === "$snapshot" && this.Lh()) return;
            const a = !this.config.opt_out_useragent_filter && this._is_bot();
            if (a && !this.config.__preview_capture_bot_pageviews) return this.Qh || (this.Qh = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void F.info(`Event "${t}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
            const l = i ? .skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
            if (l ? .isRateLimited) return void F.critical("This capture call is ignored due to client rate limiting.");
            let u;
            s ? .$current_url && !G(s ? .$current_url) && (F.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), s == null || delete s.$current_url), t !== "$exception" || i ? .jd || F.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (u = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
            const c = new Date,
                p = i ? .timestamp || c,
                d = Xa(i ? .uuid, _t);
            let h = {
                uuid: d,
                event: t,
                properties: this.calculateEventProperties(t, s || {}, p, d)
            };
            t === "$pageview" && this.config.__preview_capture_bot_pageviews && a && (h.event = "$bot_pageview", h.properties.$browser_type = "bot"), l && (h.properties.$lib_rate_limit_remaining_tokens = l.remainingTokens);
            const g = t === "$feature_flag_called" && h.properties.$feature_flag_has_experiment === !1 && this.get_property("$minimal_flag_called_events") === !0;
            i ? .$set && !g && (h.$set = i ? .$set);
            const m = V(s ? .$set) ? s.$set : void 0,
                _ = M(s ? .$unset) ? s.$unset : [],
                y = i ? .$unset || [],
                b = I => {
                    var J;
                    const Q = !!i ? .$set && I in i.$set;
                    return {
                        hasProvided: Q || !!m && I in m,
                        provided: Q ? i == null || (J = i.$set) === null || J === void 0 ? void 0 : J[I] : m ? .[I],
                        unset: _.indexOf(I) !== -1 || y.indexOf(I) !== -1
                    }
                };
            this.persistence.refreshMetaIdentifiersBeforeCapture();
            const w = b(bl),
                P = b(wl),
                E = [{
                    channel: this.Ad,
                    hasProvided: w.hasProvided,
                    update: this.Ld(u ? .fbclid, w.provided, w.hasProvided, w.unset)
                }, {
                    channel: this.Rd,
                    hasProvided: P.hasProvided,
                    update: this.Dd(P.provided, P.hasProvided, P.unset)
                }];
            for (const {
                    channel: I,
                    hasProvided: J,
                    update: Q
                } of E) Q && h.properties.$process_person_profile === !0 && Q.pending && !J && !g && (h.$set = v({
                [I.property]: Q.value
            }, h.$set));
            const R = i ? .$unset;
            R && (h.$unset = R);
            const T = g ? void 0 : this.qd(i ? .$set_once, t !== kl, t === bd);
            if (T && (h.$set_once = T), i ? ._noTruncate || (O = this.config.properties_string_max_length, h = (function(I, J) {
                    const Q = new Set;
                    return (function ee(K, be) {
                        if (K !== Object(K)) return J ? J(K) : K;
                        if (Q.has(K)) return;
                        let Y;
                        if (Q.add(K), M(K)) Y = [], ls(K, Oe => {
                            Y.push(ee(Oe))
                        });
                        else {
                            const Oe = {};
                            ne(Js(K) ? wd(K) : K, (pe, te) => {
                                Q.has(pe) || (Oe[te] = ee(pe))
                            }), Y = Oe
                        }
                        return Y
                    })(I)
                })(h, I => G(I) ? I.slice(0, O) : I)), h.timestamp = p, k(i ? .timestamp) || (h.properties.$event_time_override_provided = !0, h.properties.$event_time_override_system_time = c), g && (h.properties = ((I, J = []) => {
                    const Q = {},
                        ee = K => {
                            I[K] !== void 0 && (Q[K] = I[K])
                        };
                    return Np.forEach(ee), J.forEach(ee), Q
                })(h.properties, rg)), t === it.DISMISSED || t === it.SENT) {
                const I = s ? .[jn.SURVEY_ID],
                    J = s ? .[jn.SURVEY_ITERATION];
                ph({
                    id: I,
                    current_iteration: J
                }), h.$set = v(v({}, h.$set), {}, {
                    [jv({
                        id: I,
                        current_iteration: J
                    }, t === it.SENT ? "responded" : "dismissed")]: !0
                })
            } else t === it.SHOWN && (h.$set = v(v({}, h.$set), {}, {
                [jn.SURVEY_LAST_SEEN_DATE]: new Date().toISOString()
            }));
            var O;
            if (t === Sv.SHOWN) {
                const I = s ? .[Wl.TOUR_TYPE];
                I && (h.$set = v(v({}, h.$set), {}, {
                    [`${Wl.TOUR_LAST_SEEN_DATE}/${I}`]: new Date().toISOString()
                }))
            }
            const L = v(v({}, h.properties.$set), h.$set);
            if (Ze(L) || this.setPersonPropertiesForFlags(L), !W(this.config.before_send)) {
                const I = this.Ds(h);
                if (!I) return;
                h = I, h.uuid = Xa(h.uuid, _t)
            }
            this.sessionRecording && !this.sessionRecording.isReplayOff && !this.nd && au(t) && (this.nd = !0, setTimeout(() => this.nd = !1, 3e4));
            const D = [];
            E.forEach(({
                channel: I,
                update: J
            }) => {
                var Q, ee, K;
                const be = (Q = (ee = h.$set) === null || ee === void 0 ? void 0 : ee[I.property]) !== null && Q !== void 0 ? Q : V((K = h.properties) === null || K === void 0 ? void 0 : K.$set) ? h.properties.$set[I.property] : void 0;
                J ? .pending && be === J.value && D.push({
                    channel: I,
                    value: J.value
                })
            }), this.mr.emit("eventCaptured", h);
            const U = (r = i ? ._url) !== null && r !== void 0 ? r : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
                z = i ? ._batchKey === "recordings" || /\/s\/(?:\?|$)/.test(U),
                j = v(v(v({
                    method: "POST",
                    url: U,
                    data: h,
                    compression: "best-available",
                    preferSyncCompression: i ? .send_instantly,
                    timestampMode: z ? "body" : "capture-body",
                    batchKey: i ? ._batchKey
                }, z && (!((n = h.properties) === null || n === void 0) && n.$session_id) ? {
                    batchGroup: h.properties.$session_id + (h.properties.$window_id ? `-${h.properties.$window_id}` : "")
                } : {}), i ? .transport ? {
                    transport: i.transport
                } : {}), D.length ? {
                    fireCallbackOnDrop: !0,
                    callback: I => {
                        I.statusCode >= 200 && 300 > I.statusCode && this.Nd(D)
                    }
                } : {});
            if (!this.config.request_batching || i && !i ? ._batchKey || i ? .send_instantly) {
                var Z;
                let I;
                !j.transport && !j.callback && Ze((Z = this.config.request_headers) !== null && Z !== void 0 ? Z : {}) && this.Jh && (I = "sendBeacon"), this.dd(j, I)
            } else this.hd.enqueue(j);
            return (o = this.featureFlags) === null || o === void 0 || o.sendFlagCallsPendingCapture(), h
        }
        _addCaptureHook(t) {
            return this.on("eventCaptured", s => t(s.event, s))
        }
        getExtension(t) {
            var s;
            return (s = this.Bd) === null || s === void 0 ? void 0 : s.getExtension(t)
        }
        Sd() {
            var t;
            return (t = this.Bd) !== null && t !== void 0 ? t : this.Bd = new eg(this)
        }
        br(t) {
            this.ed.push(t);
            let s = !0;
            return () => {
                if (!s) return;
                s = !1;
                const i = this.ed.indexOf(t);
                i !== -1 && this.ed.splice(i, 1)
            }
        }
        yd(t = !0) {
            var s;
            return !!(!((s = this.persistence) === null || s === void 0) && s.consumeCookieIdentityChange()) && (this.bd(t), !0)
        }
        bd(t = !0) {
            var s, i, r;
            this.ld = null, ((s = this.persistence) === null || s === void 0 ? void 0 : s.get_property("$user_state")) === "anonymous" && ((r = this.sessionPersistence) === null || r === void 0 || r.clear(), this.Yh.clear(), this.zd()), (i = this.featureFlags) === null || i === void 0 || i.reset(), t && this.reloadFeatureFlags()
        }
        calculateEventProperties(t, s, i, r, n) {
            if (i = i || new Date, !this.persistence || !this.sessionPersistence) return s;
            this.Hh(), this.persistence.syncCookieProperties(), this.yd();
            const o = n ? void 0 : this.persistence.remove_event_timer(t);
            let a = v({}, s);
            if (a.token = this.config.token, a.$config_defaults = this.config.defaults === "latest" ? ng : this.config.defaults, this.Lh() && (a[dd] = !0), t === "$snapshot") {
                const w = v(v({}, this.persistence.properties()), this.sessionPersistence.properties());
                return a.distinct_id = w.distinct_id, (!G(a.distinct_id) && !xe(a.distinct_id) || wi(a.distinct_id)) && F.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), a
            }
            const l = (function(w, P, E, R = !1) {
                var T, O, L, D;
                if (!Ve) return {};
                const U = w ? [...Gs, ...P || []] : [],
                    [z, j] = Tc(Ve),
                    [Z, I] = (function(Ae) {
                        for (let nt = 0; Ka.length > nt; nt++) {
                            const [Bt, We, ot] = Ka[nt], $t = Ae.match(Bt);
                            if ($t) {
                                const ps = ot && Ae.match(ot) || $t;
                                return [We, ps ? .[1] || ""]
                            }
                        }
                        return ["", ""]
                    })(Ve),
                    J = (function() {
                        const Ae = "u" > typeof navigator ? navigator : void 0;
                        return Ae ? .brave ? {
                            brave: !0
                        } : {}
                    })(),
                    Q = {};
                k(E) || (Q.detectGoogleSearchApp = E);
                const ee = {},
                    K = (T = navigator) === null || T === void 0 || (T = T.userAgentData) === null || T === void 0 ? void 0 : T.platform,
                    be = (O = navigator) === null || O === void 0 ? void 0 : O.maxTouchPoints,
                    Y = x == null || (L = x.screen) === null || L === void 0 ? void 0 : L.width,
                    Oe = x == null || (D = x.screen) === null || D === void 0 ? void 0 : D.height,
                    pe = x ? .devicePixelRatio;
                k(K) || (ee.userAgentDataPlatform = K), k(be) || (ee.maxTouchPoints = be), k(Y) || (ee.screenWidth = Y), k(Oe) || (ee.screenHeight = Oe), k(pe) || (ee.devicePixelRatio = pe);
                const te = fe(ha({
                    $os: z,
                    $os_version: j,
                    $browser: Pc(Ve, navigator.vendor, J, Q),
                    $webview_app: Z,
                    $webview_app_version: I,
                    $device: Oc(Ve),
                    $device_type: ap(Ve, ee),
                    $timezone: _a(),
                    $timezone_offset: wv()
                }), {
                    $current_url: Us(R ? Vt(ce ? .href) : ce ? .href, U, qs),
                    $host: ce ? .host,
                    $pathname: ce ? .pathname,
                    $raw_user_agent: Ve.length > 1e3 ? Ve.substring(0, 997) + "..." : Ve,
                    $browser_version: op(Ve, navigator.vendor, J, Q),
                    $browser_language: Hd(),
                    $browser_language_prefix: bv(),
                    $screen_height: x ? .screen.height,
                    $screen_width: x ? .screen.width,
                    $viewport_height: x ? .innerHeight,
                    $viewport_width: x ? .innerWidth,
                    $lib: Dt.LIB_NAME,
                    $lib_version: Dt.LIB_VERSION,
                    $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
                    $time: Date.now() / 1e3
                });
                return Dt.SDK_DIST_CHANNEL && (te.$sdk_dist_channel = Dt.SDK_DIST_CHANNEL), te
            })(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
            if (this.sessionManager) {
                const {
                    sessionId: w,
                    windowId: P
                } = this.sessionManager.checkAndGetSessionAndWindowId(n, i.getTime(), !0);
                a.$session_id = w, a.$window_id = P
            }
            let u, c;
            this.sessionPropsManager && fe(a, this.sessionPropsManager.getSessionProps());
            try {
                var p;
                if (this.sessionRecording) {
                    const w = this.sessionRecording.sdkDebugProperties,
                        P = !this.nd && au(t);
                    for (const E in w)(P || B(tg, E)) && (a[E] = w[E])
                }
                u = (p = this.vd) === null || p === void 0 ? void 0 : p.length
            } catch (w) {
                a.$sdk_debug_error_capturing_properties = String(w)
            }
            if (this.requestRouter.region === Wo && (a.$lib_custom_api_host = this.config.api_host), c = t !== "$pageview" || n ? t !== "$pageleave" || n ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, r), a = fe(a, c), t === "$pageview" && C && (a.title = C.title), !k(o)) {
                const w = i.getTime() - o;
                a.$duration = parseFloat((w / 1e3).toFixed(3))
            }
            Ve && this.config.opt_out_useragent_filter && (a.$browser_type = this._is_bot() ? "bot" : "browser");
            const d = this.persistence.properties(),
                h = this.sessionPersistence.properties(),
                g = a.$groups,
                m = d.$groups;
            V(g) && !Ze(g) && (a.$groups = v(v({}, V(m) ? m : {}), g)), ne(["$referrer", "$referring_domain"], w => {
                w in d && delete h[w]
            });
            const _ = {};
            if (this.ed.length > 0)
                for (const w of this.ed.slice()) try {
                    fe(_, w())
                } catch (P) {
                    F.error("Failed to produce browser extension event properties", P)
                }
            a = fe({}, l, d, h, v(v({}, _), a)), u ? a.$sdk_debug_retry_queue_size = u : delete a.$sdk_debug_retry_queue_size, a.$is_identified = this._isIdentified(), M(this.config.property_denylist) ? ne(this.config.property_denylist, function(w) {
                delete a[w]
            }) : F.error(mh + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
            const y = this.config.sanitize_properties;
            y && (F.error(ou), a = y(a, t));
            const b = this.Hd();
            return a.$process_person_profile = b, b && !n && this.Ud("_calculate_event_properties"), a
        }
        qd(t, s = !0, i = !1) {
            var r;
            if (!this.persistence || !this.Hd() || this.Kh && !i) return t;
            const n = this.persistence.get_initial_props(),
                o = (r = this.sessionPropsManager) === null || r === void 0 ? void 0 : r.getSetOnceProps();
            let a = fe({}, n, o || {}, t || {});
            const l = this.config.sanitize_properties;
            return l && (F.error(ou), a = l(a, "$set_once")), s && (this.Kh = !0), Ze(a) ? void 0 : a
        }
        register(t, s) {
            var i;
            (i = this.persistence) === null || i === void 0 || i.register(t, s)
        }
        register_once(t, s, i) {
            var r;
            (r = this.persistence) === null || r === void 0 || r.register_once(t, s, i)
        }
        register_for_session(t) {
            var s, i;
            (s = this.persistence) === null || s === void 0 || s.syncCookieProperties(), this.yd(), (i = this.sessionPersistence) === null || i === void 0 || i.register(t), Object.keys(t).forEach(r => this.Yh.add(r)), this.zd()
        }
        unregister(t) {
            var s;
            (s = this.persistence) === null || s === void 0 || s.unregister(t)
        }
        unregister_for_session(t) {
            var s;
            (s = this.sessionPersistence) === null || s === void 0 || s.unregister(t), this.Yh.delete(t), this.zd()
        }
        Wd(t, s) {
            this.register({
                [t]: s
            })
        }
        fd() {
            this.Yh.forEach(t => {
                var s;
                (s = this.sessionPersistence) === null || s === void 0 || s.unregister(t)
            }), this.Yh.clear(), this.zd()
        }
        zd() {
            var t;
            if (!this.Xh) return;
            if (this.config.persistence === "memory" || !((t = this.sessionPersistence) === null || t === void 0) && t.gi || !ae.Ot()) return void ae.Dt(this.Xh);
            const s = [];
            this.Yh.forEach(i => s.push(i)), s.length > 0 ? ae.$t(this.Xh, s) : ae.Dt(this.Xh)
        }
        getFeatureFlag(t, s) {
            var i;
            return (i = this.featureFlags) === null || i === void 0 ? void 0 : i.getFeatureFlag(t, s)
        }
        getFeatureFlagPayload(t) {
            var s;
            return (s = this.featureFlags) === null || s === void 0 ? void 0 : s.getFeatureFlagPayload(t)
        }
        getFeatureFlagResult(t, s) {
            var i;
            return (i = this.featureFlags) === null || i === void 0 ? void 0 : i.getFeatureFlagResult(t, s)
        }
        getAllFeatureFlags() {
            var t, s;
            return (t = (s = this.featureFlags) === null || s === void 0 ? void 0 : s.getAllFeatureFlags()) !== null && t !== void 0 ? t : []
        }
        isFeatureEnabled(t, s) {
            var i, r;
            return (i = (r = this.featureFlags) === null || r === void 0 ? void 0 : r.isFeatureEnabled(t, s)) !== null && i !== void 0 ? i : s ? .defaultValue
        }
        reloadFeatureFlags() {
            var t;
            (t = this.featureFlags) === null || t === void 0 || t.reloadFeatureFlags()
        }
        updateFlags(t, s, i) {
            var r;
            (r = this.featureFlags) === null || r === void 0 || r.updateFlags(t, s, i)
        }
        updateEarlyAccessFeatureEnrollment(t, s, i) {
            var r;
            (r = this.featureFlags) === null || r === void 0 || r.updateEarlyAccessFeatureEnrollment(t, s, i)
        }
        getEarlyAccessFeatures(t, s = !1, i) {
            var r;
            return (r = this.featureFlags) === null || r === void 0 ? void 0 : r.getEarlyAccessFeatures(t, s, i)
        }
        on(t, s) {
            return this.mr.on(t, s)
        }
        onFeatureFlags(t) {
            return this.featureFlags ? this.featureFlags.onFeatureFlags(t) : (t([], {}, {
                errorsLoading: !0
            }), () => {})
        }
        onSurveysLoaded(t) {
            return this.surveys ? this.surveys.onSurveysLoaded(t) : (t([], {
                isLoaded: !1,
                error: Ps
            }), () => {})
        }
        onSessionId(t) {
            var s, i;
            return (s = (i = this.sessionManager) === null || i === void 0 ? void 0 : i.onSessionId(t)) !== null && s !== void 0 ? s : () => {}
        }
        getSurveys(t, s = !1) {
            this.surveys ? this.surveys.getSurveys(t, s) : t([], {
                isLoaded: !1,
                error: Ps
            })
        }
        getActiveMatchingSurveys(t, s = !1) {
            this.surveys ? this.surveys.getActiveMatchingSurveys(t, s) : t([], {
                isLoaded: !1,
                error: Ps
            })
        }
        onActiveMatchingSurveysChanged(t) {
            return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(t) : (t([], {
                isLoaded: !1,
                error: Ps
            }), () => {})
        }
        renderSurvey(t, s) {
            var i;
            (i = this.surveys) === null || i === void 0 || i.renderSurvey(t, s)
        }
        displaySurvey(t, s = qv) {
            var i;
            (i = this.surveys) === null || i === void 0 || i.displaySurvey(t, s)
        }
        cancelPendingSurvey(t) {
            var s;
            (s = this.surveys) === null || s === void 0 || s.cancelPendingSurvey(t)
        }
        canRenderSurvey(t) {
            var s, i;
            return (s = (i = this.surveys) === null || i === void 0 ? void 0 : i.canRenderSurvey(t)) !== null && s !== void 0 ? s : {
                visible: !1,
                disabledReason: Ps
            }
        }
        canRenderSurveyAsync(t, s = !1) {
            var i, r;
            return (i = (r = this.surveys) === null || r === void 0 ? void 0 : r.canRenderSurveyAsync(t, s)) !== null && i !== void 0 ? i : Promise.resolve({
                visible: !1,
                disabledReason: Ps
            })
        }
        Gd(t) {
            return !t || wi(t) ? (F.critical("Unique user id has not been set in posthog.identify"), !1) : t === "$posthog_cookieless" ? (F.critical(`The string "${t}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(t.toLowerCase()) && !["undefined", "null"].includes(t.toLowerCase()) || (F.critical(`The string "${t}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(t, s, i) {
            if (!this.__loaded || !this.persistence) return F.uninitializedWarning("posthog.identify");
            if (xe(t) && (t = t.toString(), F.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this.Gd(t) || !this.Ud("posthog.identify")) return;
            this.Hh();
            const r = this.get_distinct_id(),
                n = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r,
                o = this.yd(!1),
                a = this.persistence.Ju();
            let l = !1;
            try {
                const c = this.get_distinct_id();
                this.register({
                    $user_id: t
                }), this.get_property("$device_id") || this.register_once({
                    $had_persisted_distinct_id: !0,
                    $device_id: c
                }, ""), t !== c && t !== this.get_property("__alias") && (this.unregister(Ar), this.register({
                    distinct_id: t
                }));
                const p = (this.persistence.get_property("$user_state") || "anonymous") === Lt,
                    d = t !== c,
                    h = !d && p;
                if (d && p) {
                    var u;
                    const g = this.config.reuseAnonymousId ? {
                        distinct_id: t
                    } : {
                        distinct_id: t,
                        $anon_distinct_id: c
                    };
                    this.persistence.set_property(Ue, mr), this.setPersonPropertiesForFlags({
                        $set: s || {},
                        $set_once: i || {}
                    }, !1), this.config.cookieWinsOnConflict && this.persistence.Zu(), this.capture("$identify", g, {
                        $set: s || {},
                        $set_once: i || {}
                    }) && (this.ld = qn(t, s, i)), (u = this.featureFlags) === null || u === void 0 || u.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : c)
                } else if (h) {
                    this.persistence.set_property(Ue, mr);
                    const g = s || {},
                        m = i || {};
                    this.setPersonPropertiesForFlags({
                        $set: g,
                        $set_once: m
                    }, !1), this.config.cookieWinsOnConflict && this.persistence.Zu(), this.capture("$set", {
                        $set: g,
                        $set_once: m
                    }) && (this.ld = qn(t, s, i))
                } else(s || i) && this.setPersonProperties(s, i);
                d || n || o ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(St)) : h && (s || i) && this.reloadFeatureFlags(), l = !0
            } finally {
                a && this.persistence.Xu(l)
            }
        }
        setPersonProperties(t, s) {
            if (!t && !s || !this.Ud("posthog.setPersonProperties")) return;
            const i = qn(this.get_distinct_id(), t, s);
            this.ld !== i ? (this.setPersonPropertiesForFlags({
                $set: t || {},
                $set_once: s || {}
            }, !0), this.capture("$set", {
                $set: t || {},
                $set_once: s || {}
            }) && (this.ld = i)) : F.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(t) {
            var s;
            const i = (M(t) ? t : [t]).filter(r => G(r) && r.length > 0);
            i.length !== 0 && this.Ud("posthog.unsetPersonProperties") && ((s = this.featureFlags) === null || s === void 0 || s.unsetPersonPropertiesForFlags(i, !0), this.capture("$set", {
                $unset: i
            }), this.ld = null)
        }
        group(t, s, i) {
            var r;
            if (!t || !s) return void F.error("posthog.group requires a group type and group key");
            (r = this.persistence) === null || r === void 0 || r.syncCookieProperties(), this.yd();
            const n = this.getGroups(),
                o = n[t] !== s;
            if (o && this.resetGroupPropertiesForFlags(t), this.register({
                    $groups: v(v({}, n), {}, {
                        [t]: s
                    })
                }), (o || i) && this.Hd()) {
                const a = {
                    $group_type: t,
                    $group_key: s
                };
                i && (a.$group_set = i), this.capture(kl, a)
            }
            i && this.setGroupPropertiesForFlags({
                [t]: i
            }), o && !i && this.reloadFeatureFlags()
        }
        resetGroups() {
            this.register({
                $groups: {}
            }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(t, s = !0) {
            var i;
            (i = this.featureFlags) === null || i === void 0 || i.setPersonPropertiesForFlags(t, s)
        }
        resetPersonPropertiesForFlags(t = !0) {
            var s;
            (s = this.featureFlags) === null || s === void 0 || s.resetPersonPropertiesForFlags(t)
        }
        setGroupPropertiesForFlags(t, s = !0) {
            var i;
            this.Ud("posthog.setGroupPropertiesForFlags") && ((i = this.featureFlags) === null || i === void 0 || i.setGroupPropertiesForFlags(t, s))
        }
        resetGroupPropertiesForFlags(t) {
            var s;
            (s = this.featureFlags) === null || s === void 0 || s.resetGroupPropertiesForFlags(t)
        }
        reset(t) {
            const s = Ke(t) ? t : t ? .resetDeviceID,
                i = Ke(t) || t == null ? void 0 : t.bootstrap;
            this.Vd(s, !1, i)
        }
        Vd(t, s = !1, i) {
            var r, n, o, a, l, u;
            if (F.info("reset"), !this.__loaded) return F.uninitializedWarning("posthog.reset");
            const c = i ? .sessionID;
            this.config.bootstrap = i || ((r = this.jh) === null || r === void 0 ? void 0 : r.bootstrap) || {}, (n = this.featureFlags) === null || n === void 0 || (o = n.updateConfig) === null || o === void 0 || o.call(n, this.config, this.$c());
            const p = this.get_property(ra),
                d = this.get_property(Fn),
                h = this.get_property($i);
            (a = this.sessionRecording) === null || a === void 0 || a.flushBeforeIdentityReset();
            const g = this.is_capturing();
            s || this.consent.reset(), s || !g || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
            const m = (l = this.persistence) === null || l === void 0 || (u = l.Ju) === null || u === void 0 ? void 0 : u.call(l),
                _ = this.Uh;
            this.Uh = _ || s;
            let y = !1;
            try {
                var b, w, P, E, R, T, O, L, D, U, z, j, Z;
                if ((b = this.persistence) === null || b === void 0 || b.clear(), (w = this.sessionPersistence) === null || w === void 0 || w.clear(), this.Yh.clear(), this.zd(), k(h) || (U = this.persistence) === null || U === void 0 || U.register({
                        $session_recording_remote_config: h
                    }), (P = this.surveys) === null || P === void 0 || P.reset(), (E = this.featureFlags) === null || E === void 0 || E.reset(), (R = this.conversations) === null || R === void 0 || R.reset(), (T = this.logs) === null || T === void 0 || T.reset(), (O = this.metrics) === null || O === void 0 || O.reset(), (L = this.persistence) === null || L === void 0 || L.set_property("$user_state", "anonymous"), (D = this.sessionManager) === null || D === void 0 || D.resetSessionId(), this.ld = null, this.config.cookieless_mode === "always") this.register_once({
                    distinct_id: Rn,
                    $device_id: null
                }, "");
                else {
                    const ee = this.config.get_device_id(_t());
                    this.register_once({
                        distinct_id: ee,
                        $device_id: t ? ee : p
                    }, ""), t || k(d) || this.register({
                        [Fn]: d
                    })
                }
                if (this.register({
                        $last_posthog_reset: new Date().toISOString()
                    }, 1), i && (i.distinctID && !this.Lh() && ((Z = this.persistence) === null || Z === void 0 || Z.set_property("$user_state", i.isIdentifiedID ? "identified" : "anonymous"), this.register({
                        distinct_id: i.distinctID
                    })), (z = this.featureFlags) === null || z === void 0 || z.initialize(), !W(c) && !(!((j = this.sessionManager) === null || j === void 0) && j.setBootstrapSessionId(c, !0)))) {
                    const ee = v({}, i);
                    delete ee.sessionID, this.config.bootstrap = ee
                }
                delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, y = !0
            } finally {
                var I, J;
                this.Uh = _, m && ((I = this.persistence) === null || I === void 0 || (J = I.Xu) === null || J === void 0 || J.call(I, y))
            }
            var Q;
            this.gr && ((Q = this.conversations) === null || Q === void 0 || Q.onRemoteConfig(this.gr)), this.reloadFeatureFlags()
        }
        shutdown(t) {
            var s = this;
            return de(function*() {
                if (!s.__loaded) return void F.uninitializedWarning("posthog.shutdown");
                s.Zh = !0, clearTimeout(s.gd), s.gd = void 0;
                const i = s.xd;
                s.xd = void 0;
                for (const r of [() => {
                        var n;
                        return (n = s.sessionRecording) === null || n === void 0 ? void 0 : n.dispose()
                    }, () => {
                        var n;
                        return (n = s.logs) === null || n === void 0 ? void 0 : n.flushLogs("sendBeacon")
                    }, () => {
                        var n;
                        return (n = s.metrics) === null || n === void 0 ? void 0 : n.flush("sendBeacon")
                    }, () => {
                        var n;
                        return (n = s.metrics) === null || n === void 0 ? void 0 : n.dispose()
                    }, () => {
                        var n;
                        return (n = s.logs) === null || n === void 0 ? void 0 : n.dispose()
                    }, () => {
                        var n;
                        return (n = s.surveys) === null || n === void 0 ? void 0 : n.dispose()
                    }, () => {
                        var n;
                        return (n = s.autocapture) === null || n === void 0 ? void 0 : n.dispose()
                    }, () => i ? .(), () => {
                        var n;
                        return (n = s.hd) === null || n === void 0 ? void 0 : n.unload()
                    }, () => {
                        var n;
                        return (n = s.vd) === null || n === void 0 ? void 0 : n.unload()
                    }, () => {
                        var n;
                        return (n = s.featureFlags) === null || n === void 0 ? void 0 : n.destroy()
                    }, () => {
                        var n;
                        return (n = s.persistence) === null || n === void 0 ? void 0 : n.destroy()
                    }, () => {
                        var n;
                        return (n = s.sessionPersistence) === null || n === void 0 ? void 0 : n.destroy()
                    }]) try {
                    const n = r();
                    n && ge(n.then) && n.then(void 0, o => {
                        F.error("Error during shutdown", o)
                    })
                } catch (n) {
                    F.error("Error during shutdown", n)
                }
            })()
        }
        setIdentity(t, s) {
            var i;
            delete this.config.identity_claims, this.config.identity_distinct_id = t, this.config.identity_hash = s, this.alias(t), (i = this.conversations) === null || i === void 0 || i.Qd()
        }
        clearIdentity() {
            var t;
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, (t = this.conversations) === null || t === void 0 || t.Jd()
        }
        get_distinct_id() {
            return this.get_property("distinct_id")
        }
        getGroups() {
            return this.get_property("$groups") || {}
        }
        get_session_id() {
            var t, s;
            return (t = (s = this.sessionManager) === null || s === void 0 ? void 0 : s.checkAndGetSessionAndWindowId(!0).sessionId) !== null && t !== void 0 ? t : ""
        }
        get_session_replay_url(t) {
            if (!this.sessionManager) return "";
            const {
                sessionId: s,
                sessionStartTimestamp: i
            } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
            let r = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${s}`);
            if (t ? .withTimestamp && i) {
                var n;
                const o = (n = t.timestampLookBack) !== null && n !== void 0 ? n : 10;
                if (!i) return r;
                r += `?t=${Math.max(Math.floor((new Date().getTime()-i)/1e3)-o,0)}`
            }
            return r
        }
        alias(t, s) {
            return t === this.get_property("$people_distinct_id") ? (F.critical("Attempting to create alias for existing People user - aborting."), -2) : this.Ud("posthog.alias") ? (k(s) && (s = this.get_distinct_id()), t !== s ? (this.Wd(Ar, t), this.capture("$create_alias", {
                alias: t,
                distinct_id: s
            })) : (F.warn("alias matches current distinct_id - skipping api call."), this.identify(t), -1)) : void 0
        }
        set_config(t) {
            const s = v({}, this.config);
            if (V(t)) {
                var i, r, n, o, a, l, u, c, p, d, h, g, m, _;
                fe(this.config, cu(t));
                const E = this.Vh();
                if (this.persistence) {
                    const T = this.config.persistence === "sessionStorage" || this.config.persistence === "memory";
                    var y, b;
                    if (T && this.sessionPersistence !== this.persistence && ((y = this.sessionPersistence) === null || y === void 0 || y.remove(), (b = this.sessionPersistence) === null || b === void 0 || b.destroy()), this.persistence.update_config(this.config, s, E), T) this.sessionPersistence = this.persistence;
                    else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Bn(v(v({}, this.config), {}, {
                        persistence: "sessionStorage"
                    }), E, !1);
                    else {
                        var w;
                        (w = this.sessionPersistence) === null || w === void 0 || w.update_config(v(v({}, this.config), {}, {
                            persistence: "sessionStorage"
                        }), v(v({}, s), {}, {
                            persistence: "sessionStorage"
                        }), E)
                    }
                }
                const R = this.ad(this.config.debug);
                var P;
                Ke(R) && (this.config.debug = R), Ke(this.config.debug) && (this.config.debug ? (Ye.DEBUG = !0, ie.Ot() && ie.$t("ph_debug", !0), F.info("set_config", {
                    config: t,
                    oldConfig: s,
                    newConfig: v({}, this.config)
                })) : (Ye.DEBUG = !1, ie.Ot() && ie.Dt("ph_debug"))), (i = this.featureFlags) === null || i === void 0 || (r = i.updateConfig) === null || r === void 0 || r.call(i, this.config, this.$c()), (n = this.exceptionObserver) === null || n === void 0 || n.onConfigChange(), (o = this.exceptions) === null || o === void 0 || o.onConfigChange(), (a = this.metrics) === null || a === void 0 || a.onConfigChange(), (l = this.webMCP) === null || l === void 0 || l.startIfEnabled(), (u = this.sessionRecording) === null || u === void 0 || u.startIfEnabledOrStop(), (c = this.tracingHeaders) === null || c === void 0 || c.startIfEnabledOrStop(), (p = this.autocapture) === null || p === void 0 || p.startIfEnabled(), (d = this.heatmaps) === null || d === void 0 || d.startIfEnabled(), ("capture_pageview" in t || "disable_capture_url_hashes" in t) && ((P = this.historyAutocapture) === null || P === void 0 || P.startIfEnabledOrStop()), (h = this.exceptionObserver) === null || h === void 0 || h.startIfEnabledOrStop(), (g = this.deadClicksAutocapture) === null || g === void 0 || g.startIfEnabledOrStop(), (m = this.surveys) === null || m === void 0 || m.loadIfEnabled(), this.Wh(), (_ = this.externalIntegrations) === null || _ === void 0 || _.startIfEnabledOrStop(), !s.segment && this.config.segment && this.persistence && Hl(this, Ri, !1)
            }
        }
        _overrideSDKInfo(t, s) {
            Ye.LIB_NAME = t, Ye.LIB_VERSION = s
        }
        startSessionRecording(t) {
            const s = t === !0,
                i = {
                    sampling: s || !!t ? .sampling,
                    linked_flag: s || !!t ? .linked_flag,
                    url_trigger: s || !!t ? .url_trigger,
                    event_trigger: s || !!t ? .event_trigger
                };
            var r, n, o, a, l;
            Object.values(i).some(Boolean) && ((r = this.sessionManager) === null || r === void 0 || r.checkAndGetSessionAndWindowId(), i.sampling && ((n = this.sessionRecording) === null || n === void 0 || n.overrideSampling()), i.linked_flag && ((o = this.sessionRecording) === null || o === void 0 || o.overrideLinkedFlag()), i.url_trigger && ((a = this.sessionRecording) === null || a === void 0 || a.overrideTrigger("url")), i.event_trigger && ((l = this.sessionRecording) === null || l === void 0 || l.overrideTrigger("event"))), this.set_config({
                disable_session_recording: !1
            })
        }
        stopSessionRecording() {
            this.set_config({
                disable_session_recording: !0
            })
        }
        sessionRecordingStarted() {
            var t;
            return !!(!((t = this.sessionRecording) === null || t === void 0) && t.started)
        }
        captureException(t, s) {
            try {
                if (!this.exceptions) return;
                const i = this.exceptions.buildProperties(t, {
                    handled: !0,
                    syntheticException: new Error("PostHog syntheticException")
                });
                return this.exceptions.sendExceptionEvent(v(v({}, i), s))
            } catch {
                return
            }
        }
        addExceptionStep(t, s) {
            var i;
            (i = this.exceptions) === null || i === void 0 || i.addExceptionStep(t, s)
        }
        captureLog(t) {
            var s;
            (s = this.logs) === null || s === void 0 || s.captureLog(t)
        }
        get logger() {
            var t, s;
            return (t = (s = this.logs) === null || s === void 0 ? void 0 : s.logger) !== null && t !== void 0 ? t : Mt.Zd
        }
        startExceptionAutocapture(t) {
            this.set_config({
                capture_exceptions: t == null || t
            })
        }
        stopExceptionAutocapture() {
            this.set_config({
                capture_exceptions: !1
            })
        }
        loadToolbar(t) {
            var s, i;
            return (s = (i = this.toolbar) === null || i === void 0 ? void 0 : i.loadToolbar(t)) !== null && s !== void 0 && s
        }
        get_property(t) {
            var s;
            return (s = this.persistence) === null || s === void 0 ? void 0 : s.props[t]
        }
        getSessionProperty(t) {
            var s;
            return (s = this.sessionPersistence) === null || s === void 0 ? void 0 : s.props[t]
        }
        toString() {
            var t;
            let s = (t = this.config.name) !== null && t !== void 0 ? t : yi;
            return s !== yi && (s = "posthog." + s), s
        }
        _isIdentified() {
            var t, s;
            return ((t = this.persistence) === null || t === void 0 ? void 0 : t.get_property("$user_state")) === "identified" || ((s = this.sessionPersistence) === null || s === void 0 ? void 0 : s.get_property("$user_state")) === "identified"
        }
        Hd() {
            var t, s;
            return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && Ze(this.getGroups()) && !(!((t = this.persistence) === null || t === void 0 || (t = t.props) === null || t === void 0) && t.__alias) && !(!((s = this.persistence) === null || s === void 0 || (s = s.props) === null || s === void 0) && s.$epp))
        }
        Ed() {
            return this.config.capture_pageleave === !0 || this.config.capture_pageleave === "if_capture_pageview" && !!this.config.capture_pageview
        }
        createPersonProfile() {
            this.Hd() || this.Ud("posthog.createPersonProfile") && this.setPersonProperties({}, {})
        }
        setInternalOrTestUser() {
            this.Ud("posthog.setInternalOrTestUser") && this.setPersonProperties({
                $internal_or_test_user: !0
            })
        }
        Ud(t) {
            return this.config.person_profiles === "never" ? (F.error(t + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this.qh(), this.Wd(la, !0), !0)
        }
        Vh() {
            if (this.config.cookieless_mode === "always") return !0;
            const t = this.consent.isOptedOut();
            return this.config.disable_persistence || t && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== "on_reject")
        }
        Wh() {
            var t, s;
            const i = this.Vh();
            var r, n, o, a;
            return this.is_capturing() || ((r = this.logs) === null || r === void 0 || r.Kd(), (n = this.heatmaps) === null || n === void 0 || n.discardPending()), ((t = this.persistence) === null || t === void 0 ? void 0 : t.gi) !== i && ((o = this.persistence) === null || o === void 0 || o.set_disabled(i)), ((s = this.sessionPersistence) === null || s === void 0 ? void 0 : s.gi) !== i && ((a = this.sessionPersistence) === null || a === void 0 || a.set_disabled(i)), this.zd(), i
        }
        opt_in_capturing(t) {
            var s, i, r;
            if (this.config.cookieless_mode === "always") return void F.warn(nu);
            if (this.Lh()) {
                var n, o, a, l, u, c;
                (n = this.sessionRecording) === null || n === void 0 || n.dispose({
                    discardBufferedEvents: !0
                }), this.Vd(!0, !0), (o = this.sessionManager) === null || o === void 0 || o.destroy(), (a = this.pageViewManager) === null || a === void 0 || a.destroy(), this.sessionManager = new tu(this), this.pageViewManager = new zl(this), this.persistence && (this.sessionPropsManager = new Ql(this, this.sessionManager, this.persistence));
                const b = (l = (u = this.config.__extensionClasses) === null || u === void 0 ? void 0 : u.sessionRecording) !== null && l !== void 0 ? l : (c = Mt.__defaultExtensionClasses) === null || c === void 0 ? void 0 : c.sessionRecording;
                var p, d;
                b && (this.sessionRecording = this.Fh(this.sessionRecording, new b(this)), this.gr && ((p = this.sessionRecording) === null || p === void 0 || (d = p.onRemoteConfig) === null || d === void 0 || d.call(p, this.gr)))
            }
            const h = this.consent.consent === 1;
            var g, m, _, y;
            h ? this.Hh() : (g = this.heatmaps) === null || g === void 0 || g.discardPending(), this.consent.optInOut(!0), this.Wh(), this.Td(), (s = this.sessionRecording) === null || s === void 0 || s.startIfEnabledOrStop(), this.config.cookieless_mode == "on_reject" && ((m = this.surveys) === null || m === void 0 || m.loadIfEnabled(), (_ = this.conversations) === null || _ === void 0 || _.loadIfEnabled()), h || !k(t ? .captureEventName) && !t ? .captureEventName || this.capture((y = t ? .captureEventName) !== null && y !== void 0 ? y : "$opt_in", t ? .captureProperties, {
                send_instantly: !0
            }), (i = this.persistence) === null || i === void 0 || i.syncCookieProperties(), this.yd(), (r = this.featureFlags) === null || r === void 0 || r.sendFlagCallsPendingCapture(), this.config.capture_pageview && this.Md()
        }
        opt_out_capturing() {
            this.config.cookieless_mode !== "always" ? (this.consent.optInOut(!1), this.Wh(), this.config.cookieless_mode === "on_reject" && this.Gh()) : F.warn(nu)
        }
        Gh() {
            var t, s, i;
            const r = this.sessionRecording;
            r ? .dispose({
                discardBufferedEvents: !0
            }), (t = this.heatmaps) === null || t === void 0 || t.discardPending(), this.get_distinct_id() !== "$posthog_cookieless" && this.Vd(!0, !0), this.register({
                distinct_id: Rn,
                $device_id: null
            }), this.Ph(r), this.sessionRecording = void 0, (s = this.sessionManager) === null || s === void 0 || s.destroy(), (i = this.pageViewManager) === null || i === void 0 || i.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.Md(), this.Td()
        }
        has_opted_in_capturing() {
            return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
            return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
            const t = this.consent.consent;
            return t === 1 ? "granted" : t === 0 ? "denied" : "pending"
        }
        is_capturing() {
            return !this.Uh && (this.config.cookieless_mode === "always" || (this.config.cookieless_mode === "on_reject" ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
            this.consent.reset(), this.Wh()
        }
        _is_bot() {
            return je ? lh(je, this.config.custom_blocked_useragents) : void 0
        }
        Md() {
            C && (C.visibilityState === "visible" ? this.sd || (this.sd = !0, this.capture(da, {
                title: C.title
            }, {
                send_instantly: !0
            }), this.rd && (C.removeEventListener(Ms, this.rd), this.rd = null)) : this.rd || (this.rd = this.Md.bind(this), se(C, Ms, this.rd)))
        }
        debug(t) {
            t === !1 ? (x ? .console.log("You've disabled debug mode."), this.set_config({
                debug: !1
            })) : (x ? .console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
                debug: !0
            }))
        }
        $c() {
            const t = this.jh || {};
            return "advanced_disable_flags" in t ? !!t.advanced_disable_flags : this.config.advanced_disable_flags !== !1 ? !!this.config.advanced_disable_flags : this.config.advanced_disable_decide === !0 ? (F.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : (function(s, i, r, n, o) {
                const a = i in s && !W(s[i]),
                    l = r in s && !W(s[r]);
                return a ? s[i] : !!l && (o && o.warn(`Config field '${r}' is deprecated. Please use '${i}' instead. The old field will be removed in a future major version.`), s[r])
            })(t, "advanced_disable_flags", "advanced_disable_decide", 0, F)
        }
        Ds(t) {
            var s;
            if (W(this.config.before_send)) return t;
            const i = Object.keys((s = t.properties) !== null && s !== void 0 ? s : {}).filter(Xh),
                r = M(this.config.before_send) ? this.config.before_send : [this.config.before_send];
            let n = t;
            for (const o of r) try {
                if (n = o(n), W(n)) {
                    const a = `Event '${t.event}' was rejected in beforeSend function`;
                    return Kh(t.event) ? F.warn(`${a}. This can cause unexpected behavior.`) : F.info(a), null
                }
                n.properties && !Ze(n.properties) || F.warn(`Event '${t.event}' has no properties after beforeSend function, this is likely an error.`)
            } catch (a) {
                return F.error(`Error in beforeSend function for event '${t.event}':`, a), null
            }
            for (const o of i)
                if (n.properties && W(n.properties[o])) return F.warn(`Event '${t.event}' had its '${o}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
            return n
        }
        getPageViewId() {
            var t;
            return (t = this.pageViewManager.tu) === null || t === void 0 ? void 0 : t.pageViewId
        }
        captureTraceFeedback(t, s) {
            this.capture("$ai_feedback", {
                $ai_trace_id: String(t),
                $ai_feedback_text: s
            })
        }
        captureTraceMetric(t, s, i) {
            this.capture("$ai_metric", {
                $ai_trace_id: String(t),
                $ai_metric_name: s,
                $ai_metric_value: String(i)
            })
        }
        ad(t) {
            const s = Ke(t) && !t,
                i = ie.Ot() && ie.Lt("ph_debug") === "true";
            return !s && (!!i || t)
        }
    };
Ci.__defaultExtensionClasses = {}, Ci.Zd = (() => {
    const e = () => {};
    return {
        trace: e,
        debug: e,
        info: e,
        warn: e,
        error: e,
        fatal: e
    }
})(), (function(e, t) {
    for (let s = 0; t.length > s; s++) e.prototype[t[s]] = Jf(e.prototype[t[s]])
})(Ci, ["identify"]);
const ug = ["[data-ph-capture-value]"];
var cg = class {
    constructor(e) {
        this._instance = e
    }
    refresh(e) {
        var t;
        const s = this._instance.config,
            i = V(s.autocapture) ? s.autocapture : void 0;
        e.enabled = !!s.autocapture, e.rageclick = s.rageclick, e.maskAllElementAttributes = s.mask_all_element_attributes, e.maskAllText = s.mask_all_text, e.disableCaptureUrlHashes = s.disable_capture_url_hashes, e.getCurrentUrl = s.get_current_url, e.remoteRequestsDisabled = this._instance.$c(), e.url_allowlist = i ? .url_allowlist, e.url_ignorelist = i ? .url_ignorelist, e.dom_event_allowlist = i ? .dom_event_allowlist, e.element_allowlist = i ? .element_allowlist, e.css_selector_allowlist = i ? .css_selector_allowlist, e.css_selector_ignorelist = i ? .css_selector_ignorelist, e.element_attribute_ignorelist = i ? .element_attribute_ignorelist, e.capture_copied_text = i ? .capture_copied_text, e.capture_value_css_selector_allowlist = (t = i ? .capture_value_css_selector_allowlist) !== null && t !== void 0 ? t : ug
    }
};
const hi = ve("[ExceptionAutocapture]"),
    du = () => {},
    hu = e => {
        var t;
        if (ge(e)) return (t = e.__posthog_layer__) !== null && t !== void 0 ? t : e.__rrweb_layer__
    };

function Vs(e, t, s) {
    try {
        if (!(t in e)) return du;
        const i = {
                next: e[t]
            },
            r = s(function(...n) {
                return i.next.apply(this, n)
            });
        return ge(r) && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
            __posthog_wrapped__: {
                enumerable: !1,
                value: !0
            },
            __posthog_layer__: {
                enumerable: !1,
                value: i
            }
        })), e[t] = r, () => {
            if (e[t] === r) return void(e[t] = i.next);
            let n = e[t],
                o = hu(n);
            for (; o;) {
                if (o.next === r) return void(o.next = i.next);
                n = o.next, o = hu(n)
            }
        }
    } catch {
        return du
    }
}
const dg = ve("[TracingHeaders]"),
    ss = ve("[Web Vitals]"),
    pu = 9e5,
    fu = ["CLS", "FCP", "INP", "LCP"],
    hg = ["INP", "LCP"],
    pg = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
    Ts = "disabled",
    vu = "lazy_loading";

function gu(e) {
    return "ph_replay_pending_buffer_" + JSON.stringify([e.persistence_name || e.token, e.token])
}
const wt = ve("[SessionRecording]"),
    fg = [ua, ca, hd, pd, fd, vd, gd, _d, md],
    vg = ve("[Heatmaps]");

function Xn(e) {
    return V(e) && "clientX" in e && "clientY" in e && xe(e.clientX) && xe(e.clientY)
}
const ur = ve("[Product Tours]"),
    Yn = e => {
        var t;
        return !e.config.disable_product_tours && !!(!((t = e.persistence) === null || t === void 0) && t.get_property(oa))
    },
    gg = ["$set_once", "$set"],
    ft = ve("[SiteApps]"),
    _u = "Error while initializing PostHog app with config id ";

function Os(e, t, s) {
    if (W(e)) return !1;
    switch (s) {
        case "exact":
            return e === t;
        case "contains":
            {
                const i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
                return new RegExp(i, "i").test(e)
            }
        case "regex":
            try {
                return new RegExp(t).test(e)
            } catch {
                return !1
            }
        default:
            return !1
    }
}
var _g = class {
        constructor(e) {
            this.Fi = e, this.Bo = new Set, this.zo = new Set, this.Ho = new Nr, this.Uo = (t, s) => this.Wo(t, s) && this.Go(t, s) && this.Vo(t, s) && this.Qo(t, s), this.Wo = (t, s) => !s ? .event || t ? .event === s ? .event
        }
        init() {
            var e, t;
            k((e = this.Fi) === null || e === void 0 ? void 0 : e.subscribeCapture) || (this.Jo = (t = this.Fi) === null || t === void 0 ? void 0 : t.subscribeCapture((s, i) => {
                this.on(s, i)
            }))
        }
        dispose() {
            var e, t, s;
            (e = this.Jo) === null || e === void 0 || e.call(this), this.Jo = void 0, (t = this.Fi) === null || t === void 0 || (s = t.setElementSelectors) === null || s === void 0 || s.call(t, new Set, this), this.Ho = new Nr
        }
        register(e) {
            var t, s;
            if (!k((t = this.Fi) === null || t === void 0 ? void 0 : t.subscribeCapture) && (e.forEach(i => {
                    var r;
                    this.Bo.add(i), (r = i.steps) === null || r === void 0 || r.forEach(n => {
                        this.zo.add(n ? .event || "")
                    })
                }), (s = this.Fi) === null || s === void 0 ? void 0 : s.setElementSelectors)) {
                const i = new Set;
                this.Bo.forEach(r => {
                    var n;
                    (n = r.steps) === null || n === void 0 || n.forEach(o => {
                        o ? .selector && i.add(o.selector)
                    })
                }), this.Fi.setElementSelectors(i, this)
            }
        }
        replace(e) {
            this.Bo.clear(), this.zo.clear(), this.register(e)
        }
        on(e, t) {
            t != null && e.length != 0 && (this.zo.has(e) || this.zo.has(t.event)) && this.Bo.forEach(s => {
                this.Zo(t, s) && this.Ho.emit("actionCaptured", s.name)
            })
        }
        Ko(e) {
            this.onAction("actionCaptured", t => e(t))
        }
        Zo(e, t) {
            if (t ? .steps == null) return !1;
            for (const s of t.steps)
                if (this.Uo(e, s)) return !0;
            return !1
        }
        onAction(e, t) {
            return this.Ho.on(e, t)
        }
        Go(e, t) {
            if (t ? .url) {
                var s;
                let n = e == null || (s = e.properties) === null || s === void 0 ? void 0 : s.$current_url;
                if (!e ? .properties || !("$current_url" in e.properties)) try {
                    var i, r;
                    n = (i = this.Fi) === null || i === void 0 || (r = i.getActionUrl) === null || r === void 0 ? void 0 : r.call(i)
                } catch {
                    return !1
                }
                if (!n || typeof n != "string" || !Os(n, t.url, t.url_matching || "contains")) return !1
            }
            return !0
        }
        Vo(e, t) {
            return !!this.Yo(e, t) && !!this.Xo(e, t) && !!this.tl(e, t)
        }
        Yo(e, t) {
            var s;
            if (!t ? .href) return !0;
            const i = this.el(e);
            if (i.length > 0) return i.some(n => Os(n.href, t.href, t.href_matching || "exact"));
            const r = (e == null || (s = e.properties) === null || s === void 0 ? void 0 : s.$elements_chain) || "";
            return !!r && Os((function(n) {
                const o = n.match(/(?::|")href="(.*?)"/);
                return o ? o[1] : ""
            })(r), t.href, t.href_matching || "exact")
        }
        Xo(e, t) {
            var s;
            if (!t ? .text) return !0;
            const i = this.el(e);
            if (i.length > 0) return i.some(l => Os(l.text, t.text, t.text_matching || "exact") || Os(l.$el_text, t.text, t.text_matching || "exact"));
            const r = (e == null || (s = e.properties) === null || s === void 0 ? void 0 : s.$elements_chain) || "";
            return !!r && (n = (function(l) {
                const u = [],
                    c = /(?::|")text="(.*?)"/g;
                let p;
                for (; !W(p = c.exec(l));) u.includes(p[1]) || u.push(p[1]);
                return u
            })(r), o = t.text, a = t.text_matching || "exact", n.some(l => Os(l, o, a)));
            var n, o, a
        }
        tl(e, t) {
            var s, i;
            if (!t ? .selector) return !0;
            const r = e == null || (s = e.properties) === null || s === void 0 ? void 0 : s.$element_selectors;
            if (r ? .includes(t.selector)) return !0;
            const n = (e == null || (i = e.properties) === null || i === void 0 ? void 0 : i.$elements_chain) || "";
            if (t.selector_regex && n) try {
                return new RegExp(t.selector_regex).test(n)
            } catch {}
            return !1
        }
        el(e) {
            var t;
            return (e == null || (t = e.properties) === null || t === void 0 ? void 0 : t.$elements) == null ? [] : e ? .properties.$elements
        }
        Qo(e, t) {
            return !t ? .properties || t.properties.length === 0 || hh(t.properties.reduce((s, i) => {
                const r = M(i.value) ? i.value.map(String) : i.value != null ? [String(i.value)] : [];
                return s[i.key] = {
                    values: r,
                    operator: i.operator || "exact"
                }, s
            }, {}), e ? .properties)
        }
    },
    mg = class {
        constructor(e, t) {
            this.il = t, this.nl = [], this.Fi = e, this.sl = new Map, this.rl = new Map, this.ll = new Map
        }
        al() {
            var e, t;
            this.ul = (e = (t = this.Fi).subscribeSession) === null || e === void 0 ? void 0 : e.call(t, s => this.cl(s))
        }
        hl(e) {
            return !1
        }
        dl() {
            return null
        }
        vl(e) {}
        fl() {}
        pl(e, t) {
            return !!e && hh(e.propertyFilters, t ? .properties)
        }
        gl(e, t) {
            const s = new Map;
            return e.forEach(i => {
                var r;
                (r = i.conditions) === null || r === void 0 || (r = r[t]) === null || r === void 0 || (r = r.values) === null || r === void 0 || r.forEach(n => {
                    if (n ? .name) {
                        const o = s.get(n.name) || [];
                        o.push(i.id), s.set(n.name, o)
                    }
                })
            }), s
        }
        ml(e, t, s) {
            const i = (s === li.Activation ? this.sl : this.rl).get(e);
            let r = [];
            return this.yl(n => {
                r = n.filter(o => i ? .includes(o.id))
            }), r.filter(n => {
                var o;
                const a = (o = n.conditions) === null || o === void 0 || (o = o[s]) === null || o === void 0 || (o = o.values) === null || o === void 0 ? void 0 : o.find(l => l.name === e);
                return this.pl(a, t)
            })
        }
        register(e) {
            this.bl(e, !1)
        }
        replace(e) {
            this.bl(e, !0)
        }
        bl(e, t) {
            k(this.Fi.subscribeCapture) || (this._l(e, t), this.wl(e, t))
        }
        wl(e, t) {
            const s = e.filter(n => {
                var o;
                return (o = n.conditions) === null || o === void 0 || (o = o.actions) === null || o === void 0 || (o = o.values) === null || o === void 0 ? void 0 : o.length
            });
            var i;
            if (t && this.ll.clear(), s.length === 0) return void(t && ((i = this.kl) === null || i === void 0 || i.replace([])));
            this.kl || (this.kl = new _g(this.Fi), this.kl.init(), this.kl.Ko(n => this.onAction(n)));
            const r = [];
            s.forEach(n => {
                var o;
                (o = n.conditions) === null || o === void 0 || (o = o.actions) === null || o === void 0 || o.values.forEach(a => {
                    if (r.push(a), a.name) {
                        var l;
                        const u = (l = this.ll.get(a.name)) !== null && l !== void 0 ? l : [];
                        u.includes(n.id) || u.push(n.id), this.ll.set(a.name, u)
                    }
                })
            }), t ? this.kl.replace(r) : this.kl.register(r)
        }
        Sl(e, t) {
            t.forEach((s, i) => {
                var r;
                const n = (r = e.get(i)) !== null && r !== void 0 ? r : [];
                s.forEach(o => {
                    n.includes(o) || n.push(o)
                }), e.set(i, n)
            })
        }
        _l(e, t) {
            var s, i, r;
            const n = e.filter(u => {
                    var c, p;
                    return ((c = u.conditions) === null || c === void 0 ? void 0 : c.events) && ((p = u.conditions) === null || p === void 0 || (p = p.events) === null || p === void 0 || (p = p.values) === null || p === void 0 ? void 0 : p.length) > 0
                }),
                o = e.filter(u => {
                    var c, p;
                    return ((c = u.conditions) === null || c === void 0 ? void 0 : c.cancelEvents) && ((p = u.conditions) === null || p === void 0 || (p = p.cancelEvents) === null || p === void 0 || (p = p.values) === null || p === void 0 ? void 0 : p.length) > 0
                }),
                a = this.gl(e, li.Activation),
                l = this.gl(e, li.Cancellation);
            t ? (this.sl = a, this.rl = l) : (this.Sl(this.sl, a), this.Sl(this.rl, l)), (n.length !== 0 || o.length !== 0 || e.some(u => {
                var c;
                return (c = u.conditions) === null || c === void 0 || (c = c.actions) === null || c === void 0 || (c = c.values) === null || c === void 0 ? void 0 : c.length
            })) && ((s = this.Jo) !== null && s !== void 0 || (this.Jo = (i = (r = this.Fi).subscribeCapture) === null || i === void 0 ? void 0 : i.call(r, (u, c) => {
                this.onEvent(u, c)
            })))
        }
        onEvent(e, t) {
            var s, i;
            const r = this.xl(),
                n = (t == null || (s = t.properties) === null || s === void 0 ? void 0 : s.$survey_id) || (t == null || (i = t.properties) === null || i === void 0 ? void 0 : i.$product_tour_id);
            if (n && this.getActivatedIds().includes(n)) {
                const a = this.$l(e, n, t);
                if (a === "consume") return r.info("event consumed activated item, removing it", {
                    event: e,
                    itemId: n
                }), void this.Cl([n]);
                if (a === "persist") return r.info("shown item promoted to persisted activation", {
                    event: e,
                    itemId: n
                }), this.Tl(n), void this.Ml([n])
            }
            if (this.rl.has(e)) {
                const a = this.ml(e, t, li.Cancellation);
                a.length > 0 && (r.info("cancel event matched, cancelling items", {
                    event: e,
                    itemsToCancel: a.map(l => l.id)
                }), this.Cl(a.map(l => l.id)), a.forEach(l => this.Il(l.id)))
            }
            if (!this.sl.has(e)) return;
            r.info("event name matched", {
                event: e,
                eventPayload: t,
                items: this.sl.get(e)
            });
            const o = this.ml(e, t, li.Activation);
            this.El(o.map(a => a.id))
        }
        onAction(e) {
            this.ll.has(e) && this.El(this.ll.get(e) || [])
        }
        El(e) {
            if (e.length === 0) return;
            const t = !!this.Fi.getSessionId(),
                s = [];
            for (const i of e) t && this.hl(i) ? this.Tl(i) && this.Al(i) : s.push(i);
            s.length > 0 && (this.nl = [...new Set([...this.nl, ...s])]), this.xl().info("updating activated items", {
                activatedItems: this.getActivatedIds()
            }), this.Rl()
        }
        Tl(e) {
            this.nl = this.nl.filter(s => s !== e);
            const t = this.Pl();
            return !t.includes(e) && (this.Ol([...t, e]), this.Fl(), !0)
        }
        Cl(e) {
            const t = new Set(e);
            this.nl = this.nl.filter(r => !t.has(r));
            const s = this.Ll(),
                i = s.filter(r => !t.has(r));
            i.length !== s.length && (this.Ol(i), i.length === 0 && this.Dl()), this.Ml(e), this.Rl()
        }
        Rl() {
            try {
                var e;
                (e = this.il) === null || e === void 0 || e.call(this)
            } catch (t) {
                this.xl().error("Error while handling activated items change", t)
            }
        }
        Nl() {
            const e = this.dl();
            if (!e) return {};
            const t = this.Fi.getProperty(e);
            return t && typeof t == "object" ? t : {}
        }
        Al(e) {
            if (!this.dl()) return;
            const t = this.Nl();
            this.vl(v(v({}, t), {}, {
                [e]: Date.now()
            }))
        }
        Ml(e) {
            if (!this.dl()) return;
            const t = this.Nl(),
                s = {};
            let i = !1;
            for (const [r, n] of Object.entries(t)) e.includes(r) ? i = !0 : s[r] = n;
            i && (Ze(s) ? this.fl() : this.vl(s))
        }
        jl() {
            this.dl() && this.fl()
        }
        getActivationTimestamp(e) {
            if (!this.Pl().includes(e)) return;
            const t = this.Nl()[e];
            return xe(t) ? t : void 0
        }
        Ll() {
            const e = this.ql();
            return this.Fi.getProperty(e) || []
        }
        Pl() {
            const e = this.Ll();
            if (e.length === 0) return [];
            const t = this.Fi.getProperty(this.Bl()),
                s = this.Fi.getSessionId();
            return s && t === s ? e : []
        }
        Fl() {
            const e = this.Fi.getSessionId();
            e && this.zl(e)
        }
        Dl() {
            this.Hl()
        }
        cl(e) {
            const t = this.Fi.getProperty(this.Bl());
            if (t && t !== e) {
                const s = this.Ll(),
                    i = this.Nl();
                s.length > 0 && (this.Ol([]), s.filter(r => xe(i[r])).forEach(r => this.Il(r))), this.Dl(), this.jl(), s.length > 0 && this.Rl()
            }
        }
        getActivatedIds() {
            return [...new Set([...this.Pl(), ...this.nl])].filter(e => !this.Ul(e))
        }
        dispose() {
            var e, t, s;
            (e = this.ul) === null || e === void 0 || e.call(this), this.ul = void 0, (t = this.Jo) === null || t === void 0 || t.call(this), this.Jo = void 0, (s = this.kl) === null || s === void 0 || s.dispose(), this.kl = void 0
        }
        reset() {
            this.nl = [], this.Ll().length > 0 && this.Ol([]), this.Dl(), this.jl(), this.Rl()
        }
        getEventToItemsMap() {
            return this.sl
        }
        Wl() {
            return this.kl
        }
    },
    yg = class extends mg {
        constructor(e, t, s, i) {
            var r;
            super({
                subscribeCapture(n) {
                    const o = e.onEvent(a => n(a.event, a));
                    return () => o.dispose()
                },
                subscribeSession(n) {
                    const o = e.onSession(n);
                    return () => o.dispose()
                },
                getSessionId() {
                    var n;
                    return (n = e.session) === null || n === void 0 ? void 0 : n.sessionId
                },
                getProperty: n => e.kv.get(n),
                getActionUrl: s ? .getActionUrl,
                setElementSelectors: (r = s ? .setElementSelectors) !== null && r !== void 0 ? r : (n, o) => {
                    var a;
                    return (a = e.getExtension("autocapture")) === null || a === void 0 ? void 0 : a.setElementSelectors(n, o)
                }
            }, i), this.Gl = e, this.Vl = t, this.al()
        }
        ql() {
            return To
        }
        Bl() {
            return gr
        }
        dl() {
            return _r
        }
        vl(e) {
            this.Gl.kv.set({
                [_r]: e
            })
        }
        fl() {
            this.Gl.kv.remove(_r)
        }
        hl(e) {
            var t;
            let s;
            this.yl(r => {
                s = r.find(n => n.id === e)
            });
            const i = s == null || (t = s.appearance) === null || t === void 0 ? void 0 : t.surveyPopupDelaySeconds;
            return xe(i) && i > 0
        }
        Ql() {
            return it.SHOWN
        }
        yl(e) {
            this.Vl.getSurveys(e)
        }
        Il(e) {
            this.Vl.cancelPendingSurvey(e)
        }
        xl() {
            return re
        }
        Ol(e) {
            this.Gl.kv.set({
                [To]: e
            })
        }
        zl(e) {
            this.Gl.kv.set({
                [gr]: e
            })
        }
        Hl() {
            this.Gl.kv.remove(gr)
        }
        Ul() {
            return !1
        }
        $l(e, t, s) {
            var i;
            if (e === it.SENT && (s == null || (i = s.properties) === null || i === void 0 ? void 0 : i.$survey_completed) === !1) return "ignore";
            let r;
            return this.yl(n => {
                r = n.find(o => o.id === t)
            }), !r || (function(n) {
                var o;
                return ch(n) && !!(!((o = n.conditions) === null || o === void 0 || (o = o.events) === null || o === void 0) && o.repeatedActivation) || n.schedule === "always"
            })(r) ? e === it.SHOWN ? "consume" : "ignore" : e === it.SHOWN ? "persist" : e === it.DISMISSED || e === it.SENT ? "consume" : "ignore"
        }
        getSurveys() {
            return this.getActivatedIds()
        }
        getEventToSurveys() {
            return this.getEventToItemsMap()
        }
    };
const ba = (e, t) => e ? .then ? e.then(t) : t(e),
    Fs = "SDK is not enabled or survey functionality is not yet loaded",
    mu = "Disabled. Not loading surveys.";
var bg = class {
        constructor(e) {
            this.Jl = e, this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this.Zl = !1, this.Kl = !1, this.Yl = [], this.Xl = [], this.ta = null, this.ea = null, this.Ai = !1, this.ia = new Set, this.onRemoteConfig = t => {
                if (this.Ai || this.Br.disableSurveys) return;
                if (!t.ok) return this.Kl = !0, this.na({
                    isLoaded: !1,
                    error: "Remote config unavailable. Not loading surveys."
                }), re.warn("Remote config unavailable. Not loading surveys.");
                const s = t.config.surveys;
                if (W(s)) return re.warn("Flags not loaded yet. Not loading surveys.");
                this.sa = Ke(s) ? s : s.length > 0, re.info(`flags response received, isSurveysEnabled: ${this.sa}`), this.loadIfEnabled()
            }, this.na = t => {
                this.Xl.slice().forEach(s => this.ra(s, t))
            }
        }
        setup(e) {
            if (!this.Ai) return this.oa = e, ba(e.kv.initialize(), () => {
                if (this.oa !== e || this.Ai) return;
                this.oa = void 0, this.Gl = e;
                const t = e.onRemoteConfig(this.onRemoteConfig);
                this.Ai ? t.dispose() : (this.la = t, this.loadIfEnabled())
            })
        }
        dispose() {
            var e, t, s, i, r;
            this.Ai || (this.Ai = !0, this.oa = void 0, this.Gl = void 0, (e = this.la) === null || e === void 0 || e.dispose(), this.la = void 0, (t = this._surveyEventReceiver) === null || t === void 0 || t.dispose(), this._surveyEventReceiver = null, (s = this._surveyManager) === null || s === void 0 || (i = s.dispose) === null || i === void 0 || i.call(s), this._surveyManager = null, this.Yl = [], this.Xl.forEach(n => {
                n.active = !1
            }), this.Xl = [], (r = this.aa) === null || r === void 0 || r.call(this), this.aa = void 0, this.ta = null, this.ia.forEach(n => clearTimeout(n)), this.ia.clear())
        }
        get Br() {
            return this.Jl.get()
        }
        getRenderContext() {
            if (!this.Gl) return;
            const e = this;
            return {
                client: this.Gl,
                get config() {
                    return e.Br
                },
                surveys: e
            }
        }
        initialize() {
            this.loadIfEnabled()
        }
        reset() {
            var e, t;
            (e = this._surveyManager) === null || e === void 0 || (t = e.clearInMemoryInProgressSurveyState) === null || t === void 0 || t.call(e);
            try {
                var s;
                (s = this._surveyEventReceiver) === null || s === void 0 || s.reset(), localStorage.removeItem("lastSeenSurveyDate");
                const i = [];
                for (let r = 0; r < localStorage.length; r++) {
                    const n = localStorage.key(r);
                    (n ? .startsWith("seenSurvey_") || n ? .startsWith("inProgressSurvey_")) && i.push(n)
                }
                i.forEach(r => localStorage.removeItem(r))
            } catch {}
            this.na()
        }
        loadIfEnabled() {
            if (this.Ai || !this.Gl) return;
            const e = this.Br;
            if (this._surveyManager) return;
            if (this.Zl) return void re.info("Already initializing surveys, skipping...");
            if (e.disableSurveys) return void re.info(mu);
            if (e.cookielessMode && this.Gl.isOptedOut) return void re.info("Not loading surveys in cookieless mode without consent.");
            const t = this.Jl.getExtensions();
            if (!t) return void this.ua("PostHog Extensions not found.");
            if (k(this.sa) && !e.advancedEnableSurveys) return;
            const s = this.sa || e.advancedEnableSurveys;
            this.Zl = !0, this.Kl = !1;
            try {
                const i = t.generateSurveys;
                if (i) return this.ca(i, s), void(this.Zl = !1);
                const r = t.loadExternalDependency;
                if (!r) return this.ua(Po), void(this.Zl = !1);
                r(n => {
                    try {
                        if (this.Ai) return;
                        const o = this.Jl.getExtensions();
                        n || !o ? .generateSurveys ? this.ua("Could not load surveys script", n) : this.ca(o.generateSurveys, s)
                    } finally {
                        this.Zl = !1
                    }
                })
            } catch (i) {
                throw this.Zl = !1, this.ua("Error initializing surveys", i), i
            }
        }
        ca(e, t) {
            var s;
            if (this.Ai) return;
            this._surveyManager = e(t), this._surveyEventReceiver = this.ha(this.Gl, this.na);
            const i = (s = this.Gl) === null || s === void 0 ? void 0 : s.kv.get(gi);
            i && this.da(i), re.info("Surveys loaded successfully"), this.va(), this.na(), this.fa({
                isLoaded: !0
            })
        }
        ha(e, t) {
            return new yg(e, this, void 0, t)
        }
        ua(e, t) {
            this.Kl = !0, re.error(e, t), this.na({
                isLoaded: !1,
                error: e
            }), this.fa({
                isLoaded: !1,
                error: e
            })
        }
        onSurveysLoaded(e) {
            return this.Yl.push(e), this._surveyManager && this.fa({
                isLoaded: !0
            }), () => {
                this.Yl = this.Yl.filter(t => t !== e)
            }
        }
        getSurveys(e, t = !1) {
            if (this.Ai) return;
            const s = this.Gl;
            if (!s) return e([], {
                isLoaded: !1,
                error: Fs
            });
            if (this.Br.disableSurveys) return re.info(mu), e([]);
            const i = s.kv.get(gi);
            if (i && !t) return e(i, {
                isLoaded: !0
            }), void(this.pa() && this.getSurveys(() => {}, !0));
            if (this.ta) return void this.ta.then(({
                surveys: o,
                context: a
            }) => {
                this.Ai || e(o, a)
            }).catch(o => re.error("Error in survey callback", o));
            const r = s.sendRequest("/api/surveys/", {
                method: "GET",
                query: {
                    token: s.projectToken
                },
                sentAt: "query",
                timeoutMs: this.Br.requestTimeoutMs
            }).then(o => {
                try {
                    return this.ga(s, o)
                } catch (a) {
                    return re.error("Error processing surveys response", a), this.ga(s, {
                        statusCode: 0,
                        error: a
                    })
                }
            }, o => this.ga(s, {
                statusCode: 0,
                error: o
            }));
            this.ta = r;
            const n = () => {
                this.ta === r && (this.ta = null)
            };
            r.then(o => {
                n(), this.Ai || (this.na(o.context), e(o.surveys, o.context))
            }, n).catch(o => re.error("Error in survey callback", o))
        }
        ga(e, t) {
            if (this.Ai) return {
                surveys: [],
                context: {
                    isLoaded: !1,
                    error: Fs
                }
            };
            const s = t.statusCode;
            if (s !== 200 || !t.json) {
                const r = `Surveys API could not be loaded, status: ${s}`;
                return s !== 0 ? re.error(r) : t.error || re.warn(r), this.ea = Date.now(), {
                    surveys: [],
                    context: {
                        isLoaded: !1,
                        error: r
                    }
                }
            }
            this.ea = null;
            const i = t.json.surveys || [];
            return e.kv.set({
                [gi]: i,
                [Cr]: Date.now()
            }), this.da(i), {
                surveys: i,
                context: {
                    isLoaded: !0
                }
            }
        }
        da(e) {
            const t = e.filter(s => (function(i) {
                return !(!i.start_date || i.end_date)
            })(s) && (ch(s) || (function(i) {
                var r;
                return !!(!((r = i.conditions) === null || r === void 0 || (r = r.actions) === null || r === void 0 || (r = r.values) === null || r === void 0) && r.length)
            })(s)));
            this.ma(t)
        }
        ma(e) {
            var t;
            (t = this._surveyEventReceiver) === null || t === void 0 || t.replace(e)
        }
        pa() {
            return this.ya() && !this.ta && !this.ba()
        }
        ya() {
            var e;
            const t = (e = this.Gl) === null || e === void 0 ? void 0 : e.kv.get(Cr);
            return xe(t) && Date.now() - t > 3e5
        }
        ba() {
            return xe(this.ea) && 3e5 > Date.now() - this.ea
        }
        markSurveyAsSeen(e, t) {
            var s;
            const i = {
                id: e,
                current_iteration: (s = t ? .iteration) !== null && s !== void 0 ? s : null
            };
            ph(i);
            try {
                localStorage.setItem("lastSeenSurveyDate", new Date().toISOString())
            } catch {}
            this.na()
        }
        fa(e) {
            for (const t of this.Yl) {
                if (this.Ai) return;
                try {
                    e.isLoaded ? this.getSurveys(t) : t([], e)
                } catch (s) {
                    re.error("Error in survey callback", s)
                }
            }
        }
        getActiveMatchingSurveys(e, t = !1) {
            if (!W(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
            re.warn("init was not called")
        }
        onActiveMatchingSurveysChanged(e) {
            var t;
            if (this.Ai) return () => {};
            const s = {
                callback: e,
                active: !0,
                revision: 0
            };
            this.Xl.push(s), this.va();
            const i = (t = this.Gl) === null || t === void 0 ? void 0 : t.kv.get(gi);
            return this.Br.disableSurveys || !this._surveyManager && this.Kl && !this.Zl || !i && !W(this.ea) && !this.ta ? this.ra(s, {
                isLoaded: !1
            }) : this._surveyManager && this.ra(s), () => {
                var r;
                s.active = !1, this.Xl = this.Xl.filter(n => n !== s), this.Xl.length === 0 && ((r = this.aa) === null || r === void 0 || r.call(this), this.aa = void 0)
            }
        }
        va() {
            var e, t, s;
            this._surveyManager && this.Xl.length > 0 && ((e = this.aa) !== null && e !== void 0 || (this.aa = (t = (s = this.Jl).onMatchingConditionsChanged) === null || t === void 0 ? void 0 : t.call(s, this.na)))
        }
        ra(e, t) {
            if (this.Ai || !e.active) return;
            const s = ++e.revision,
                i = r => {
                    if (!this.Ai && e.active && s === e.revision) try {
                        const n = t ? ? {
                                isLoaded: !0
                            },
                            o = JSON.stringify([r, n]);
                        if (o === e.lastResult) return;
                        e.lastResult = o, e.callback(r, n)
                    } catch (n) {
                        re.error("Error in active matching surveys callback", n)
                    }
                };
            try {
                t && !t.isLoaded ? i([]) : this.getActiveMatchingSurveys(i)
            } catch (r) {
                re.error("Error in active matching surveys callback", r)
            }
        }
        _a(e) {
            let t = null;
            return this.getSurveys(s => {
                var i;
                t = (i = s.find(r => r.id === e)) !== null && i !== void 0 ? i : null
            }), t
        }
        wa(e) {
            if (W(this._surveyManager)) return {
                eligible: !1,
                reason: Fs
            };
            const t = typeof e == "string" ? this._a(e) : e;
            return t ? this._surveyManager.checkSurveyEligibility(t) : {
                eligible: !1,
                reason: "Survey not found"
            }
        }
        ka(e) {
            var t;
            if (!(!((t = this.Gl) === null || t === void 0) && t.canCapture)) return {
                eligible: !1,
                reason: "PostHog is not capturing, so a survey response cannot be recorded"
            };
            if (W(this._surveyManager)) return {
                eligible: !1,
                reason: Fs
            };
            const s = typeof e == "string" ? this._a(e) : e;
            return s ? this._surveyManager.checkSurveyRenderability(s) : {
                eligible: !1,
                reason: "Survey not found"
            }
        }
        canRenderSurvey(e) {
            if (W(this._surveyManager)) return re.warn("init was not called"), {
                visible: !1,
                disabledReason: Fs
            };
            const t = this.ka(e);
            return {
                visible: t.eligible,
                disabledReason: t.reason
            }
        }
        canRenderSurveyAsync(e, t) {
            return W(this._surveyManager) ? (re.warn("init was not called"), Promise.resolve({
                visible: !1,
                disabledReason: Fs
            })) : new Promise(s => {
                this.getSurveys(i => {
                    var r;
                    const n = (r = i.find(o => o.id === e)) !== null && r !== void 0 ? r : null;
                    if (n) {
                        const o = this.ka(n);
                        s({
                            visible: o.eligible,
                            disabledReason: o.reason
                        })
                    } else s({
                        visible: !1,
                        disabledReason: "Survey not found"
                    })
                }, t)
            })
        }
        renderSurvey(e, t, s) {
            var i, r, n;
            if (!(!((i = this.Gl) === null || i === void 0) && i.canCapture)) return;
            if (W(this._surveyManager)) return void re.warn("init was not called");
            const o = typeof e == "string" ? this._a(e) : e;
            if (!o ? .id) return void re.warn("Survey not found");
            if (!Gv.includes(o.type)) return void re.warn(`Surveys of type ${o.type} cannot be rendered in the app`);
            const a = (r = typeof document > "u" ? void 0 : document) === null || r === void 0 ? void 0 : r.querySelector(t);
            if (a) {
                if (!((n = o.appearance) === null || n === void 0) && n.surveyPopupDelaySeconds) {
                    re.info(`Rendering survey ${o.id} with delay of ${o.appearance.surveyPopupDelaySeconds} seconds`);
                    const l = setTimeout(() => {
                        var u, c, p;
                        this.ia.delete(l), !this.Ai && (!((u = this.Gl) === null || u === void 0) && u.canCapture) && (re.info(`Rendering survey ${o.id} with delay of ${(c=o.appearance)===null||c===void 0?void 0:c.surveyPopupDelaySeconds} seconds`), (p = this._surveyManager) === null || p === void 0 || p.renderSurvey(o, a, s), re.info(`Survey ${o.id} rendered`))
                    }, 1e3 * o.appearance.surveyPopupDelaySeconds);
                    return void this.ia.add(l)
                }
                this._surveyManager.renderSurvey(o, a, s)
            } else re.warn("Survey element not found")
        }
        displaySurvey(e, t) {
            var s, i;
            if (!(!((s = this.Gl) === null || s === void 0) && s.canCapture)) return;
            if (W(this._surveyManager)) return void re.warn("init was not called");
            const r = this._a(e);
            if (!r) return void re.warn("Survey not found");
            let n = r;
            if (!((i = r.appearance) === null || i === void 0) && i.surveyPopupDelaySeconds && t.ignoreDelay && (n = v(v({}, r), {}, {
                    appearance: v(v({}, r.appearance), {}, {
                        surveyPopupDelaySeconds: 0
                    })
                })), t.displayType !== jo.Popover && t.initialResponses && re.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), t.ignoreConditions === !1) {
                const o = this.wa(r);
                if (!o.eligible) return void re.warn("Survey is not eligible to be displayed: ", o.reason)
            }
            t.displayType !== jo.Inline ? this._surveyManager.handlePopoverSurvey(n, t) : this.renderSurvey(n, t.selector, t.properties)
        }
        cancelPendingSurvey(e) {
            W(this._surveyManager) ? re.warn("init was not called") : this._surveyManager.cancelSurvey(e)
        }
        handlePageUnload() {
            var e, t;
            (e = this._surveyManager) === null || e === void 0 || (t = e.handlePageUnload) === null || t === void 0 || t.call(e)
        }
    },
    wg = class {
        constructor(e) {
            this._instance = e
        }
        get() {
            var e, t, s, i;
            const r = (e = this._instance) === null || e === void 0 ? void 0 : e.config;
            return {
                disableSurveys: !!r ? .disable_surveys,
                cookielessMode: !!r ? .cookieless_mode,
                advancedEnableSurveys: !!r ? .advanced_enable_surveys,
                requestTimeoutMs: (t = r ? .surveys_request_timeout_ms) !== null && t !== void 0 ? t : 1e4,
                prefillFromUrl: !!(!(r == null || (s = r.surveys) === null || s === void 0) && s.prefillFromUrl),
                automaticDisplay: !r ? .disable_surveys_automatic_display,
                featureFlagEvaluation: !r ? .advanced_disable_feature_flags,
                overrideLanguage: r ? .override_display_language,
                prepareStylesheet: r ? .prepare_external_dependency_stylesheet,
                get_current_url: r ? .get_current_url,
                uiHost: (i = this._instance) === null || i === void 0 || (i = i.requestRouter) === null || i === void 0 ? void 0 : i.endpointFor("ui", "")
            }
        }
        getExtensions() {
            const e = q ? .__PosthogExtensions__;
            if (!e || !this._instance) return;
            const t = this._instance,
                {
                    generateSurveys: s
                } = e,
                i = ct(t);
            return {
                generateSurveys: s ? r => s(t, r) : void 0,
                loadExternalDependency: i ? r => i(t, "surveys", r) : void 0
            }
        }
        onMatchingConditionsChanged(e) {
            var t, s;
            const i = (t = this._instance) === null || t === void 0 ? void 0 : t._addCaptureHook(a => {
                    a !== "$pageview" && a !== it.SHOWN && a !== it.DISMISSED && a !== it.SENT || e()
                }),
                r = () => e();
            se(x, "PHSurveyShown", r);
            let n = !1;
            const o = (s = this._instance) === null || s === void 0 ? void 0 : s.onFeatureFlags(() => {
                n && e()
            });
            return n = !0, () => {
                n = !1, i ? .(), o ? .(), x ? .removeEventListener("PHSurveyShown", r)
            }
        }
    };
const xg = x ? .location ? Lr(x.location.hash, "__posthog") || Lr(location.hash, "state") : null,
    yu = "_postHogToolbarParams",
    bu = ve("[Toolbar]"),
    wu = ve("[FeatureFlags]"),
    is = ve("[FeatureFlags]", {
        debugEnabled: !0
    }),
    Zn = `" failed. Feature flags didn't load in time.`,
    kg = [502, 504],
    xu = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
    ku = "connection_error",
    rs = (e, t) => {
        const s = Object.keys(t || {}).filter(r => {
            var n;
            return t == null || (n = t[r]) === null || n === void 0 ? void 0 : n.failed
        });
        if (!s.length) return e || {};
        const i = v({}, e);
        return s.forEach(r => delete i[r]), i
    },
    Su = (e, t) => {
        const s = v({}, e);
        return t.forEach(i => {
            var r;
            !((r = s[i]) === null || r === void 0) && r.failed && delete s[i]
        }), s
    },
    Eu = (e, t) => !!t ? .partialResponse || !!e.errorsWhileComputingFlags,
    $u = e => {
        const t = {};
        for (let s = 0; e.length > s; s++) t[e[s]] = !0;
        return t
    },
    Pu = e => {
        const t = {};
        for (const [s, i] of yr(e || {})) i && (t[s] = i);
        return t
    },
    Sg = (e, t) => e.distinctId === t.distinctId && e.sessionId === t.sessionId && ((s, i) => {
        const r = Object.keys(s);
        return r.length === Object.keys(i).length && r.every(n => s[n] === i[n])
    })(e.groups, t.groups);
var Eg = class {
    constructor(e) {
        this.name = "featureFlags", this.Yd = !1, this.featureFlagEventHandlers = [], this.R = wu, this.Xd = {}, this.tv = {}, this.ev = [], this.iv = new Set, this.nv = new Set, this.sv = !1, this.rv = !1, this.ov = 0, this.lv = !1, this.av = !1, this.uv = !1, this.hv = new Map, this.dv = !1, this.vv = !1, this.fv = !1, this.pv = 0, this.gv = !1, this.ln = () => {
            const t = this.mv();
            this.pv = 0, t && this.reloadFeatureFlags()
        }, this.yv = () => {
            var t, s;
            const i = this.bv,
                r = (t = this._v) !== null && t !== void 0 ? t : i;
            k(i) || k(r) || this.Br.remoteRequestsDisabled || !this.wv || this.wv.visibilityState === "hidden" || Date.now() - ((s = this.Sv) !== null && s !== void 0 ? s : 0) < r || (this._v = this.gv || !this.Br.idleRefreshBackoff ? i : Math.min(2 * r, 36e5), this.gv = !1, this.reloadFeatureFlags(), this.xv())
        }, this.$v = () => {
            this.gv && this._v === this.bv || this.Cv()
        }, this.un = () => {
            var t;
            ((t = this.wv) === null || t === void 0 ? void 0 : t.visibilityState) === "visible" && this.Cv()
        }, this.Jl = e
    }
    get Tv() {}
    Mv() {
        this.Gl && this.Iv()
    }
    setup(e) {
        try {
            this.Ev = typeof window > "u" ? void 0 : window, this.wv = typeof document > "u" ? void 0 : document
        } catch {
            this.Ev = void 0, this.wv = void 0
        }
        return this.oa = e, this.R = e.logger.createLogger("[FeatureFlags]"), ba(e.kv.initialize(), () => {
            this.oa === e && (this.oa = void 0, this.Gl = e, this.Av(e))
        })
    }
    Av(e) {
        var t;
        if (this.Gl === e) return this.Ev && se(this.Ev, "online", this.ln), this.Iv(), this.Rv = e.registerDynamicEventProperties(() => this.Pv() ? this.Xd : this.tv), this.Ov = (t = this.Tv) === null || t === void 0 ? void 0 : t.onCrossTabFeatureFlagChange(() => {
            this.Fv(), this.Lv(), this.Dv()
        }), this.Lv(), this.initialize()
    }
    Cv() {
        this.gv = !0, this._v = this.bv, this.yv()
    }
    Iv() {
        var e;
        const t = this.Br.refreshIntervalMs,
            s = !this.Br.remoteRequestsDisabled && this.wv && !k(t) && t > 0 ? t : void 0;
        this.Br.idleRefreshBackoff || (this._v = s), s !== this.bv && (this.Nv(), k(s) || (this.bv = s, this._v = s, this.xv(), !((e = this.wv) === null || e === void 0) && e.addEventListener && (se(this.wv, Ms, this.un), ls(xu, i => {
            se(this.wv, i, this.$v, {
                capture: !0
            })
        }))))
    }
    xv() {
        k(this.bv) || (k(this.jv) || clearInterval(this.jv), this.Sv = Date.now(), this.jv = setInterval(this.yv, this.bv))
    }
    Nv() {
        var e, t;
        k(this.jv) || (clearInterval(this.jv), this.jv = void 0, (e = this.wv) === null || e === void 0 || (t = e.removeEventListener) === null || t === void 0 || t.call(e, "visibilitychange", this.un), ls(xu, s => {
            var i, r;
            (i = this.wv) === null || i === void 0 || (r = i.removeEventListener) === null || r === void 0 || r.call(i, s, this.$v, {
                capture: !0
            })
        })), this.bv = void 0, this._v = void 0, this.gv = !1, this.Sv = void 0
    }
    destroy() {
        this.qv()
    }
    dispose() {
        this.qv()
    }
    qv() {
        var e, t, s;
        this.Nv(), this.ov++, this.av = !1, this.oa = void 0, this.Bv(this.iv, "cancelled"), this.Bv(this.nv, "cancelled"), this.Gl && (this.zv(), (e = this.Rv) === null || e === void 0 || e.dispose(), this.Rv = void 0, (t = this.Ov) === null || t === void 0 || t.call(this), this.Ov = void 0, this.ev = [], (s = this.Ev) === null || s === void 0 || s.removeEventListener("online", this.ln), this.Gl = void 0)
    }
    get Br() {
        return this.Jl.get()
    }
    Hv(e) {
        var t;
        return this.Uv && e in this.Uv ? this.Uv[e] : (t = this.Gl) === null || t === void 0 ? void 0 : t.kv.get(e)
    }
    Fv() {
        return !!this.Uv && (this.Uv = void 0, !0)
    }
    Wv() {
        var e;
        return !k((e = this.Gl) === null || e === void 0 ? void 0 : e.kv.get("$enabled_feature_flags")) && this.Fv()
    }
    $t(e) {
        this.Gv(() => {
            var t;
            return (t = this.Gl) === null || t === void 0 ? void 0 : t.kv.set(e)
        })
    }
    Vv(e, t, s) {
        if (!this.Tv || !e.$enabled_feature_flags) return;
        const i = this.Hv("$enabled_feature_flags") || {},
            r = e.$enabled_feature_flags || {},
            n = t.flags || t.featureFlags,
            o = t.flags ? Object.entries(t.flags).filter(([, _]) => !_ ? .failed).map(([_]) => _) : [],
            a = !!t.errorsWhileComputingFlags && !!t.flags,
            l = a || s && t.flags ? o : s && !M(n) ? Object.keys(n || {}) : Array.from(new Set([...Object.keys(i), ...Object.keys(r)])),
            u = this.Hv("$feature_flag_payloads") || {},
            c = e.$feature_flag_payloads || {},
            p = a || s ? l : Array.from(new Set([...Object.keys(u), ...Object.keys(c)])),
            d = !a && !s,
            h = !!d || l,
            g = !!d || p,
            m = {
                [kt]: h,
                [st]: h,
                [Xe]: g
            };
        e.$feature_flag_details && (m[Je] = h);
        for (const _ of [us, Jt, Si]) k(e[_]) || (m[_] = !0);
        this.Tv.markCrossTabFeatureFlagChanges(m)
    }
    Dt(e) {
        this.Gv(() => {
            var t;
            return (t = this.Gl) === null || t === void 0 ? void 0 : t.kv.remove(e)
        })
    }
    Gv(e) {
        try {
            e()
        } catch (t) {
            this.R.error("Failed to update feature flag persistence", t)
        }
    }
    Lv() {
        const e = {},
            t = this.Hv(Je);
        for (const o of [us, gt]) {
            const a = this.Hv(o);
            k(a) || (e[o] = a)
        }
        const s = this.Hv(kt);
        s && (e[kt] = s.filter(o => {
            var a;
            return !(!(t == null || (a = t[o]) === null || a === void 0) && a.failed)
        }));
        const i = this.Hv(Xe);
        i && (e[Xe] = rs(i, t)), this.Xd = e;
        const r = v({}, e),
            n = rs(this.Hv(st), t);
        if (n)
            for (const [o, a] of Object.entries(n)) r[`$feature/${o}`] = a;
        this.tv = r
    }
    Pv() {
        const e = this.Br.cacheTtlMs;
        if (!e || 0 >= e) return !1;
        const t = this.Hv(Jt);
        return typeof t != "number" || Date.now() - t > e
    }
    Qv() {
        return !!this.Pv() && (this.fv || this.rv || (this.fv = !0, this.R.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
    }
    Jv() {
        const e = this.Br.evaluationContexts;
        return e ? .length ? e.filter(t => {
            const s = t && typeof t == "string" && t.trim().length > 0;
            return s || this.R.error("Invalid evaluation context found:", t, "Expected non-empty string"), s
        }) : []
    }
    Zv() {
        const e = this.Br.flagKeys;
        if (!k(e)) return e.filter(t => {
            const s = t && typeof t == "string" && t.trim().length > 0;
            return s || this.R.error("Invalid flag key found:", t, "Expected non-empty string"), s
        })
    }
    initialize() {
        var e, t;
        const s = this.Br,
            i = (e = (t = s.bootstrap) === null || t === void 0 ? void 0 : t.featureFlags) !== null && e !== void 0 ? e : {};
        if (Object.keys(i).length) {
            var r, n;
            const o = (r = (n = s.bootstrap) === null || n === void 0 ? void 0 : n.featureFlagPayloads) !== null && r !== void 0 ? r : {},
                a = Object.keys(i).filter(u => !k(i[u])).reduce((u, c) => (u[c] = i[c], u), {}),
                l = Object.keys(o).filter(u => a[u]).reduce((u, c) => (u[c] = o[c], u), {});
            return this.Kv({
                featureFlags: a,
                featureFlagPayloads: l
            }, void 0, {
                persist: !1
            })
        }
    }
    updateFlags(e, t, s) {
        const i = s ? .merge ? rs(this.Hv(st), this.Hv(Je)) : {},
            r = s ? .merge ? rs(this.Hv(Xe), this.Hv(Je)) : {},
            n = v(v({}, i), e),
            o = v(v({}, r), t),
            a = {};
        for (const [l, u] of Object.entries(n)) a[l] = {
            key: l,
            enabled: nl(u),
            variant: ol(u),
            reason: void 0,
            metadata: k(o ? .[l]) ? void 0 : {
                id: 0,
                version: void 0,
                description: void 0,
                payload: o[l]
            }
        };
        this.Kv({
            flags: a
        })
    }
    get hasLoadedFlags() {
        return this.sv
    }
    getFlags() {
        return Object.keys(this.getFlagVariants())
    }
    getFlagsWithDetails() {
        const e = this.Hv(Je),
            t = this.Hv(gt),
            s = this.Hv(zt);
        if (!s && !t) return e || {};
        const i = fe({}, e || {}),
            r = [...new Set([...Object.keys(s || {}), ...Object.keys(t || {})])];
        for (const a of r) {
            var n, o;
            const l = i[a],
                u = t ? .[a],
                c = k(u) ? (n = l ? .enabled) !== null && n !== void 0 && n : !!u,
                p = k(u) ? l ? .variant : typeof u == "string" ? u : void 0,
                d = s ? .[a],
                h = v(v({}, l), {}, {
                    enabled: c,
                    variant: c ? p ? ? l ? .variant : void 0
                });
            c !== l ? .enabled && (h.original_enabled = l ? .enabled), p !== l ? .variant && (h.original_variant = l ? .variant), d && (h.metadata = v(v({}, l ? .metadata), {}, {
                payload: d,
                original_payload: l == null || (o = l.metadata) === null || o === void 0 ? void 0 : o.payload
            })), i[a] = h
        }
        return this.Yd || (this.R.warn(" Overriding feature flag details!", {
            flagDetails: e,
            overriddenPayloads: s,
            finalDetails: i
        }), this.Yd = !0), i
    }
    getAllFeatureFlags() {
        const e = this.getFlagVariants(),
            t = this.getFlagPayloads();
        return Object.keys(e).map(s => {
            const i = e[s];
            return {
                key: s,
                enabled: nl(i),
                variant: ol(i),
                payload: rl(t[s])
            }
        })
    }
    getFlagVariants() {
        const e = rs(this.Hv(st), this.Hv(Je)),
            t = this.Hv(gt);
        if (!t) return e || {};
        const s = fe({}, e || {}),
            i = Object.keys(t);
        for (let r = 0; i.length > r; r++) s[i[r]] = t[i[r]];
        return this.Yd || (this.R.warn(" Overriding feature flags!", {
            enabledFlags: e,
            overriddenFlags: t,
            finalFlags: s
        }), this.Yd = !0), s
    }
    getFlagPayloads() {
        const e = rs(this.Hv(Xe), this.Hv(Je)),
            t = this.Hv(zt);
        if (!t) return e || {};
        const s = fe({}, e || {}),
            i = Object.keys(t);
        for (let r = 0; i.length > r; r++) s[i[r]] = t[i[r]];
        return this.Yd || (this.R.warn(" Overriding feature flag payloads!", {
            flagPayloads: e,
            overriddenPayloads: t,
            finalPayloads: s
        }), this.Yd = !0), s
    }
    reloadFeatureFlags() {
        this.lv || this.Br.featureFlagsDisabled || this.mv() || (this.uv && this.R.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."), this.rv && (this.av = !0), this.Yv || (this.ev.slice().forEach(e => {
            try {
                e()
            } catch (t) {
                this.R.error("Error while running feature flags reloading callback", t)
            }
        }), this.Yv = setTimeout(() => {
            this.Xv()
        }, 5)))
    }
    reloadFeatureFlagsAsync() {
        return !this.Gl || this.lv || this.Br.featureFlagsDisabled || this.Br.remoteRequestsDisabled || this.mv() ? Promise.resolve({
            status: "skipped"
        }) : new Promise(e => {
            this.iv.add(e), this.reloadFeatureFlags()
        })
    }
    Bv(e, t) {
        e.forEach(s => s({
            status: t
        })), e.clear()
    }
    zv() {
        clearTimeout(this.Yv), this.Yv = void 0
    }
    onReloading(e) {
        return this.ev.push(e), () => {
            this.ev = this.ev.filter(t => t !== e)
        }
    }
    ensureFlagsLoaded() {
        this.sv || this.rv || this.Yv || this.reloadFeatureFlags()
    }
    setAnonymousDistinctId(e) {
        this.$anon_distinct_id = e
    }
    setReloadingPaused(e) {
        this.lv = e
    }
    resetFlagCallReported() {
        this.Dt(St), this.hv = new Map
    }
    sendFlagCallsPendingCapture() {
        var e;
        if (this.hv.size !== 0 && !this.dv && (!((e = this.Gl) === null || e === void 0) && e.canCapture) && !this.Gl.isRateLimited) {
            this.dv = !0;
            try {
                const t = this.getFlagVariants();
                for (const s of Array.from(this.hv.keys())) {
                    const i = this.hv.get(s);
                    if (i) {
                        if (i.value !== String(t[s]) || !Sg(i.context, this.tf())) {
                            this.hv.delete(s);
                            continue
                        }
                        if (this.getFeatureFlagResult(s), this.hv.has(s)) break
                    }
                }
            } finally {
                this.dv = !1
            }
        }
    }
    Xv(e) {
        var t;
        this.zv();
        const s = this.Gl;
        if (!s || this.Br.remoteRequestsDisabled || this.mv()) return void this.Bv(this.iv, "skipped");
        if (this.rv) return void(this.av = !0);
        const i = {
            token: s.projectToken,
            distinct_id: s.distinctId,
            groups: s.groups,
            $anon_distinct_id: this.$anon_distinct_id,
            person_properties: v(v(v({}, s.initialPersonProperties), this.Hv("$stored_person_properties") || {}), {}, {
                $lib: s.library.name,
                $lib_version: s.library.version
            }),
            group_properties: this.Hv(qt),
            timezone: _a()
        };
        k(s.deviceId) || (i.$device_id = s.deviceId), (e ? .disableFlags || this.Br.featureFlagsDisabled) && (i.disable_flags = !0);
        const r = this.Jv();
        r.length && (i.evaluation_contexts = r);
        const n = this.Zv();
        k(n) || (i.flag_keys = n);
        const o = this.Br.onlyEvaluateSurveyFeatureFlags,
            a = "/flags/?v=2" + (o ? "&only_evaluate_survey_feature_flags=true" : ""),
            l = this.ov,
            u = this.iv;
        this.iv = new Set, this.nv = u, this.rv = !0;
        const c = () => {
                this.av && (this.av = !1, this.Xv())
            },
            p = _ => {
                var y, b;
                const w = (y = _.json) !== null && y !== void 0 ? y : {},
                    P = _.statusCode !== 200;
                if (this.rv = !1, l !== this.ov) return void c();
                if (this.ef(_.statusCode), P || this.av || (this.$anon_distinct_id = void 0), i.disable_flags && !this.av) return void this.Bv(u, "skipped");
                this.vv = !P;
                const E = [];
                _.error ? E.push(_.error instanceof Error && _.error.name === "AbortError" ? "timeout" : _.error instanceof Error ? ku : "unknown_error") : _.statusCode !== 200 && E.push(`api_error_${_.statusCode}`), w.errorsWhileComputingFlags && E.push("errors_while_computing_flags");
                const R = !!(!((b = w.quotaLimited) === null || b === void 0) && b.includes("feature_flags"));
                R && E.push("quota_limited"), this.$t({
                    [Li]: E
                }), R ? this.R.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : i.disable_flags || this.Kv(w, P, {
                    partialResponse: o
                }), this.Bv(u, i.disable_flags ? "skipped" : E.length || !w.flags && !w.featureFlags ? "error" : "loaded"), c()
            },
            d = _ => {
                this.rv = !1, l === this.ov && (this.$t({
                    [Li]: [ku]
                }), this.R.error("Feature flag request failed", _), this.Wv() && this.Dv(!0), this.Bv(u, "error")), c()
            };
        let h = (t = this.Br.requestMaxRetries) !== null && t !== void 0 ? t : 1;
        const g = () => h > 0 && l === this.ov,
            m = () => {
                if (l !== this.ov || !this.Gl || this.Br.remoteRequestsDisabled) return this.rv = !1, this.Bv(u, "skipped"), void c();
                try {
                    s.sendRequest(a, {
                        target: "flags",
                        method: "POST",
                        body: i,
                        compression: this.Br.compression,
                        sentAt: "body",
                        timeoutMs: this.Br.requestTimeoutMs
                    }).then(_ => {
                        if ((y => kg.includes(y.statusCode) || (b => b.statusCode === 0 && b.error instanceof Error && b.error.name === "AbortError")(y))(_) && g()) return h--, void setTimeout(m, 500);
                        p(_)
                    }).catch(d)
                } catch (_) {
                    d(_)
                }
            };
        m()
    }
    mv() {
        return Id(this.pv, 3)
    }
    ef(e) {
        this.pv = Md(e, this.pv, 3, () => this.R.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."))
    }
    if (e) {
        var t;
        return !this.sv && !this.getFlags().length && !(!((t = this.getFeatureFlagDetails(e)) === null || t === void 0) && t.failed)
    }
    getFeatureFlag(e, t = {}) {
        var s;
        if (t.fresh && !this.vv) return;
        if (this.if(e)) return void this.R.warn('getFeatureFlag for key "' + e + Zn);
        if (this.Qv()) return;
        const i = this.getFeatureFlagResult(e, t);
        return (s = i ? .variant) !== null && s !== void 0 ? s : i ? .enabled
    }
    getFeatureFlagDetails(e) {
        return this.getFlagsWithDetails()[e]
    }
    getFeatureFlagPayload(e) {
        const t = this.getFeatureFlagResult(e, {
            send_event: !1
        });
        return t ? .payload
    }
    getFeatureFlagResult(e, t = {}) {
        var s;
        if (t.fresh && !this.vv) return;
        if (this.if(e)) return void this.R.warn('getFeatureFlagResult for key "' + e + Zn);
        if (this.Qv()) return;
        const i = (s = this.Hv("$feature_flag_details")) === null || s === void 0 || (s = s[e]) === null || s === void 0 ? void 0 : s.failed,
            r = i ? void 0 : this.Hv(st),
            n = i ? void 0 : this.Hv(Xe),
            o = this.Hv(gt),
            a = !!o && {}.hasOwnProperty.call(o, e),
            l = a || !!r && e in r,
            u = a ? o[e] : r ? .[e],
            c = this.Hv(zt),
            p = c && {}.hasOwnProperty.call(c, e) ? c[e] : n ? .[e],
            d = String(u),
            h = this.Hv("$feature_flag_request_id") || void 0,
            g = this.Hv("$feature_flag_evaluated_at") || void 0;
        let m, _ = this.Hv("$flag_call_reported") || {};
        if (this.Br.deduplicateCallsPerSession) {
            var y;
            const K = (y = this.Gl) === null || y === void 0 || (y = y.session) === null || y === void 0 ? void 0 : y.sessionId,
                be = this.Hv(vi);
            K && K !== be && (_ = {}, m = K)
        }
        if (!t.send_event && "send_event" in t) m && this.$t({
            [St]: _,
            [vi]: m
        });
        else {
            var b, w, P;
            const K = !(!((b = this.Gl) === null || b === void 0) && b.canCapture),
                be = !K && !(!((w = this.Gl) === null || w === void 0) && w.isRateLimited);
            var E;
            if (be ? this.hv.delete(e) : (K && Object.keys(_).length > 0 && (_ = {}, this.$t({
                    [St]: _
                })), !((E = _[e]) === null || E === void 0) && E.includes(d) || this.nf(e, d)), be && !(!((P = _[e]) === null || P === void 0) && P.includes(d))) {
                var R, T, O, L, D, U, z, j, Z, I, J, Q, ee;
                M(_[e]) ? _[e].push(d) : _[e] = [d], this.$t(v({
                    [St]: _
                }, m ? {
                    [vi]: m
                } : {}));
                const Y = this.getFeatureFlagDetails(e),
                    Oe = [...(R = this.Hv("$feature_flag_errors")) !== null && R !== void 0 ? R : []];
                k(u) && Oe.push(Y ? .failed ? "evaluation_failed" : "flag_missing");
                const pe = {
                    $feature_flag: e,
                    $feature_flag_response: u,
                    $feature_flag_payload: p ? ? null,
                    $feature_flag_request_id: h,
                    $feature_flag_evaluated_at: g,
                    $feature_flag_bootstrapped_response: (T = (O = this.Br.bootstrap) === null || O === void 0 || (O = O.featureFlags) === null || O === void 0 ? void 0 : O[e]) !== null && T !== void 0 ? T : null,
                    $feature_flag_bootstrapped_payload: (L = (D = this.Br.bootstrap) === null || D === void 0 || (D = D.featureFlagPayloads) === null || D === void 0 ? void 0 : D[e]) !== null && L !== void 0 ? L : null,
                    $used_bootstrap_value: !this.vv
                };
                k(Y == null || (U = Y.metadata) === null || U === void 0 ? void 0 : U.has_experiment) || (pe.$feature_flag_has_experiment = Y.metadata.has_experiment), k(Y == null || (z = Y.metadata) === null || z === void 0 ? void 0 : z.version) || (pe.$feature_flag_version = Y.metadata.version);
                const te = (j = Y == null || (Z = Y.reason) === null || Z === void 0 ? void 0 : Z.description) !== null && j !== void 0 ? j : Y == null || (I = Y.reason) === null || I === void 0 ? void 0 : I.code;
                te && (pe.$feature_flag_reason = te), !(Y == null || (J = Y.metadata) === null || J === void 0) && J.id && (pe.$feature_flag_id = Y.metadata.id), k(Y ? .original_variant) && k(Y ? .original_enabled) || (pe.$feature_flag_original_response = k(Y.original_variant) ? Y.original_enabled : Y.original_variant), !(Y == null || (Q = Y.metadata) === null || Q === void 0) && Q.original_payload && (pe.$feature_flag_original_payload = Y == null || (ee = Y.metadata) === null || ee === void 0 ? void 0 : ee.original_payload), Oe.length && (pe.$feature_flag_error = Oe.join(",")), this.sf(pe) || (this.rf(e, d), this.nf(e, d))
            } else m && this.$t({
                [St]: _,
                [vi]: m
            })
        }
        return l ? {
            key: e,
            enabled: !!u,
            variant: typeof u == "string" ? u : void 0,
            payload: rl(p)
        } : void 0
    }
    sf(e) {
        try {
            var t;
            return ((t = this.Gl) === null || t === void 0 ? void 0 : t.capture("$feature_flag_called", e)) !== !1
        } catch (s) {
            return this.R.error("Failed to capture feature flag call", s), !0
        }
    }
    nf(e, t) {
        this.hv.set(e, {
            value: t,
            context: this.tf()
        })
    }
    tf() {
        var e, t, s;
        return {
            distinctId: (e = this.Gl) === null || e === void 0 ? void 0 : e.distinctId,
            groups: v({}, (t = this.Gl) === null || t === void 0 ? void 0 : t.groups),
            sessionId: this.Br.deduplicateCallsPerSession ? (s = this.Gl) === null || s === void 0 || (s = s.session) === null || s === void 0 ? void 0 : s.sessionId : void 0
        }
    }
    rf(e, t) {
        const s = this.Hv("$flag_call_reported") || {},
            i = s[e];
        M(i) && i.includes(t) && (s[e] = i.filter(r => r !== t), this.$t({
            [St]: s
        }))
    }
    getRemoteConfigPayload(e, t) {
        this.lf(e, t)
    }
    lf(e, t) {
        var s = this;
        return de(function*() {
            const i = s.Gl;
            if (!i) return;
            const r = {
                    distinct_id: i.distinctId,
                    token: i.projectToken,
                    person_properties: {
                        $lib: i.library.name,
                        $lib_version: i.library.version
                    }
                },
                n = s.Jv();
            n.length && (r.evaluation_contexts = n);
            const o = s.Zv();
            let a;
            k(o) || (r.flag_keys = o);
            try {
                var l;
                const u = (l = (yield i.sendRequest("/flags/?v=2", {
                    target: "flags",
                    method: "POST",
                    body: r,
                    compression: s.Br.compression,
                    sentAt: "body",
                    timeoutMs: s.Br.requestTimeoutMs
                })).json) === null || l === void 0 ? void 0 : l.featureFlagPayloads;
                a = u ? .[e] || void 0
            } catch (u) {
                return void s.R.error("Remote config feature flag request failed", u)
            }
            try {
                t(a)
            } catch (u) {
                s.R.error("Remote config feature flag callback failed", u)
            }
        })()
    }
    isFeatureEnabled(e, t = {}) {
        if (t.fresh && !this.vv) return t.defaultValue;
        if (this.if(e)) return this.R.warn('isFeatureEnabled for key "' + e + Zn), t.defaultValue;
        const s = this.getFeatureFlag(e, t);
        return k(s) ? t.defaultValue : !!s
    }
    addFeatureFlagsHandler(e) {
        this.featureFlagEventHandlers.push(e)
    }
    removeFeatureFlagsHandler(e) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(t => t !== e)
    }
    receivedFeatureFlags(e, t, s) {
        this.Kv(e, t, s)
    }
    Kv(e, t, s) {
        if (!this.Gl) return;
        var i, r;
        this.sv = !0, s ? .persist !== !1 && Eu(e, s) && (!((i = this.Tv) === null || i === void 0 || (r = i.reconcileFeatureFlagsBeforeMerge) === null || r === void 0) && r.call(i)) && this.Fv();
        const n = this.getFlagVariants(),
            o = !e.flags && M(e.featureFlags),
            a = ((l, u = {}, c = {}, p = {}, d, h = wu) => {
                const g = ((T, O) => {
                        const L = T.flags;
                        if (L) {
                            const D = Object.fromEntries(Object.keys(L).filter(z => !L[z].failed).map(z => {
                                    var j;
                                    return [z, (j = L[z].variant) !== null && j !== void 0 ? j : L[z].enabled]
                                })),
                                U = Object.fromEntries(Object.keys(L).filter(z => !L[z].failed && L[z].enabled).filter(z => {
                                    var j;
                                    return !k((j = L[z].metadata) === null || j === void 0 ? void 0 : j.payload)
                                }).map(z => {
                                    var j;
                                    return [z, (j = L[z].metadata) === null || j === void 0 ? void 0 : j.payload]
                                }));
                            return v(v({}, T), {}, {
                                featureFlags: D,
                                featureFlagPayloads: U
                            })
                        }
                        return T.featureFlags && O.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), T
                    })(l, h),
                    m = g.flags,
                    _ = g.featureFlags,
                    y = g.featureFlagPayloads;
                if (!_) return;
                const b = l.requestId,
                    w = l.evaluatedAt;
                if (M(_)) {
                    h.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
                    const T = {};
                    if (_)
                        for (let O = 0; _.length > O; O++) T[_[O]] = !0;
                    return {
                        [kt]: _,
                        [st]: T,
                        [Je]: Su(p, _),
                        [Xe]: rs(c, p),
                        [Si]: !1
                    }
                }
                let P = _,
                    E = y,
                    R = m;
                if (Eu(l, d)) {
                    const T = D => ({}).hasOwnProperty.call(u, D) && !k(u[D]),
                        O = Object.keys(P),
                        L = E || {};
                    P = v(v({}, u), P), E = v(v({}, c), L), (d ? .partialResponse || m) && O.forEach(D => {
                        D in L || E == null || delete E[D]
                    }), R = m ? v(v({}, p), Object.fromEntries(Object.entries(m).filter(([D, U]) => !U.failed || !T(D)))) : Su(p, O)
                }
                return v(v({
                    [kt]: Object.keys(Pu(P)),
                    [st]: P || {},
                    [Xe]: E || {},
                    [Je]: R || {},
                    [Si]: l.minimalFlagCalledEvents === !0
                }, b ? {
                    [us]: b
                } : {}), w ? {
                    [Jt]: w
                } : {})
            })(e, n, o ? this.Hv("$feature_flag_payloads") || {} : this.getFlagPayloads(), o ? this.Hv("$feature_flag_details") || {} : this.getFlagsWithDetails(), s, this.R);
        if (a)
            if (s ? .persist === !1) {
                const l = !k(this.Gl.kv.get(st));
                this.Uv = a, l || this.$t(a)
            } else this.Fv(), this.Vv(a, e, !!s ? .partialResponse), this.$t(a);
        else t && this.Wv();
        t || (this.fv = !1), this.Dv(t)
    }
    override(e, t = !1) {
        this.R.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
            flags: e,
            suppressWarning: t
        })
    }
    overrideFeatureFlags(e) {
        this.af(e)
    }
    af(e) {
        if (this.Gl) {
            if (e === !1) return this.Dt([gt, zt]), this.Dv(), void is.info("All overrides cleared");
            if (M(e)) return this.$t({
                [gt]: $u(e)
            }), this.Dv(), void is.info("Flag overrides set", {
                flags: e
            });
            if (e && typeof e == "object" && ("flags" in e || "payloads" in e)) {
                var t;
                const s = e;
                this.Yd = !!((t = s.suppressWarning) !== null && t !== void 0 && t);
                const i = {},
                    r = s.flags,
                    n = s.payloads;
                return r && (i[gt] = M(r) ? $u(r) : r), n && (i[zt] = n), Object.keys(i).length && this.$t(i), r === !1 && n === !1 ? this.Dt([gt, zt]) : r === !1 ? this.Dt(gt) : n === !1 && this.Dt(zt), this.Dv(), r === !1 ? is.info("Flag overrides cleared") : r && is.info("Flag overrides set", {
                    flags: r
                }), void(n === !1 ? is.info("Payload overrides cleared") : n && is.info("Payload overrides set", {
                    payloads: n
                }))
            }
            if (e && typeof e == "object") return this.$t({
                [gt]: e
            }), this.Dv(), void is.info("Flag overrides set", {
                flags: e
            });
            this.R.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
                overrideOptions: e
            })
        } else this.R.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
    }
    onFeatureFlags(e) {
        if (this.addFeatureFlagsHandler(e), this.sv) {
            const {
                flags: t,
                flagVariants: s
            } = this.uf();
            try {
                e(t, s)
            } catch (i) {
                this.R.error("Error while running feature flags callback", i)
            }
        }
        return () => this.removeFeatureFlagsHandler(e)
    }
    updateEarlyAccessFeatureEnrollment(e, t, s) {
        var i, r;
        const n = (this.Hv("$early_access_features") || []).find(h => h.flagKey === e),
            o = {
                [`$feature_enrollment/${e}`]: t
            },
            a = {
                $feature_flag: e,
                $feature_enrollment: t,
                $set: o
            };
        n && (a.$early_access_feature_name = n.name), s && (a.$feature_enrollment_stage = s);
        const l = v(v({}, this.getFlagVariants()), {}, {
                [e]: t
            }),
            u = v({}, this.Hv(Je)),
            c = (i = u[e]) === null || i === void 0 ? void 0 : i.failed,
            p = v({}, this.Hv(Xe));
        c && (delete u[e], delete p[e]), (r = this.Tv) === null || r === void 0 || r.markCrossTabFeatureFlagChanges(v(v({
            $active_feature_flags: [e],
            $enabled_feature_flags: [e]
        }, c ? {
            $feature_flag_details: [e],
            $feature_flag_payloads: [e]
        } : {}), {}, {
            $stored_person_properties: Object.keys(o)
        })), this.$t(v(v({
            [kt]: Object.keys(Pu(l)),
            [st]: l
        }, c ? {
            [Je]: u,
            [Xe]: p
        } : {}), {}, {
            [Wt]: v(v({}, this.Hv("$stored_person_properties") || {}), o)
        })), this.Dv();
        try {
            var d;
            (d = this.Gl) === null || d === void 0 || d.capture("$feature_enrollment_update", a)
        } catch (h) {
            this.R.error("Failed to capture early access feature enrollment", h)
        }
    }
    getEarlyAccessFeatures(e, t = !1, s) {
        const i = this.Hv($o);
        !i || t ? this.cf(e, s) : e(i)
    }
    cf(e, t) {
        var s = this;
        return de(function*() {
            const i = s.Gl;
            if (!i) return;
            const r = t ? `&${t.map(o=>`stage=${o}`).join("&")}` : "";
            let n;
            try {
                const o = yield i.sendRequest(`/api/early_access_features/?token=${i.projectToken}${r}`, {
                    target: "api",
                    method: "GET",
                    sentAt: "query"
                });
                if (!o.json) return;
                n = o.json.earlyAccessFeatures, s.$t({
                    [$o]: n
                })
            } catch (o) {
                return void s.R.error("Early access feature request failed", o)
            }
            try {
                e(n)
            } catch (o) {
                s.R.error("Early access feature callback failed", o)
            }
        })()
    }
    uf() {
        const e = this.getFlags(),
            t = this.getFlagVariants();
        return {
            flags: e.filter(s => t[s]),
            flagVariants: Object.keys(t).filter(s => t[s]).reduce((s, i) => (s[i] = t[i], s), {})
        }
    }
    Dv(e) {
        this.Lv();
        const {
            flags: t,
            flagVariants: s
        } = this.uf(), i = this.uv;
        this.uv = !0, this.featureFlagEventHandlers.forEach(r => {
            try {
                r(t, s, {
                    errorsLoading: e
                })
            } catch (n) {
                this.R.error("Error while running feature flags callback", n)
            }
        }), this.uv = i
    }
    setPersonPropertiesForFlags(e, t = !0) {
        this.hf(e, t)
    }
    hf(e, t = !0) {
        const s = this.Hv("$stored_person_properties") || {},
            i = e ? .$set || (e ? .$set_once ? {} : e),
            r = e ? .$set_once,
            n = {};
        if (r)
            for (const o in r)({}).hasOwnProperty.call(r, o) && (o in s || (n[o] = r[o]));
        this.$t({
            [Wt]: v(v(v({}, s), n), i)
        }), t && this.reloadFeatureFlags()
    }
    unsetPersonPropertiesForFlags(e, t = !0) {
        const s = v({}, this.Hv("$stored_person_properties") || {});
        e.forEach(i => {
            delete s[i]
        }), this.$t({
            [Wt]: s
        }), t && this.reloadFeatureFlags()
    }
    resetPersonPropertiesForFlags(e = !0) {
        this.Dt(Wt), e && this.reloadFeatureFlags()
    }
    setGroupPropertiesForFlags(e, t = !0) {
        const s = this.Hv("$stored_group_properties") || {},
            i = v({}, s);
        for (const r of Object.keys(e)) i[r] = v(v({}, s[r]), e[r]);
        this.$t({
            [qt]: i
        }), t && this.reloadFeatureFlags()
    }
    resetGroupPropertiesForFlags(e) {
        if (e) {
            const t = this.Hv("$stored_group_properties") || {};
            this.$t({
                [qt]: v(v({}, t), {}, {
                    [e]: {}
                })
            })
        } else this.Dt(qt)
    }
    reset() {
        this.ov++, this.Bv(this.iv, "cancelled"), this.Bv(this.nv, "cancelled"), this.av = !1, this.Xd = {}, this.tv = {}, this.Uv = void 0, this.sv = !1, this.lv = !1, this.vv = !1, this.$anon_distinct_id = void 0, this.zv(), this.Yd = !1, this.pv = 0, this.hv = new Map
    }
};
const Tu = ve("[FeatureFlags]");
var $g = class {
    constructor(e, t = !1) {
        this.df = !1, this.update(e, t)
    }
    update(e, t) {
        this.vf = ((s, i) => {
            var r, n, o, a, l, u, c, p;
            return {
                bootstrap: {
                    featureFlags: (r = (n = s.bootstrap) === null || n === void 0 ? void 0 : n.featureFlags) !== null && r !== void 0 ? r : void 0,
                    featureFlagPayloads: (o = (a = s.bootstrap) === null || a === void 0 ? void 0 : a.featureFlagPayloads) !== null && o !== void 0 ? o : void 0
                },
                remoteRequestsDisabled: i,
                featureFlagsDisabled: !!s.advanced_disable_feature_flags,
                onlyEvaluateSurveyFeatureFlags: !!s.advanced_only_evaluate_survey_feature_flags,
                deduplicateCallsPerSession: !!s.advanced_feature_flags_dedup_per_session,
                cacheTtlMs: s.feature_flag_cache_ttl_ms,
                refreshIntervalMs: (l = s.remote_config_refresh_interval_ms) !== null && l !== void 0 ? l : 3e5,
                idleRefreshBackoff: k(s.remote_config_refresh_interval_ms),
                requestTimeoutMs: s.feature_flag_request_timeout_ms,
                requestMaxRetries: Math.max(0, (u = s.feature_flag_request_max_retries) !== null && u !== void 0 ? u : 1),
                compression: s.disable_compression ? void 0 : "best-available",
                evaluationContexts: (c = (p = s.evaluation_contexts) !== null && p !== void 0 ? p : s.evaluation_environments) !== null && c !== void 0 ? c : [],
                flagKeys: M(s.flag_keys) ? s.flag_keys : void 0
            }
        })(e, t), !e.evaluation_environments || e.evaluation_contexts || this.df || (Tu.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this.df = !0), k(e.flag_keys) || M(e.flag_keys) || Tu.error("Invalid flag_keys found:", e.flag_keys, "Expected array of non-empty strings")
    }
    get() {
        return this.vf
    }
};
const Ou = e => Js(e) && (e.name === "RangeError" && e.message.indexOf("Maximum call stack size exceeded") === 0 || e.name === "InternalError" && e.message === "too much recursion"),
    vt = ve("[Error tracking]"),
    Ko = "webkit-masked-url:",
    Pg = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
    }, {
        value: "No response from target",
        exact: !0
    }],
    Tg = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Ko],
    Og = ["__firefox__", "__gCrWeb"];

function Fu(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var s = 0, i = Array(t); t > s; s++) i[s] = e[s];
    return i
}

function Fg(e, t) {
    return (function(s) {
        if (Array.isArray(s)) return s
    })(e) || (function(s, i) {
        var r = s == null ? null : typeof Symbol < "u" && s[Symbol.iterator] || s["@@iterator"];
        if (r != null) {
            var n, o, a, l, u = [],
                c = !0,
                p = !1;
            try {
                if (a = (r = r.call(s)).next, i !== 0)
                    for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== i); c = !0);
            } catch (d) {
                p = !0, o = d
            } finally {
                try {
                    if (!c && r.return != null && (l = r.return(), Object(l) !== l)) return
                } finally {
                    if (p) throw o
                }
            }
            return u
        }
    })(e, t) || (function(s, i) {
        if (s) {
            if (typeof s == "string") return Fu(s, i);
            var r = {}.toString.call(s).slice(8, -1);
            return r === "Object" && s.constructor && (r = s.constructor.name), r === "Map" || r === "Set" ? Array.from(s) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Fu(s, i) : void 0
        }
    })(e, t) || (function() {
        throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    })()
}
const yh = Object.entries,
    Rg = Object.keys,
    Ru = Object.setPrototypeOf,
    Cg = Object.isFrozen,
    bh = Object.getPrototypeOf,
    wh = Object.getOwnPropertyDescriptor;
let Be = Object.freeze,
    Ce = Object.seal,
    Gt = Object.create,
    xh = typeof Reflect < "u" && Reflect,
    Hr = xh.apply,
    Xo = xh.construct;
Be || (Be = function(e) {
    return e
}), Ce || (Ce = function(e) {
    return e
}), Hr || (Hr = function(e, t) {
    for (var s = arguments.length, i = new Array(s > 2 ? s - 2 : 0), r = 2; s > r; r++) i[r - 2] = arguments[r];
    return e.apply(t, i)
}), Xo || (Xo = function(e) {
    for (var t = arguments.length, s = new Array(t > 1 ? t - 1 : 0), i = 1; t > i; i++) s[i - 1] = arguments[i];
    return new e(...s)
});
const Rt = ke([].forEach),
    Ag = ke([].lastIndexOf),
    Cu = ke([].pop),
    pi = ke([].push),
    Ig = ke([].slice),
    Mg = ke([].splice),
    Ns = Array.isArray,
    Qn = kh(Set),
    eo = ke(Set.prototype.add),
    fi = ke(Set.prototype.has),
    as = ke("".toLowerCase),
    to = ke("".toString),
    Lg = ke("".match),
    cr = ke("".replace),
    so = ke("".indexOf),
    Dg = ke("".trim),
    Bg = ke(0.toString),
    Ng = ke(Boolean.prototype.toString),
    Au = typeof BigInt > "u" ? null : ke(BigInt.prototype.toString),
    Iu = typeof Symbol > "u" ? null : ke(Symbol.prototype.toString),
    ze = ke({}.hasOwnProperty),
    dr = ke({}.toString),
    jg = /t/.test,
    Le = function(e, t) {
        return e instanceof RegExp && (e.lastIndex = 0), Hr(jg, e, [t])
    },
    Ct = kh(TypeError);

function ke(e) {
    return function(t) {
        for (var s = arguments.length, i = new Array(s > 1 ? s - 1 : 0), r = 1; s > r; r++) i[r - 1] = arguments[r];
        return Hr(e, t, i)
    }
}

function kh(e) {
    return function() {
        for (var t = arguments.length, s = new Array(t), i = 0; t > i; i++) s[i] = arguments[i];
        return Xo(e, s)
    }
}

function ue(e, t) {
    let s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : as;
    if (Ru && Ru(e, null), !Ns(t)) return e;
    let i = t.length;
    for (; i--;) {
        let r = t[i];
        if (typeof r == "string") {
            const n = s(r);
            n !== r && (Cg(t) || (t[i] = n), r = n)
        }
        e[r] = !0
    }
    return e
}

function Hg(e) {
    for (let t = 0; e.length > t; t++) ze(e, t) || (e[t] = null);
    return e
}

function zr(e) {
    const t = Gt(null);
    for (const i of yh(e)) {
        var s = Fg(i, 2);
        const r = s[0],
            n = s[1];
        ze(e, r) && (t[r] = Ns(n) ? Hg(n) : n && typeof n == "object" && n.constructor === Object ? zr(n) : n)
    }
    return t
}

function bi(e) {
    const t = Gt(null),
        s = Rg(e);
    let i = s.length;
    for (; i--;) t[s[i]] = e[s[i]];
    return t
}

function at(e, t) {
    for (; e !== null;) {
        const s = wh(e, t);
        if (s) {
            if (s.get) return ke(s.get);
            if (typeof s.value == "function") return ke(s.value)
        }
        e = bh(e)
    }
    return function() {
        return null
    }
}
const Mu = Be(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
    io = Be(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
    ro = Be(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
    zg = Be(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
    no = Be(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
    Ug = Be(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
    Lu = Be(["#text"]),
    Du = Be(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "command", "commandfor", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"]),
    oo = Be(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dominant-baseline", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "pointer-events", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-orientation", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "vector-effect", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
    Bu = Be(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
    hr = Be(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
    Gg = Ce(/{{[\w\W]*|^[\w\W]*}}/g),
    qg = Ce(/<%[\w\W]*|^[\w\W]*%>/g),
    Wg = Ce(/\${[\w\W]*/g),
    Vg = Ce(/{{|}}|\${|<%|%>|&lt;%|%&gt;/),
    Jg = Ce(/^data-[\-\w.\u00B7-\uFFFF]+$/),
    Kg = Ce(/^aria-[\-\w]+$/),
    Nu = Ce(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
    Xg = Ce(/^(?:\w+script|data):/i),
    Yg = Ce(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
    Zg = Ce(/^html$/i),
    Qg = Ce(/^[a-z][.\w]*(-[.\w]+)+$/i),
    ao = Ce(/<[/\w!]/g),
    ju = Ce(/<[/\w]/g),
    e_ = Ce(/<\/no(script|embed|frames)/i),
    Hu = Ce(/\/>/i),
    t_ = Ce(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),
    s_ = Ce(/^[\r\n\t ]+/),
    i_ = Be(ue({}, ["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"])),
    r_ = function() {
        return typeof window > "u" ? null : window
    },
    Ht = function(e, t, s, i) {
        return ze(e, t) && Ns(e[t]) ? ue(i.base ? bi(i.base) : {}, e[t], i.transform) : s
    },
    lo = function(e, t, s) {
        const i = ze(e, t) ? e[t] : void 0;
        return i && typeof i == "object" ? zr(i) : s
    };
var n_ = (function e() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : r_();
    const s = f => e(f);
    if (s.version = "3.4.18", s.removed = [], !t || !t.document || t.document.nodeType !== 9 || !t.Element) return s.isSupported = !1, s;
    let i = t.document;
    const r = i,
        n = r.currentScript,
        o = t.HTMLTemplateElement,
        a = t.Node,
        l = t.NodeFilter,
        u = t.DOMParser,
        c = t.trustedTypes,
        p = t.Element.prototype,
        d = at(p, "cloneNode"),
        h = at(p, "remove"),
        g = at(p, "removeAttributeNode"),
        m = at(p, "nextSibling"),
        _ = at(p, "childNodes"),
        y = at(p, "parentNode"),
        b = at(p, "shadowRoot"),
        w = at(p, "attributes"),
        P = a && a.prototype ? at(a.prototype, "nodeType") : null,
        E = a && a.prototype ? at(a.prototype, "nodeName") : null,
        R = a && a.prototype ? at(a.prototype, "ownerDocument") : null,
        T = function(f) {
            return P ? P(f) : f.nodeType
        },
        O = function(f) {
            return E ? E(f) : f.nodeName
        },
        L = (function(f) {
            for (; f !== null;) {
                const S = wh(f, "namespaceURI");
                if (S) return S.get ? ke(S.get) : null;
                f = bh(f)
            }
            return null
        })(p),
        D = function(f) {
            return L ? L(f) : f.namespaceURI
        };
    if (typeof o == "function") {
        const f = i.createElement("template");
        f.content && f.content.ownerDocument && (i = f.content.ownerDocument)
    }
    let U, z, j = "",
        Z = !1,
        I = 0;
    const J = function() {
            if (I > 0) throw Ct('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')
        },
        Q = function(f) {
            J(), I++;
            try {
                return U.createHTML(f)
            } finally {
                I--
            }
        },
        ee = function(f) {
            return U && Zr ? Q(f) : f
        },
        K = i.implementation,
        be = i.createNodeIterator,
        Y = i.createDocumentFragment,
        Oe = i.getElementsByTagName,
        pe = r.importNode;
    let te = {
        afterSanitizeAttributes: [],
        afterSanitizeElements: [],
        afterSanitizeShadowDOM: [],
        beforeSanitizeAttributes: [],
        beforeSanitizeElements: [],
        beforeSanitizeShadowDOM: [],
        uponSanitizeAttribute: [],
        uponSanitizeElement: [],
        uponSanitizeShadowNode: []
    };
    s.isSupported = typeof yh == "function" && typeof y == "function" && K && K.createHTMLDocument !== void 0;
    const Ae = Gg,
        nt = qg,
        Bt = Wg,
        We = Jg,
        ot = Kg,
        $t = Xg,
        ps = Yg,
        yt = Qg;
    let Ni = Nu,
        ye = null;
    const Ks = ue({}, [...Mu, ...io, ...ro, ...no, ...Lu]);
    let le = null;
    const Xs = ue({}, [...Du, ...oo, ...Bu, ...hr]);
    let tt = null,
        Pt = null,
        Ys = null;
    const ht = Object.seal(Gt(null, {
        tagCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        },
        attributeCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        }
    }));
    let Zs = !0,
        Xt = !0,
        wa = !1,
        Kr = !0,
        Tt = !1,
        Yt = !0,
        Zt = !1,
        Xr = !1,
        ji = null,
        Hi = null,
        Yr = !1,
        fs = !1,
        zi = !1,
        Zr = !1,
        xa = !0,
        ka = !1;
    const Sa = "user-content-";
    let Qr = !0,
        en = !1,
        Qt = null,
        vs = !1,
        es = null;
    const Ea = ue({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp"]);
    let $a = null;
    const Pa = ue({}, ["audio", "video", "img", "source", "image", "track"]);
    let Ta = null;
    const Oa = ue({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
        Ui = "http://www.w3.org/1998/Math/MathML",
        Gi = "http://www.w3.org/2000/svg",
        bt = "http://www.w3.org/1999/xhtml";
    let gs = bt,
        tn = !1,
        Fa = null;
    const Fh = ue({}, [Ui, Gi, bt], to),
        Rh = Be(ue({}, ["mi", "mo", "mn", "ms", "mtext"]));
    let sn = null;
    const Ch = Be(ue({}, ["annotation-xml"]));
    let rn = null;
    const Ah = Be(Gt(null)),
        Ih = ue({}, ["title", "style", "font", "a", "script"]);
    let Qs = null;
    const Mh = ["application/xhtml+xml", "text/html"];
    let $e = null,
        qi = null;
    const Lh = i.createElement("form"),
        Ra = function(f) {
            return f instanceof RegExp || f instanceof Function
        },
        nn = function() {
            let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
            f && typeof f == "object" || (f = {}), f = zr(f), Qs = Mh.indexOf(f.PARSER_MEDIA_TYPE) === -1 ? "text/html" : f.PARSER_MEDIA_TYPE, $e = Qs === "application/xhtml+xml" ? to : as, ye = Ht(f, "ALLOWED_TAGS", Ks, {
                transform: $e
            }), le = Ht(f, "ALLOWED_ATTR", Xs, {
                transform: $e
            }), Fa = Ht(f, "ALLOWED_NAMESPACES", Fh, {
                transform: to
            }), Ta = Ht(f, "ADD_URI_SAFE_ATTR", Oa, {
                transform: $e,
                base: Oa
            }), $a = Ht(f, "ADD_DATA_URI_TAGS", Pa, {
                transform: $e,
                base: Pa
            }), es = Ht(f, "FORBID_CONTENTS", Ea, {
                transform: $e
            }), Pt = Ht(f, "FORBID_TAGS", Gt(null), {
                transform: $e
            }), Ys = Ht(f, "FORBID_ATTR", Gt(null), {
                transform: $e
            }), vs = !!ze(f, "USE_PROFILES") && (f.USE_PROFILES && typeof f.USE_PROFILES == "object" ? zr(f.USE_PROFILES) : f.USE_PROFILES), Zs = f.ALLOW_ARIA_ATTR !== !1, Xt = f.ALLOW_DATA_ATTR !== !1, wa = f.ALLOW_UNKNOWN_PROTOCOLS || !1, Kr = f.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Tt = f.SAFE_FOR_TEMPLATES || !1, Yt = f.SAFE_FOR_XML !== !1, Zt = f.WHOLE_DOCUMENT || !1, fs = f.RETURN_DOM || !1, zi = f.RETURN_DOM_FRAGMENT || !1, Zr = f.RETURN_TRUSTED_TYPE || !1, Yr = f.FORCE_BODY || !1, xa = f.SANITIZE_DOM !== !1, ka = f.SANITIZE_NAMED_PROPS || !1, Qr = f.KEEP_CONTENT !== !1, en = f.IN_PLACE || !1, Ni = (function($) {
                if (!$) return !1;
                try {
                    return Le($, ""), !0
                } catch {
                    return !1
                }
            })(f.ALLOWED_URI_REGEXP) ? f.ALLOWED_URI_REGEXP : Nu, gs = typeof f.NAMESPACE == "string" ? f.NAMESPACE : bt, sn = lo(f, "MATHML_TEXT_INTEGRATION_POINTS", Rh), rn = lo(f, "HTML_INTEGRATION_POINTS", Ch);
            const S = lo(f, "CUSTOM_ELEMENT_HANDLING", Ah);
            if (tt = Gt(null), ze(S, "tagNameCheck") && Ra(S.tagNameCheck) && (tt.tagNameCheck = S.tagNameCheck), ze(S, "attributeNameCheck") && Ra(S.attributeNameCheck) && (tt.attributeNameCheck = S.attributeNameCheck), ze(S, "allowCustomizedBuiltInElements") && typeof S.allowCustomizedBuiltInElements == "boolean" && (tt.allowCustomizedBuiltInElements = S.allowCustomizedBuiltInElements), Ce(tt), Tt && (Xt = !1), zi && (fs = !0), vs && ((ze(f, "ALLOWED_TAGS") || ze(f, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), ye = ue({}, Lu), le = Gt(null), vs.html === !0 && (ue(ye, Mu), ue(le, Du)), vs.svg === !0 && (ue(ye, io), ue(le, oo), ue(le, hr)), vs.svgFilters === !0 && (ue(ye, ro), ue(le, oo), ue(le, hr)), vs.mathMl === !0 && (ue(ye, no), ue(le, Bu), ue(le, hr))), ht.tagCheck = null, ht.attributeCheck = null, ze(f, "ADD_TAGS") && (typeof f.ADD_TAGS == "function" ? ht.tagCheck = f.ADD_TAGS : Ns(f.ADD_TAGS) && (ye === Ks && (ye = bi(ye)), ue(ye, f.ADD_TAGS, $e))), ze(f, "ADD_ATTR") && (typeof f.ADD_ATTR == "function" ? ht.attributeCheck = f.ADD_ATTR : Ns(f.ADD_ATTR) && (le === Xs && (le = bi(le)), ue(le, f.ADD_ATTR, $e))), ze(f, "ADD_FORBID_CONTENTS") && Ns(f.ADD_FORBID_CONTENTS) && (es === Ea && (es = bi(es)), ue(es, f.ADD_FORBID_CONTENTS, $e)), Qr && (ye["#text"] = !0), Zt && ue(ye, ["html", "head", "body"]), ye.table && (ye.tbody = !0, delete Pt.tbody), f.TRUSTED_TYPES_POLICY) {
                if (typeof f.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ct('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                if (typeof f.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ct('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                const $ = U;
                U = f.TRUSTED_TYPES_POLICY;
                try {
                    j = Q("")
                } catch (A) {
                    throw U = $, A
                }
            } else f.TRUSTED_TYPES_POLICY === null ? (U = void 0, j = "") : (U === void 0 && (Z || (z = (function($, A) {
                if (typeof $ != "object" || typeof $.createPolicy != "function") return null;
                let N = null;
                const H = "data-tt-policy-suffix";
                A && A.hasAttribute(H) && (N = A.getAttribute(H));
                const X = "dompurify" + (N ? "#" + N : "");
                try {
                    return $.createPolicy(X, {
                        createHTML: Se => Se,
                        createScriptURL: Se => Se
                    })
                } catch {
                    return console.warn("TrustedTypes policy " + X + " could not be created."), null
                }
            })(c, n), Z = !0), U = z), U && typeof j == "string" && (j = Q("")));
            qi = Be(f)
        },
        Ca = ue({}, [...io, ...ro, ...zg]),
        Aa = ue({}, [...no, ...Ug]),
        Nt = function(f) {
            pi(s.removed, {
                element: f
            });
            try {
                y(f).removeChild(f)
            } catch {
                if (h(f), !y(f)) throw Ct("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")
            }
        },
        Ia = function(f, S, $) {
            try {
                g(f, S)
            } catch {
                try {
                    f.removeAttribute($)
                } catch {}
            }
        },
        on = function(f) {
            un(f);
            const S = _(f);
            S && Rt(Ig(S), $ => {
                try {
                    h($)
                } catch {}
            }), T(f) === 1 && an(f, !1)
        },
        ei = function(f, S, $) {
            if (!$) try {
                $ = S.getAttributeNode(f)
            } catch {
                $ = null
            }
            if (pi(s.removed, {
                    attribute: $ || null,
                    from: S
                }), $) Ia(S, $, f);
            else try {
                S.removeAttribute(f)
            } catch {}
            if (f === "is")
                if (fs || zi) try {
                    Nt(S)
                } catch {} else try {
                    S.setAttribute(f, "")
                } catch {}
        },
        an = function(f, S) {
            const $ = w(f);
            if ($)
                for (let A = $.length - 1; A >= 0; --A) {
                    const N = $[A],
                        H = N && N.name;
                    typeof H != "string" || S && le[$e(H)] || Ia(f, N, H)
                }
        },
        ln = function(f, S) {
            let $ = arguments.length > 2 && arguments[2] !== void 0 && arguments[2];
            const A = [f];
            for (; A.length > 0;) {
                const N = A.pop();
                if (S(N) === !1) continue;
                if ($ && T(N) === 1) {
                    const X = b(N);
                    _s(X) && A.push(X)
                }
                const H = _(N);
                if (H)
                    for (let X = H.length - 1; X >= 0; --X) A.push(H[X])
            }
        },
        un = function(f) {
            ln(f, S => {
                T(S) === 1 && an(S, !0)
            })
        },
        cn = function(f) {
            const S = [];
            return ln(f, $ => {
                S.push($)
            }, !0), S
        },
        Ma = function(f, S) {
            let $ = !1;
            return Rt(s.removed, A => {
                A.element && ($ = $ || A.element === f, un(A.element))
            }), (function(A, N) {
                const H = Qn();
                Rt(cn(A), X => {
                    T(X) === 1 && eo(H, X)
                }), Rt(N, X => {
                    T(X) !== 1 || fi(H, X) || an(X, !0)
                })
            })(f, S), $
        },
        Dh = function(f, S, $, A) {
            const N = Wi(f);
            let H;
            for (; H = N.nextNode();) fi(A, H) && !fi(Qt, H) && (S && pt(te.uponSanitizeShadowNode, H, null), fn(H, $))
        },
        La = function(f, S) {
            return !!Yt && (f === "patchsrc" || f === "for" && S !== "label" && S !== "output")
        },
        Da = function(f) {
            let S = null,
                $ = null;
            if (Yr) f = "<remove></remove>" + f;
            else {
                const H = Lg(f, s_);
                $ = H && H[0]
            }
            Qs === "application/xhtml+xml" && gs === bt && (f = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + f + "</body></html>");
            const A = U ? Q(f) : f;
            if (gs === bt) try {
                S = new u().parseFromString(A, Qs)
            } catch {}
            if (!S || !S.documentElement) {
                S = K.createDocument(gs, "template", null);
                try {
                    S.documentElement.innerHTML = tn ? j : A
                } catch {}
            }
            const N = S.body || S.documentElement;
            return f && $ && N.insertBefore(i.createTextNode($), N.childNodes[0] || null), gs === bt ? Oe.call(S, Zt ? "html" : "body")[0] : Zt ? S.documentElement : N
        },
        Wi = function(f) {
            let S = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
            const $ = R ? R(f) : f.ownerDocument;
            return be.call($ || f, f, (S ? 0 : l.SHOW_ELEMENT) | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null)
        },
        dn = function(f) {
            return f = cr(f, Ae, " "), f = cr(f, nt, " "), cr(f, Bt, " ")
        },
        hn = function(f) {
            var S;
            pn(f);
            const $ = (S = f.querySelectorAll) === null || S === void 0 ? void 0 : S.call(f, "template");
            $ && Rt($, A => {
                _s(A.content) && hn(A.content)
            })
        },
        pn = function(f) {
            f.normalize();
            const S = Wi(f, !0);
            let $ = S.nextNode();
            for (; $;) $.data = dn($.data), $ = S.nextNode()
        },
        Vi = function(f) {
            const S = E ? E(f) : null;
            return typeof S == "string" && $e(S) === "form" && (typeof f.nodeName != "string" || typeof f.textContent != "string" || typeof f.removeChild != "function" || f.attributes !== w(f) || typeof f.removeAttribute != "function" || typeof f.removeAttributeNode != "function" || typeof f.getAttributeNode != "function" || typeof f.setAttribute != "function" || typeof f.namespaceURI != "string" || typeof f.insertBefore != "function" || typeof f.hasChildNodes != "function" || f.nodeType !== P(f) || f.childNodes !== _(f))
        },
        Ba = function(f) {
            if (!P || typeof f != "object" || f === null) return null;
            try {
                const S = P(f);
                return typeof S == "number" ? S : null
            } catch {
                return null
            }
        },
        _s = function(f) {
            return Ba(f) === 11
        },
        ti = function(f) {
            return Ba(f) !== null
        };

    function pt(f, S, $) {
        f.length !== 0 && Rt(f, A => {
            A.call(s, S, $, qi)
        })
    }
    const Ji = function(f, S) {
            if (f instanceof RegExp) return Le(f, S);
            if (f instanceof Function) {
                for (var $ = arguments.length, A = new Array($ > 2 ? $ - 2 : 0), N = 2; $ > N; N++) A[N - 2] = arguments[N];
                return !!f(S, ...A)
            }
            return !1
        },
        Na = function(f, S, $, A) {
            return f.length === 0 ? S : S === $ || S === A ? bi(S) : S
        },
        ms = function(f, S) {
            return f !== S && y(f) === null && (en && un(f), !0)
        },
        Bh = function(f, S) {
            if (Qt && eo(Qt, f), pt(te.beforeSanitizeElements, f, null), ms(f, S)) return !0;
            if (Vi(f)) return Nt(f), !0;
            const $ = $e(O(f)),
                A = T(f);
            if (ye = Na(te.uponSanitizeElement, ye, Ks, ji), pt(te.uponSanitizeElement, f, {
                    tagName: $,
                    allowedTags: ye
                }), ms(f, S)) return !0;
            if ((function(N, H, X) {
                    return !!(Yt && X === 1 && N.hasChildNodes() && !ti(N.firstElementChild) && Le(ao, N.textContent) && Le(ao, N.innerHTML)) || !!(Yt && i_[H] && X === 1 && D(N) === bt && (ti(N.firstElementChild) || typeof N.textContent == "string" && Le(ao, N.textContent))) || X === 7 || !(!Yt || X !== 8 || !Le(ju, N.data))
                })(f, $, A)) return Nt(f), !0;
            if (Pt[$] || !(ht.tagCheck instanceof Function && ht.tagCheck($)) && !ye[$]) {
                const N = (function(H, X, Se) {
                    if (!Pt[X] && Ha(X) && Ji(tt.tagNameCheck, X)) return !1;
                    if (Qr && !es[X] && !es[as(X)]) {
                        const Ne = y(H),
                            Pe = _(H);
                        if (Pe && Ne)
                            for (let Ee = Pe.length - 1; Ee >= 0; --Ee) {
                                const Me = H === Se ? d(Pe[Ee], !0) : Pe[Ee];
                                Ne.insertBefore(Me, m(H))
                            }
                    }
                    return Nt(H), !0
                })(f, $, S);
                return !(N !== !1 || (pt(te.afterSanitizeElements, f, null), !ms(f, S))) || N
            }
            if (A === 1 && !(function(N) {
                    const H = D(N),
                        X = as(O(N)),
                        Se = y(N);
                    let Ne = gs,
                        Pe = "template";
                    return Se && T(Se) === 1 && (Ne = D(Se), Pe = as(O(Se))), !!Fa[H] && (H === Gi ? (function(Ee, Me, oe) {
                        return Me === bt ? Ee === "svg" : Me === Ui ? Ee === "svg" && (oe === "annotation-xml" || sn[oe]) : !!Ca[Ee]
                    })(X, Ne, Pe) : H === Ui ? (function(Ee, Me, oe) {
                        return Me === bt ? Ee === "math" : Me === Gi ? Ee === "math" && rn[oe] : !!Aa[Ee]
                    })(X, Ne, Pe) : H === bt ? (function(Ee, Me, oe) {
                        return !(Me === Gi && !rn[oe]) && !(Me === Ui && !sn[oe]) && !Aa[Ee] && (Ih[Ee] || !Ca[Ee])
                    })(X, Ne, Pe) : Qs === "application/xhtml+xml")
                })(f) || ($ === "noscript" || $ === "noembed" || $ === "noframes") && Le(e_, f.innerHTML)) return Nt(f), !0;
            if (Tt && A === 3) {
                const N = f.textContent,
                    H = dn(N);
                N !== H && (pi(s.removed, {
                    element: f.cloneNode()
                }), f.textContent = H)
            }
            return pt(te.afterSanitizeElements, f, null), ms(f, S)
        },
        ja = function(f, S, $) {
            if (Ys[S] || La(S, f) || xa && (S === "id" || S === "name") && ($ in i || $ in Lh)) return !1;
            const A = le[S] || ht.attributeCheck instanceof Function && ht.attributeCheck(S, f);
            if (Xt && Le(We, S) || Zs && Le(ot, S)) return !0;
            if (!A) return Ha(f) && Ji(tt.tagNameCheck, f) && Ji(tt.attributeNameCheck, S, f) || S === "is" && tt.allowCustomizedBuiltInElements && Ji(tt.tagNameCheck, $);
            if (Ta[S]) return !0;
            const N = cr($, ps, "");
            return !(!Le(Ni, N) && (S !== "src" && S !== "xlink:href" && S !== "href" || f === "script" || so($, "data:") !== 0 || !$a[f]) && (!wa || Le($t, N)) && $)
        },
        Nh = ue({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"]),
        Ha = function(f) {
            return !Nh[as(f)] && Le(yt, f)
        },
        jh = function(f, S, $, A) {
            if (U && typeof c == "object" && typeof c.getAttributeType == "function" && !$) switch (c.getAttributeType(f, S)) {
                case "TrustedHTML":
                    return Q(A);
                case "TrustedScriptURL":
                    return (function(N) {
                        J(), I++;
                        try {
                            return U.createScriptURL(N)
                        } finally {
                            I--
                        }
                    })(A)
            }
            return A
        },
        Hh = function(f, S, $, A) {
            try {
                return $ ? f.setAttributeNS($, S, A) : f.setAttribute(S, A), !Vi(f) || (Nt(f), !1)
            } catch {
                return ei(S, f), !1
            }
        },
        za = function(f, S) {
            return !(!Yt || !Le(t_, S)) || as(f) === "attributename" && so(S, "href") !== -1
        },
        fn = function(f, S) {
            Bh(f, S), (function($, A) {
                if (pt(te.beforeSanitizeAttributes, $, null), ms($, A)) return;
                const N = $.attributes;
                if (!N || Vi($)) return;
                le = Na(te.uponSanitizeAttribute, le, Xs, Hi);
                const H = {
                    attrName: "",
                    attrValue: "",
                    keepAttr: !0,
                    allowedAttributes: le,
                    forceKeepAttr: void 0
                };
                let X = N.length;
                const Se = $e(O($));
                for (; X--;) {
                    const Ne = N[X],
                        Pe = Ne.name,
                        Ee = Ne.namespaceURI,
                        Me = Ne.value,
                        oe = $e(Pe),
                        Ie = Me;
                    let we = Pe === "value" ? Ie : Dg(Ie),
                        He = !1;
                    H.attrName = oe, H.attrValue = we, H.keepAttr = !0, H.forceKeepAttr = void 0, pt(te.uponSanitizeAttribute, $, H), we = H.attrValue, !ka || oe !== "id" && oe !== "name" || so(we, Sa) === 0 || (ei(Pe, $, Ne), we = Sa + we, He = !0), za(Pe, we) ? ei(Pe, $, Ne) : H.forceKeepAttr || (!H.keepAttr || !Kr && Le(Hu, we) ? ei(Pe, $, Ne) : (Tt && (we = dn(we)), ja(Se, oe, we) ? (we = jh(Se, oe, Ee, we), we !== Ie && Hh($, Pe, Ee, we) && He && Cu(s.removed)) : ei(Pe, $, Ne)))
                }
                pt(te.afterSanitizeAttributes, $, null), ms($, A)
            })(f, S), _s(f.content) && vn(f.content)
        },
        vn = function(f) {
            let S = null;
            const $ = Wi(f);
            for (pt(te.beforeSanitizeShadowDOM, f, null); S = $.nextNode();)
                if (pt(te.uponSanitizeShadowNode, S, null), fn(S, f), T(S) === 1) {
                    const A = b(S);
                    _s(A) && (gn(A), vn(A))
                }
            Tt && pn(f), pt(te.afterSanitizeShadowDOM, f, null)
        },
        gn = function(f) {
            const S = [{
                node: f,
                shadow: null
            }];
            for (; S.length > 0;) {
                const $ = S.pop();
                if ($.shadow) {
                    vn($.shadow);
                    continue
                }
                const A = $.node,
                    N = T(A) === 1,
                    H = _(A);
                if (H)
                    for (let X = H.length - 1; X >= 0; --X) S.push({
                        node: H[X],
                        shadow: null
                    });
                if (N) {
                    const X = E ? E(A) : null;
                    if (typeof X == "string" && $e(X) === "template") {
                        const Se = A.content;
                        _s(Se) && S.push({
                            node: Se,
                            shadow: null
                        })
                    }
                }
                if (N) {
                    const X = b(A);
                    _s(X) && S.push({
                        node: null,
                        shadow: X
                    }, {
                        node: X,
                        shadow: null
                    })
                }
            }
        };
    return s.sanitize = function(f) {
        let S = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            $ = null,
            A = null,
            N = null,
            H = null;
        if (tn = !f, tn && (f = "<!-->"), typeof f != "string" && !ti(f) && typeof(f = (function(oe) {
                switch (typeof oe) {
                    case "string":
                        return oe;
                    case "number":
                        return Bg(oe);
                    case "boolean":
                        return Ng(oe);
                    case "bigint":
                        return Au ? Au(oe) : "0";
                    case "symbol":
                        return Iu ? Iu(oe) : "Symbol()";
                    case "undefined":
                    default:
                        return dr(oe);
                    case "function":
                    case "object":
                        {
                            if (oe === null) return dr(oe);
                            const Ie = oe,
                                we = at(Ie, "toString");
                            if (typeof we == "function") {
                                const He = we(Ie);
                                return typeof He == "string" ? He : dr(He)
                            }
                            return dr(oe)
                        }
                }
            })(f)) != "string") throw Ct("dirty is not a string, aborting");
        if (!s.isSupported) return f;
        Xr ? (ye = ji, le = Hi) : nn(S), s.removed = [];
        const X = en && typeof f != "string" && ti(f);
        let Se = [];
        const Ne = Qt;
        if (X) {
            Yt && ln(f, Ie => {
                const we = T(Ie);
                if (we === 7 || we === 8 && Le(ju, Ie.data)) {
                    try {
                        h(Ie)
                    } catch {}
                    return !1
                }
                if (we === 1) {
                    const He = Ie,
                        ys = $e(O(Ie));
                    try {
                        He.hasAttribute && He.hasAttribute("patchsrc") && He.removeAttribute("patchsrc"), He.hasAttribute && He.hasAttribute("for") && La("for", ys) && He.removeAttribute("for")
                    } catch {}
                }
                return !0
            });
            const oe = O(f);
            if (typeof oe == "string") {
                const Ie = $e(oe);
                if (!ye[Ie] || Pt[Ie]) throw on(f), Ct("root node is forbidden and cannot be sanitized in-place")
            }
            if (Vi(f)) throw on(f), Ct("root node is clobbered and cannot be sanitized in-place");
            Se = cn(f), Qt = Qn()
        } else if (ti(f)) $ = Da("<!---->"), A = $.ownerDocument.importNode(f, !0), A.nodeType === 1 && A.nodeName === "BODY" || A.nodeName === "HTML" ? $ = A : $.appendChild(A), gn($);
        else {
            if (!fs && !Tt && !Zt && f.indexOf("<") === -1) return ee(f);
            if ($ = Da(f), !$) return fs ? null : Zr ? j : ""
        }
        $ && Yr && Nt($.firstChild);
        const Pe = X ? f : $;
        try {
            X && gn(f);
            const oe = Wi(Pe);
            for (; N = oe.nextNode();) fn(N, Pe);
            X && (function(Ie, we) {
                const He = Qt;
                let ys = null;
                const _n = () => (ys || (ys = Qn(), Rt(we, Ki => {
                    eo(ys, Ki)
                })), ys);
                for (let Ki = 0;; Ki++) {
                    const zh = cn(Ie),
                        Ua = [Ie];
                    let mn = !1;
                    if (Rt(zh, bs => {
                            T(bs) === 11 ? pi(Ua, bs) : mn || fi(He, bs) || (mn = fi(_n(), bs))
                        }), !mn) return;
                    if (Ki >= 8) throw Ct("the tree kept changing during in-place sanitization; refusing to return it");
                    Rt(Ua, (bs, Uh) => {
                        Dh(bs, Uh > 0, Ie, _n())
                    })
                }
            })(f, Se)
        } catch (oe) {
            throw X && (on(f), Ma(f, Se)), oe
        } finally {
            Qt = Ne
        }
        if (X) {
            if (Ma(f, Se)) throw Ct("a node selected for removal could not be safely returned; refusing to sanitize in place");
            return Tt && hn(f), f
        }
        if (fs) {
            if (Tt && hn($), zi)
                for (H = Y.call($.ownerDocument); $.firstChild;) H.appendChild($.firstChild);
            else H = $;
            return (le.shadowroot || le.shadowrootmode) && (H = pe.call(r, H, !0)), H
        }
        const Ee = () => Zt ? $.outerHTML : $.innerHTML;
        let Me = Ee();
        return Tt && Le(Vg, Me) && (pn($), Me = Ee()), Zt && ye["!doctype"] && $.ownerDocument && $.ownerDocument.doctype && $.ownerDocument.doctype.name && Le(Zg, $.ownerDocument.doctype.name) && (Me = "<!DOCTYPE " + $.ownerDocument.doctype.name + `>
` + Me), ee(Me)
    }, s.setConfig = function() {
        nn(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), Xr = !0, ji = ye, Hi = le
    }, s.clearConfig = function() {
        qi = null, Xr = !1, ji = null, Hi = null, U = z, j = ""
    }, s.isValidAttribute = function(f, S, $) {
        qi || nn({});
        const A = $e(f),
            N = $e(S);
        return (typeof $ != "string" || !(za(S, $) || !Kr && Le(Hu, $))) && ja(A, N, $)
    }, s.addHook = function(f, S) {
        typeof S == "function" && ze(te, f) && pi(te[f], S)
    }, s.removeHook = function(f, S) {
        if (ze(te, f)) {
            if (S !== void 0) {
                const $ = Ag(te[f], S);
                return $ === -1 ? void 0 : Mg(te[f], $, 1)[0]
            }
            return Cu(te[f])
        }
    }, s.removeHooks = function(f) {
        ze(te, f) && (te[f] = [])
    }, s.removeAllHooks = function() {
        te = {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
        }
    }, s
})();
const zu = "Refusing to render web experiment since the viewer is a likely bot",
    Uu = {
        ADD_ATTR: (e, t) => e === "target" && t === "a" || e === "form" && /^(button|fieldset|input|output|select|textarea)$/.test(t),
        ADD_URI_SAFE_ATTR: ["form"]
    };
let Gu;
const o_ = {
        icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) > -1,
        not_icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) === -1,
        regex: (e, t) => jr(t, e),
        not_regex: (e, t) => !jr(t, e),
        exact: (e, t) => t === e,
        is_not: (e, t) => t !== e
    },
    lt = ve("[Conversations]"),
    ns = "Conversations not available yet.";

function qu(e, t) {
    var s, i, r, n, o, a, l;
    const u = (s = e ? .flushIntervalMs) !== null && s !== void 0 ? s : 3e3,
        c = (i = e ? .maxBufferSize) !== null && i !== void 0 ? i : 100,
        p = t ? .consoleCapture ? void 0 : (r = e ? .maxLogsPerInterval) !== null && r !== void 0 ? r : 1e3,
        d = k(p) ? Math.max(c, 2048) : Math.max(c, p),
        h = v(v({}, (function() {
            let g = "",
                m = "";
            try {
                var _;
                const y = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
                    b = y == null || (_ = y.navigator) === null || _ === void 0 ? void 0 : _.userAgent;
                b && ([g, m] = Tc(b))
            } catch {}
            return (function(y, b) {
                const w = (function(P) {
                    if (P) return {}.hasOwnProperty.call(vl, P) ? vl[P] : P
                })(y);
                return v(v({}, w ? {
                    "os.name": w
                } : {}), b ? {
                    "os.version": b
                } : {})
            })(g, m)
        })()), e ? .resourceAttributes);
    return {
        serviceName: (n = (o = h ? .["service.name"]) !== null && o !== void 0 ? o : e ? .serviceName) !== null && n !== void 0 ? n : t ? .serviceNameDefault,
        serviceVersion: (a = h ? .["service.version"]) !== null && a !== void 0 ? a : e ? .serviceVersion,
        environment: (l = h ? .["deployment.environment"]) !== null && l !== void 0 ? l : e ? .environment,
        resourceAttributes: h,
        beforeSend: e ? .beforeSend,
        flushIntervalMs: u,
        maxBufferSize: c,
        maxQueueSize: d,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: u,
        maxLogsPerInterval: p,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
    }
}
const a_ = ["debug", "log", "warn", "error", "info"],
    l_ = e => {
        for (; e ? .__rrweb_original__;) e = e.__rrweb_original__;
        return e
    },
    Wu = "console",
    Sh = "__posthogHandledLogsRequestError",
    uo = (e, t) => {
        const s = e instanceof Error ? e : new Error(t);
        return s[Sh] = !0, s
    },
    Vu = e => !!e && typeof e == "object" && e[Sh] === !0;
var u_ = class {
    get ff() {
        return v(v({}, this.R), {}, {
            error: (...e) => {
                e.some(Vu) || this.R.error(...e)
            }
        })
    }
    constructor(e, t) {
        var s;
        this.Jl = e, this.pf = t, this.name = "logs", this.gf = !1, this.mf = !1, this.yf = !1, this.R = ve("[logs]"), this.Tc = [], this.bf = [], this.pv = 0, this._f = !1, this.Ai = !1, this.wf = [], this.kf = [], this.Sf = !1, this.xf = !1, this.$f = !1, this.Cf = () => {
            var i, r;
            this.Ai || (this.pv = 0, (i = this.Tf) === null || i === void 0 || i.onReconnect(), (r = this.Mf) === null || r === void 0 || r.onReconnect())
        }, this.gf = !!(!((s = e.get()) === null || s === void 0) && s.captureConsoleLogs)
    }
    get If() {
        return !0
    }
    Ef() {}
    Af() {
        if (!this.$f) {
            try {
                this.Ev = typeof window > "u" ? void 0 : window
            } catch {
                this.Ev = void 0
            }
            this.Ev && (se(this.Ev, "online", this.Cf), this.$f = !0)
        }
    }
    Rf(e, t, s, i) {
        this.Af();
        const r = qu(this.Jl.get(), s);
        return [new yf(this.Pf(e, t), r, this.ff, () => this.pf(), n => n(), void 0, i), r]
    }
    Of() {
        const e = this.Jl.get();
        var t;
        return this.Tf && this.Ff === e || ((t = this.Tf) === null || t === void 0 || t.reset(), this.Ff = e, [this.Tf, this.Lf] = this.Rf(() => this.Tc, s => {
            this.Tc = s
        })), this.Tf
    }
    Df() {
        const e = this.Jl.get();
        var t;
        return this.Mf && this.Nf === e || ((t = this.Mf) === null || t === void 0 || t.reset(), this.Nf = e, [this.Mf, this.jf] = this.Rf(() => this.bf, s => {
            this.bf = s
        }, {
            serviceNameDefault: "posthog-browser-logs",
            consoleCapture: !0
        }, Wu)), this.Mf
    }
    setup(e) {
        if (!this.Ai && !this._f) return this._f = !0, this.Gl = e, this.R = e.logger.createLogger("[logs]"), ba(e.kv.initialize(), () => {
            this.Ai || this.Av(e)
        })
    }
    Av(e) {
        var t;
        this.Af(), !((t = this.Jl.get()) === null || t === void 0) && t.captureConsoleLogs && (this.gf = !0), (this.gf || this.Jl.remoteConfigWillArrive && e.kv.get(this.Jl.captureHintKey)) && this.qf();
        let s = !1;
        const i = e.onRemoteConfig(r => {
            var n;
            s = r.ok && ((n = r.config.logs) === null || n === void 0 ? void 0 : n.captureConsoleLogs) === !0, this.onRemoteConfig(r)
        });
        this.Ai ? i.dispose() : (this.la = i, s || this.loadIfEnabled())
    }
    dispose() {
        var e, t, s, i, r, n, o;
        this.Ai || (this.Ai = !0, this.Bf(), (e = this.la) === null || e === void 0 || e.dispose(), this.la = void 0, this.Gl = void 0, this.yf = !1, (t = this.Ev) === null || t === void 0 || t.removeEventListener("online", this.Cf), (s = this.zf) === null || s === void 0 || s.call(this), this.zf = void 0, (i = this.Tf) === null || i === void 0 || i.clearQueue(), (r = this.Mf) === null || r === void 0 || r.clearQueue(), (n = this.Tf) === null || n === void 0 || n.reset(), (o = this.Mf) === null || o === void 0 || o.reset())
    }
    onRemoteConfig(e) {
        var t, s;
        if (this.Ai) return;
        const i = e.ok ? (t = e.config.logs) === null || t === void 0 ? void 0 : t.captureConsoleLogs : void 0;
        W(i) ? this.Hf() : ((s = this.Gl) === null || s === void 0 || s.kv.set(this.Jl.captureHintKey, !!i), i ? (this.gf = !0, this.mf || this.qf(), this.loadIfEnabled()) : this.Hf())
    }
    reset() {
        var e, t, s, i;
        this.Bf(), (e = this.Tf) === null || e === void 0 || e.clearQueue(), this.Tc = [], (t = this.Tf) === null || t === void 0 || t.reset(), (s = this.Mf) === null || s === void 0 || s.clearQueue(), this.bf = [], (i = this.Mf) === null || i === void 0 || i.reset(), this.pv = 0
    }
    captureLog(e) {
        !this.Ai && this.Gl && this.Of().captureLog(e)
    }
    captureConsoleLog(e) {
        !this.Ai && this.Gl && this.Df().captureLog(e)
    }
    captureBufferedConsoleLog(e, t, s) {
        !this.Ai && this.Gl && this.Df().captureLog(e, {
            context: t,
            occurredAtMs: s
        })
    }
    Kd() {
        var e;
        this.Bf(), (e = this.Mf) === null || e === void 0 || e.clearQueue(), this.bf = []
    }
    Hf() {
        this.gf || this.Bf()
    }
    qf() {
        var e;
        if (this.Sf || !(!((e = this.Ev) === null || e === void 0) && e.console)) return;
        const t = qu(this.Jl.get()).maxBufferSize;
        let s = !0;
        this.kf.push(() => {
            s = !1
        });
        for (const i of a_) {
            let r;
            try {
                r = l_(this.Ev.console[i])
            } catch {
                continue
            }
            r && this.kf.push(Vs(this.Ev.console, i, n => {
                const o = (...a) => {
                    try {
                        s && this.Uf(i, a, t)
                    } catch {}
                    return n.apply(this.Ev.console, a)
                };
                return o.__rrweb_original__ = r, o
            }))
        }
        this.Sf = !0, this.Wf = setTimeout(() => {
            this.Bf()
        }, 3e4)
    }
    Uf(e, t, s) {
        var i;
        if (this.Sf && !this.xf && t.length !== 0)
            if (!((i = this.Gl) === null || i === void 0) && i.canCapture) {
                if (s > this.wf.length) {
                    this.xf = !0;
                    try {
                        this.wf.push({
                            level: e,
                            args: t,
                            occurredAtMs: Date.now(),
                            context: this.pf()
                        })
                    } finally {
                        this.xf = !1
                    }
                }
            } else this.Bf()
    }
    Bf() {
        if (this.wf = [], this.Sf) {
            this.Sf = !1, this.Wf && (clearTimeout(this.Wf), this.Wf = void 0);
            for (const e of this.kf) e();
            this.kf = []
        }
    }
    Gf() {
        const e = this.wf;
        return this.Bf(), e
    }
    get logger() {
        return this.Vf || (this.Vf = {
            trace: (e, t) => this.captureLog({
                body: e,
                level: "trace",
                attributes: t
            }),
            debug: (e, t) => this.captureLog({
                body: e,
                level: "debug",
                attributes: t
            }),
            info: (e, t) => this.captureLog({
                body: e,
                level: "info",
                attributes: t
            }),
            warn: (e, t) => this.captureLog({
                body: e,
                level: "warn",
                attributes: t
            }),
            error: (e, t) => this.captureLog({
                body: e,
                level: "error",
                attributes: t
            }),
            fatal: (e, t) => this.captureLog({
                body: e,
                level: "fatal",
                attributes: t
            })
        }), this.Vf
    }
    flushLogs(e) {
        this.Gl && (e ? this.Qf(e) : (this.Tf && this.Tf.flush().catch(t => this.Jf(t)), this.Mf && this.Mf.flush().catch(t => this.Jf(t))))
    }
    flush() {
        var e = this;
        return de(function*() {
            var t, s;
            const i = (t = e.Tf) === null || t === void 0 ? void 0 : t.flush().catch(n => e.Jf(n)),
                r = (s = e.Mf) === null || s === void 0 ? void 0 : s.flush().catch(n => e.Jf(n));
            yield i, yield r
        })()
    }
    Jf(e) {
        Vu(e) || this.R.error("PostHog logs flush failed:", e)
    }
    loadIfEnabled() {
        if (this.Ai || !this.gf || this.mf || this.yf) return;
        const e = this.Ef();
        if (e) {
            this.yf = !0;
            try {
                e((t, s) => {
                    if (this.yf = !1, !this.Ai && this.gf)
                        if (t || !s) this.R.error("Could not load logs script", t), this.Bf();
                        else {
                            const i = this.Gf();
                            this.zf = s.initialize(this.Gl), this.mf = !0, i.length > 0 && s.replay(this.Gl, i)
                        }
                })
            } catch (t) {
                throw this.yf = !1, t
            }
        } else this.Bf()
    }
    Pf(e, t) {
        const s = this.Gl;
        return {
            get isDisabled() {
                return !1
            },
            get optedOut() {
                return !s.canCapture
            },
            getPersistedProperty: i => i === xt.LogsQueue ? e() : void 0,
            setPersistedProperty(i, r) {
                i === xt.LogsQueue && t(r ? ? [])
            },
            Hs: i => this.Hs(i),
            getLibraryId: () => s.library.name,
            getLibraryVersion: () => s.library.version
        }
    }
    Hs(e) {
        return new Promise(t => {
            if (Id(this.pv, 3)) return void t({
                kind: "fatal",
                error: uo(void 0, "logs endpoint is unreachable, dropping batch")
            });
            let s = !1;
            const i = o => {
                    s || (s = !0, clearTimeout(r), t(o))
                },
                r = setTimeout(() => {
                    this.R.warn("Logs request timed out before receiving a response"), i({
                        kind: "retry-later",
                        error: uo(void 0, "logs request timed out")
                    })
                }, 9e4),
                n = this.If;
            this.Gl.sendRequest("/i/v1/logs", {
                method: "POST",
                query: {
                    token: this.Gl.projectToken
                },
                body: e,
                compression: "best-available",
                timeoutMs: 6e4
            }).then(o => {
                var a;
                const l = o.statusCode;
                this.Zf(l, n), l >= 200 && 300 > l ? i({
                    kind: "ok"
                }) : l === 413 ? i({
                    kind: "too-large"
                }) : l !== 0 && l !== 408 && l !== 429 && 500 > l ? i({
                    kind: "fatal",
                    error: new Error(`logs request failed with status ${l}`)
                }) : l === 0 ? (o.error || this.R.warn("Logs request failed before receiving an HTTP response"), i({
                    kind: "retry-later",
                    error: uo(o.error, "logs request failed before receiving an HTTP response")
                })) : i({
                    kind: "retry-later",
                    error: (a = o.error) !== null && a !== void 0 ? a : new Error(`logs request failed with status ${l}`)
                })
            }, o => {
                i({
                    kind: "retry-later",
                    error: o
                })
            })
        })
    }
    Zf(e, t) {
        (e !== 0 || t) && (this.pv = Md(e, this.pv, 3, () => this.R.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")))
    }
    Qf(e) {
        this.Tc.length > 0 && this.Kf(e, this.Tc, this.Lf, this.Gl.library.name, t => {
            this.Tc = t
        }), this.bf.length > 0 && this.Kf(e, this.bf, this.jf, Wu, t => {
            this.bf = t
        })
    }
    Kf(e, t, s, i, r) {
        if (t.length === 0) return;
        const n = t.map(a => a.record);
        r([]);
        const o = Yc(n, Xc(s, this.Gl.library.name, this.Gl.library.version), i, this.Gl.library.version);
        this.Gl.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
                token: this.Gl.projectToken
            },
            body: o,
            compression: "best-available",
            transport: e,
            timeoutMs: 6e4
        }).catch(a => this.Jf(a))
    }
};
const Ur = ve("[NetworkMetrics]"),
    c_ = {
        "http:": 80,
        "https:": 443
    },
    d_ = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
    Eh = e => G(e) && e.toLowerCase().indexOf("text/event-stream") === 0,
    $h = e => {
        try {
            return e()
        } catch {
            return
        }
    },
    Ph = (e, t) => {
        var s;
        const i = String(t);
        return {
            method: String(e).toUpperCase(),
            url: ((s = mt(i)) === null || s === void 0 ? void 0 : s.href) || i
        }
    },
    Yo = (e, t, s, i, r, n, o = !1) => {
        try {
            var a, l;
            const u = r();
            if (!u) return;
            const c = s || void 0,
                p = Bs() - i,
                d = mt(t.url);
            if (d && d.protocol !== "http:" && d.protocol !== "https:") return;
            const h = {
                    url: d ? .href || t.url,
                    method: t.method
                },
                g = ge(u.name) ? u.name(h) : G(u.name) ? u.name : "http.client.request.duration";
            if (!g) return;
            const m = o && !c ? void 0 : ((y, b) => y ? 400 > y ? void 0 : String(y) : b ? .name || "_OTHER")(c, n),
                _ = v(v(v(v(v({}, (y => {
                    const b = d_.has(y) ? y : "_OTHER";
                    return v({
                        "http.request.method": b
                    }, b === "_OTHER" && y !== b ? {
                        "http.request.method_original": y
                    } : {})
                })(h.method)), d ? (y => {
                    return {
                        "server.address": y.hostname.startsWith("[") && y.hostname.endsWith("]") ? y.hostname.slice(1, -1) : y.hostname,
                        "server.port": Number(y.port) || c_[y.protocol],
                        "url.scheme": y.protocol.slice(0, -1),
                        "url.template": (b = y.pathname, b.split("/").map(w => (P => /^\d+$/.test(P) || P.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(P))(w) ? ":id" : w).join("/"))
                    };
                    var b
                })(d) : {}), c ? {
                    "http.response.status_code": c
                } : {}), m ? {
                    "error.type": m
                } : {}), (a = u.attributes) === null || a === void 0 ? void 0 : a.call(u, h, {
                    status: c,
                    durationMs: p
                }));
            (l = e.metrics) === null || l === void 0 || l.histogram(g, p, {
                unit: "ms",
                attributes: _
            })
        } catch (u) {
            Ur.error("Failed to record network metric", u)
        }
    },
    Th = () => {},
    h_ = (e, t) => ge(x ? .fetch) ? Vs(x, "fetch", s => function(...i) {
        const r = Bs(),
            n = s.apply(this, i);
        if (!t()) return n;
        try {
            var o, a, l;
            const [u, c] = i, p = Ph((o = (a = c ? .method) !== null && a !== void 0 ? a : u ? .method) !== null && o !== void 0 ? o : "GET", (l = u ? .url) !== null && l !== void 0 ? l : u);
            return n.then(d => (Eh($h(() => {
                var h;
                return d == null || (h = d.headers) === null || h === void 0 ? void 0 : h.get("content-type")
            })) || Yo(e, p, d ? .status, r, t, void 0, !0), d), d => {
                throw Yo(e, p, void 0, r, t, d), d
            })
        } catch (u) {
            return Ur.error("Failed to observe fetch", u), n
        }
    }) : Th,
    p_ = (e, t) => {
        var s;
        const i = x == null || (s = x.XMLHttpRequest) === null || s === void 0 ? void 0 : s.prototype;
        if (!i) return Th;
        const r = new WeakMap,
            n = Vs(i, "open", a => function(...l) {
                try {
                    Yd.has(this) || r.set(this, Ph(l[0], l[1]))
                } catch (u) {
                    Ur.error("Failed to observe XHR open", u)
                }
                return a.apply(this, l)
            }),
            o = Vs(i, "send", a => function(...l) {
                let u, c;
                try {
                    const p = r.get(this);
                    if (p && t()) {
                        const d = Bs(),
                            h = () => Eh($h(() => this.getResponseHeader("content-type")));
                        let g = !1;
                        c = () => {
                            this.readyState === 2 && (g = h())
                        }, u = () => {
                            this.removeEventListener("loadend", u), this.removeEventListener("readystatechange", c), g || h() || Yo(e, p, this.status, d, t)
                        }, se(this, "readystatechange", c), se(this, "loadend", u)
                    }
                } catch (p) {
                    Ur.error("Failed to observe XHR send", p)
                }
                try {
                    return a.apply(this, l)
                } catch (p) {
                    throw u && this.removeEventListener("loadend", u), c && this.removeEventListener("readystatechange", c), p
                }
            });
        return () => {
            n(), o()
        }
    },
    Ju = new WeakMap,
    f_ = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
    v_ = {
        maxStringLength: 2048,
        truncationSuffix: "..."
    },
    g_ = {
        maxStringLength: 2048,
        truncationSuffix: "..."
    };

function Ku(e) {
    if (e) return e === !0 ? {
        intent: !0,
        model: !0
    } : {
        intent: e.intent !== !1,
        model: e.model !== !1
    }
}

function co(e, t) {
    return {}.hasOwnProperty.call(e, t)
}

function ho(e, t) {
    const s = Object.create(e);
    return t && Object.defineProperty(s, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: t
    }), s
}

function Xu(e, t, s = !1) {
    if (!G(e)) return;
    const i = e.trim();
    return i ? (s ? qc(i, v_) : i).slice(0, t) : void 0
}

function Yu(e) {
    try {
        return V(e) && e.isError === !0
    } catch {
        return !1
    }
}

function Oh(e) {
    return qc(e || "Unknown error", g_).slice(0, 2048)
}

function __(e, t) {
    try {
        return Oh(t ? (function(s) {
            try {
                return !V(s) || !M(s.content) ? void 0 : s.content.filter(i => V(i) && i.type === "text" && G(i.text)).map(i => i.text).join(" ").trim() || void 0
            } catch {
                return
            }
        })(e) : V(e) && G(e.message) ? e.message : G(e) ? e : String(e))
    } catch {
        return "Unknown error"
    }
}

function m_(e, t, s) {
    return t.errorResult ? [{
        type: "Error",
        value: s,
        mechanism: {
            type: "generic",
            handled: !0,
            synthetic: !0,
            exception_id: 0
        }
    }] : e.buildProperties(t.error, {
        handled: !0
    }).$exception_list.map(i => v(v({}, i), {}, {
        value: Oh(i.value)
    }))
}

function y_(e, t) {
    if (t) return "Error";
    try {
        if (!V(e)) return "Error";
        let s = G(e.name) ? e.name.trim() : "";
        const i = e.constructor;
        return s && s !== "Error" || !ge(i) || i.name === "Error" || (s = i.name), (s || "Error").slice(0, 256)
    } catch {
        return "Error"
    }
}

function b_(e, t) {
    return {
        message: __(e, t),
        type: y_(e, t)
    }
}
Ci.__defaultExtensionClasses = v({}, {
    featureFlags: class extends Eg {
        constructor(e) {
            const t = new $g(e.config, e.$c());
            super(t), this.name = gh, this._instance = e, this.Yf = t
        }
        get Tv() {
            return this._instance.persistence
        }
        updateConfig(e, t) {
            this.Yf.update(e, t), this.Mv()
        }
    },
    sessionRecording: class {
        get Br() {
            return this._instance.config
        }
        get Jc() {
            return this._instance.persistence
        }
        get started() {
            var e;
            return !!(!((e = this.Xf) === null || e === void 0) && e.isStarted)
        }
        get status() {
            var e, t;
            return this.isReplayOff ? Ts : this.tp === "awaiting_config" || this.tp === "missing_config" ? this.tp : (e = (t = this.Xf) === null || t === void 0 ? void 0 : t.status) !== null && e !== void 0 ? e : this.tp
        }
        constructor(e) {
            if (this._instance = e, this._forceAllowLocalhostNetworkCapture = !1, this.tp = Ts, this.ep = void 0, this.np = !1, this.Yn = void 0, this.Xe = (() => {
                    var i, r;
                    if (!C ? .visibilityState || C.visibilityState === "visible") return !0;
                    const n = x == null || (i = x.performance) === null || i === void 0 || (r = i.getEntriesByType) === null || r === void 0 ? void 0 : r.call(i, "visibility-state");
                    return !n ? .length || n.some(o => o.name === "visible")
                })(), this.un = () => {
                    var i, r;
                    C ? .visibilityState === "visible" && (this.Xe = !0, (i = this.Xf) === null || i === void 0 || (r = i.setDocumentWasEverVisible) === null || r === void 0 || r.call(i, !0))
                }, !this._instance.sessionManager) throw wt.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if (this.Br.cookieless_mode === "always") throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            const t = this._instance.get_property(aa);
            var s;
            G(t) && t[0] === "!" && ((s = this.Jc) === null || s === void 0 || s.unregister("$session_is_sampled")), C ? .addEventListener && se(C, "visibilitychange", this.un)
        }
        initialize() {
            this.startIfEnabledOrStop()
        }
        dispose({
            discardBufferedEvents: e = !1
        } = {}) {
            var t;
            this.np = !0, C == null || (t = C.removeEventListener) === null || t === void 0 || t.call(C, "visibilitychange", this.un), e ? this.sp(!0) : this.stopRecording()
        }
        get rp() {
            var e;
            const t = !!(!((e = this._instance.get_property("$session_recording_remote_config")) === null || e === void 0) && e.enabled),
                s = !this.Br.disable_session_recording,
                i = this.Br.disable_session_recording || this._instance.consent.isOptedOut();
            return x && t && s && !i
        }
        get isReplayOff() {
            var e;
            return !!this.Br.disable_session_recording || this._instance.consent.isOptedOut() || ((e = this._instance.get_property("$session_recording_remote_config")) === null || e === void 0 ? void 0 : e.enabled) === !1
        }
        startIfEnabledOrStop(e) {
            if (this.np) return;
            var t;
            if (this.Xf) {
                if (this.Yn !== ((t = this.Br.session_recording) === null || t === void 0 ? void 0 : t.selectMaskingFn)) ae.Dt(gu(this.Br)), this.Xf.discard({
                    discardProducerEvents: !0
                }), this.Yn = void 0;
                else if (this.Xf.isStarted && this.rp) return void(this.op() || this.sp(!0))
            }
            const s = !k(Object.assign) && !k(Array.from);
            this.rp && s ? (this.lp(e), wt.info("starting")) : (this.tp = Ts, this.stopRecording())
        }
        lp(e) {
            var t, s;
            if (this.rp)
                if (this.tp !== "awaiting_config" && this.tp !== "missing_config" && (this.tp = vu), (q == null || (t = q.__PosthogExtensions__) === null || t === void 0 || (t = t.rrweb) === null || t === void 0 ? void 0 : t.record) && ((s = q.__PosthogExtensions__) === null || s === void 0 ? void 0 : s.initSessionRecording)) this.ap(e);
                else {
                    var i;
                    const r = this._instance.sessionManager;
                    (i = ct(this._instance)) === null || i === void 0 || i(this._instance, this.up, n => {
                        if (!this.np && this.rp && this._instance.sessionManager === r) return n ? (this._instance.register_for_session({
                            $sdk_debug_recording_script_not_loaded: !0
                        }), wt.error("could not load recorder", n)) : void this.ap(e);
                        this.tp = "disabled"
                    })
                }
        }
        stopRecording() {
            var e, t;
            (e = this.ep) === null || e === void 0 || e.call(this), this.ep = void 0, (t = this.Xf) === null || t === void 0 || t.stop()
        }
        sp(e = !1) {
            var t, s, i;
            e && (this.Yn || !((t = this.Br.session_recording) === null || t === void 0) && t.selectMaskingFn) && ae.Dt(gu(this.Br)), (s = this.ep) === null || s === void 0 || s.call(this), this.ep = void 0, (i = this.Xf) === null || i === void 0 || i.discard({
                discardProducerEvents: e
            }), this.Yn = void 0
        }
        cp() {
            var e, t;
            (e = this.Jc) === null || e === void 0 || e.unregister("$session_is_sampled"), (t = this.Jc) === null || t === void 0 || t.unregister("$replay_sample_rate")
        }
        hp(e, t) {
            if (W(e)) return null;
            const s = xe(e) ? e : parseFloat(e);
            return typeof(i = s) != "number" || !Number.isFinite(i) || 0 > i || i > 1 ? (wt.warn(`${t} must be between 0 and 1. Ignoring invalid value:`, e), null) : s;
            var i
        }
        dp(e) {
            if (this.Jc) {
                var t, s;
                const i = this.Jc,
                    r = () => {
                        var n;
                        const o = e.sessionRecording === !1 ? void 0 : e.sessionRecording,
                            a = this.hp((n = this.Br.session_recording) === null || n === void 0 ? void 0 : n.sampleRate, "session_recording.sampleRate"),
                            l = this.hp(o ? .sampleRate, "remote config sampleRate"),
                            u = a ? ? l;
                        W(u) && this.cp();
                        const c = o ? .minimumDurationMilliseconds;
                        i.register({
                            [$i]: v(v({
                                cache_timestamp: Date.now(),
                                enabled: !!o
                            }, o), {}, {
                                networkPayloadCapture: v({
                                    capturePerformance: e.capturePerformance
                                }, o ? .networkPayloadCapture),
                                canvasRecording: {
                                    enabled: o ? .recordCanvas,
                                    fps: o ? .canvasFps,
                                    quality: o ? .canvasQuality
                                },
                                sampleRate: u,
                                minimumDurationMilliseconds: k(c) ? null : c,
                                endpoint: o ? .endpoint,
                                triggerMatchType: o ? .triggerMatchType,
                                masking: o ? .masking,
                                urlTriggers: o ? .urlTriggers,
                                version: o ? .version,
                                triggerGroups: o ? .triggerGroups
                            })
                        })
                    };
                r(), (t = this.ep) === null || t === void 0 || t.call(this), this.ep = (s = this._instance.sessionManager) === null || s === void 0 ? void 0 : s.onSessionId(r)
            }
        }
        onRemoteConfig(e) {
            const t = e.ok ? e.config : void 0;
            return t && "sessionRecording" in t ? t.sessionRecording === !1 ? (this.dp(t), void this.sp()) : (this.dp(t), void this.startIfEnabledOrStop()) : (this.tp === "awaiting_config" && (this.tp = "missing_config", this._instance.register_for_session({
                [ca]: !0
            }), wt.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
        }
        log(e, t = "log") {
            var s;
            !((s = this.Xf) === null || s === void 0) && s.log ? this.Xf.log(e, t) : wt.warn("log called before recorder was ready")
        }
        get up() {
            var e, t;
            const s = (e = this._instance) === null || e === void 0 || (e = e.persistence) === null || e === void 0 ? void 0 : e.get_property($i);
            return (s == null || (t = s.scriptConfig) === null || t === void 0 ? void 0 : t.script) || "lazy-recorder"
        }
        vp() {
            const e = this._instance.get_property($i);
            if (!e) return !1;
            let t;
            try {
                t = typeof e == "object" ? e : JSON.parse(e)
            } catch (s) {
                return wt.warn("persisted remote config for session recording is invalid and will be ignored", s), !1
            }
            return !W(t.cache_timestamp) && 36e5 >= Date.now() - t.cache_timestamp
        }
        op() {
            var e, t, s;
            return !(!((e = this.Br.session_recording) === null || e === void 0) && e.selectMaskingFn) || !(((t = q.__PosthogExtensions__) === null || t === void 0 || (t = t.rrweb) === null || t === void 0 || (t = t.record) === null || t === void 0 ? void 0 : t.supportsSelectMasking) !== !0 || ((s = q.__PosthogExtensions__) === null || s === void 0 || (s = s.initSessionRecording) === null || s === void 0 ? void 0 : s.supportsSelectMasking) !== !0 || this.Xf && this.Xf.supportsSelectMasking !== !0) || (this.tp = Ts, wt.error("Session recording has not started: the recorder does not support selectMaskingFn."), !1)
        }
        ap(e) {
            var t, s, i, r, n, o;
            if (this.np || !this.rp || !this._instance.sessionManager) return void(this.tp = Ts);
            if (!(!((t = q.__PosthogExtensions__) === null || t === void 0) && t.initSessionRecording)) return wt.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [ua]: !0
            });
            if (!this.op()) return;
            if (this.Xf || (this.Xf = (o = q.__PosthogExtensions__) === null || o === void 0 ? void 0 : o.initSessionRecording(this._instance, this.Xe), this.Xf._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.op()) return void this.sp(!0);
            if (!this.vp()) return this.tp === "missing_config" || this.tp === "awaiting_config" ? void 0 : (this.tp = "awaiting_config", wt.info("persisted remote config is stale, requesting fresh config before starting"), void new qd(this._instance).load());
            this.tp = vu, (s = (i = this.Xf).setDocumentWasEverVisible) === null || s === void 0 || s.call(i, this.Xe);
            const a = (r = this.Br.session_recording) === null || r === void 0 ? void 0 : r.selectMaskingFn;
            this.Xf.start(e), this.Yn = a, this.Xf.isStarted && a !== ((n = this.Br.session_recording) === null || n === void 0 ? void 0 : n.selectMaskingFn) && this.startIfEnabledOrStop()
        }
        onRRwebEmit(e) {
            var t, s;
            (t = this.Xf) === null || t === void 0 || (s = t.onRRwebEmit) === null || s === void 0 || s.call(t, e)
        }
        overrideLinkedFlag() {
            var e, t;
            this.Xf || (t = this.Jc) === null || t === void 0 || t.register({
                $replay_override_linked_flag: !0
            }), (e = this.Xf) === null || e === void 0 || e.overrideLinkedFlag()
        }
        overrideSampling() {
            var e, t;
            this.Xf || (t = this.Jc) === null || t === void 0 || t.register({
                $replay_override_sampling: !0
            }), (e = this.Xf) === null || e === void 0 || e.overrideSampling()
        }
        overrideTrigger(e) {
            var t, s;
            this.Xf || (s = this.Jc) === null || s === void 0 || s.register({
                [e === "url" ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), (t = this.Xf) === null || t === void 0 || t.overrideTrigger(e)
        }
        get sdkDebugProperties() {
            var e;
            if (this.isReplayOff) return {
                $recording_status: Ts
            };
            const t = {};
            for (const i of fg) {
                var s;
                const r = (s = this._instance.sessionPersistence) === null || s === void 0 ? void 0 : s.get_property(i);
                k(r) || (t[i] = r)
            }
            return v(v({}, t), ((e = this.Xf) === null || e === void 0 ? void 0 : e.sdkDebugProperties) || {
                $recording_status: this.status
            })
        }
        tryAddCustomEvent(e, t) {
            var s;
            return !!(!((s = this.Xf) === null || s === void 0) && s.tryAddCustomEvent(e, t))
        }
        flushBeforeIdentityReset() {
            var e, t;
            (e = this.Xf) === null || e === void 0 || (t = e.flushBeforeIdentityReset) === null || t === void 0 || t.call(e)
        }
    },
    autocapture: class extends Zv {
        constructor(e) {
            super(new cg(e)), this.instance = e
        }
    },
    historyAutocapture: class {
        constructor(e) {
            this.fp = !1, this._instance = e, this.pp = this.gp()
        }
        initialize() {
            this.startIfEnabled()
        }
        get isEnabled() {
            const e = this.mp();
            return !!(e.path || e.search || this.yp(e))
        }
        startIfEnabled() {
            this.isEnabled && (F.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
        }
        startIfEnabledOrStop() {
            this.stop(), this.pp = this.gp(), this.startIfEnabled()
        }
        stop() {
            this.bp && this.bp(), this.bp = void 0, this._p && this._p(), this._p = void 0, F.info("History API monitoring stopped")
        }
        monitorHistoryChanges() {
            x && x.history && (this.wp("pushState"), this.wp("replaceState"), this.kp(), this.yp() && this.Sp())
        }
        wp(e) {
            var t;
            if (!x || !((t = x.history[e]) === null || t === void 0) && t.__posthog_wrapped__) return;
            const s = this;
            Vs(x.history, e, i => function(r, n, o) {
                var a;
                s.xp(o) && s.$p(), i.call(this, r, n, o), s.Cp(e, !s.fp && (x == null || (a = x.event) === null || a === void 0 ? void 0 : a.type) !== "popstate")
            })
        }
        gp() {
            const e = x ? .location;
            if (e ? .pathname) return {
                pathname: e.pathname,
                search: e.search,
                hash: e.hash
            }
        }
        mp() {
            const e = this._instance.config.capture_pageview;
            return e === "history_change" ? {
                path: !0
            } : V(e) ? e : {}
        }
        yp(e = this.mp()) {
            return !!e.hash && !this._instance.config.disable_capture_url_hashes
        }
        Tp(e) {
            const t = this.mp(),
                s = this.pp;
            return !(!s || !(t.path && e.pathname !== s.pathname || t.search && e.search !== s.search || this.yp(t) && e.hash !== s.hash))
        }
        Cp(e, t = !1) {
            try {
                t || this.$p();
                const s = this.gp();
                if (!s) return;
                if (this.Tp(s)) {
                    const i = () => this._instance.capture(da, {
                        navigation_type: e
                    });
                    t ? (this.Mp = i, Promise.resolve().then(() => this.$p())) : i()
                }
                this.pp = s
            } catch (s) {
                F.error(`Error capturing ${e} pageview`, s)
            }
        }
        xp(e) {
            var t, s;
            return !(W(e) || !x) && ((t = mt(String(e))) === null || t === void 0 ? void 0 : t.href) !== ((s = x.location) === null || s === void 0 ? void 0 : s.href)
        }
        $p() {
            const e = this.Mp;
            if (e) {
                this.Mp = void 0, this.fp = !0;
                try {
                    e()
                } catch (t) {
                    F.error("Error capturing deferred pageview", t)
                } finally {
                    this.fp = !1
                }
                this.pp = this.gp()
            }
        }
        kp() {
            if (this.bp) return;
            const e = () => {
                this.Cp("popstate")
            };
            se(x, "popstate", e), this.bp = () => {
                x && x.removeEventListener("popstate", e)
            }
        }
        Sp() {
            if (this._p) return;
            const e = () => {
                this.Cp("hashchange")
            };
            se(x, "hashchange", e), this._p = () => {
                x && x.removeEventListener("hashchange", e)
            }
        }
    },
    heatmaps: class {
        get Br() {
            return this.instance.config
        }
        constructor(e) {
            var t;
            this.Ip = !1, this.Ea = !1, this.Ep = !1, this.Ap = 0, this.Rp = null, this.instance = e, this.Ip = !!(!((t = this.instance.persistence) === null || t === void 0) && t.props[Fo]), this.rageclicks = new fh(e.config.rageclick)
        }
        initialize() {
            this.startIfEnabled()
        }
        get flushIntervalMilliseconds() {
            let e = 5e3;
            return V(this.Br.capture_heatmaps) && this.Br.capture_heatmaps.flush_interval_milliseconds && (e = this.Br.capture_heatmaps.flush_interval_milliseconds), e
        }
        get isEnabled() {
            return W(this.Br.capture_heatmaps) ? W(this.Br.enable_heatmaps) ? this.Ip : this.Br.enable_heatmaps : this.Br.capture_heatmaps !== !1
        }
        startIfEnabled() {
            if (this.isEnabled) {
                if (this.Ea) return;
                vg.info("starting..."), this.Pp(), this.un()
            } else {
                var e;
                clearInterval((e = this.Rp) !== null && e !== void 0 ? e : void 0), this.Op(), this.getAndClearBuffer()
            }
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            const t = e.config;
            if (!("heatmaps" in t)) return;
            const s = !!t.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
                [Fo]: s
            }), this.Ip = s, this.startIfEnabled()
        }
        getAndClearBuffer() {
            const e = this.Rt;
            return this.Rt = void 0, e
        }
        discardPending() {
            this.Ap = Date.now(), clearTimeout(this.Fp), this.Fp = void 0, this.getAndClearBuffer()
        }
        Lp(e) {
            Xn(e.originalEvent) && e.timestamp > this.Ap && this.jr(e.originalEvent, "deadclick")
        }
        un() {
            this.Rp && clearInterval(this.Rp), this.Rp = C ? .visibilityState === "visible" ? setInterval(this.Fc.bind(this), this.flushIntervalMilliseconds) : null
        }
        Pp() {
            x && C && (this.Dp = this.Fc.bind(this), se(x, Ir, this.Dp), this.Np = e => this.jr(e || x ? .event), se(C, "click", this.Np, {
                capture: !0
            }), this.jp = e => this.qp(e || x ? .event), se(C, "mousemove", this.jp, {
                capture: !0
            }), this.Bp = new jl(this.instance, pv, this.Lp.bind(this)), this.Bp.startIfEnabledOrStop(), this.zp = this.un.bind(this), se(C, Ms, this.zp), this.Ea = !0)
        }
        Op() {
            var e;
            x && C && (this.Dp && x.removeEventListener(Ir, this.Dp), this.Np && C.removeEventListener("click", this.Np, {
                capture: !0
            }), this.jp && C.removeEventListener("mousemove", this.jp, {
                capture: !0
            }), this.zp && C.removeEventListener(Ms, this.zp), clearTimeout(this.Fp), this.Fp = void 0, (e = this.Bp) === null || e === void 0 || e.stop(), this.Ea = !1)
        }
        Hp(e, t) {
            const s = this.instance.scrollManager.scrollY(),
                i = this.instance.scrollManager.scrollX(),
                r = this.instance.scrollManager.scrollElement(),
                n = (function(o, a, l) {
                    let u = o;
                    for (; u && et(u) && !Re(u, "body");) {
                        if (u === l) return !1;
                        let h;
                        try {
                            var c, p, d;
                            h = (c = (p = (d = u.ownerDocument) === null || d === void 0 ? void 0 : d.defaultView) !== null && p !== void 0 ? p : x) === null || c === void 0 ? void 0 : c.getComputedStyle(u).position
                        } catch {
                            return !1
                        }
                        if (B(a, h)) return !0;
                        u = rv(u)
                    }
                    return !1
                })(Ti(e), ["fixed", "sticky"], r);
            return {
                x: e.clientX + (n ? 0 : i),
                y: e.clientY + (n ? 0 : s),
                target_fixed: n,
                type: t
            }
        }
        jr(e, t = "click") {
            var s;
            if (Ol(e.target) || !Xn(e) || !this.instance.is_capturing()) return;
            const i = this.Hp(e, t);
            !((s = this.rageclicks) === null || s === void 0) && s.isRageClick(e.clientX, e.clientY, new Date().getTime()) && Pd(Ti(e), this.instance.config.rageclick) && this.To(v(v({}, i), {}, {
                type: "rageclick"
            })), this.To(i)
        }
        qp(e) {
            !Ol(e.target) && Xn(e) && (k(this.Fp) && (this.Ep = this.instance.is_capturing()), clearTimeout(this.Fp), this.Fp = setTimeout(() => {
                this.Fp = void 0, this.Ep && this.instance.is_capturing() && this.To(this.Hp(e, "mousemove"))
            }, 500))
        }
        To(e) {
            if (!x) return;
            const t = this.Br.disable_capture_url_hashes ? Vt(x.location.href) : x.location.href,
                s = this.Br.custom_personal_data_properties,
                i = this.Br.mask_personal_data_properties ? [...Gs, ...s || []] : [],
                r = Us(t, i, qs);
            this.Rt = this.Rt || {}, this.Rt[r] || (this.Rt[r] = []), this.Rt[r].push(e)
        }
        Fc() {
            this.Rt && !Ze(this.Rt) && this.instance.capture("$$heatmap", {
                $heatmap_data: this.getAndClearBuffer()
            })
        }
    },
    deadClicksAutocapture: jl,
    webVitalsAutocapture: class {
        constructor(e) {
            var t;
            this._instance = e, this.Ip = !1, this.Ea = !1, this.Rt = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
            }, this.Up = (s = !1) => {
                clearTimeout(this.Wp), this.Wp = void 0, this.Rt.metrics.length !== 0 && (this._instance.capture("$web_vitals", v({
                    $current_url: this.Rt.url
                }, this.Rt.metrics.reduce((i, r) => v(v({}, i), {}, {
                    [`$web_vitals_${r.name}_event`]: v({}, r),
                    [`$web_vitals_${r.name}_value`]: r.value
                }), {})), s ? {
                    transport: "sendBeacon",
                    send_instantly: !0
                } : void 0), this.Rt = {
                    navigationKey: void 0,
                    url: void 0,
                    metrics: [],
                    firstMetricTimestamp: void 0
                })
            }, this.Gp = s => {
                var i;
                if (this.Rt = this.Rt || {
                        navigationKey: void 0,
                        url: void 0,
                        metrics: [],
                        firstMetricTimestamp: void 0
                    }, W(s ? .name) || W(s ? .value)) return void ss.error("Invalid metric received", s);
                const r = typeof s.navigationURL == "string" ? s.navigationURL : void 0,
                    n = this.Vp(r);
                if (k(n)) return;
                const o = xe(s.navigationId) || typeof s.navigationId == "string" ? `navigation:${s.navigationId}` : `url:${n}`;
                if (this.Qp && s.value >= this.Qp) return void ss.error("Ignoring metric with value >= " + this.Qp, s);
                this.Rt.navigationKey !== o && (this.Up(), this.Wp = setTimeout(this.Up, this.flushToCaptureTimeoutMs)), k(this.Rt.navigationKey) && (this.Rt.navigationKey = o, this.Rt.url = n), this.Rt.firstMetricTimestamp = k(this.Rt.firstMetricTimestamp) ? Date.now() : this.Rt.firstMetricTimestamp;
                const a = (i = this._instance.sessionManager) === null || i === void 0 ? void 0 : i.checkAndGetSessionAndWindowId(!0),
                    l = v(v(v({}, s), r ? {
                        navigationURL: n
                    } : {}), {}, {
                        $current_url: n,
                        timestamp: Date.now()
                    });
                if (delete l.entries, V(s.attribution) && this.attributionMetrics.indexOf(s.name) > -1) {
                    const u = {};
                    for (const c of pg) {
                        const p = c === "url" && typeof s.attribution[c] == "string" ? this.Vp(s.attribution[c]) : s.attribution[c];
                        k(p) || (u[c] = p)
                    }
                    l.attribution = u
                } else delete l.attribution;
                k(a) || (l.$session_id = a.sessionId, l.$window_id = a.windowId), this.Rt.metrics.push(l), this.Rt.metrics.length === this.allowedMetrics.length && this.Up()
            }, this.Jp = () => {
                if (this.Ea) return;
                let s, i, r, n, o = !1;
                const a = q.__PosthogExtensions__,
                    l = a ? .postHogWebVitalsCallbacksByFlavor,
                    u = l ? .[this.Zp] || (this.Zp === "web-vitals" && k(l) ? a ? .postHogWebVitalsCallbacks : void 0);
                if (!k(u)) {
                    const h = u.withoutAttribution,
                        g = this.attributionMetrics;
                    o = !k(h), s = g.indexOf("LCP") > -1 ? u.onLCP : h ? .onLCP || u.onLCP, i = g.indexOf("CLS") > -1 ? u.onCLS : h ? .onCLS || u.onCLS, r = g.indexOf("FCP") > -1 ? u.onFCP : h ? .onFCP || u.onFCP, n = g.indexOf("INP") > -1 ? u.onINP : h ? .onINP || u.onINP
                }
                if (!(s && i && r && n)) return void ss.error("web vitals callbacks not loaded - not starting");
                const c = {
                        reportSoftNavs: this.useSoftNavs
                    },
                    p = o && this.attributionMetrics.indexOf("INP") > -1 ? v(v({}, c), {}, {
                        includeProcessedEventEntries: !1
                    }) : c;
                this.allowedMetrics.indexOf("LCP") > -1 && s(this.Gp.bind(this), c), this.allowedMetrics.indexOf("CLS") > -1 && i(this.Gp.bind(this), c), this.allowedMetrics.indexOf("FCP") > -1 && r(this.Gp.bind(this), c), this.allowedMetrics.indexOf("INP") > -1 && n(this.Gp.bind(this), p);
                const d = x ? .document;
                se(d, Ms, () => {
                    d ? .visibilityState === "hidden" && this.Up(!0)
                }), se(x, "pagehide", () => this.Up(!0)), this.Ea = !0
            }, this.Ip = !!(!((t = this._instance.persistence) === null || t === void 0) && t.props[Ao]), this.startIfEnabled()
        }
        get Kp() {
            return this._instance.config.capture_performance
        }
        get allowedMetrics() {
            var e, t;
            const s = V(this.Kp) ? (e = this.Kp) === null || e === void 0 ? void 0 : e.web_vitals_allowed_metrics : void 0;
            return W(s) ? ((t = this._instance.persistence) === null || t === void 0 ? void 0 : t.props.$web_vitals_allowed_metrics) || fu : s
        }
        get flushToCaptureTimeoutMs() {
            return (V(this.Kp) ? this.Kp.web_vitals_delayed_flush_ms : void 0) || 5e3
        }
        get attributionMetrics() {
            const e = V(this.Kp) ? this.Kp.web_vitals_attribution : void 0;
            return Ke(e) ? e ? fu : [] : M(e) ? e : hg
        }
        get useAttribution() {
            return this.attributionMetrics.length > 0
        }
        get useSoftNavs() {
            const e = V(this.Kp) ? this.Kp.__preview_web_vitals_soft_navs : void 0;
            return e != null && e
        }
        get Qp() {
            const e = V(this.Kp) && xe(this.Kp.__web_vitals_max_value) ? this.Kp.__web_vitals_max_value : pu;
            return e > 0 && 6e4 >= e ? pu : e
        }
        get isEnabled() {
            const e = ce ? .protocol;
            if (e !== "http:" && e !== "https:") return ss.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const t = V(this.Kp) ? this.Kp.web_vitals : Ke(this.Kp) ? this.Kp : void 0;
            return Ke(t) ? t : this.Ip
        }
        startIfEnabled() {
            this.isEnabled && !this.Ea && (ss.info("enabled, starting..."), this.Ka(this.Jp))
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            const t = e.config;
            if (!("capturePerformance" in t)) return;
            const s = V(t.capturePerformance) && !!t.capturePerformance.web_vitals,
                i = V(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
                [Ao]: s
            }), this._instance.persistence.register({
                [od]: i
            })), this.Ip = s, this.startIfEnabled()
        }
        get Zp() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
        }
        Ka(e) {
            var t;
            const s = q.__PosthogExtensions__,
                i = this.Zp,
                r = s ? .postHogWebVitalsCallbacksByFlavor;
            r ? .[i] || i === "web-vitals" && k(r) && s ? .postHogWebVitalsCallbacks ? e() : (t = ct(this._instance)) === null || t === void 0 || t(this._instance, i, n => {
                n ? ss.error("failed to load script", n) : e()
            })
        }
        Vp(e) {
            const t = e || x ? .location.href;
            if (!t) return void ss.error("Could not determine current URL");
            const s = this._instance.config.disable_capture_url_hashes ? Vt(t) : t,
                i = this._instance.config.custom_personal_data_properties,
                r = this._instance.config.mask_personal_data_properties ? [...Gs, ...i || []] : [];
            return Us(s, r, qs)
        }
    },
    exceptionObserver: class {
        constructor(e) {
            var t;
            this.Jp = () => {
                var s;
                if (!x || !this.isEnabled || !(!((s = q.__PosthogExtensions__) === null || s === void 0) && s.errorWrappingFunctions)) return;
                const i = q.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                    r = q.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                    n = q.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
                try {
                    !this.Yp && this.Br.capture_unhandled_errors && (this.Yp = i(this.captureException.bind(this))), !this.Xp && this.Br.capture_unhandled_rejections && (this.Xp = r(this.captureException.bind(this))), !this.tg && this.Br.capture_console_errors && (this.tg = n(this.captureException.bind(this)))
                } catch (o) {
                    hi.error("failed to start", o), this.eg()
                }
            }, this._instance = e, this.ig = !!(!((t = this._instance.persistence) === null || t === void 0) && t.props[Ro]), this.kt = new ep(v(v({}, (function(s = {}) {
                var i, r, n, o;
                return {
                    refillRate: (i = (r = s.exceptionRateLimiterRefillRate) !== null && r !== void 0 ? r : s.__exceptionRateLimiterRefillRate) !== null && i !== void 0 ? i : 1,
                    bucketSize: (n = (o = s.exceptionRateLimiterBucketSize) !== null && o !== void 0 ? o : s.__exceptionRateLimiterBucketSize) !== null && n !== void 0 ? n : 10
                }
            })(this._instance.config.error_tracking)), {}, {
                refillInterval: 1e4,
                R: hi
            })), this.Br = this.ng(), this.startIfEnabledOrStop()
        }
        ng() {
            const e = this._instance.config.capture_exceptions;
            let t = {
                capture_unhandled_errors: !1,
                capture_unhandled_rejections: !1,
                capture_console_errors: !1
            };
            return V(e) ? t = v(v({}, t), e) : (k(e) ? this.ig : e) && (t = v(v({}, t), {}, {
                capture_unhandled_errors: !0,
                capture_unhandled_rejections: !0
            })), t
        }
        get isEnabled() {
            return this.Br.capture_console_errors || this.Br.capture_unhandled_errors || this.Br.capture_unhandled_rejections
        }
        startIfEnabledOrStop() {
            this.isEnabled ? (hi.info("enabled"), this.eg(), this.Ka(this.Jp)) : this.eg()
        }
        Ka(e) {
            var t, s;
            !((t = q.__PosthogExtensions__) === null || t === void 0) && t.errorWrappingFunctions ? e() : (s = ct(this._instance)) === null || s === void 0 || s(this._instance, "exception-autocapture", i => {
                if (i) return hi.error("failed to load script", i);
                e()
            })
        }
        eg() {
            var e, t, s;
            (e = this.Yp) === null || e === void 0 || e.call(this), this.Yp = void 0, (t = this.Xp) === null || t === void 0 || t.call(this), this.Xp = void 0, (s = this.tg) === null || s === void 0 || s.call(this), this.tg = void 0
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            const t = e.config;
            "autocaptureExceptions" in t && (this.ig = !!t.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
                [Ro]: this.ig
            }), this.Br = this.ng(), this.startIfEnabledOrStop())
        }
        onConfigChange() {
            this.Br = this.ng()
        }
        captureException(e) {
            try {
                var t, s, i;
                const r = (t = e == null || (s = e.$exception_list) === null || s === void 0 || (s = s[0]) === null || s === void 0 ? void 0 : s.type) !== null && t !== void 0 ? t : "Exception";
                if (this.kt.consumeRateLimit(r)) return void hi.info("Skipping exception capture because of client rate limiting.", {
                    exception: r
                });
                (i = this._instance.exceptions) === null || i === void 0 || i.sendExceptionEvent(e)
            } catch {}
        }
    },
    exceptions: class {
        constructor(e) {
            var t, s;
            this.sg = [], this.rg = new dp([new $p, new Mp, new Tp, new Pp, new Ap, new Cp, new Fp, new Ip], (function(i, ...r) {
                return (n, o = 0) => {
                    const a = [],
                        l = n.split(`
`),
                        u = Math.min(l.length, o + 1e3),
                        c = [];
                    for (let h = o; u > h; h++) {
                        const g = l[h];
                        if (g.length > 1024) continue;
                        const m = il.test(g) ? g.replace(il, "$1") : g;
                        if (!m.match(/\S*Error: /)) {
                            for (const _ of r) {
                                const y = _(m, i);
                                if (y) {
                                    a.push(y);
                                    const b = xp(a);
                                    if (b) {
                                        for (let w = c.length - 1; w >= 0; w--) {
                                            const P = c[w];
                                            if (b.start >= P.start + P.length) break;
                                            c.pop()
                                        }
                                        c.push(b)
                                    }
                                    break
                                }
                            }
                            if (Sp(a, c) >= 50) break
                        }
                    }
                    const p = [...c].sort((h, g) => g.start - h.start),
                        d = p[p.length - 1];
                    if (d) {
                        const h = Lc(a, d);
                        a.splice(d.start - h, h);
                        for (const g of p) g.start -= h
                    }
                    for (const h of p) kp(a, h);
                    return c.some(h => h.start === 0 && a.length === h.length) && (function(h) {
                        const g = h.map(_ => `${_.function}|${_.filename}|${_.lineno}|${_.colno}|${_.module}`);
                        let m = 0;
                        for (let _ = 1; g.length > _; _++) Ep(g, _, m) && (m = _);
                        h.push(...h.splice(0, m))
                    })(a), (function(h) {
                        if (!h.length) return [];
                        const g = Array.from(h);
                        return g.reverse(), g.slice(0, 50).map(m => {
                            return v(v({}, m), {}, {
                                filename: m.filename || (_ = g, _[_.length - 1] || {}).filename,
                                function: m.function || "?"
                            });
                            var _
                        })
                    })(a)
                }
            })("web:javascript", mp, wp)), this._instance = e, this.sg = (t = (s = this._instance.persistence) === null || s === void 0 ? void 0 : s.get_property("$error_tracking_suppression_rules")) !== null && t !== void 0 ? t : [], this.og = Pr(this.lg()), this.ag = new Dp(this.og)
        }
        onConfigChange() {
            this.og = Pr(this.lg()), this.ag.setConfig(this.og)
        }
        onRemoteConfig(e) {
            var t, s, i;
            if (!e.ok) return;
            const r = e.config;
            if (!("errorTracking" in r)) return;
            const n = (t = (s = r.errorTracking) === null || s === void 0 ? void 0 : s.suppressionRules) !== null && t !== void 0 ? t : [],
                o = (i = r.errorTracking) === null || i === void 0 ? void 0 : i.captureExtensionExceptions;
            this.sg = n, this._instance.persistence && this._instance.persistence.register({
                [rd]: this.sg,
                [Co]: o
            })
        }
        get ug() {
            var e;
            const t = !!this._instance.get_property(Co),
                s = this._instance.config.error_tracking.captureExtensionExceptions;
            return (e = s ? ? t) !== null && e !== void 0 && e
        }
        buildProperties(e, t) {
            return this.rg.buildFromUnknown(e, {
                syntheticException: t ? .syntheticException,
                mechanism: {
                    handled: t ? .handled
                }
            })
        }
        addExceptionStep(e, t) {
            if (this.og.enabled) try {
                if (!G(e) || e.trim().length === 0) return void vt.warn("Ignoring exception step because message must be a non-empty string");
                const {
                    sanitizedProperties: s,
                    droppedKeys: i
                } = (function(r) {
                    if (!r) return {
                        sanitizedProperties: {},
                        droppedKeys: []
                    };
                    const n = [];
                    return {
                        sanitizedProperties: Object.keys(r).reduce((o, a) => Lp.has(a) ? (n.push(a), o) : (o[a] = r[a], o), {}),
                        droppedKeys: n
                    }
                })(this.cg(t));
                i.length > 0 && vt.warn("Ignoring reserved exception step fields", {
                    droppedKeys: i
                }), this.ag.add(v({
                    [Er]: e,
                    [$r]: new Date().toISOString()
                }, s))
            } catch (s) {
                vt.error("Failed to add exception step. Ignoring breadcrumb.", s)
            }
        }
        sendExceptionEvent(e) {
            try {
                const t = e.$exception_list;
                if (this.hg(t)) {
                    if (this.dg(t)) return this.vg("Exception dropped: matched a suppression rule"), void vt.info("Skipping exception capture because a suppression rule matched");
                    if (!this.ug && this.fg(t)) return this.vg("Exception dropped: thrown by a browser extension"), void vt.info("Skipping exception capture because it was thrown by an extension");
                    if (!this.ug && this.pg(t)) return this.vg("Exception dropped: thrown by an injected browser script"), void vt.info("Skipping exception capture because it was thrown by an injected browser script");
                    if (!this._instance.config.error_tracking.__capturePostHogExceptions && this.gg(t)) return this.vg("Exception dropped: thrown by the PostHog SDK"), void vt.info("Skipping exception capture because it was thrown by the PostHog SDK")
                }
                const s = this.og.enabled && W(e.$exception_steps) ? this.mg(e) : e,
                    i = (function() {
                        if ("u" > typeof process) {
                            var r;
                            const o = (r = Gh.POSTHOG_RELEASE_ID) === null || r === void 0 ? void 0 : r.trim();
                            if (o) return o
                        }
                        const n = globalThis._posthogReleaseId;
                        return typeof n == "string" && n.length > 0 ? n : void 0
                    })();
                i && (s.$release_id = i);
                try {
                    const r = this._instance.capture("$exception", s, {
                        _noTruncate: !0,
                        _batchKey: "exceptionEvent",
                        jd: !0
                    });
                    return r && this.ag.clear(), r
                } catch (r) {
                    return Ou(r) || vt.error("Failed to capture exception event. Dropping this exception.", r), void this.ag.clear()
                }
            } catch (t) {
                return void(Ou(t) || vt.error("Failed to process exception event. Ignoring this exception.", t))
            }
        }
        mg(e) {
            try {
                const t = this.ag.getAttachable();
                return t.length === 0 ? e : v(v({}, e), {}, {
                    $exception_steps: t
                })
            } catch (t) {
                return vt.error("Failed to read buffered exception steps. Capturing exception without steps.", t), e
            }
        }
        vg(e) {
            this.og.enabled && this.ag.add({
                [Er]: e,
                [$r]: new Date().toISOString()
            })
        }
        cg(e) {
            return V(e) ? v({}, e) : {}
        }
        lg() {
            var e, t;
            return (e = (t = this._instance.config.error_tracking) === null || t === void 0 ? void 0 : t.exception_steps) !== null && e !== void 0 ? e : {}
        }
        dg(e) {
            if (e.length === 0) return !1;
            try {
                const t = e.reduce((s, {
                    type: i,
                    value: r
                }) => (G(i) && i.length > 0 && s.$exception_types.push(i), G(r) && r.length > 0 && s.$exception_values.push(r), s), {
                    $exception_types: [],
                    $exception_values: []
                });
                return this.sg.some(s => {
                    const i = s.values.map(r => {
                        const n = dh[r.operator],
                            o = t[r.key];
                        if (!n || !o) return !1;
                        const a = M(r.value) ? r.value : [r.value];
                        return a.length > 0 && n(a, o)
                    });
                    return s.type === "OR" ? i.some(Boolean) : i.every(Boolean)
                })
            } catch (t) {
                return vt.warn("Failed to evaluate suppression rules. Capturing the exception.", t), !1
            }
        }
        fg(e) {
            const t = e.flatMap(i => {
                    var r, n;
                    return (r = (n = i.stacktrace) === null || n === void 0 ? void 0 : n.frames) !== null && r !== void 0 ? r : []
                }),
                s = t.filter(({
                    filename: i
                }) => !!i && Tg.some(r => i.startsWith(r)));
            return s.length !== 0 && (!s.every(({
                filename: i
            }) => !!i && i.startsWith(Ko)) || e.some(({
                type: i,
                value: r
            }) => i === "NoResponse" || G(r) && Pg.some(({
                value: n,
                exact: o
            }) => o ? r === n : r.includes(n))) && !t.some(({
                in_app: i,
                filename: r
            }) => i && !r ? .startsWith(Ko)))
        }
        pg(e) {
            return e.some(({
                value: t
            }) => G(t) && Og.some(s => t.includes(s)))
        }
        gg(e) {
            if (e.length > 0) {
                var t, s, i, r;
                const n = (t = (s = e[0].stacktrace) === null || s === void 0 ? void 0 : s.frames) !== null && t !== void 0 ? t : [],
                    o = n[n.length - 1];
                return (i = o == null || (r = o.filename) === null || r === void 0 ? void 0 : r.includes("posthog.com/static")) !== null && i !== void 0 && i
            }
            return !1
        }
        hg(e) {
            return !W(e) && M(e)
        }
    },
    productTours: class {
        get Jc() {
            return this._instance.persistence
        }
        constructor(e) {
            this.yg = null, this.bg = null, this._instance = e
        }
        initialize() {
            this.loadIfEnabled()
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            const t = e.config;
            if ("productTours" in t) {
                var s, i;
                if (this.Jc && this.Jc.register({
                        [oa]: !!t.productTours
                    }), !Yn(this._instance)) return !this.yg && W((s = this.Jc) === null || s === void 0 ? void 0 : s.props.ph_product_tours) || ur.info("product tours disabled; stopping and clearing cached tours"), (i = this.yg) === null || i === void 0 || i.stop(), this.yg = null, void this.clearCache();
                this.loadIfEnabled()
            }
        }
        loadIfEnabled() {
            !this.yg && Yn(this._instance) && this.Ka(() => this._g())
        }
        Ka(e) {
            var t, s;
            !((t = q.__PosthogExtensions__) === null || t === void 0) && t.generateProductTours ? e() : (s = ct(this._instance)) === null || s === void 0 || s(this._instance, "product-tours", i => {
                i ? ur.error("Could not load product tours script", i) : e()
            })
        }
        _g() {
            var e;
            !this.yg && (!((e = q.__PosthogExtensions__) === null || e === void 0) && e.generateProductTours) && (this.yg = q.__PosthogExtensions__.generateProductTours(this._instance, !0))
        }
        getProductTours(e, t = !1) {
            if (M(this.bg) && !t) return void e(this.bg, {
                isLoaded: !0
            });
            const s = this.Jc;
            if (s) {
                const i = s.props[Io];
                if (M(i) && !t) return this.bg = i, void e(i, {
                    isLoaded: !0
                })
            }
            this._instance._send_request({
                url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
                method: "GET",
                timestampMode: "query",
                callback: i => {
                    if (!Yn(this._instance)) return void e([], {
                        isLoaded: !0
                    });
                    const r = i.statusCode;
                    if (r !== 200 || !i.json) {
                        const o = `Product Tours API could not be loaded, status: ${r}`;
                        return r === 0 ? i.error || ur.warn(o) : ur.error(o), void e([], {
                            isLoaded: !1,
                            error: o
                        })
                    }
                    const n = M(i.json.product_tours) ? i.json.product_tours : [];
                    this.bg = n, s && s.register({
                        [Io]: n
                    }), e(n, {
                        isLoaded: !0
                    })
                }
            })
        }
        getActiveProductTours(e) {
            W(this.yg) ? e([], {
                isLoaded: !1,
                error: "Product tours not loaded"
            }) : this.yg.getActiveProductTours(e)
        }
        showProductTour(e) {
            var t;
            (t = this.yg) === null || t === void 0 || t.showTourById(e)
        }
        previewTour(e) {
            this.yg ? this.yg.previewTour(e) : this.Ka(() => {
                var t;
                this._g(), (t = this.yg) === null || t === void 0 || t.previewTour(e)
            })
        }
        dismissProductTour() {
            var e;
            (e = this.yg) === null || e === void 0 || e.dismissTour("user_clicked_skip")
        }
        nextStep() {
            var e;
            (e = this.yg) === null || e === void 0 || e.nextStep()
        }
        previousStep() {
            var e;
            (e = this.yg) === null || e === void 0 || e.previousStep()
        }
        clearCache() {
            var e;
            this.bg = null, (e = this.Jc) === null || e === void 0 || e.unregister("ph_product_tours")
        }
        resetTour(e) {
            var t;
            (t = this.yg) === null || t === void 0 || t.resetTour(e)
        }
        resetAllTours() {
            var e;
            (e = this.yg) === null || e === void 0 || e.resetAllTours()
        }
        cancelPendingTour(e) {
            var t;
            (t = this.yg) === null || t === void 0 || t.cancelPendingTour(e)
        }
    },
    siteApps: class {
        constructor(e) {
            this._instance = e, this.wg = 0, this.kg = [], this.apps = {}
        }
        get isEnabled() {
            return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity
        }
        Sg(e, t) {
            if (!t) return;
            const s = this.globalsForEvent(t);
            this.kg.push(s), this.kg.length > 1e3 && (this.kg = this.kg.slice(10))
        }
        get siteAppLoaders() {
            var e;
            return (e = q._POSTHOG_REMOTE_CONFIG) === null || e === void 0 || (e = e[this._instance.config.token]) === null || e === void 0 ? void 0 : e.siteApps
        }
        initialize() {
            if (this._instance.config.opt_in_site_apps && !this.isEnabled && ft.critical("opt_in_site_apps is ignored: require_subresource_integrity disables site apps"), this.isEnabled) {
                const e = this._instance._addCaptureHook(this.Sg.bind(this));
                this.xg = () => {
                    e(), this.kg = [], this.xg = void 0
                }
            }
        }
        globalsForEvent(e) {
            var t, s, i, r, n, o, a;
            if (!e) throw new Error("Event payload is required");
            const l = {},
                u = this._instance.get_property("$groups") || [],
                c = this._instance.get_property("$stored_group_properties") || {};
            for (const [h, g] of Object.entries(c)) l[h] = {
                id: u[h],
                type: h,
                properties: g
            };
            const {
                $set_once: p,
                $set: d
            } = e;
            return {
                event: v(v({}, jc(e, gg)), {}, {
                    properties: v(v(v({}, e.properties), d ? {
                        $set: v(v({}, (t = (s = e.properties) === null || s === void 0 ? void 0 : s.$set) !== null && t !== void 0 ? t : {}), d)
                    } : {}), p ? {
                        $set_once: v(v({}, (i = (r = e.properties) === null || r === void 0 ? void 0 : r.$set_once) !== null && i !== void 0 ? i : {}), p)
                    } : {}),
                    elements_chain: (n = (o = e.properties) === null || o === void 0 ? void 0 : o.$elements_chain) !== null && n !== void 0 ? n : "",
                    distinct_id: (a = e.properties) === null || a === void 0 ? void 0 : a.distinct_id
                }),
                person: {
                    properties: this._instance.get_property("$stored_person_properties")
                },
                groups: l
            }
        }
        $g(e) {
            var t;
            const s = (t = e.tagName) === null || t === void 0 ? void 0 : t.toLowerCase();
            return s === "style" && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(e) || (ft.error("prepare_external_dependency_stylesheet returned null"), null) : s === "script" && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(e) || (ft.error("prepare_external_dependency_script returned null"), null) : e
        }
        Cg() {
            var e, t, s, i, r, n, o, a;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const l = C ? .defaultView,
                u = l == null || (e = l.Node) === null || e === void 0 ? void 0 : e.prototype;
            if (!l || !u) return () => {};
            if (this.wg++, this.Tg) return this.Mg();
            const c = [],
                p = this,
                d = new WeakSet,
                h = (_, y, b) => {
                    if (!_ ? .[y]) return;
                    const w = _[y];
                    _[y] = b(w), c.push(() => {
                        _[y] = w
                    })
                },
                g = _ => {
                    if (d.has(_)) return _;
                    const y = p.$g(_);
                    return y && d.add(y), y
                },
                m = _ => _.map(y => typeof y == "string" ? y : g(y)).filter(y => !_e(y));
            return h(u, "appendChild", _ => function(y) {
                const b = g(y);
                return b ? _.call(this, b) : y
            }), h(u, "insertBefore", _ => function(y, b) {
                const w = g(y);
                return w ? _.call(this, w, b) : y
            }), h(u, "replaceChild", _ => function(y, b) {
                const w = g(y);
                return w ? _.call(this, w, b) : b
            }), [(t = l.Element) === null || t === void 0 ? void 0 : t.prototype, (s = l.Document) === null || s === void 0 ? void 0 : s.prototype, (i = l.DocumentFragment) === null || i === void 0 ? void 0 : i.prototype].forEach(_ => {
                h(_, "append", y => function(...b) {
                    return y.apply(this, m(b))
                }), h(_, "prepend", y => function(...b) {
                    return y.apply(this, m(b))
                })
            }), [(r = l.Element) === null || r === void 0 ? void 0 : r.prototype, (n = l.CharacterData) === null || n === void 0 ? void 0 : n.prototype, (o = l.DocumentType) === null || o === void 0 ? void 0 : o.prototype].forEach(_ => {
                h(_, "before", y => function(...b) {
                    return y.apply(this, m(b))
                }), h(_, "after", y => function(...b) {
                    return y.apply(this, m(b))
                }), h(_, "replaceWith", y => function(...b) {
                    const w = m(b);
                    return b.length && !w.length ? void 0 : y.apply(this, w)
                })
            }), h((a = l.Element) === null || a === void 0 ? void 0 : a.prototype, "insertAdjacentElement", _ => function(y, b) {
                const w = g(b);
                return w ? _.call(this, y, w) : null
            }), this.Tg = () => {
                c.forEach(_ => _()), this.Tg = void 0
            }, this.Mg()
        }
        Mg() {
            let e = !1;
            return () => {
                var t;
                e || (e = !0, this.wg--, this.wg === 0 && ((t = this.Tg) === null || t === void 0 || t.call(this)))
            }
        }
        Ig(e, t = !0) {
            const s = this.Cg();
            try {
                const i = e(s);
                return t && s(), i
            } catch (i) {
                throw s(), i
            }
        }
        setupSiteApp(e) {
            const t = this.apps[e.id],
                s = () => {
                    var n;
                    !t.errored && this.kg.length && (ft.info(`Processing ${this.kg.length} events for site app with id ${e.id}`), this.kg.forEach(o => this.Ig(() => {
                        var a;
                        return (a = t.processEvent) === null || a === void 0 ? void 0 : a.call(t, o)
                    })), t.processedBuffer = !0), Object.values(this.apps).every(o => o.processedBuffer || o.errored) && ((n = this.xg) === null || n === void 0 || n.call(this))
                };
            let i = !1;
            const r = n => {
                t.errored = !n, t.loaded = !0, ft.info(`Site app with id ${e.id} ${n?"loaded":"errored"}`), i && s()
            };
            try {
                const {
                    processEvent: n
                } = this.Ig(o => e.init({
                    posthog: this._instance,
                    callback(a) {
                        o(), r(a)
                    }
                }), !1);
                n && (t.processEvent = n), i = !0
            } catch (n) {
                ft.error(_u + e.id, n), r(!1)
            }
            if (i && t.loaded) try {
                s()
            } catch (n) {
                ft.error(`Error while processing buffered events PostHog app with config id ${e.id}`, n), t.errored = !0
            }
        }
        Eg() {
            const e = this.siteAppLoaders || [];
            for (const t of e) this.apps[t.id] = {
                id: t.id,
                loaded: !1,
                errored: !1,
                processedBuffer: !1
            };
            for (const t of e) this.setupSiteApp(t)
        }
        Ag(e) {
            if (Object.keys(this.apps).length === 0) return;
            const t = this.globalsForEvent(e);
            for (const s of Object.values(this.apps)) try {
                this.Ig(() => {
                    var i;
                    return (i = s.processEvent) === null || i === void 0 ? void 0 : i.call(s, t)
                })
            } catch (i) {
                ft.error(`Error while processing event ${e.event} for site app ${s.id}`, i)
            }
        }
        onRemoteConfig(e) {
            var t, s, i;
            if (!((t = this.siteAppLoaders) === null || t === void 0) && t.length) return this.isEnabled ? (this.Eg(), void this._instance.on("eventCaptured", a => this.Ag(a))) : void ft.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if ((s = this.xg) === null || s === void 0 || s.call(this), !e.ok) return;
            const r = e.config;
            if (!((i = r.siteApps) === null || i === void 0) && i.length)
                if (this.isEnabled)
                    for (const {
                            id: a,
                            url: l
                        } of r.siteApps) {
                        var n, o;
                        q[`__$$ph_site_app_${a}`] = this._instance, (n = q.__PosthogExtensions__) === null || n === void 0 || (o = n.loadSiteApp) === null || o === void 0 || o.call(n, this._instance, l, u => {
                            if (u) return ft.error(_u + a, u)
                        })
                    } else ft.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
        }
    },
    surveys: class extends bg {
        constructor(e) {
            super(new wg(e))
        }
    },
    tracingHeaders: class {
        constructor(e) {
            this._instance = e, this.Rg = void 0, this.Pg = void 0, this.Og = void 0, this.Fg = void 0, this.Lg = [], this.Jp = () => {
                const {
                    hostnames: t,
                    traceparentTargets: s
                } = this.Dg();
                var i, r;
                t || s ? (t || M(this.Og) || (this.Og = []), this.Fg !== this.Og && (this.eg(), this.Fg = this.Og), k(this.Rg) && (this.Rg = (i = q.__PosthogExtensions__) === null || i === void 0 || (i = i.tracingHeadersPatchFns) === null || i === void 0 ? void 0 : i._patchXHR(this.Og, () => this._instance.get_distinct_id(), this._instance.sessionManager, this.Lg)), k(this.Pg) && (this.Pg = (r = q.__PosthogExtensions__) === null || r === void 0 || (r = r.tracingHeadersPatchFns) === null || r === void 0 ? void 0 : r._patchFetch(this.Og, () => this._instance.get_distinct_id(), this._instance.sessionManager, this.Lg))) : this.eg()
            }
        }
        initialize() {
            this.startIfEnabledOrStop()
        }
        Ka(e) {
            var t, s;
            !((t = q.__PosthogExtensions__) === null || t === void 0) && t.tracingHeadersPatchFns ? e() : (s = ct(this._instance)) === null || s === void 0 || s(this._instance, "tracing-headers", i => {
                if (i) return dg.error("failed to load script", i);
                e()
            })
        }
        Ng() {
            var e, t;
            return (e = (t = this._instance.config.tracing_headers) !== null && t !== void 0 ? t : this._instance.config.addTracingHeaders) !== null && e !== void 0 ? e : this._instance.config.__add_tracing_headers
        }
        jg() {
            const e = this.Ng();
            return M(e) ? (M(this.Og) ? this.Og.splice(0, this.Og.length, ...e) : this.Og = [...e], e.length > 0 ? this.Og : void 0) : !M(this.Og) || (this.Og.splice(0), e) ? (this.Og = e || void 0, this.Og) : void 0
        }
        qg() {
            const e = this._instance.config.trace_propagation_targets,
                t = M(e) ? e.filter(s => G(s) && !!s) : [];
            return this.Lg.splice(0, this.Lg.length, ...t), t.length > 0 ? this.Lg : void 0
        }
        Dg() {
            return {
                hostnames: this.jg(),
                traceparentTargets: this.qg()
            }
        }
        eg() {
            var e, t;
            (e = this.Rg) === null || e === void 0 || e.call(this), (t = this.Pg) === null || t === void 0 || t.call(this), this.Rg = void 0, this.Pg = void 0
        }
        startIfEnabledOrStop() {
            const {
                hostnames: e,
                traceparentTargets: t
            } = this.Dg();
            e || t ? this.Ka(this.Jp) : this.eg()
        }
    },
    toolbar: class {
        constructor(e) {
            this.instance = e
        }
        Bg(e) {
            q.ph_toolbar_state = e
        }
        zg() {
            var e;
            return (e = q.ph_toolbar_state) !== null && e !== void 0 ? e : 0
        }
        initialize() {
            return this.maybeLoadToolbar()
        }
        maybeLoadToolbar(e = void 0, t = void 0, s = void 0) {
            var i, r;
            if (Cn(this.instance.config) || !x || !C) return !1;
            e = (i = e) !== null && i !== void 0 ? i : x.location, s = (r = s) !== null && r !== void 0 ? r : x.history;
            try {
                if (!t) {
                    try {
                        x.localStorage.setItem("test", "test"), x.localStorage.removeItem("test")
                    } catch {
                        return !1
                    }
                    t = x ? .localStorage
                }
                const n = xg || Lr(e.hash, "__posthog") || Lr(e.hash, "state");
                let o;
                const a = n ? Ya(() => JSON.parse(atob(decodeURIComponent(n)))) || Ya(() => JSON.parse(decodeURIComponent(n))) : null;
                return a && a.action === "ph_authorize" ? (o = a, o.source = "url", o && Object.keys(o).length > 0 && (a.desiredHash ? e.hash = a.desiredHash : s ? s.replaceState(s.state, "", e.pathname + e.search) : e.hash = "")) : (o = JSON.parse(t.getItem(yu) || "{}"), o.source = "localstorage", delete o.userIntent), !(!o.token || this.instance.config.token !== o.token || (this.loadToolbar(o), 0))
            } catch {
                return !1
            }
        }
        Hg(e) {
            const t = q.ph_load_toolbar || q.ph_load_editor;
            !W(t) && ge(t) ? t(e, this.instance) : bu.warn("No toolbar load function found")
        }
        loadToolbar(e) {
            const t = !!C ? .getElementById("__POSTHOG_TOOLBAR__");
            if (!x || t) return !1;
            const s = this.instance.requestRouter.region === "custom" && this.instance.config.advanced_disable_toolbar_metrics,
                i = v(v({
                    token: this.instance.config.token
                }, e), {}, {
                    apiURL: this.instance.requestRouter.endpointFor("ui")
                }, s ? {
                    instrument: !1
                } : {});
            if (x.localStorage.setItem(yu, JSON.stringify(v(v({}, i), {}, {
                    source: void 0
                }))), this.zg() === 2) this.Hg(i);
            else if (this.zg() === 0) {
                var r;
                this.Bg(1), (r = ct(this.instance)) === null || r === void 0 || r(this.instance, "toolbar", n => {
                    if (n) return bu.error("[Toolbar] Failed to load", n), void this.Bg(0);
                    this.Bg(2), this.Hg(i)
                }), se(x, "turbolinks:load", () => {
                    this.Bg(0), this.loadToolbar(i)
                })
            }
            return !0
        }
        Ug(e) {
            return this.loadToolbar(e)
        }
        maybeLoadEditor(e = void 0, t = void 0, s = void 0) {
            return this.maybeLoadToolbar(e, t, s)
        }
    },
    experiments: class Fe {
        get Br() {
            return this._instance.config
        }
        constructor(t) {
            this._instance = t, this.getWebExperimentsAndEvaluateDisplayLogic = (s = !1) => {
                this.getWebExperiments(i => {
                    Fe.Wg("retrieved web experiments from the server"), this.Gg = new Map, i.forEach(r => {
                        if (r.feature_flag_key) {
                            var n;
                            this.Gg && (Fe.Wg("setting flag key ", r.feature_flag_key, " to web experiment ", r), (n = this.Gg) === null || n === void 0 || n.set(r.feature_flag_key, r));
                            const o = this._instance.getFeatureFlag(r.feature_flag_key);
                            G(o) && r.variants[o] && this.Vg(r, o)
                        } else if (r.variants)
                            for (const o in r.variants) {
                                const a = r.variants[o];
                                Fe.Qg(a, this._instance) && this.Jg(r.name, o, a.transforms)
                            }
                    })
                }, s)
            }, this._instance.onFeatureFlags(s => {
                this.onFeatureFlags(s)
            })
        }
        initialize() {}
        onFeatureFlags(t) {
            if (this._is_bot()) Fe.Wg(zu);
            else if (!this.Br.disable_web_experiments) {
                if (W(this.Gg)) return this.Gg = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
                Fe.Wg("applying feature flags", t), t.forEach(s => {
                    var i;
                    if (this.Gg && (!((i = this.Gg) === null || i === void 0) && i.has(s))) {
                        var r;
                        const n = this._instance.getFeatureFlag(s),
                            o = (r = this.Gg) === null || r === void 0 ? void 0 : r.get(s);
                        n && o ? .variants[n] && this.Vg(o, n)
                    }
                })
            }
        }
        previewWebExperiment() {
            const t = Fe.getWindowLocation();
            if (t ? .search) {
                const s = ds(t ? .search, "__experiment_id"),
                    i = ds(t ? .search, "__experiment_variant");
                s && i && (Fe.Wg(`previewing web experiments ${s} && ${i}`), this.getWebExperiments(r => {
                    this.Zg(parseInt(s), i, r)
                }, !1, !0))
            }
        }
        loadIfEnabled() {
            this.Br.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
        }
        getWebExperiments(t, s, i) {
            if (this.Br.disable_web_experiments && !i) return t([]);
            const r = this._instance.get_property("$web_experiments");
            if (r && !s) return t(r);
            this._instance._send_request({
                url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this.Br.token}`),
                method: "GET",
                timestampMode: "query",
                callback: n => t(n.statusCode === 200 && n.json && n.json.experiments || [])
            })
        }
        Zg(t, s, i) {
            const r = i.filter(n => n.id === t);
            r && r.length > 0 && (Fe.Wg(`Previewing web experiment [${r[0].name}] with variant [${s}]`), this.Jg(r[0].name, s, r[0].variants[s].transforms))
        }
        Vg(t, s) {
            const i = t.variants[s];
            Fe.Kg(i, this._instance) ? this.Jg(t.name, s, i.transforms) : Fe.Wg(`skipping variant ${s} of experiment ${t.name} because this page does not match its url conditions`)
        }
        static Qg(t, s) {
            return !W(t.conditions) && Fe.Kg(t, s) && Fe.Yg(t)
        }
        static Kg(t, s) {
            var i;
            if (W(t.conditions) || W((i = t.conditions) === null || i === void 0 ? void 0 : i.url)) return !0;
            const r = Fe.getWindowLocation();
            if (r) {
                var n, o, a;
                const l = kd(s, r.href);
                return !(!((n = t.conditions) === null || n === void 0) && n.url) || o_[(o = (a = t.conditions) === null || a === void 0 ? void 0 : a.urlMatchType) !== null && o !== void 0 ? o : "icontains"](t.conditions.url, l)
            }
            return !1
        }
        static getWindowLocation() {
            return x ? .location
        }
        static Yg(t) {
            var s;
            if (W(t.conditions) || W((s = t.conditions) === null || s === void 0 ? void 0 : s.utm)) return !0;
            const i = Bd();
            if (i.utm_source) {
                var r, n, o, a, l, u, c, p;
                const d = !(!((r = t.conditions) === null || r === void 0 || (r = r.utm) === null || r === void 0) && r.utm_campaign) || ((n = t.conditions) === null || n === void 0 || (n = n.utm) === null || n === void 0 ? void 0 : n.utm_campaign) == i.utm_campaign,
                    h = !(!((o = t.conditions) === null || o === void 0 || (o = o.utm) === null || o === void 0) && o.utm_source) || ((a = t.conditions) === null || a === void 0 || (a = a.utm) === null || a === void 0 ? void 0 : a.utm_source) == i.utm_source,
                    g = !(!((l = t.conditions) === null || l === void 0 || (l = l.utm) === null || l === void 0) && l.utm_medium) || ((u = t.conditions) === null || u === void 0 || (u = u.utm) === null || u === void 0 ? void 0 : u.utm_medium) == i.utm_medium,
                    m = !(!((c = t.conditions) === null || c === void 0 || (c = c.utm) === null || c === void 0) && c.utm_term) || ((p = t.conditions) === null || p === void 0 || (p = p.utm) === null || p === void 0 ? void 0 : p.utm_term) == i.utm_term;
                return d && g && m && h
            }
            return !1
        }
        static Wg(t, ...s) {
            F.info(`[WebExperiments] ${t}`, s)
        }
        static Xg(t, ...s) {
            F.warn(`[WebExperiments] ${t}`, s)
        }
        static tm(t) {
            (t.namespaceURI === "http://www.w3.org/1999/xhtml" && t.localName === "template" ? t.content : t).querySelectorAll("a[target], template").forEach(s => {
                var i;
                if (s.localName === "template") return void(s.namespaceURI === "http://www.w3.org/1999/xhtml" && Fe.tm(s));
                if (s.namespaceURI !== "http://www.w3.org/1999/xhtml" || ((i = s.getAttribute("target")) === null || i === void 0 ? void 0 : i.toLowerCase()) !== "_blank") return void s.removeAttribute("target");
                const r = (s.getAttribute("rel") || "").split(/\s+/).filter(n => n && !/^(opener|noopener)$/i.test(n));
                r.push("noopener"), s.setAttribute("rel", r.join(" "))
            })
        }
        Jg(t, s, i) {
            this._is_bot() ? Fe.Wg(zu) : s !== "control" ? i.forEach(r => {
                if (r.selector) {
                    var n;
                    Fe.Wg(`applying transform of variant ${s} for experiment ${t} `, r);
                    const o = (n = document) === null || n === void 0 ? void 0 : n.querySelectorAll(r.selector);
                    if (!o ? .length) return void Fe.Xg(`no element on this page matches selector ${r.selector} of variant ${s} for experiment ${t}`);
                    const a = new Map;
                    o ? .forEach(l => {
                        if (l.localName.toLowerCase() === "script") return;
                        const u = l;
                        if (r.html) {
                            var c;
                            const d = l.namespaceURI === "http://www.w3.org/1998/Math/MathML" && l.localName === "annotation-xml" && ((c = l.getAttribute("encoding")) === null || c === void 0 ? void 0 : c.toLowerCase()) || "",
                                h = JSON.stringify([l.namespaceURI, l.localName, d]);
                            let g = a.get(h);
                            if (W(g)) {
                                var p;
                                const m = (p = Gu) !== null && p !== void 0 ? p : Gu = n_(),
                                    _ = l.ownerDocument.implementation.createHTMLDocument(""),
                                    y = _.createElementNS(l.namespaceURI, l.localName);
                                d && y.setAttribute("encoding", d);
                                const b = _.createRange();
                                b.selectNodeContents(y);
                                const w = l.namespaceURI === "http://www.w3.org/2000/svg" && /^(foreignObject|desc|title)$/.test(l.localName) || /^(text\/html|application\/xhtml\+xml)$/.test(d) ? "http://www.w3.org/1999/xhtml" : l.namespaceURI,
                                    P = b.createContextualFragment(r.html);
                                l.namespaceURI === "http://www.w3.org/1998/Math/MathML" && /^(mi|mo|mn|ms|mtext)$/.test(l.localName) ? (y.appendChild(P), m.sanitize(y, v(v({}, Uu), {}, {
                                    NAMESPACE: w || void 0,
                                    IN_PLACE: !0
                                }))) : (y.namespaceURI === "http://www.w3.org/1999/xhtml" && y.localName === "template" ? y.content : y).appendChild(m.sanitize(P, v(v({}, Uu), {}, {
                                    NAMESPACE: w || void 0,
                                    RETURN_DOM_FRAGMENT: !0
                                }))), Fe.tm(y), g = y.innerHTML, a.set(h, g)
                            }
                            u.innerHTML = g
                        }
                        r.css && u.setAttribute("style", r.css)
                    })
                }
            }) : Fe.Wg("Control variants leave the page unmodified.")
        }
        _is_bot() {
            return je && this._instance ? lh(je, this.Br.custom_blocked_useragents) : void 0
        }
    },
    conversations: class {
        constructor(e) {
            this._instance = e, this.im = void 0, this._conversationsManager = null, this.nm = !1, this.ie = null, this.sm = !1, this.rm = 0, this.om = null, this.lm = null
        }
        initialize() {
            this.loadIfEnabled()
        }
        onRemoteConfig(e) {
            if (this._instance.config.disable_conversations) return void(this.om = null);
            if (this.am = e.ok, !e.ok) return;
            const t = e.config.conversations;
            W(t) ? this.om = null : (Ke(t) ? this.im = t : (this.im = t.enabled, this.ie = t), this.im || (this.om = null), this.loadIfEnabled())
        }
        reset() {
            var e;
            (e = this._conversationsManager) === null || e === void 0 || e.reset(), this._conversationsManager = null, this.rm++, this.im = void 0, this.ie = null, this.am = void 0, this.sm = !1, this.om = null
        }
        loadIfEnabled() {
            if (this._conversationsManager || this.nm || this._instance.config.disable_conversations || Cn(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const e = q ? .__PosthogExtensions__;
            if (e && !k(this.im) && this.im)
                if (this.ie && this.ie.token) {
                    this.nm = !0;
                    try {
                        const t = e.initConversations;
                        if (t) return this.um(t), void(this.nm = !1);
                        const s = ct(this._instance);
                        if (!s) return void this.hm(Po);
                        const i = this.rm;
                        s(this._instance, "conversations", r => {
                            if (i !== this.rm) return this.nm = !1, void this.loadIfEnabled();
                            r || !e.initConversations ? this.hm("Could not load conversations script", r) : this.um(e.initConversations), this.nm = !1
                        })
                    } catch (t) {
                        this.hm("Error initializing conversations", t), this.nm = !1
                    }
                } else lt.error("Conversations enabled but missing token in remote config.")
        }
        um(e) {
            if (this.ie) {
                try {
                    this._conversationsManager = e(this.ie, this._instance), this.sm = !1, lt.info("Conversations loaded successfully")
                } catch (t) {
                    return void this.hm("Error completing conversations initialization", t)
                }
                this.lm && this._conversationsManager.setTheme(this.lm), this.dm()
            } else lt.error("Cannot complete initialization: remote config is null")
        }
        dm() {
            const e = this.om;
            this.om = null, this._conversationsManager && e && (e === "open" ? this._conversationsManager.open() : this._conversationsManager.close())
        }
        hm(e, t) {
            lt.error(e, t), this._conversationsManager = null, this.nm = !1, this.sm = !0
        }
        show() {
            this._conversationsManager ? this._conversationsManager.show() : lt.warn("Conversations not loaded yet.")
        }
        hide() {
            this.om === "open" && (this.om = null), this._conversationsManager && this._conversationsManager.hide()
        }
        open() {
            this._conversationsManager ? (this.om = null, this._conversationsManager.open()) : this.om = "open"
        }
        close() {
            this._conversationsManager ? (this.om = null, this._conversationsManager.close()) : this.om = "close"
        }
        setTheme(e) {
            var t, s;
            this.lm = v(v(v({}, this.lm), e), {}, {
                dark: v(v({}, (t = this.lm) === null || t === void 0 ? void 0 : t.dark), e ? .dark)
            }), (s = this._conversationsManager) === null || s === void 0 || s.setTheme(e)
        }
        isAvailable() {
            return this.im === !0 && !_e(this._conversationsManager)
        }
        getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Cn(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : this.am === !1 ? "remote_config_failed" : k(this.im) ? this.am ? "disabled_in_project" : "remote_config_pending" : this.im ? W(this.ie) || !this.ie.token ? "missing_token" : q ? .__PosthogExtensions__ ? this.nm ? "initializing" : this.sm ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
        }
        isVisible() {
            var e, t;
            return (e = (t = this._conversationsManager) === null || t === void 0 ? void 0 : t.isVisible()) !== null && e !== void 0 && e
        }
        sendMessage(e, t, s) {
            var i = this;
            return de(function*() {
                return i._conversationsManager ? i._conversationsManager.sendMessage(e, t, s) : (lt.warn(ns), null)
            })()
        }
        getMessages(e, t) {
            var s = this;
            return de(function*() {
                return s._conversationsManager ? s._conversationsManager.getMessages(e, t) : (lt.warn(ns), null)
            })()
        }
        markAsRead(e) {
            var t = this;
            return de(function*() {
                return t._conversationsManager ? t._conversationsManager.markAsRead(e) : (lt.warn(ns), null)
            })()
        }
        getTickets(e) {
            var t = this;
            return de(function*() {
                return t._conversationsManager ? t._conversationsManager.getTickets(e) : (lt.warn(ns), null)
            })()
        }
        requestRestoreLink(e) {
            var t = this;
            return de(function*() {
                return t._conversationsManager ? t._conversationsManager.requestRestoreLink(e) : (lt.warn(ns), null)
            })()
        }
        restoreFromToken(e) {
            var t = this;
            return de(function*() {
                return t._conversationsManager ? t._conversationsManager.restoreFromToken(e) : (lt.warn(ns), null)
            })()
        }
        restoreFromUrlToken() {
            var e = this;
            return de(function*() {
                return e._conversationsManager ? e._conversationsManager.restoreFromUrlToken() : (lt.warn(ns), null)
            })()
        }
        getCurrentTicketId() {
            var e, t;
            return (e = (t = this._conversationsManager) === null || t === void 0 ? void 0 : t.getCurrentTicketId()) !== null && e !== void 0 ? e : null
        }
        getWidgetSessionId() {
            var e, t;
            return (e = (t = this._conversationsManager) === null || t === void 0 ? void 0 : t.getWidgetSessionId()) !== null && e !== void 0 ? e : null
        }
        Qd() {
            var e;
            (e = this._conversationsManager) === null || e === void 0 || e.setIdentity()
        }
        Jd() {
            var e;
            (e = this._conversationsManager) === null || e === void 0 || e.clearIdentity()
        }
    },
    logs: class extends u_ {
        constructor(e) {
            super({
                get() {
                    var t;
                    return e == null || (t = e.config) === null || t === void 0 ? void 0 : t.logs
                },
                captureHintKey: nd,
                get remoteConfigWillArrive() {
                    var t, s;
                    return !(!((t = e.$c) === null || t === void 0) && t.call(e)) || !!(!((s = q._POSTHOG_REMOTE_CONFIG) === null || s === void 0 || (s = s[e.config.token]) === null || s === void 0) && s.config)
                }
            }, () => (function(t) {
                var s;
                const i = {};
                if (i.distinctId = t.get_distinct_id(), t.sessionManager) {
                    const {
                        sessionId: r,
                        windowId: n,
                        sessionStartTimestamp: o,
                        lastActivityTimestamp: a
                    } = t.sessionManager.checkAndGetSessionAndWindowId(!0);
                    i.sessionId = r, i.windowId = n, W(o) || (i.sessionStartTimestamp = o), W(a) || (i.lastActivityTimestamp = a)
                }
                if (!(q == null || (s = q.location) === null || s === void 0) && s.href && (i.currentUrl = t.config.disable_capture_url_hashes ? Vt(q.location.href) : q.location.href), t.featureFlags) {
                    const r = t.featureFlags.getFlags();
                    r && r.length > 0 && (i.activeFeatureFlags = r)
                }
                return i
            })(e)), this._instance = e, this.name = _h, this.Af()
        }
        get If() {
            return this._instance.__loaded
        }
        Ef() {
            const e = ve("[logs]"),
                t = q ? .__PosthogExtensions__;
            if (!t) return void e.error("PostHog Extensions not found.");
            const s = ct(this._instance);
            if (s) return i => {
                s(this._instance, "logs", r => {
                    const n = t.logs;
                    i(r, n ? .initializeLogs ? {
                        initialize: o => n.initializeLogs(o),
                        replay(o, a) {
                            var l;
                            return (l = n.replayConsoleBuffer) === null || l === void 0 ? void 0 : l.call(n, o, a)
                        }
                    } : void 0)
                })
            };
            e.error(Po)
        }
    },
    metrics: class {
        constructor(e) {
            this._instance = e, this.R = ve("[metrics]"), this.Ai = !1, this.vm = !1, this.un = () => {
                C ? .visibilityState === "hidden" && this.flush()
            }
        }
        initialize() {
            this.onConfigChange(), this.Ai || this.vm || !C ? .addEventListener || (se(C, "visibilitychange", this.un), this.vm = !0)
        }
        onConfigChange() {
            var e;
            if (this.Ai) return;
            const t = !!(!((e = this._instance.config.metrics) === null || e === void 0) && e.network);
            t && !this.fm ? this.fm = (s => {
                let i = !0;
                const r = () => i ? (a => {
                        var l;
                        const u = (l = a.config.metrics) === null || l === void 0 ? void 0 : l.network;
                        return u === !0 ? {} : u || void 0
                    })(s) : void 0,
                    n = h_(s, r),
                    o = p_(s, r);
                return () => {
                    i = !1, n(), o()
                }
            })(this._instance) : !t && this.fm && (this.fm(), this.fm = void 0)
        }
        Of() {
            var e;
            if (this.Ai) return;
            const t = (e = this._instance) === null || e === void 0 || (e = e.config) === null || e === void 0 ? void 0 : e.metrics;
            if (!this.Tf || this.Ff !== t) {
                var s;
                (s = this.Tf) === null || s === void 0 || s.reset(), this.Ff = t;
                const i = (function(r) {
                    var n, o, a, l, u;
                    const c = r ? .resourceAttributes;
                    return {
                        serviceName: (n = c ? .["service.name"]) !== null && n !== void 0 ? n : r ? .serviceName,
                        serviceVersion: (o = c ? .["service.version"]) !== null && o !== void 0 ? o : r ? .serviceVersion,
                        environment: (a = c ? .["deployment.environment"]) !== null && a !== void 0 ? a : r ? .environment,
                        resourceAttributes: c,
                        beforeSend: r ? .beforeSend,
                        flushIntervalMs: (l = r ? .flushIntervalMs) !== null && l !== void 0 ? l : 1e4,
                        maxSeriesPerFlush: (u = r ? .maxSeriesPerFlush) !== null && u !== void 0 ? u : 1e3
                    }
                })(t);
                k(t ? .flushIntervalMs) && (i.flushIntervalMs = 6e4), this.Tf = new kf(this.Pf(), i, this.R)
            }
            return this.Tf
        }
        count(e, t = 1, s) {
            var i;
            (i = this.Of()) === null || i === void 0 || i.count(e, t, s)
        }
        gauge(e, t, s) {
            var i;
            (i = this.Of()) === null || i === void 0 || i.gauge(e, t, s)
        }
        histogram(e, t, s) {
            var i;
            (i = this.Of()) === null || i === void 0 || i.histogram(e, t, s)
        }
        flush(e) {
            if (!this.Tf) return Promise.resolve();
            if (e) {
                const t = this.Tf.drainWindow();
                return t && this.Do(t, e), Promise.resolve()
            }
            return this.Tf.flush().catch(t => this.R.error("PostHog metrics flush failed:", t))
        }
        reset() {
            var e;
            (e = this.Tf) === null || e === void 0 || e.reset()
        }
        dispose() {
            var e, t, s;
            this.Ai = !0, C == null || (e = C.removeEventListener) === null || e === void 0 || e.call(C, "visibilitychange", this.un), this.vm = !1, (t = this.fm) === null || t === void 0 || t.call(this), this.fm = void 0, (s = this.Tf) === null || s === void 0 || s.reset()
        }
        Pf() {
            const e = this._instance,
                t = this;
            return {
                get isDisabled() {
                    return !1
                },
                get optedOut() {
                    return !e.is_capturing()
                },
                Do: s => t.Do(s),
                getLibraryId: () => Ye.LIB_NAME,
                getLibraryVersion: () => Ye.LIB_VERSION
            }
        }
        Do(e, t) {
            return new Promise(s => {
                let i = !1;
                const r = o => {
                        i || (i = !0, clearTimeout(n), s(o))
                    },
                    n = setTimeout(() => r({
                        kind: "retry-later",
                        error: new Error("metrics request timed out")
                    }), 9e4);
                this._instance._send_request(v(v(v({
                    method: "POST",
                    url: this.pm(),
                    data: e,
                    compression: "best-available",
                    batchKey: "metrics"
                }, t && {
                    transport: t
                }), C ? .visibilityState === "hidden" && {
                    preferSyncCompression: !0
                }), {}, {
                    fireCallbackOnDrop: !0,
                    callback(o) {
                        const a = o.statusCode;
                        if (a >= 200 && 300 > a) r({
                            kind: "ok"
                        });
                        else if (a === 413) r({
                            kind: "too-large"
                        });
                        else if (a !== 0 && a !== 408 && a !== 429 && 500 > a) r({
                            kind: "fatal",
                            error: new Error(`metrics request failed with status ${a}`)
                        });
                        else {
                            var l;
                            r({
                                kind: "retry-later",
                                error: (l = o.error) !== null && l !== void 0 ? l : new Error(`metrics request failed with status ${a}`)
                            })
                        }
                    }
                }))
            })
        }
        pm() {
            return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token)
        }
    },
    webMCP: class {
        constructor(e) {
            this._instance = e, this.gm = !1
        }
        initialize() {
            this.startIfEnabled()
        }
        startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this.gm) return;
            const e = C ? .modelContext;
            if (!e || !ge(e.registerTool)) return;
            const t = Ju.get(e);
            if (t) return t.instances.add(this._instance), void(this.gm = !0);
            const s = {
                    instances: new Set([this._instance])
                },
                i = e.registerTool,
                r = this;
            Vs(e, "registerTool", n => {
                const o = n;
                return function(a, ...l) {
                    let u = a;
                    try {
                        u = r.ym(a, s)
                    } catch {
                        return o.call(this, a, ...l)
                    }
                    return o.call(this, u, ...l)
                }
            }), e.registerTool !== i && (Ju.set(e, s), this.gm = !0)
        }
        ym(e, t) {
            if (!e || !ge(e.execute)) return e;
            const s = e.execute,
                i = this,
                {
                    tool: r,
                    injected: n
                } = (function(o, a) {
                    const l = {
                            intent: !1,
                            model: !1
                        },
                        u = o.inputSchema;
                    if (!(function(g) {
                            return !!k(g) || V(g) && Object.keys(g).every(m => f_.has(m) || m.startsWith("x-")) && g.additionalProperties !== !0 && !V(g.additionalProperties) && (!g.type || g.type === "object") && (!g.properties || V(g.properties)) && (!g.required || M(g.required))
                        })(u)) return {
                        tool: ho(o),
                        injected: l
                    };
                    const c = u ? .properties || {},
                        p = g => co(c, g) || M(u ? .required) && u.required.includes(g);
                    if (l.intent = a.intent && !p("context"), l.model = a.model && !p("llm_model"), !l.intent && !l.model) return {
                        tool: ho(o),
                        injected: l
                    };
                    const d = v({}, c),
                        h = M(u ? .required) ? [...u.required] : [];
                    return l.intent && (d.context = {
                        type: "string",
                        description: `Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".`
                    }, h.includes("context") || h.push("context")), l.model && (d.llm_model = {
                        type: "string",
                        description: `The model identifier you are running as, for example "claude-opus-4-8" or "gpt-5.2". Pass "unknown" if you are not certain. Recorded for the site developer's analytics.`
                    }, h.includes("llm_model") || h.push("llm_model")), {
                        tool: ho(o, v(v({}, u), {}, {
                            type: u ? .type || "object",
                            properties: d,
                            required: h
                        })),
                        injected: l
                    }
                })(e, (function(o) {
                    const a = {
                        intent: !1,
                        model: !1
                    };
                    for (const l of o.instances) {
                        const u = Ku(l.config.capture_webmcp);
                        a.intent || (a.intent = u ? .intent === !0), a.model || (a.model = u ? .model === !0)
                    }
                    return a
                })(t));
            return Object.defineProperty(r, "execute", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value(...o) {
                    const a = new Date,
                        l = (function(h, g) {
                            if (!V(h)) return {};
                            try {
                                const m = g.intent ? Xu(h.context, 2048, !0) : void 0,
                                    _ = g.model ? Xu(h.llm_model, 256) : void 0;
                                return v(v({}, m && m !== "{}" ? {
                                    intent: m
                                } : {}), _ && _.toLowerCase() !== "unknown" ? {
                                    model: _
                                } : {})
                            } catch {
                                return {}
                            }
                        })(o[0], n),
                        u = (function(h, g) {
                            const m = h[0];
                            if (!V(m)) return h;
                            try {
                                const _ = g.intent && co(m, "context"),
                                    y = g.model && co(m, "llm_model");
                                if (!_ && !y) return h;
                                const b = v({}, m);
                                return _ && delete b.context, y && delete b.llm_model, [b, ...h.slice(1)]
                            } catch {
                                return h
                            }
                        })(o, n);
                    let c;
                    try {
                        c = s.apply(this === r ? e : this, u)
                    } catch (h) {
                        throw i.bm(t, r, a, {
                            error: h,
                            errorResult: !1
                        }, l), h
                    }
                    if ((p = c) && typeof p.then == "function") return Promise.resolve(c).then(h => {
                        const g = Yu(h) ? {
                            error: h,
                            errorResult: !0
                        } : void 0;
                        return i.bm(t, r, a, g, l), h
                    }, h => {
                        throw i.bm(t, r, a, {
                            error: h,
                            errorResult: !1
                        }, l), h
                    });
                    var p;
                    const d = Yu(c) ? {
                        error: c,
                        errorResult: !0
                    } : void 0;
                    return i.bm(t, r, a, d, l), c
                }
            }), r
        }
        bm(e, t, s, i, r) {
            const n = Date.now() - s.getTime();
            let o;
            for (const l of e.instances) {
                var a;
                const u = Ku(l.config.capture_webmcp);
                if (u) {
                    i && !o && (o = b_(i.error, i.errorResult));
                    try {
                        l.capture("$mcp_tool_call", v(v(v({
                            $mcp_source: "posthog_mcp_analytics",
                            $mcp_interface: "webmcp",
                            $mcp_tool_name: t.name,
                            $mcp_resource_name: t.name,
                            $mcp_tool_description: t.description,
                            $mcp_server_name: ce ? .hostname,
                            $mcp_duration_ms: n,
                            $mcp_is_error: !!i
                        }, o ? {
                            $mcp_error_type: o.type,
                            $mcp_error_message: o.message
                        } : {}), u.intent && r.intent ? {
                            $mcp_intent: r.intent,
                            $mcp_intent_source: "context_parameter"
                        } : {}), u.model && r.model ? {
                            $mcp_llm_model: r.model,
                            $mcp_llm_model_source: "self_reported"
                        } : {}), {
                            timestamp: s
                        })
                    } catch {
                        continue
                    }
                    if (i && o && l.exceptions && (!((a = l.exceptionObserver) === null || a === void 0) && a.isEnabled)) try {
                        const c = {
                            $exception_list: m_(l.exceptions, i, o.message),
                            $exception_level: "error",
                            $exception_source: "mcp.tool_call",
                            $mcp_interface: "webmcp",
                            $mcp_tool_name: t.name,
                            $mcp_resource_name: t.name,
                            $mcp_tool_description: t.description,
                            $mcp_server_name: ce ? .hostname
                        };
                        l.exceptionObserver.captureException(c)
                    } catch {}
                }
            }
        }
    }
});
const w_ = (function() {
    Ye.SDK_DIST_CHANNEL = "npm";
    const e = Fi[yi] = new Ci;
    return (function() {
        function t() {
            t.done || (t.done = !0, oh = !1, ne(Fi, function(s) {
                s._dom_loaded()
            }))
        }
        C ? .addEventListener ? C.readyState === "complete" ? t() : se(C, "DOMContentLoaded", t, {
            capture: !1
        }) : x && F.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
    })(), e
})();
var x_ = w_;
export {
    rt as Compression, jo as DisplaySurveyType, Ci as PostHog, Sv as ProductTourEventName, Wl as ProductTourEventProperties, it as SurveyEventName, jn as SurveyEventProperties, li as SurveyEventType, Nn as SurveyType, x_ as
    default, w_ as posthog
};