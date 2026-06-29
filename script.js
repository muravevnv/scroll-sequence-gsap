gsap.registerPlugin(ScrollTrigger);

const frameCount = 150; // количество кадров

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const images = [];
const state = {
    frame: 0
};

let loaded = 0;

// ---------- PRELOAD ----------

for (let i = 1; i <= frameCount; i++) {

    const img = new Image();

    img.src = `./frames/${String(i).padStart(4, "0")}.jpg`;

    img.onload = () => {

        loaded++;

        if (loaded === frameCount) {

            resizeCanvas();
            draw(0);

            ScrollTrigger.refresh();

        }

    };

    images.push(img);

}

// ---------- RESIZE ----------

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    draw(state.frame);

}

window.addEventListener("resize", resizeCanvas);

// ---------- DRAW ----------

function draw(index) {

    const img = images[Math.round(index)];

    if (!img) return;
    if (!img.complete || img.naturalWidth === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const scale = canvas.width / img.width;

    const width = canvas.width;
    const height = img.height * scale;

    ctx.drawImage(
        img,
        0,
        0,
        width,
        height
    );

}

// ---------- GSAP ----------

gsap.to(state, {

    frame: frameCount - 1,

    ease: "none",

    snap: "frame",

    onUpdate: () => {

        draw(state.frame);

    },

    scrollTrigger: {

        trigger: ".sequence",

        start: "top top",

        end: "+=3000",

        scrub: true,

        pin: true,

        anticipatePin: 1,

        invalidateOnRefresh: true

    }

});