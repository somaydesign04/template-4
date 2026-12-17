import {
    a5 as u,
    a6 as s,
    A as r,
    a7 as d,
    a8 as h,
    a9 as c
} from "./C5QniFmk.js";

function t(n) {
    const e = n || r();
    return e.ssrContext ? .head || e.runWithContext(() => {
        if (d()) {
            const a = h(c);
            if (!a) throw new Error("[nuxt] [unhead] Missing Unhead instance.");
            return a
        }
    })
}

function i(n, e = {}) {
    const a = e.head || t(e.nuxt);
    return u(n, {
        head: a,
        ...e
    })
}

function x(n, e = {}) {
    const a = e.head || t(e.nuxt);
    return s(n, {
        head: a,
        ...e
    })
}
export {
    x as a, i as u
};