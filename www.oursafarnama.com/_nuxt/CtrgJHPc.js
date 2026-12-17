import {
    u as r
} from "./DAvIU-c4.js";
import {
    u as s
} from "./BfVmmbwo.js";
import {
    e as c,
    c as m,
    a as p,
    o as l
} from "./C5QniFmk.js";
import {
    _ as d
} from "./DlAUqK2U.js";
const g = {
        class: "site-container"
    },
    t = "Wedding Celebration",
    i = "You’re cordially invited to celebrate our wedding. Your presence and blessings would mean a lot.",
    u = c({
        __name: "demo-4",
        setup(y) {
            const o = r(),
                a = new URL("/demo-4", o.origin).href,
                e = new URL("/og/ishq-in-motion-social.jpg", o.origin).href;
            return s({
                title: "Aayush & Aditi | Animated Wedding Invitation",
                meta: [{
                    name: "description",
                    content: "Scroll through a cinematic wedding invitation that unfolds like a couple’s story."
                }, {
                    property: "og:site_name",
                    content: "Safarnama"
                }, {
                    property: "og:title",
                    content: t
                }, {
                    property: "og:description",
                    content: i
                }, {
                    property: "og:type",
                    content: "website"
                }, {
                    property: "og:url",
                    content: a
                }, {
                    property: "og:image",
                    content: e
                }, {
                    property: "og:image:secure_url",
                    content: e
                }, {
                    property: "og:image:type",
                    content: "image/jpeg"
                }, {
                    property: "og:image:width",
                    content: "1200"
                }, {
                    property: "og:image:height",
                    content: "630"
                }, {
                    property: "og:image:alt",
                    content: t
                }, {
                    name: "twitter:card",
                    content: "summary_large_image"
                }, {
                    name: "twitter:title",
                    content: t
                }, {
                    name: "twitter:description",
                    content: i
                }, {
                    name: "twitter:image",
                    content: e
                }],
                link: [{
                    rel: "canonical",
                    href: "https://www.oursafarnama.com/demo-4"
                }]
            }), (f, n) => (l(), m("div", g, [...n[0] || (n[0] = [p("iframe", {
                src: "/noodle-journey/index.html",
                class: "template-frame",
                title: "Ishq in Motion wedding invitation",
                allow: "autoplay"
            }, null, -1)])]))
        }
    }),
    q = d(u, [
        ["__scopeId", "data-v-56a6c915"]
    ]);
export {
    q as
    default
};