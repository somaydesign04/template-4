'use strict';
const c = document.getElementById('stage'),
    ctx = c.getContext('2d');
const hero = new Image(),
    film = new Image();
hero.src = 'assets/opening-parts.webp';
film.src = 'assets/cinema-parts.webp';
const connectedHero = new Image(),
    connectedCinema = new Image();
connectedHero.src = 'assets/flight-couple.webp';
connectedCinema.src = 'assets/cinema-couple.webp';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => {
    t = clamp(t);
    return t * t * (3 - 2 * t)
};
const range = (x, a, b) => smooth((x - a) / (b - a));
let W = 0,
    H = 0,
    dpr = 1,
    progress = 0,
    target = 0,
    last = 0,
    started = false;

function resize() {
    W = innerWidth;
    H = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
addEventListener('resize', resize);
resize();
const A = {
    head: [44, 32, 225, 267],
    body: [279, 64, 243, 250],
    arm1: [517, 38, 212, 256],
    arm2: [739, 143, 280, 144],
    leg1: [1040, 46, 235, 243],
    leg2: [1261, 46, 257, 302],
    girlhead: [26, 336, 336, 246],
    girlbody: [367, 355, 210, 232],
    girlarm1: [579, 386, 279, 128],
    girlarm2: [878, 383, 177, 169],
    girlleg1: [1036, 348, 274, 207],
    girlleg2: [1307, 351, 210, 281],
    cape: [26, 620, 426, 180],
    bluecape: [465, 630, 510, 169],
    pull: [1185, 626, 99, 229],
    cloud1: [22, 843, 283, 145],
    cloud2: [325, 837, 319, 158],
    cloud3: [661, 864, 230, 118]
};
const C = {
    boy: [20, 20, 755, 590],
    girl: [777, 75, 750, 535],
    red: [50, 625, 710, 350],
    blue: [800, 625, 720, 360],
    seatedBoy: [20, 80, 738, 910],
    seatedGirl: [808, 167, 722, 825]
};
const B = {
    screen: [230, 4, 469, 327],
    left: [28, 165, 184, 442],
    right: [1378, 163, 132, 439],
    shirt: [308, 368, 430, 120],
    dress: [822, 394, 417, 128],
    boy: [54, 535, 348, 235],
    boyblink: [420, 533, 303, 237],
    girl: [797, 544, 313, 232],
    girlblink: [1120, 544, 314, 232],
    seat1: [266, 777, 411, 234],
    seat2: [702, 776, 383, 232],
    hair: [1139, 813, 172, 201]
};

function sprite(img, r, x, y, w, rot = 0, px = .5, py = .5) {
    const h = w * r[3] / r[2];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    if (r === A.girlleg1) {
        ctx.beginPath();
        const pts = [
            [120, 0],
            [190, 0],
            [218, 80],
            [274, 130],
            [274, 175],
            [220, 200],
            [140, 155],
            [75, 207],
            [15, 188],
            [0, 140],
            [65, 85]
        ];
        pts.forEach(([a, b], i) => {
            const xx = (a / r[2] - px) * w,
                yy = (b / r[3] - py) * h;
            i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
        });
        ctx.closePath();
        ctx.clip()
    }
    if (r === B.seat2) {
        ctx.beginPath();
        const pts = [
            [0, 60],
            [30, 15],
            [90, 0],
            [290, 0],
            [350, 18],
            [383, 60],
            [383, 232],
            [0, 232]
        ];
        pts.forEach(([a, b], i) => {
            const xx = (a / r[2] - px) * w,
                yy = (b / r[3] - py) * h;
            i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
        });
        ctx.closePath();
        ctx.clip()
    }
    if (r === B.left) {
        ctx.beginPath();
        const pts = [
            [0, 0],
            [184, 0],
            [184, 190],
            [105, 300],
            [78, 350],
            [78, 442],
            [0, 442]
        ];
        pts.forEach(([a, b], i) => {
            const xx = (a / r[2] - px) * w,
                yy = (b / r[3] - py) * h;
            i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
        });
        ctx.closePath();
        ctx.clip()
    }
    if (r === B.boy) {
        ctx.beginPath();
        const pts = [
            [100, 0],
            [348, 0],
            [348, 235],
            [0, 235],
            [0, 100],
            [100, 70]
        ];
        pts.forEach(([a, b], i) => {
            const xx = (a / r[2] - px) * w,
                yy = (b / r[3] - py) * h;
            i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
        });
        ctx.closePath();
        ctx.clip()
    }
    ctx.drawImage(img, ...r, -w * px, -h * py, w, h);
    ctx.restore()
}

function line(x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke()
}

function cloud(x, y, s, a) {
    ctx.save();
    ctx.globalAlpha *= a;
    sprite(hero, A.cloud2, x, y, s);
    ctx.restore()
}

function flyer(x, y, s, angle, girl, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);
    const flap = Math.sin(t * 2.8) * .025;
    // Head, neck and costume are now one anatomically continuous drawing.
    // The cape is anchored behind the shoulders; only its trailing fabric moves.
    sprite(connectedHero, girl ? C.blue : C.red, -8, -5, girl ? 205 : 225, flap - .10, .10, .12);
    sprite(connectedHero, girl ? C.girl : C.boy, 0, 0, 300, 0, girl ? .47 : .60, girl ? .42 : .40);
    ctx.restore()
}

function cinema(t, time) {
    ctx.fillStyle = '#382925';
    ctx.fillRect(-700, -200, 2100, 1600);
    const pulse = .5 + .5 * Math.sin(time * 2);
    ctx.fillStyle = '#f8de77';
    ctx.fillRect(0, 0, 700, 100);
    sprite(film, B.screen, 350, 280, 570);
    const num = t < .77 ? '3' : t < .84 ? '2' : '1';
    ctx.fillStyle = '#a46b14';
    ctx.textAlign = 'center';
    ctx.font = 'bold 160px Georgia';
    if (t < .89) ctx.fillText(num, 350, 327);
    // A rotating translucent countdown sweep, separate from the screen.
    ctx.save();
    ctx.translate(350, 262);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 127, -Math.PI / 2, -Math.PI / 2 + ((t * .0 + time * .33) % 1) * Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,248,183,.12)';
    ctx.fill();
    ctx.restore();
    sprite(film, B.left, 34, 380, 126, -.02);
    sprite(film, B.right, 667, 380, 120, .02);
    // Intact head-neck-shoulder silhouettes prevent gaps and clipped hair.
    sprite(connectedCinema, C.seatedBoy, 185, 570 + Math.sin(time * 1.3) * .6, 355, Math.sin(time * .9) * .001, .5, .10);
    sprite(connectedCinema, C.seatedGirl, 510, 550 + Math.sin(time * 1.2) * .6, 350, Math.sin(time * .85) * .001, .5, .10);
    // Seats remain in front of shoulders as the camera moves.
    sprite(film, B.seat1, 178, 835, 375, 0, .5, .5);
    sprite(film, B.seat2, 535, 835, 367, 0, .5, .5);
    const glow = ctx.createRadialGradient(350, 320, 25, 350, 320, 700);
    glow.addColorStop(0, 'rgba(255,221,116,.05)');
    glow.addColorStop(1, 'rgba(0,0,0,.20)');
    ctx.fillStyle = glow;
    ctx.fillRect(-700, -200, 2100, 1600);
    if (t >= .89) {
        ctx.fillStyle = '#fff2c9';
        ctx.fillRect(92, 121, 516, 307);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#352116';
        ctx.font = '500 21px system-ui';
        ctx.fillText('With the blessings of our beloved elders', 350, 153);
        ctx.fillStyle = '#8f2029';
        ctx.font = '600 32px Georgia';
        ctx.fillText('Aditi', 350, 198);
        ctx.fillStyle = '#352116';
        ctx.font = '500 24px system-ui';
        ctx.fillText('Daughter of Mr. Farhan Ahmed', 350, 232);
        ctx.fillText('& Mrs. Samira Akter', 350, 263);
        ctx.fillStyle = '#8f2029';
        ctx.font = '600 32px Georgia';
        ctx.fillText('Aayush', 350, 312);
        ctx.fillStyle = '#352116';
        ctx.font = '500 24px system-ui';
        ctx.fillText('Son of Mr. Rezaul Karim', 350, 347);
        ctx.fillText('& Mrs. Nabila Sultana', 350, 378);
    }
}

function fabric(t) {
    const open = range(t, .19, .65),
        edge = mix(350, -620, open),
        right = mix(350, 1320, open);
    ctx.fillStyle = '#f6efda';
    ctx.beginPath();
    ctx.moveTo(-1500, -1000);
    ctx.lineTo(350, -1000);
    ctx.lineTo(edge, 170);
    ctx.bezierCurveTo(edge - 100 * open, 420, edge + 100 * open, 650, edge - 140 * open, 1200);
    ctx.lineTo(-1500, 1800);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(350, -1000);
    ctx.lineTo(2000, -1000);
    ctx.lineTo(2000, 1800);
    ctx.lineTo(right + 140 * open, 1200);
    ctx.bezierCurveTo(right - 100 * open, 650, right + 100 * open, 420, right, 170);
    ctx.closePath();
    ctx.fill();
    // Zipper teeth follow the opening edges rather than translating one flat picture.
    for (let i = 0; i < 53; i++) {
        const y = 170 + i * 20;
        let bend = Math.sin((y - 170) / 1030 * Math.PI * 2) * 60 * open;
        let lx = edge + bend - (y - 170) * .12 * open,
            rx = right - bend + (y - 170) * .12 * open;
        ctx.save();
        ctx.translate(lx, y);
        ctx.rotate(-.13 * open);
        ctx.fillStyle = '#4a3028';
        ctx.fillRect(-7, -5, 13, 10);
        ctx.fillRect(-2, 4, 13, 6);
        ctx.restore();
        ctx.save();
        ctx.translate(rx, y + 8);
        ctx.rotate(.13 * open);
        ctx.fillStyle = '#4a3028';
        ctx.fillRect(-6, -5, 13, 10);
        ctx.fillRect(-11, 4, 13, 6);
        ctx.restore()
    }
    ctx.save();
    ctx.globalAlpha = 1 - range(t, .43, .64);
    cloud(85 - open * 400, 165, 150, .55);
    cloud(580 + open * 400, 95, 155, .55);
    cloud(540 + open * 400, 530, 180, .35);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#50352a';
    ctx.restore();
    const pullx = mix(350, edge + 65, range(t, .19, .51)),
        pully = mix(280, 780, range(t, .19, .51));
    ctx.save();
    ctx.globalAlpha = 1 - range(t, .5, .69);
    sprite(hero, A.pull, pullx, pully, 48, .15);
    ctx.restore();
}

function draw(p, time) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#f6efda';
    ctx.fillRect(0, 0, W, H);
    let scale = Math.min(W / 700, H / 1000);
    const zoom = mix(1, 1.13, range(p, .55, 1));
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale * zoom, scale * zoom);
    ctx.translate(-350, -500 + mix(0, 10, range(p, .65, 1)));
    cinema(p, time);
    fabric(p);
    const fly = range(p, 0, .19),
        pull = range(p, .19, .51),
        exit = range(p, .45, .68);
    let x = mix(280, 275, fly) - pull * 380 - exit * 560,
        y = mix(480, 350, fly) + pull * 430 - exit * 180;
    ctx.save();
    ctx.globalAlpha = 1 - range(p, .55, .69);
    flyer(x + 45, y - 83, 1.02, mix(-.34, .18, pull), false, time);
    flyer(x - 28, y + 55, .96, mix(-.45, .12, pull), true, time + .6);
    ctx.restore();
    // A few independently moving confetti pieces retain momentum during the pull.
    ctx.save();
    ctx.globalAlpha = (1 - range(p, .5, .65)) * range(p, .05, .18);
    for (let i = 0; i < 13; i++) {
        let cx = 350 + Math.sin(i * 2.4) * 200 - pull * 280,
            cy = 250 + ((i * 67 + time * 15) % 700);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * .4 + i);
        ctx.fillStyle = ['#b8303c', '#d7a63f', '#397ca8'][i % 3];
        ctx.fillRect(-3, -6, 6, 12);
        ctx.restore()
    }
    ctx.restore();
    ctx.restore();
    // Subtle edge vignette fills desktop view without a disconnected side panel.
    const v = ctx.createLinearGradient(0, 0, W, 0);
    v.addColorStop(0, 'rgba(66,35,20,.12)');
    v.addColorStop(.2, 'rgba(66,35,20,0)');
    v.addColorStop(.8, 'rgba(66,35,20,0)');
    v.addColorStop(1, 'rgba(66,35,20,.12)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
    const nameOpacity = 1 - range(p, .07, .17);
    document.getElementById('names').style.opacity = nameOpacity;
    document.getElementById('names').style.visibility = nameOpacity < .01 ? 'hidden' : 'visible';
}
// Shorten the quiet stretches while leaving more room around the dance and event poses.
function pacedScroll(raw) {
    const input = [0, .11, .16, .35, .68, .74, .84, 1],
        story = [0, .155, .21, .39, .66, .72, .84, 1];
    raw = clamp(raw);
    for (let i = 1; i < input.length; i++)
        if (raw <= input[i]) return mix(story[i - 1], story[i], (raw - input[i - 1]) / (input[i] - input[i - 1]));
    return 1
}

function scrollTarget() {
    target = pacedScroll(scrollY / maxStoryScroll())
}
addEventListener('scroll', scrollTarget, {
    passive: true
});
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function tick(now) {
    let dt = Math.min((now - last) / 1000 || 0, .05);
    last = now;
    progress = reduced ? target : progress + (target - progress) * (1 - Math.exp(-dt * 16));
    draw(progress, now / 1000);
    requestAnimationFrame(tick)
}
Promise.all([hero.decode(), film.decode(), connectedHero.decode(), connectedCinema.decode()]).then(() => {
    document.getElementById('loading').remove();
    started = true;
    scrollTarget();
    requestAnimationFrame(tick)
}).catch(() => {
    document.getElementById('loading').textContent = 'The artwork could not load. Please reopen the file.'
});
window.motionTest = {
    setProgress(p) {
        target = progress = clamp(p);
        draw(progress, 0)
    },
    get ready() {
        return started
    }
};