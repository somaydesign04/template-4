// Additional scenes share the existing canvas and camera, rather than separate pages.
const STORY = {
    names: 'Aayush & Aditi',
    date: '12 February 2027',
    countdown: '2027-02-12T18:00:00+06:00',
    whatsapp: '',
    events: [{
            name: 'Engagement',
            date: '8 February 2027',
            time: '6:00 PM',
            venue: 'The Westin Dhaka'
        },
        {
            name: 'Mehendi',
            date: '10 February 2027',
            time: '6:00 PM',
            venue: 'ICCB'
        },
        {
            name: 'Nikah',
            date: '12 February 2027',
            time: '4:00 PM',
            venue: 'Le Méridien Dhaka'
        },
        {
            name: 'Wedding',
            date: '12 February 2027',
            time: '7:00 PM',
            venue: 'Radisson Blu Dhaka Water Garden'
        },
        {
            name: 'Walima',
            date: '14 February 2027',
            time: '7:00 PM',
            venue: 'Renaissance Dhaka Gulshan Hotel'
        }
    ]
};
const mealImage = new Image(),
    carImage = new Image(),
    weddingImage = new Image(),
    poseImage = new Image(),
    danceImage = new Image();
let laterLoading = false,
    laterReady = false;

function loadNextScenes() {
    if (laterLoading) return;
    laterLoading = true;
    mealImage.src = 'assets/meal-journey.webp';
    carImage.src = 'assets/car-binoculars.webp';
    weddingImage.src = 'assets/wedding-couple.webp';
    poseImage.src = 'assets/journey-poses.webp';
    danceImage.src = 'assets/dance-poses.webp';
    Promise.all([mealImage.decode(), carImage.decode(), weddingImage.decode(), poseImage.decode(), danceImage.decode()]).then(() => {
        laterReady = true;
        document.getElementById('wedding-art').src = weddingImage.src
    }).catch(() => {
        laterLoading = false;
        document.getElementById('asset-message').textContent = 'More artwork is taking a moment to load.'
    })
}
const D = {
    meal: [0, 170, 890, 770],
    sitting: [875, 20, 650, 520],
    sliding: [900, 560, 625, 430],
    side: [15, 150, 830, 330],
    front: [865, 20, 615, 480],
    raised: [85, 525, 625, 475],
    binoculars: [795, 590, 730, 400]
};

function part(image, r, x, y, w, rot = 0, px = .5, py = .5, alpha = 1) {
    if (!image.complete || !image.naturalWidth) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (r === D.meal) {
        const hh = w * r[3] / r[2];
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.beginPath();
        const pts = [
            [0, 0],
            [850, 0],
            [850, 310],
            [890, 420],
            [890, 770],
            [0, 770]
        ];
        pts.forEach(([a, b], i) => {
            let xx = (a / r[2] - px) * w,
                yy = (b / r[3] - py) * hh;
            i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
        });
        ctx.closePath();
        ctx.clip();
        ctx.beginPath();
        ctx.rect(-w * px, -hh * py, w, hh);
        ctx.rect((527 / r[2] - px) * w, ((302 - r[1]) / r[3] - py) * hh, 53 / r[2] * w, 145 / r[3] * hh);
        ctx.clip('evenodd');
        sprite(image, r, 0, 0, w, 0, px, py);
        ctx.restore();
        ctx.restore();
        return
    }
    sprite(image, r, x, y, w, rot, px, py);
    ctx.restore()
}

function world(fn, zoom = 1, focusX = 350, focusY = 500) {
    ctx.save();
    const s = Math.min(W / 700, H / 1000) * zoom;
    ctx.translate(W / 2, H / 2);
    ctx.scale(s, s);
    ctx.translate(-focusX, -focusY);
    fn();
    ctx.restore()
}

function paper() {
    ctx.fillStyle = '#fff1a6';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.fillStyle = 'rgba(150,106,35,.07)';
    for (let i = 0; i < 34; i++) {
        let x = ((i * 173) % 997) / 997 * W,
            y = ((i * 251) % 997) / 997 * H;
        ctx.beginPath();
        ctx.arc(x, y, 1.3, 0, Math.PI * 2);
        ctx.fill()
    }
    ctx.restore()
}

function text(txt, x, y, size = 26, color = '#613d29', align = 'center') {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.font = `${size}px Georgia`;
    ctx.fillText(txt, x, y)
}
// One continuous world: the extension begins at the existing dangling noodle tips.
const noodleRoot = {
        x: 425.5,
        y: 455.3
    },
    noodleEnd = 5200;

function routeX(y, time = 0) {
    const depth = Math.max(0, y - noodleRoot.y),
        blend = smooth(depth / 420);
    let x = noodleRoot.x + blend * (Math.sin(depth / 640) * 44 + Math.sin(depth / 270) * 10);
    // Leave a clear lane for the text when the couple leans into an event pose.
    STORY.events.forEach((e, i) => {
        const weight = 1 - range(Math.abs(y - eventY(i)), 220, 580);
        x = mix(x, i % 2 === 0 ? 480 : 250, weight)
    });
    return x + Math.sin(time * .8 + depth / 900) * 2 * blend;
}

function noodlePoint(y, i, time) {
    const depth = Math.max(0, y - noodleRoot.y),
        spread = mix(2.5, 10.5, smooth(Math.max(0, depth - 45) / 500));
    return routeX(y, time) + (i - 4) * spread + Math.sin(depth / 180 + i * .55) * mix(.35, 3, smooth(depth / 350))
}

function drawNoodles(time, end = noodleEnd + 120) {
    for (let i = 0; i < 9; i++) {
        const start = noodleRoot.y,
            short = 1 - range(end, noodleRoot.y + 100, noodleRoot.y + 260),
            finish = Math.min(end + short * (Math.sin(i * 2.3) * 10 + Math.cos(i * .8) * 6), noodleEnd + 90 + Math.sin(i * .7) * 48);
        if (finish <= start) continue;
        const points = [],
            count = Math.ceil((finish - start) / (short > 0 ? 8 : 22));
        for (let j = 0; j <= count; j++) {
            const y = mix(start, finish, j / count),
                depth = y - noodleRoot.y,
                x = noodlePoint(y, i, time) + short * Math.sin((y - start) / 25 + i) * .7 + Math.max(0, (y - noodleEnd + 30) / 110) * Math.sin(i * .8) * 12,
                width = mix(2.15, 8.8, smooth(Math.max(0, depth - 45) / 500)) * (1 - short * range(y, finish - 6, finish) * .78);
            points.push({
                x,
                y,
                width
            })
        }
        const ribbon = (ratio, color) => {
            ctx.beginPath();
            points.forEach((q, j) => {
                let x = q.x - q.width * ratio * .5;
                j ? ctx.lineTo(x, q.y) : ctx.moveTo(x, q.y)
            });
            for (let j = points.length - 1; j >= 0; j--) {
                const q = points[j];
                ctx.lineTo(q.x + q.width * ratio * .5, q.y)
            }
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill()
        };
        ribbon(1, '#62421d');
        ribbon(.70, i % 3 === 0 ? '#f6d577' : '#efc664');
    }
}

function rider(x, y, w, phase, angle, time) {
    const frame = clamp(Math.floor(phase), 0, 5),
        blend = smooth(phase - frame),
        next = Math.min(5, frame + 1);
    const drawFrame = (n, a) => {
        const r = [(n % 3) * 512, Math.floor(n / 3) * 512, 512, 512];
        part(poseImage, r, x, y, w, angle, .5, .625, a)
    };
    // Pose changes accompany a lean and leg swing, rather than one repeated cutout.
    if (poseImage.complete && poseImage.naturalWidth) {
        drawFrame(frame, 1 - blend);
        if (blend > 0) drawFrame(next, blend)
    } else part(mealImage, D.sliding, x, y, w, angle, .5, .65);
}
// The wrapped loops and hanging ribbons share exact strand endpoints.
// Vector loops keep the close camera view sharp without adding a second bundle.
function noodleCrown(time, extension = 0) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const offset of [0, 6]) {
        const startX = mix(402, -300, extension);
        ctx.beginPath();
        ctx.moveTo(startX, 446 + (402 - startX) * 17 / 42 + offset);
        ctx.lineTo(444, 429 + offset);
        ctx.strokeStyle = '#422c1b';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.strokeStyle = '#ba8b44';
        ctx.lineWidth = 1.6;
        ctx.stroke();
    }
    for (let i = 0; i < 9; i++) {
        const x = noodlePoint(noodleRoot.y, i, time),
            crest = 437 - i * .65;
        ctx.beginPath();
        ctx.moveTo(x - 3, 451 - i * .3);
        ctx.bezierCurveTo(x - 8, crest + 2, x - 7, crest - 8, x - 2, crest - 7);
        ctx.bezierCurveTo(x + 4, crest - 7, x + 4, crest + 6, x, noodleRoot.y + .5);
        ctx.strokeStyle = '#62421d';
        ctx.lineWidth = 2.15;
        ctx.stroke();
        ctx.strokeStyle = i % 3 === 0 ? '#f6d577' : '#efc664';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    ctx.restore();
}

function dancingPartner(row, pose, x, feet, w, angle, stretch = 1, alpha = 1) {
    if (!danceImage.complete || !danceImage.naturalWidth) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(x, feet);
    ctx.rotate(angle);
    ctx.scale(1, stretch);
    part(danceImage, [pose * 512, row * 512, 512, 512], 0, 0, w, 0, .5, .95);
    ctx.restore();
}

function danceOnNoodles(v, time) {
    const dancing = range(v, .40, .58) * (1 - range(v, .76, .82));
    // Scroll advances the choreography; a small idle sway keeps the held scene alive.
    const beat = range(v, .40, .80) * Math.PI * 6,
        pose = Math.sin(beat) > .1 ? 1 : 0;
    const hop = range(v, .81, 1),
        landBlend = range(hop, .68, 1);
    const bounce = dancing * (Math.abs(Math.sin(beat)) * 1.1 + Math.sin(time * 3) * .13);
    for (let row = 0; row < 2; row++) {
        const dir = row === 0 ? -1 : 1,
            perchX = noodleRoot.x + dir * 7,
            perchY = row === 0 ? 429 : 425.5;
        const x = mix(perchX, noodleRoot.x + dir * 12, hop);
        const feet = mix(perchY, 496, hop) - Math.sin(hop * Math.PI) * 26 - bounce;
        const lean = dancing * (Math.sin(beat + row * .45) * .045 + Math.sin(time * 2) * .01) + dir * Math.sin(hop * Math.PI) * .10;
        const stretch = 1 - dancing * .025 * Math.sin(beat * 2);
        dancingPartner(row, hop > .05 ? 2 : pose, x, feet, mix(28, 42, hop), lean, stretch, 1 - landBlend);
    }
    if (landBlend > 0) {
        ctx.save();
        ctx.globalAlpha = landBlend;
        rider(noodleRoot.x, 470, 65, 0, 0, time);
        ctx.restore()
    }
}

function mealWorld(v, time) {
    ctx.save();
    ctx.globalAlpha = 1 - range(v, .25, .43);
    part(mealImage, D.meal, 350, 610, 640);
    ctx.restore();
    const grow = range(v, .18, .58);
    drawNoodles(time, noodleRoot.y + 70 + grow * (noodleEnd - noodleRoot.y - 70));
    noodleCrown(time, range(v, .25, .43));
    danceOnNoodles(v, time);
}

function mealScene(v, time) {
    paper();
    const near = range(v, .12, .43),
        depart = range(v, .81, 1);
    const z = mix(mix(1, 13, near), 3, depart),
        fx = mix(350, noodleRoot.x, near),
        fy = mix(mix(500, 424, near), 520, range(depart, .65, 1));
    world(() => {
        ctx.save();
        ctx.globalAlpha = 1 - range(v, .10, .25);
        ctx.restore();
        mealWorld(v, time)
    }, z, fx, fy);
}

function eventCaption(e, i, y) {
    const left = i % 2 === 0,
        x = left ? 35 : 665,
        align = left ? 'left' : 'right',
        mobile = W < 600;
    ctx.save();
    const label = (str, yy, size, color, weight = 500) => {
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.font = `${weight} ${size}px system-ui`;
        ctx.fillText(str, x, yy)
    };
    label(String(i + 1).padStart(2, '0'), y - 82, 19, '#76502d', 600);
    ctx.fillStyle = '#9c2029';
    ctx.textAlign = align;
    ctx.font = `600 ${mobile?40:38}px Georgia`;
    ctx.fillText(e.name, x, y - 36);
    label(e.date, y + 7, mobile ? 28 : 25, '#3f281a', 600);
    label(e.time, y + 43, mobile ? 28 : 24, '#3f281a');
    let lines = [''];
    for (const word of e.venue.split(' ')) {
        let k = lines.length - 1;
        if ((lines[k] + ' ' + word).trim().length > (mobile ? 18 : 23)) lines.push(word);
        else lines[k] = (lines[k] + ' ' + word).trim()
    }
    lines.forEach((l, j) => label(l, y + 88 + j * 34, mobile ? 28 : 24, '#3f281a'));
    ctx.restore();
}
// Pose milestones use the same world positions as the event captions.
function eventY(i) {
    return 1100 + i * 830
}

function eventPose(y) {
    let phase = 0;
    for (let i = 0; i < STORY.events.length; i++) {
        const approach = range(y, eventY(i) - 210, eventY(i) - 35);
        if (approach > 0) phase = i + approach;
    }
    return phase;
}

function journeyScene(v, time, landing = 0) {
    paper();
    const travel = clamp(v),
        y = mix(470, noodleEnd, travel),
        camY = mix(520, noodleEnd + 80, travel),
        zoom = mix(3, 1, range(travel, 0, .075)),
        camX = mix(noodleRoot.x, 350, range(travel, 0, .075));
    world(() => {
        // The original meal and its existing chopsticks stay in this same coordinate space.

        drawNoodles(time);
        if (travel < .28) noodleCrown(time, 1);
        STORY.events.forEach((e, i) => {
            const ey = eventY(i);
            if (Math.abs(ey - camY) < 900) eventCaption(e, i, ey)
        });
        const drop = range(landing, 0, .75),
            cy = mix(y, noodleEnd + 310, drop),
            cx = mix(routeX(y, time), 380, drop),
            phase = mix(eventPose(y), 5, drop);
        const tilt = (Math.sin(travel * 22) * .075 + Math.sin(time * 1.4) * .015) * (1 - drop);
        if (landing < .96) rider(cx, cy, travel < .075 ? mix(65, 180, range(travel, 0, .075)) : 180, phase, tilt, time);
        if (travel > .87 || landing > 0) {
            const squash = 1 - Math.sin(range(landing, .63, .9) * Math.PI) * .04;
            ctx.save();
            ctx.translate(350, noodleEnd + 380);
            ctx.scale(1, squash);
            part(carImage, D.side, 0, 0, 540);
            ctx.restore()
        }
    }, zoom, camX, camY);
}

function buildings(v, time) {
    ctx.fillStyle = '#fff1a6';
    ctx.fillRect(-1000, -1000, 2700, 3000);
    const vanX = 350,
        vanY = 330;
    for (let side of [-1, 1])
        for (let i = 6; i >= 0; i--) {
            let k = (i + 1) / 7,
                near = 1 - k,
                spread = 90 + near * 430,
                x = vanX + side * spread,
                base = 480 + near * 600,
                w = 50 + near * 140,
                h = 110 + near * 370;
            ctx.fillStyle = i % 2 ? '#f4d68c' : '#f7df9d';
            ctx.strokeStyle = '#ad7e42';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, base);
            ctx.lineTo(x, base - h);
            ctx.lineTo(x + side * w, base - h - 25);
            ctx.lineTo(x + side * w, base + 45);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            for (let row = 0; row < 3; row++)
                for (let col = 0; col < 2; col++) {
                    let wx = x + side * (12 + col * w * .43),
                        wy = base - h + 25 + row * h * .25;
                    ctx.strokeRect(wx, wy, side * w * .22, h * .14)
                }
        }
    for (let i = 0; i < 10; i++) {
        let k = ((i / 10 + time * .08) % 1),
            y = vanY + k * k * 900,
            wide = 8 + k * 55,
            len = 7 + k * 45;
        ctx.strokeStyle = '#ae8744';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(350 - wide, y);
        ctx.lineTo(350 + wide, y);
        ctx.lineTo(350 + wide + 6, y + len);
        ctx.lineTo(350 - wide - 6, y + len);
        ctx.closePath();
        ctx.stroke()
    }
}

function driveScene(v, time) {
    paper();
    world(() => {
        buildings(v, time);
        const approach = range(v, 0, .35),
            lift = range(v, .42, .64),
            zoom = range(v, .66, 1),
            carY = 650 + Math.sin(time * 5) * 1.4,
            carW = mix(460, 570, approach);
        ctx.save();
        ctx.translate(350, 500);
        ctx.scale(mix(1, 2.8, zoom), mix(1, 2.8, zoom));
        ctx.translate(-350, -mix(500, 420, zoom));
        part(carImage, D.front, 350, carY, carW, 0, .5, .5, 1 - lift);
        part(carImage, D.raised, 350, carY, carW, 0, .5, .5, lift);
        ctx.restore();
        if (zoom > 0) {
            ctx.save();
            ctx.globalAlpha = range(v, .71, .88);
            part(carImage, D.binoculars, 350, 510, mix(160, 750, zoom), Math.sin(time) * .003);
            ctx.restore()
        }
    }, 1)
}

function invitationReveal(v, time) {
    driveScene(1, time);
    const iris = range(v, 0, .55),
        radius = iris * Math.max(W, H) * 1.25;
    if (radius > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(W * .42, H * .46, radius, 0, Math.PI * 2);
        ctx.arc(W * .58, H * .46, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = '#fff1a6';
        ctx.fillRect(0, 0, W, H);
        ctx.restore()
    }
}

function wavyFrame(x, y, w, h, time) {
    ctx.strokeStyle = '#e8ad40';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
        let xx = x + i / 100 * w,
            yy = y + Math.sin(i / 100 * Math.PI * 12) * 7;
        i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)
    }
    for (let i = 0; i <= 100; i++) ctx.lineTo(x + w + Math.sin(i / 100 * Math.PI * 16) * 7, y + i / 100 * h);
    for (let i = 100; i >= 0; i--) ctx.lineTo(x + i / 100 * w, y + h + Math.sin(i / 100 * Math.PI * 12) * 7);
    for (let i = 100; i >= 0; i--) ctx.lineTo(x + Math.sin(i / 100 * Math.PI * 16) * 7, y + i / 100 * h);
    ctx.closePath();
    ctx.stroke()
}
const originalOpening = draw;
draw = function(p, time) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    paper();
    if (p < .21) {
        const move = range(p, .155, .21);
        ctx.save();
        ctx.translate(0, -move * H);
        originalOpening(clamp(p / .155), time);
        ctx.restore();
        if (move > 0) {
            ctx.save();
            ctx.translate(0, (1 - move) * H);
            mealScene(0, time);
            ctx.restore()
        }
    } else if (p < .39) {
        const v = clamp((p - .21) / .18);
        mealScene(v, time);
    } else if (p < .66) {
        journeyScene((p - .39) / .27, time)
    } else if (p < .72) {
        journeyScene(1, time, (p - .66) / .06)
    } else if (p < .84) {
        const swivel = range(p, .72, .74);
        if (swivel < 1) journeyScene(1, time, 1);
        ctx.save();
        ctx.globalAlpha = swivel;
        driveScene((p - .72) / .12, time);
        ctx.restore()
    } else {
        invitationReveal((p - .84) / .16, time)
    }
    const names = document.getElementById('names');
    if (p >= .155) {
        names.style.opacity = 0;
        names.style.visibility = 'hidden'
    }
    document.body.classList.toggle('dark-scene', p > .095 && p < .155);
    document.getElementById('scroll-cue').style.opacity = 1 - range(p, 0, .025);
    updateInvitationStage(p);
    if (p > .035 && !laterLoading) loadNextScenes();
    document.getElementById('asset-message').style.display = laterReady || p < .19 ? 'none' : 'block';
};

function updateInvitationStage(p) {
    const card = document.getElementById('card-stage'),
        inv = document.getElementById('invitation'),
        v = clamp((p - .84) / .16),
        reveal = range(v, .10, .82);
    inv.style.opacity = 1;
    const settle = range(p, .96, 1);
    card.style.setProperty('--card-height', `${mix(100,84,settle)}dvh`);
    card.style.setProperty('--continue-opacity', range(p, .95, .985));
    if (p < 1 - 1e-6) {
        card.classList.add('revealing');
        card.style.visibility = reveal < .001 ? 'hidden' : 'visible';
        card.style.transform = `translateX(-50%) scale(${mix(.93,1,reveal)})`;
        card.style.clipPath = `circle(${reveal*155}% at 50% 47%)`;
    } else {
        card.classList.remove('revealing');
        card.style.visibility = 'visible';
        card.style.transform = 'none';
        card.style.clipPath = 'none'
    }
}

function maxStoryScroll() {
    return Math.max(1, document.getElementById('travel').offsetHeight - innerHeight)
}
// Native scrolling drives the complete invitation, with no separate playback or scrubber.
const storyMusic = document.createElement('audio'),
    musicToggle = document.createElement('button');
storyMusic.id = 'story-music';
storyMusic.src = 'assets/kala-chashma-instrumental.mp3?v=3';
storyMusic.preload = 'none';
storyMusic.loop = false;
storyMusic.setAttribute('playsinline', '');
musicToggle.id = 'music-toggle';
musicToggle.type = 'button';
musicToggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="music-note" d="M9 18V6l10-2v12M9 18c0 1.7-1.6 3-3.5 3S2 19.7 2 18s1.6-3 3.5-3S9 16.3 9 18Zm10-2c0 1.7-1.6 3-3.5 3S12 17.7 12 16s1.6-3 3.5-3 3.5 1.3 3.5 3Z"/><path class="music-off" d="M4 4l16 16"/></svg><span>Music</span>';
document.body.append(storyMusic, musicToggle);
let musicStarted = false,
    musicPaused = false,
    musicFade = 0,
    musicRecovery = 0;
storyMusic.volume = 0;

function setMusicState(playing) {
    musicToggle.classList.toggle('is-paused', !playing);
    musicToggle.setAttribute('aria-pressed', String(playing));
    musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music')
}

function fadeMusic(to, duration = 900, then) {
    cancelAnimationFrame(musicFade);
    const from = storyMusic.volume,
        start = performance.now();

    function step(now) {
        const p = clamp((now - start) / duration);
        storyMusic.volume = mix(from, to, p);
        if (p < 1) musicFade = requestAnimationFrame(step);
        else if (then) then()
    }
    musicFade = requestAnimationFrame(step)
}

function playMusic(fadeDuration = 700) {
    return storyMusic.play().then(() => {
        musicStarted = true;
        setMusicState(true);
        if (storyMusic.volume < .32) fadeMusic(.32, fadeDuration)
    }).catch(() => setMusicState(false))
}

function beginMusic(event) {
    if (musicStarted || musicPaused || (event && event.target.closest && event.target.closest('#music-toggle'))) return;
    playMusic(1200)
}

function recoverMusic() {
    clearTimeout(musicRecovery);
    if (!musicStarted || musicPaused || document.hidden || !storyMusic.paused) return;
    musicRecovery = setTimeout(() => {
        if (!musicPaused && !document.hidden && storyMusic.paused) playMusic(350)
    }, 300)
}
['pointerdown', 'touchend', 'keydown', 'wheel'].forEach(type => addEventListener(type, beginMusic, {
    passive: true
}));
storyMusic.addEventListener('playing', () => setMusicState(true));
storyMusic.addEventListener('pause', () => {
    setMusicState(false);
    recoverMusic()
});
storyMusic.addEventListener('ended', () => {
    if (musicPaused) return;
    storyMusic.currentTime = 0;
    playMusic(250)
});
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) recoverMusic()
});
storyMusic.addEventListener('timeupdate', () => {
    if (!musicStarted || musicPaused || !Number.isFinite(storyMusic.duration) || storyMusic.duration <= 0) return;
    if (storyMusic.currentTime >= storyMusic.duration - .45) {
        storyMusic.currentTime = 0;
        playMusic(0)
    }
});
musicToggle.addEventListener('click', () => {
    if (storyMusic.paused) {
        musicPaused = false;
        playMusic(700)
    } else {
        musicPaused = true;
        clearTimeout(musicRecovery);
        fadeMusic(0, 320);
        setTimeout(() => {
            if (musicPaused) storyMusic.pause()
        }, 360);
        setMusicState(false)
    }
});
setMusicState(false);

function fillEvents() {
    document.getElementById('event-list').innerHTML = STORY.events.map((e, i) => {
        const [day, month, year] = e.date.split(' ');
        return `<article><span aria-label="${e.date}"><b>${day}</b><small>${month.slice(0,3)}</small></span><div><p class="event-time">${year} · ${e.time}</p><h3>${e.name}</h3><p>${e.venue}</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.venue)}">View map ↗</a></div></article>`
    }).join('')
}
fillEvents();
const detailIcons = [
    '<path d="M9 3 7 21M17 3l-2 18M3 9h18M2 15h18"/>',
    '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    '<path d="M20 5c-3-3-6 0-8 2-2-2-5-5-8-2-5 5 8 14 8 14S25 10 20 5Z"/>',
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'
];
document.querySelectorAll('.info-grid article').forEach((card, i) => {
    const icon = document.createElement('span');
    icon.className = 'detail-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg viewBox="0 0 24 24">${detailIcons[i]}</svg>`;
    card.prepend(icon)
});
const clock = document.getElementById('countdown');
clock.innerHTML = ['Days', 'Hours', 'Minutes', 'Seconds'].map(label => `<div class="time-unit"><div class="time-face"><b data-time="${label}">00</b></div><span>${label}</span></div>`).join('');

function countdown() {
    const d = Math.max(0, Math.floor((Date.parse(STORY.countdown) - Date.now()) / 1000));
    const values = [Math.floor(d / 86400), Math.floor(d / 3600) % 24, Math.floor(d / 60) % 60, d % 60];
    clock.querySelectorAll('[data-time]').forEach((el, i) => {
        const value = String(values[i]).padStart(2, '0');
        if (el.dataset.last === value) return;
        const previous = el.dataset.last;
        el.dataset.last = value;
        el.textContent = value;
        if (previous !== undefined && !reduced && clock.getBoundingClientRect().top < innerHeight && clock.getBoundingClientRect().bottom > 0) {
            el.getAnimations().forEach(a => a.cancel());
            el.animate([{
                transform: 'translateY(-10px) rotateX(-55deg)',
                opacity: .25
            }, {
                transform: 'translateY(0) rotateX(0)',
                opacity: 1
            }], {
                duration: 420,
                easing: 'cubic-bezier(.2,.65,.25,1)'
            });
        }
    });
}
countdown();
setInterval(countdown, 1000);
const rsvpButton = document.getElementById('rsvp');
if (rsvpButton) {
    rsvpButton.onclick = () => {
        if (STORY.whatsapp) location.href = 'https://wa.me/' + STORY.whatsapp + '?text=' + encodeURIComponent('I would love to celebrate with you, Aayush & Aditi!');
        else document.getElementById('demo-dialog')?.showModal()
    };
}
const closeDialogButton = document.getElementById('close-dialog');
if (closeDialogButton) closeDialogButton.onclick = () => document.getElementById('demo-dialog')?.close();
setTimeout(loadNextScenes, 1800);

// Light production deterrents. Browser-delivered code cannot be made impossible to inspect.
addEventListener('contextmenu', event => event.preventDefault());
addEventListener('dragstart', event => event.preventDefault());
addEventListener('keydown', event => {
    const key = event.key.toLowerCase(),
        modifier = event.ctrlKey || event.metaKey;
    if ((modifier && (key === 'u' || key === 's')) || (modifier && event.shiftKey && (key === 'i' || key === 'j' || key === 'c'))) event.preventDefault();
});