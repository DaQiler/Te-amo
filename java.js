/* =========================
   FIX MOBILE HEIGHT
========================= */

function setMobileHeight() {

    const vh = window.innerHeight * 0.01;

    document.documentElement.style.setProperty(
        '--vh',
        `${vh}px`
    );
}

setMobileHeight();

window.addEventListener(
    'resize',
    setMobileHeight
);

/* =========================
   CANVAS
========================= */

const galaxyCanvas = document.getElementById('galaxyCanvas');
const galaxyCtx = galaxyCanvas.getContext('2d');
let revealLeaves = 0;
const loveCanvas = document.getElementById('loveRain');
const loveCtx = loveCanvas.getContext('2d');

function resizeCanvases() {
    galaxyCanvas.width = loveCanvas.width = window.innerWidth;
    galaxyCanvas.height = loveCanvas.height = window.innerHeight;
}

resizeCanvases();

/* =========================
   ESTRELLAS
========================= */

class Star {

    constructor() {
        this.x = Math.random() * galaxyCanvas.width;
        this.y = Math.random() * galaxyCanvas.height;
        this.size = Math.random() * 1.2;
        this.brightness = 0.1 + Math.random() * 0.9;
        this.speed = 0.1 + Math.random() * 0.3;
        this.opacity = 0;
        this.targetOpacity = this.brightness;
        this.twinkleSpeed = 0.01 + Math.random() * 0.05;
    }

    update() {

        this.y += this.speed;

        if (this.y > galaxyCanvas.height) {
            this.y = 0;
            this.x = Math.random() * galaxyCanvas.width;
        }

        if (Math.random() < 0.005) {
            this.targetOpacity =
                Math.random() * this.brightness;
        }

        if (this.opacity < this.targetOpacity) {
            this.opacity += this.twinkleSpeed;
        }
        else if (this.opacity > this.targetOpacity) {
            this.opacity -= this.twinkleSpeed;
        }
    }

    draw() {
        galaxyCtx.beginPath();

        galaxyCtx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        galaxyCtx.fillStyle =
            `rgba(255,255,255,${this.opacity})`;

        galaxyCtx.fill();
    }
}

const stars = [];

const mobileStars =
    window.innerWidth < 768
        ? 120
        : 400;

for (let i = 0; i < mobileStars; i++) {
    stars.push(new Star());
}

function animateGalaxy() {

    galaxyCtx.fillStyle = 'rgba(0,0,0,0.2)';

    galaxyCtx.fillRect(
        0,
        0,
        galaxyCanvas.width,
        galaxyCanvas.height
    );

    if (Math.random() < 0.02) {

        galaxyCtx.beginPath();

        galaxyCtx.arc(
            Math.random() * galaxyCanvas.width,
            Math.random() * galaxyCanvas.height,
            1 + Math.random() * 0.8,
            0,
            Math.PI * 2
        );

        galaxyCtx.fillStyle =
            'rgba(255,255,255,0.8)';

        galaxyCtx.fill();
    }

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animateGalaxy);
}

animateGalaxy();

/* =========================
   PARTÍCULAS
========================= */

const compliments = [
    "Eres mi lugar favorito",
    "Contigo todo se siente más bonito",
    "Eres demasiado especial para este mundo",
    "Eres mi pensamiento favorito del día",
    "Eres la definición de preciosa",
    "Mi corazón te eligiría siempre",
    "Haces que cualquier día valga la pena",
    "Contigo hasta el silencio se siente lindo",
    "Tu belleza no tiene sentido",
    "Tú haces bonito el mundo",
    "Qué bonita te ves conmigo",
    "No dejo de pensarte",
    "No buscaba amor y terminé encontrándote",
    "Tú eres mi mejor desvelo",
    "Me haces falta aunque no te hayas ido",
    "Que estamos tranquilo' a pesar del ruido",
    "Me tienes mal",
    "Forever alone, pero te vi a vos y ya no pienso en na'",
    "Mi dulce niña",
    "Te amo más de lo que mis palabras pueden expresar",
    "Mujer de mis sueños",
    "Mi deseo",
    "Cuando estás vos llora la luna, te tiene envidia por tanta hermosura",
    "No pienso en el ayer, meno' en el futuro, pero deseo que estés en él de eso estoy seguro",
    "Brillas y brillas tan lindo, y brillamos juntos",
    "Tus piernas penetran mi mente",
    "No preguntes cómo, pero ahora soy adicto a vos",
    "Por fuera sos linda, pero es que por dentro no hay otra como vos",
    "Fuck todas menos la mia",
    "La gloria eres tú",
    "Es que Dios me mandó para ti, a adorarte para toda la vida",
    "Y es que hasta mi vida te doy",
    "Mi landa querida",
    "Amor mio eres el ser que amo sin fin",
    "Ahora solo pienso en ti durante el día y por las noches en mis sueños te sueles aparecer",
    "Vámonos a Marte",
    "Yo te cuidaré cuando estés triste o bien contenta, conrazón",
    "Me enamoré de tu alma, tus besos y el cafuné",
    "Soy inestable, pero sabes que te amo",
    "Eres lo mejor que me ha pasado",
    "Estaba vivo, pero con vos comencé a vivir",
    "Temo a caer y que no estés conmigo",
    "Te ofrezco amor real de un corazón sincero",
    "Déjame entrar a ese lugar donde nacen las flores",
    "No importa, la distancia, ni el tiempo, ni la edad",
    "Entrégame esos labios rotos, los quiero besar, los quiero curar",
    "Me gusta todo lo que sos y un poco más", 
    "Eres como el agua en un día de calor",
    "Amor de cine",
    "Gasolina pa mi motor",
    "Que llevo rato, tratando de decirte que ya no puedo vivir sin ti",
    "Quiero ser tu libro favorito, ser tu luz en el abismo, ser tu sueño más bonito"
];

const symbols = [
    "❤️",
    "💖",
    "💘",
    "💝",
    "🌹",
    "✨",
    "🥰",
    "💕",
    "💗",
    "🖤",
    "🫵",
    "🌷"
];

const colors = [
    "#ff55ff",
    "#ff77ff",
    "#ff99ff",
    "#ffbbff",
    "#ff00ff",
    "#cc00cc",
    "#aa00aa",
    "#ff66aa",
    "#ff0088",
    "#ff3377",
    "#ff5599",
    "#ff0099"
];

const particles = [];
const particleCount =
    window.innerWidth < 768
        ? 7
        : 16;

for (let i = 0; i < particleCount; i++) {

    const isText = Math.random() > 0.4;

    particles.push({
        x: Math.random() * loveCanvas.width,
        y: Math.random() * -loveCanvas.height,
        speed: 0.5 + Math.random() * 1.0,
        size: isText
            ? 14 + Math.random() * 8
            : 20 + Math.random() * 15,

        content: isText
            ? compliments[Math.floor(Math.random() * compliments.length)]
            : symbols[Math.floor(Math.random() * symbols.length)],

        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: 0,
        opacity: 0.9,
        sway: Math.random() * 1 - 0.5,
        swaySpeed: 0.01 + Math.random() * 0.02,
        isText: isText
    });
}

function animateLove() {

    loveCtx.clearRect(
        0,
        0,
        loveCanvas.width,
        loveCanvas.height
    );

    particles.forEach(particle => {

        loveCtx.save();

        loveCtx.translate(
            particle.x,
            particle.y
        );

        loveCtx.globalAlpha = particle.opacity;

        if (!particle.isText) {

            loveCtx.font =`${particle.size}px 'Segoe UI', sans-serif`;
            loveCtx.textRendering = "geometricPrecision";
            
            loveCtx.fillStyle = particle.color;

            loveCtx.textAlign = 'center';

            loveCtx.textBaseline = 'middle';

            loveCtx.fillText(
                particle.content,
                0,
                0
            );
        }
        else {

            loveCtx.font = `bold ${Math.min(particle.size, 20)}px 'Minecraft'`;

            loveCtx.fillStyle = particle.color;

            loveCtx.textAlign = 'center';

            loveCtx.textBaseline = 'middle';

            const words =
                particle.content.split(' ');

            if (
                words.length > 2 &&
                particle.content.length > 12
            ) {

                const middle =
                    Math.floor(words.length / 2);

                const line1 =
                    words.slice(0, middle).join(' ');

                const line2 =
                    words.slice(middle).join(' ');

                loveCtx.fillText(
                    line1,
                    0,
                    -particle.size / 2
                );

                loveCtx.fillText(
                    line2,
                    0,
                    particle.size / 2
                );
            }
            else {

                loveCtx.fillText(
                    particle.content,
                    0,
                    0
                );
            }
        }

        loveCtx.restore();

        particle.y += particle.speed;

        particle.x +=
            particle.sway *
            Math.sin(
                particle.y * particle.swaySpeed
            );

        if (particle.y > loveCanvas.height + 50) {

            particle.y = -20;

            particle.x =
                Math.random() * loveCanvas.width;

            const isText =
                Math.random() > 0.4;

            particle.content = isText
                ? compliments[Math.floor(Math.random() * compliments.length)]
                : symbols[Math.floor(Math.random() * symbols.length)];

            particle.color =
                colors[Math.floor(Math.random() * colors.length)];

            particle.size = isText
                ? 14 + Math.random() * 8
                : 20 + Math.random() * 15;

            particle.isText = isText;
        }
    });

    requestAnimationFrame(animateLove);
}

animateLove();
/* =========================
   CLICK OPTIMIZADO
========================= */

const burstCompliments = [
    "Mi corazón es más tuyo que mío",
    "La razón de mis sonrisas",
    "Eres el sueño que nunca quiero despertar",
    "Tu eres esa canción que me gusta cantar",
    "Mi dulce regalo",
    "Tu eres lo que siempre yo soñé",
    "Te amo mi princesita"
];

const burstColors = [
    "#ff4d88",
    "#ff2d75",
    "#ff6aa6",
    "#ff8fab",
    "#ffd6e7",
    "#ffb3c6",
    "#ff5c8a"
];

/* TEXTO */

function createRandomMessage(x, y) {

    const text =
        burstCompliments[
            Math.floor(
                Math.random() *
                burstCompliments.length
            )
        ];

    const message =
        document.createElement('div');

    message.className =
        'floating-message';

    message.textContent = text;

    message.style.left =
        `${x}px`;

    message.style.top =
        `${y}px`;

    message.style.color =
        burstColors[
            Math.floor(
                Math.random() *
                burstColors.length
            )
        ];

    document.body.appendChild(message);

    setTimeout(() => {
        message.remove();
    }, 3600);
}

/* CORAZONES HTML */

function createHeartExplosion(x, y) {

    const hearts = [
        "🤍",
        "🖤",
    ];

    for (let i = 0; i < 10; i++) {

        const heart =
            document.createElement('div');

        heart.className =
            'floating-heart';

        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        /* EXPLOSIÓN ARRIBA DEL TEXTO */

        const spawnX =
            x + (Math.random() - 0.5) * 60;

        const spawnY =
            y - 40 + (Math.random() - 0.5) * 30;

        heart.style.left =
            `${spawnX}px`;

        heart.style.top =
            `${spawnY}px`;

        /* MÁS GRANDES */

        heart.style.fontSize =
            `${30 + Math.random() * 20}px`;

        /* DIRECCIÓN DE EXPLOSIÓN */

        const driftX =
            (Math.random() - 0.5) * 220;

        const driftY =
            (Math.random() - 0.5) * 220;

        heart.style.setProperty(
            '--driftX',
            `${driftX}px`
        );

        heart.style.setProperty(
            '--driftY',
            `${driftY}px`
        );

        /* CAÍDA */

        heart.style.setProperty(
            '--fall',
            `${260 + Math.random() * 180}px`
        );

        heart.style.setProperty(
            '--rotate',
            `${(Math.random() - 0.5) * 180}deg`
        );

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

/* CLICK */

document.addEventListener('click', (e) => {

    const musicPlayer =
        document.getElementById('musicPlayer');

    const clickedInsidePlayer =
        e.target.closest('#musicPlayer');

    const clickedToggle =
        e.target.closest('#musicToggle');

    const clickedHeart =
        e.target.id === 'heartButton';

    /* 💌 CLICK EN LA CARTA */

    const clickedLetter =
        e.target.closest('.contenedor');

    if (
        clickedInsidePlayer ||
        clickedToggle ||
        clickedHeart ||
        clickedLetter
    ) return;

    createRandomMessage(
        e.clientX,
        e.clientY
    );

    createHeartExplosion(
        e.clientX,
        e.clientY
    );

}); // ← ESTE FALTABA

/* TOUCH */
document.addEventListener('touchstart', (e) => {

    const touch = e.touches[0];

    const clickedInsidePlayer =
        e.target.closest('#musicPlayer');

    if (
        e.target.id === 'heartButton' ||
        clickedInsidePlayer
    ) return;

    createRandomMessage(
        touch.clientX,
        touch.clientY
    );

    createHeartExplosion(
        touch.clientX,
        touch.clientY
    );
});

/* =========================
   BOTÓN CORAZÓN
========================= */

const heartButton = document.getElementById('heartButton');

heartButton.addEventListener('click', () => {

    startTreeScene();
});

/* =========================
   ESCENA DEL ÁRBOL
========================= */

const treeScene =
    document.getElementById('treeScene');

const treeCanvas =
    document.getElementById('treeCanvas');

const treeCtx =
    treeCanvas.getContext('2d');

/* =========================
   ESCALA
========================= */

let SCALE = 1;

function resizeTreeScene() {

    treeCanvas.width =
        window.innerWidth;

    treeCanvas.height =
        window.innerHeight;

    SCALE = Math.min(
        window.innerWidth / 1920,
        window.innerHeight / 1080
    );
}

resizeTreeScene();

window.addEventListener(
    'resize',
    resizeTreeScene
);

/* =========================
   VARIABLES
========================= */

let branches = [];

let branchTips = [];

let heartLeaves = [];

let fallingLeaves = [];

let animationStarted = false;

let revealWave = 0;

let letterExpanded = false;

let uiVisible = false;

let moveTree = false;

let treeOffset = 0;

/* =========================
   HOVER CARTA
========================= */

let mouseX = 0;
let mouseY = 0;

let letterShakeOffsetX = 0;
let letterShakeOffsetY = 0;

document.addEventListener('mousemove', (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;
});


/* =========================
   CARTA ABIERTA
========================= */

let letterOpen = false;

let letterExpand = 0;

let envelopeState = 0;


/* =========================
   POSICIÓN ÁRBOL
========================= */

function getTreeBaseX() {

    if (window.innerWidth < 768) {

        return window.innerWidth * 0.50;
    }

    return window.innerWidth * 0.50;
}

function getTreeBaseY() {

    return window.innerHeight * 0.93;
}

/* =========================
   RAMAS
========================= */

class Branch {

    constructor(
        x,
        y,
        length,
        angle,
        width,
        depth
    ) {

        this.x = x;
        this.y = y;

        this.length = length;

        this.angle = angle;

        this.width = width;

        this.depth = depth;

        this.progress = 0;

        this.finished = false;

        this.spawned = false;
    }

    update() {

        if (this.progress < 1) {

            this.progress += 0.06;
        }

        else {

            this.finished = true;

            if (
                this.depth > 0 &&
                !this.spawned
            ) {

                this.spawned = true;

                const endX =
                    this.x +
                    Math.cos(this.angle)
                    * this.length;

                const endY =
                    this.y +
                    Math.sin(this.angle)
                    * this.length;

                const spread =
                    0.42;

                const nextLength =
                    this.length * 0.76;

                branches.push(

                    new Branch(
                        endX,
                        endY,
                        nextLength,
                        this.angle - spread,
                        this.width * 0.72,
                        this.depth - 1
                    )
                );

                branches.push(

                    new Branch(
                        endX,
                        endY,
                        nextLength,
                        this.angle + spread,
                        this.width * 0.72,
                        this.depth - 1
                    )
                );
            }
        }
    }

    draw() {

        const currentLength =
            this.length * this.progress;

        const endX =
            this.x +
            Math.cos(this.angle)
            * currentLength;

        const endY =
            this.y +
            Math.sin(this.angle)
            * currentLength;

        treeCtx.beginPath();

        treeCtx.moveTo(
            this.x,
            this.y
        );

        treeCtx.lineTo(
            endX,
            endY
        );

treeCtx.strokeStyle =
    letterOpen
        ? "rgba(37,4,15,0.25)"
        : "#25040f";

        treeCtx.lineWidth =
            this.width;

        treeCtx.lineCap =
            "round";

treeCtx.shadowBlur =
    letterOpen ? 1 : 6;

treeCtx.shadowColor =
    letterOpen
        ? "rgba(255,45,117,0.15)"
        : "#ff2d75";

        treeCtx.stroke();

        if (
            this.depth === 0
        ) {

            branchTips.push({

                x: endX,
                y: endY
            });
        }
    }
}

/* =========================
   CORAZÓN
========================= */

function drawHeart(
    x,
    y,
    size,
    color
) {

    treeCtx.save();

    treeCtx.translate(x, y);

    treeCtx.scale(1, 0.9);

    treeCtx.beginPath();

    treeCtx.moveTo(0, 0);

    treeCtx.bezierCurveTo(
        0,
        -size,
        -size,
        -size,
        -size,
        0
    );

    treeCtx.bezierCurveTo(
        -size,
        size,
        0,
        size * 1.6,
        0,
        size * 2
    );

    treeCtx.bezierCurveTo(
        0,
        size * 1.6,
        size,
        size,
        size,
        0
    );

    treeCtx.bezierCurveTo(
        size,
        -size,
        0,
        -size,
        0,
        0
    );

    treeCtx.fillStyle =
        color;
    treeCtx.globalCompositeOperation =
        "source-over";
    treeCtx.fill();

    treeCtx.restore();
}


/* =========================
   CREAR COPA
========================= */

function createHeartTree() {

    heartLeaves = [];

    const colors = [

        "#ff2d55",
        "#ff4d6d",
        "#ff5c8a",
        "#ff7597",
        "#ff8fab"
    ];

    branchTips.forEach(tip => {

        /* MENOS corazones por rama */
        const count = 3;

        for (let i = 0; i < count; i++) {

            /* =========================
               FORMA DE COPA REAL
            ========================= */

            const angle =
                Math.random() * Math.PI;

            /* RADIO NATURAL */
            const radius =
                50 + Math.random() * 115;

            let spreadX =
                Math.cos(angle) * radius * 1.00;

            let spreadY =
                Math.sin(angle) * radius * 1.50;

            /* BAJAR LADOS */
            spreadY +=
                Math.abs(spreadX) * 0.42;

            /* CENTRO MÁS ALTO */
            spreadY -= 90;

            /* ALEATORIEDAD SUAVE */
            spreadX +=
                (Math.random() - 0.5) * 18;

            spreadY +=
                (Math.random() - 0.5) * 12;

            /* =========================
               EVITAR CORAZONES PEGADOS
            ========================= */

            let tooClose = false;

            for (const leaf of heartLeaves) {

                const dx =
                    (tip.x + spreadX) - leaf.x;

                const dy =
                    (tip.y + spreadY) - leaf.y;

                const dist =
                    Math.sqrt(dx * dx + dy * dy);

                if (dist < 26 * SCALE) {

                    tooClose = true;
                    break;
                }
            }

            if (tooClose) continue;

            /* =========================
               CREAR HOJA
            ========================= */

            heartLeaves.push({

                x:
                    tip.x + spreadX,

                y:
                    tip.y + spreadY,

            size:
            (
                Math.random() < 0.40
                    ? (10 + Math.random() * 4)
                    : (20 + Math.random() * 18)
            ) * SCALE,

                glow: 0,

                opacity:
                    0.97,

                color:
                    colors[
                        Math.floor(
                            Math.random()
                            * colors.length
                        )
                    ]
            });
        }
    });

    /* =========================
       ORDEN DE OLA
    ========================= */

    heartLeaves.sort(
        (a, b) => a.x - b.x
    );
}

/* =========================
   HOJAS CAYENDO (SAKURA)
========================= */

function createFallingLeaf() {

    if (heartLeaves.length === 0) return;

    // hoja aleatoria del árbol
    const source =
        heartLeaves[
            Math.floor(
                Math.random() * heartLeaves.length
            )
        ];

    fallingLeaves.push({

        x: source.x + (Math.random() - 0.5) * 20,

        y: source.y,

        size:
            source.size *
            (0.7 + Math.random() * 0.5),

        color: source.color,

        opacity: 1,

        speedY:
            0.8 + Math.random() * 1.8,

        speedX:
            (Math.random() - 0.5) * 1.2,

        rotation:
            Math.random() * Math.PI * 2,

        rotationSpeed:
            (Math.random() - 0.5) * 0.03,

        sway:
            Math.random() * 2
    });
}

/* =========================
   TIEMPO JUNTOS
========================= */

const relationshipStart =
    new Date(
        '2026-03-28T22:00:00-05:00'
    );

function getRelationshipTime() {

    const now = new Date();

    let diff =
        now - relationshipStart;

    if (diff < 0) {
        diff = 0;
    }

    const days =
        Math.floor(
            diff / (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (diff / (1000 * 60 * 60)) % 24
        );

    const minutes =
        Math.floor(
            (diff / (1000 * 60)) % 60
        );

    const seconds =
        Math.floor(
            (diff / 1000) % 60
        );

    return {

        days,
        hours,
        minutes,
        seconds
    };
}

/* =========================
   PANEL IZQUIERDO
========================= */

function drawLeftUI() {

    if (!uiVisible) return;

// 💌 MOSTRAR CARTA CUANDO APARECE EL TEXTO
const letter = document.getElementById("loveLetter");

if (uiVisible && letter && !letter.classList.contains("active")) {
    setTimeout(() => {
        letter.classList.add("active");
    }, 600); // pequeño delay bonito
}

    const time =
        getRelationshipTime();

    const values = [

        String(time.days),

        String(time.hours)
            .padStart(2, '0'),

        String(time.minutes)
            .padStart(2, '0'),

        String(time.seconds)
            .padStart(2, '0')
    ];

    const scale = SCALE;

    const baseX =
        window.innerWidth * 0.05;

    const baseY =
        window.innerHeight * 0.22;


    /* TITULO */

    treeCtx.textAlign =
        "center";

    treeCtx.font =
        `${24 * scale}px 'Press Start 2P'`;

    treeCtx.fillStyle =
        `rgba(255,214,231,${
            1 - (letterExpand * 0.82)
        })`;

    treeCtx.fillText(
        "Nuestro tiempo juntitos",
        baseX + 330 * scale,
        baseY + 260 * scale
    );

    /* CONTADOR */

    const counterY =
        baseY + 390 * scale;


    const labels = [
        "dias",
        "horas",
        "min",
        "seg"
    ];

    const positions = [
        0,
        220,
        440,
        660
    ];

    treeCtx.font =
        `${58 * scale}px 'Press Start 2P'`;

    treeCtx.fillStyle =
        `rgba(255,232,242,${
            1 - (letterExpand * 0.88)
        })`;

    positions.forEach((pos, i) => {

        treeCtx.textAlign =
            "center";

        treeCtx.fillText(
            values[i],
            baseX + pos * scale,
            counterY
        );

        treeCtx.font =
            `${11 * scale}px 'Press Start 2P'`;

        treeCtx.fillText(
            labels[i],
            baseX + pos * scale,
            counterY + 85 * scale
        );

        treeCtx.font =
            `${58 * scale}px 'Press Start 2P'`;
    });

    /* : */

    treeCtx.fillText(
        ":",
        baseX + 110 * scale,
        counterY
    );

    treeCtx.fillText(
        ":",
        baseX + 330 * scale,
        counterY
    );

    treeCtx.fillText(
        ":",
        baseX + 550 * scale,
        counterY
    );

    /* LINEAS */

    const lineY =
        counterY + 130 * scale;

    treeCtx.strokeStyle =
    `rgba(255,77,136,${
        1 - (letterExpand * 0.9)
    })`;

    treeCtx.lineWidth =
        2 * scale;

    treeCtx.beginPath();

    treeCtx.moveTo(
        baseX,
        lineY
    );

    treeCtx.lineTo(
        baseX + 250 * scale,
        lineY
    );

    treeCtx.stroke();

    drawHeart(
        baseX + 340 * scale,
        lineY - 12 * scale,
        10 * scale,
        `rgba(255,77,136,${
    1 - (letterExpand * 0.92)
})`
    );

    treeCtx.beginPath();

    treeCtx.moveTo(
        baseX + 430 * scale,
        lineY
    );

    treeCtx.lineTo(
        baseX + 680 * scale,
        lineY
    );

    treeCtx.stroke();


/* POSICIÓN ORIGINAL */

const normalX =
    baseX + 340 * scale +
    letterShakeOffsetX;

const normalY =
    baseY + 90 * scale +
    letterShakeOffsetY;

/* POSICIÓN CENTRO */

const centerX =
    window.innerWidth / 2;

const centerY =
    window.innerHeight / 2;

/* INTERPOLACIÓN */

const letterX =
    normalX +
    (centerX - normalX)
    * letterExpand;

const letterY =
    normalY +
    (centerY - normalY)
    * letterExpand;

/* TAMAÑO */

const letterW =
    (205 * scale) +
    (700 * scale * letterExpand);

const letterH =
    (132 * scale) +
    (420 * scale * letterExpand);

letterButton = {
    x: letterX - letterW / 2,
    y: letterY - letterH / 2,
    w: letterW,
    h: letterH
};


/* =========================
   GLOW SUAVE
========================= */

treeCtx.shadowBlur =
    28 * scale;

treeCtx.shadowColor =
    "rgba(255,120,180,0.55)";


treeCtx.shadowBlur = 0;

const heartSize =
    (8.5 * scale) +
    (letterExpand * 22 * scale);


treeCtx.restore();

}

/* =========================
   FONDO
========================= */

function drawBackground() {

    /*
       POSICIÓN REAL DEL ÁRBOL
    */

    const treeX =
        getTreeBaseX() + treeOffset;

    const treeY =
        getTreeBaseY();

    /* =========================
       GRADIENTE PRINCIPAL
    ========================= */

    const gradient =
        treeCtx.createRadialGradient(
            treeX,
            treeY,
            120,

            treeX,
            treeY,
            window.innerHeight * 1.1
        );

    gradient.addColorStop(
        0,
        "#ff2d75"
    );

    gradient.addColorStop(
        0.15,
        "#700028"
    );

    gradient.addColorStop(
        0.38,
        "#2a0016"
    );

    gradient.addColorStop(
        0.68,
        "#0d0010"
    );

    gradient.addColorStop(
        1,
        "#020003"
    );

    treeCtx.fillStyle = gradient;

    treeCtx.fillRect(
        0,
        0,
        treeCanvas.width,
        treeCanvas.height
    );
}

/* =========================
   ANIMACIÓN
========================= */

function animateTree() {

    treeCtx.fillStyle =
        "rgba(0,0,0,0.16)";

    treeCtx.fillRect(
        0,
        0,
        treeCanvas.width,
        treeCanvas.height
    );

    drawBackground();

    /*
       POSICIÓN REAL DEL ÁRBOL
    */

    const treeX =
        getTreeBaseX() + treeOffset;

    /* =========================
       PARTÍCULAS
    ========================= */

    for (let i = 0; i < 30; i++) {

        const x =
            (
                (Date.now() * 0.02 * (0.2 + i * 0.03))
                + i * 180
            ) % (window.innerWidth + 200);

        const y =
            100 +
            Math.sin(Date.now() * 0.001 + i)
            * 120 +
            i * 32;

        const size =
            1.5 + Math.sin(i * 4.7) * 1.2;

        treeCtx.beginPath();

        treeCtx.arc(
            x,
            y,
            size,
            0,
            Math.PI * 2
        );

        treeCtx.fillStyle =
            'rgba(255,190,230,0.12)';

        treeCtx.shadowBlur = 10;
        treeCtx.shadowColor = '#ff77aa';

        treeCtx.fill();
    }

    treeCtx.shadowBlur = 0;

    /* =========================
       GLOW DETRÁS DEL ÁRBOL
    ========================= */

    const treeGlow =
        treeCtx.createRadialGradient(
            treeX,
            window.innerHeight * 0.40,
            0,

            treeX,
            window.innerHeight * 0.40,
            300
        );

    treeGlow.addColorStop(
        0,
        'rgba(255,160,220,0.10)'
    );

    treeGlow.addColorStop(
        0.45,
        'rgba(255,120,190,0.05)'
    );

    treeGlow.addColorStop(
        1,
        'rgba(255,160,220,0)'
    );

    treeCtx.fillStyle = treeGlow;

    treeCtx.fillRect(
        0,
        0,
        treeCanvas.width,
        treeCanvas.height
    );

    /* =========================
       AURORA / NEBLINA
    ========================= */

    treeCtx.save();

    const aurora =
        treeCtx.createLinearGradient(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    aurora.addColorStop(
        0,
        'rgba(255,80,150,0.03)'
    );

    aurora.addColorStop(
        0.5,
        'rgba(180,80,255,0.025)'
    );

    aurora.addColorStop(
        1,
        'rgba(255,120,200,0.04)'
    );

    treeCtx.fillStyle = aurora;

    treeCtx.fillRect(
        0,
        0,
        treeCanvas.width,
        treeCanvas.height
    );

    /* =========================
       VIÑETA OSCURA
    ========================= */

    const vignette =
        treeCtx.createRadialGradient(
            window.innerWidth / 2,
            window.innerHeight / 2,
            window.innerHeight * 0.15,

            window.innerWidth / 2,
            window.innerHeight / 2,
            window.innerHeight * 0.95
        );

    vignette.addColorStop(
        0,
        'rgba(0,0,0,0)'
    );

    vignette.addColorStop(
        1,
        'rgba(0,0,0,0.42)'
    );

    treeCtx.fillStyle = vignette;

    treeCtx.fillRect(
        0,
        0,
        treeCanvas.width,
        treeCanvas.height
    );

    treeCtx.restore();
    /* =========================
       MOVER TODO EL ÁRBOL
    ========================= */

    treeCtx.save();

    treeCtx.translate(
        treeOffset,
        0
    );

    /* =========================
       RAMAS
    ========================= */

    branches.forEach(branch => {

        branch.update();

        branch.draw();
    });

    const finished =
        branches.length > 0 &&
        branches.every(
            b => b.finished
        );

    /* =========================
       CREAR HOJAS
    ========================= */

    if (
        finished &&
        heartLeaves.length === 0
    ) {

        createHeartTree();

        setTimeout(() => {

            moveTree = true;

        }, 450);
    }

/* =========================
   HOJAS CON EFECTO ONDA
========================= */

heartLeaves.forEach((leaf) => {

    /*
       POSICIÓN DE LA OLA
    */

    const wavePosition =
        revealWave;

    /*
       EFECTO ORGÁNICO
    */

    const organicOffset =
        Math.sin(leaf.y * 0.02) * 40;

    /*
       DISTANCIA
    */

    const distance =
        Math.abs(
            (leaf.x + organicOffset)
            - wavePosition
        );

    /*
       GLOW SOLO CERCA
    */

    let glow = 0;

    if (distance < 120) {

        glow =
            1 - (distance / 120);
    }

    /*
       SOLO LAS HOJAS
       ACTIVAS TIENEN BLUR
    */

if (glow > 0.02) {

    treeCtx.shadowBlur =
        letterOpen
            ? glow * 1.5
            : glow * 6;

    treeCtx.shadowColor =
        leaf.color;
}
else {

    treeCtx.shadowBlur = 0;
}

    /*
       OPACIDAD BASE
       (APAGADAS)
    */

treeCtx.globalAlpha =
    letterOpen
        ? 0.06 + glow * 0.015
        : 0.88 + glow * 0.12;

    /*
       TAMAÑO
    */

    const size =
        leaf.size * (
            1 + glow * 0.08
        );

    drawHeart(
        leaf.x,
        leaf.y,
        size,
        leaf.color
    );
});

/* =========================
   MOVIMIENTO DE OLA
========================= */

revealWave += 5;

/*
   REINICIO
*/

if (
    revealWave >
    window.innerWidth + 200
) {

    revealWave = -200;
}

treeCtx.globalAlpha = 1;
treeCtx.shadowBlur = 0;

/* =========================
   SAKURA FALLING
========================= */

// generar hojas poco a poco
if (Math.random() < 0.05 && heartLeaves.length > 0) {
    createFallingLeaf();
}

// dibujar hojas cayendo
fallingLeaves.forEach((leaf, index) => {

    leaf.y += leaf.speedY;

    leaf.x +=
        Math.sin(leaf.y * 0.02) *
        leaf.sway *
        0.4;

    leaf.x += leaf.speedX;

    leaf.rotation += leaf.rotationSpeed;

    leaf.opacity -= 0.0025;

    treeCtx.save();

    treeCtx.translate(
        leaf.x,
        leaf.y
    );

    treeCtx.rotate(leaf.rotation);

treeCtx.globalAlpha =
    letterOpen
        ? Math.max(leaf.opacity * 0.25, 0)
        : Math.max(leaf.opacity, 0);

    treeCtx.shadowBlur =
        letterOpen ? 2 : 8;

    treeCtx.shadowColor =
        letterOpen
            ? "rgba(255,120,190,0.25)"
            : leaf.color;

    drawHeart(
        0,
        0,
        leaf.size,
        leaf.color
    );

    treeCtx.restore();

    // eliminar cuando desaparecen
    if (
        leaf.opacity <= 0 ||
        leaf.y > window.innerHeight + 40
    ) {

        fallingLeaves.splice(index, 1);
    }
});

    treeCtx.restore();

    /* =========================
       VELOCIDAD OLAS
    ========================= */

    revealWave += 0.08;

    treeCtx.globalAlpha = 1;

    /* =========================
       MOVER ÁRBOL
    ========================= */

    if (moveTree) {

        const targetOffset =
    window.innerWidth < 768
        ? 0
        : window.innerWidth * 0.18;

        if (
            treeOffset < targetOffset
        ) {

            treeOffset +=
                4.2 * SCALE;
        }
        else {

            uiVisible = true;
            uiVisible = true;

const cartaUI =
    document.querySelector('.contenedor');

if (
    cartaUI &&
    !cartaUI.classList.contains('active')
) {

    setTimeout(() => {

        cartaUI.classList.add('active');

    }, 350);
}}
    }

    /* =========================
       PANEL IZQUIERDO
    ========================= */

    drawLeftUI();

    requestAnimationFrame(
        animateTree
    );
}

/* =========================
   INICIAR
========================= */

function startTreeScene() {

    if (animationStarted) return;

    animationStarted = true;
    miniPlayer.classList.remove('active');
    playerPanel.classList.remove('active');
    treeScene.classList.add('active');

    const ui = document.querySelector('.center-container');

    ui.style.transition = "opacity 0.25s ease";
    ui.style.opacity = "0";
    ui.style.pointerEvents = "none";

    galaxyCanvas.classList.add("hidden-scene");
    loveCanvas.classList.add("hidden-scene");

        // 👇 ESTO ES LO NUEVO
    setTimeout(() => {
        const toggle = document.getElementById('musicToggle');

        toggle.style.opacity = '1';
        toggle.style.pointerEvents = 'auto';
    }, 300);

    branches = [];
    branchTips = [];
    heartLeaves = [];

    revealWave = 0;
    uiVisible = false;
    moveTree = false;
    treeOffset = 0;

    branches.push(
        new Branch(
            getTreeBaseX(),
            getTreeBaseY(),
            285 * SCALE,
            -Math.PI / 2,
            30 * SCALE,
            5
        )
    );

    animateTree();
}


/* =========================
   MUSIC PLAYER
========================= */
const musicToggle = document.getElementById('musicToggle');
const playerPanel = document.getElementById('playerPanel');
const miniPlayer = document.getElementById('miniPlayer');

const playBtn = document.getElementById('playBtn');
const miniPlay = document.getElementById('miniPlay');
const miniInfo = document.querySelector('.mini-info');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const volumeBar = document.getElementById('volumeBar');
const progressBar = document.getElementById('progressBar');

const minimizeBtn = document.getElementById('minimizeBtn');

const songs = document.querySelectorAll('.song');
const audio = document.getElementById('audio-control');

audio.volume = volumeBar.value * 0.3;
const songTitle = document.getElementById('songTitle');
const miniTitle = document.getElementById('miniTitle');
const miniTime = document.getElementById('miniTime');

let currentSong = 0;

/* =========================
   ABRIR PANEL
========================= */
musicToggle.onclick = (e) => {
    e.stopPropagation();

    const toggle = document.getElementById('musicToggle');

    toggle.style.opacity = '0';
    toggle.style.pointerEvents = 'none';

    playerPanel.classList.add('active');
    miniPlayer.classList.remove('active');

    // SOLO cargar si aún no hay canción
    if (!audio.src || audio.src === "") {
        loadSong(0);
    }
};
/* =========================
   BOTÓN MINIMIZAR
========================= */

minimizeBtn.onclick = (e) => {

    e.stopPropagation();

    // cerrar panel grande
    playerPanel.classList.remove('active');

    // mostrar mini player
    miniPlayer.classList.add('active');
};

/* =========================
   MINIMIZAR / VOLVER
========================= */
miniPlayer.addEventListener('click', (e) => {

    if (e.target.id === 'miniPlay') return;

    miniPlayer.classList.remove('active');

    playerPanel.classList.add('active');
});

document.querySelector('.mini-info').onclick = () => {

    miniPlayer.classList.remove('active');

    playerPanel.classList.add('active');
};
/* =========================
   PLAY / PAUSE
========================= */
function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = '⏸';
        miniPlay.textContent = '⏸';
    } else {
        audio.pause();
        playBtn.textContent = '▶';
        miniPlay.textContent = '▶';
    }
}

playBtn.onclick = togglePlay;
miniPlay.onclick = (e) => {

    e.stopPropagation();
    e.preventDefault();

    togglePlay();
};

/* =========================
   PLAYLIST (CONTROL REAL)
========================= */
playlistBtn.onclick = (e) => {
    e.stopPropagation();
    playlist.classList.toggle('show');
};

/* =========================
   CARGAR CANCIÓN
========================= */
function loadSong(index) {

    songs.forEach(song =>
        song.classList.remove('active')
    );

    songs[index].classList.add('active');

    audio.src = songs[index].dataset.src;

    /* 🔥 SEPARAR TEXTO SIN ROMPER HTML */
    const title = songs[index].childNodes[0].textContent.trim();
    const artist = songs[index].querySelector('div').textContent.trim();

    /* 👇 ACTUALIZAR UI */
    songTitle.textContent = title;
    songArtist.textContent = artist;
    miniTitle.textContent = title;
    miniArtist.textContent = artist;

    audio.play().catch(() => {});

    playBtn.textContent = '⏸';
    miniPlay.textContent = '⏸';

    currentSong = index;
}

/* CLICK EN PLAYLIST */
songs.forEach((song, index) => {
    song.onclick = () => loadSong(index);
});

/* =========================
   NEXT / PREV
========================= */
nextBtn.onclick = () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
};

prevBtn.onclick = () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
};
/* =========================
   AUTO NEXT
========================= */

audio.addEventListener('ended', () => {

    currentSong =
        (currentSong + 1) % songs.length;

    loadSong(currentSong);
});
/* =========================
   VOLUMEN REAL
========================= */
volumeBar.oninput = () => {
    audio.volume = volumeBar.value * 0.3;
};

/* =========================
   PROGRESO + TIEMPO REAL
========================= */
audio.ontimeupdate = () => {

    if (!audio.duration) return;

    const progress =
        (audio.currentTime / audio.duration) * 100;

    progressBar.value = progress;

    /* 🔥 pinta la barra */
    progressBar.style.background = `
        linear-gradient(
            to right,
            #ff2d75 ${progress}%,
            rgba(255,255,255,0.15) ${progress}%
        )
    `;

    const minutes = Math.floor(audio.currentTime / 60);
    const seconds = Math.floor(audio.currentTime % 60)
        .toString()
        .padStart(2, '0');

    miniTime.textContent = `${minutes}:${seconds}`;
};

/* =========================
   MOVER BARRA (SCRUB)
========================= */
progressBar.oninput = () => {
    if (audio.duration) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }
};

const miniArtist = document.getElementById('miniArtist');

/*Carta*/
const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");

let cartaExpandida = false;
const mensajeCarta = `
<span style="color:#ff7eb6;"> Hola mi amor</span><br><br>
Este es un pequeño recordatorio de lo mucho que significas para mí y lo inmensamente feliz que soy desde que llegaste a mi vida.<br><br>

A veces me pongo a pensar en todo lo que hemos vivido juntos, en cada risa, cada conversación, cada momento simple que contigo terminó 
convirtiéndose en algo inolvidable.<br><br>

Me encanta cómo logras llenar de luz incluso mis días más oscuros. Porque contigo no hacen falta grandes cosas para ser feliz, basta una llamada tuya, 
una palabra, una de tus bromas tontas que siempre terminan sacándome una sonrisa aunque el mundo se me venga encima. 
Tienes esa magia tan tuya de hacerme sentir tan amado. <br><br>

Gracias por tu paciencia, por quedarte, por entenderme. Gracias por cada segundo compartido, por cada recuerdo que hemos construido sin darnos cuenta, 
por cada instante que hoy guardo como uno de mis tesoros favoritos.<br><br> 

Y aunque el tiempo siga pasando y muchos momentos se conviertan en simples anécdotas, hay algo que nunca cambia, en todos mis recuerdos bonitos apareces tú. 
Porque al final entendí algo muy cierto, no son las fechas, ni los juegos, ni siquiera las cosas que hacemos lo que vuelve especial un momento,
lo verdaderamente importante es con quién lo vives. Y tú eres esa persona que hace que hasta el instante más pequeño se quede para siempre en mi corazón.<br><br>

Y si pudiera pedir algo, pediría seguir llenando mi vida de historias contigo. Seguir amándote en los días buenos, en los difíciles, en los simples, en todos.
Porque desde que llegaste, entendí que hay personas que no solo pasan por tu vida, hay personas que se vuelven parte de ti.<br><br>

<span style="color:#ff7eb6;"> Y tú, amor mío, ya eres parte de la mía.</span><br><br>

Así que no importa tu pasado, no importan las discusiones, no importa todo lo que pasé, porque aun así, siempre te elegiré a ti. 
Vine a tu vida para demostrarte que no toda la gente es una mierda, que todavía existen personas que saben quedarse, cuidar y amar de verdad.<br><br>

Y sí, sé que has pasado por muchísimas cosas, cosas que poco a poco fueron apagando partes de ti y haciéndote más cerrada. Pero quiero que conmigo las cosas sean diferentes. 
Quiero mejorar tus días aunque sea un poquito, hacerte sentir querida de la forma en que siempre debieron quererte.<br><br>

No quiero apresurarte ni obligarte a bajar tus barreras, solo quiero que un día te des cuenta de que conmigo puedes sentirte tranquila, 
que no tienes que vivir esperando a que todo salga mal. Y mientras eso pasa, aquí voy a estar, acompañándote, cuidándote y sosteniéndote cuando lo necesites, 
para que sanes y para sanar juntos.<br><br>

<span style="color:#ff7eb6;"> Te amé ayer, te amo hoy, y te amaré hasta mi último suspiro, te lo prometo.</span>
`;

let typingStarted = false;

function escribirCarta() {

    if (typingStarted) return;

    typingStarted = true;

    const target =
        document.getElementById("typedText");

    /* 🔥 CONTENEDOR REAL DEL SCROLL */
    const contenido =
        document.querySelector(".contenido");

    target.innerHTML = "";

    let i = 0;

    function type() {

        if (i > mensajeCarta.length) return;

        let visibleText =
            mensajeCarta.slice(0, i);

        /* EVITAR TAGS ROTOS */
        const openTag =
            visibleText.lastIndexOf("<");

        const closeTag =
            visibleText.lastIndexOf(">");

        if (openTag > closeTag) {
            i++;
            type();
            return;
        }

        target.innerHTML = visibleText;

        /* 🔥 AUTO SCROLL SUAVE ABAJO */
        contenido.scrollTop =
            contenido.scrollHeight;

        i++;

        setTimeout(type, 40);
    }

    type();
}

document.addEventListener("click", (e) => {

    const clickedEnvelope =
        e.target.matches(".sobre") ||
        e.target.matches(".solapa-derecha") ||
        e.target.matches(".solapa-izquierda") ||
        e.target.matches(".corazon");

    const clickedInsideLetter =
        e.target.matches(".sobre *");

    /* =========================
       PRIMER CLICK
    ========================= */

    if (
        (clickedEnvelope || clickedInsideLetter) &&
        !cartaExpandida
    ) {

        e.stopPropagation();

        cartaExpandida = true;

        const contenedor =
            document.querySelector(".contenedor");

        contenedor.classList.add("pre-open");

        document.body.classList.add("focus-letter");

        setTimeout(() => {
            contenedor.classList.add("expand");
        }, 800);

        return;
    }

// CLICK FUERA → CERRAR

document.addEventListener("click", (e) => {

    const contenedor =
        document.querySelector(".contenedor");

    const clickedMusic =
        e.target.closest("#musicPlayer");

    const clickedVoice =
        e.target.closest("#voiceBtn");

    // SI NO ESTÁ EXPANDIDA
    if (!cartaExpandida) return;

    // CLICK DENTRO DE LA CARTA
    if (contenedor.contains(e.target)) return;

    // CLICK EN PLAYER
    if (clickedMusic) return;

    // CLICK EN BOTÓN AUDIO
    if (clickedVoice) return;

    // CERRAR CARTA
    cartaExpandida = false;

    contenedor.classList.remove("expand");
    contenedor.classList.remove("pre-open");

    document.body.classList.remove("focus-letter");
});

    /* =========================
       SEGUNDO CLICK
    ========================= */

    if (clickedEnvelope) {

        envoltura.classList.toggle("abierto");

    } else if (clickedInsideLetter) {

        if (!carta.classList.contains("abierta")) {

            carta.classList.add("mostrar-carta");

            setTimeout(() => {

                carta.classList.remove("mostrar-carta");

                carta.classList.add("abierta");
                escribirCarta();

            }, 500);

            envoltura.classList.add("desactivar-sobre");

        } else {

            carta.classList.add("cerrando-carta");

            envoltura.classList.remove("desactivar-sobre");

            setTimeout(() => {

                carta.classList.remove("cerrando-carta");

                carta.classList.remove("abierta");
                typingStarted = false
                document.getElementById("typedText").innerHTML = "";

            }, 500);
        }
    }
});


const voiceBtn =
    document.getElementById("voiceBtn");

const voiceAudio =
    document.getElementById("voiceAudio");

voiceBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    /* SI EL AUDIO ESTÁ PAUSADO */
    if (voiceAudio.paused) {

        voiceAudio.play();

        voiceBtn.textContent =
            "⏸ Pausar";
    }

    /* SI YA ESTÁ SONANDO */
    else {

        voiceAudio.pause();

        voiceBtn.textContent =
            "🎙 Escúchame";
    }
});

/* CUANDO TERMINA */
voiceAudio.addEventListener("ended", () => {

    voiceBtn.textContent =
        "🎙 Escúchame";
});

