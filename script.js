// ============================
// TYPING EFFECT
// ============================

const words = [
    "Python Learner",
    "Data Analyst",
    "Web Developer",
    "Problem Solver",
    "Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typing.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();


// ============================
// PARTICLES BACKGROUND
// ============================

tsParticles.load("tsparticles", {

    fpsLimit: 60,

    particles: {

        number: {
            value: 70
        },

        color: {
            value: "#38bdf8"
        },

        links: {

            enable: true,

            color: "#38bdf8",

            distance: 150,

            opacity: 0.25
        },

        move: {

            enable: true,

            speed: 1
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 2
        }
    },

    interactivity: {

        events: {

            onHover: {

                enable: true,

                mode: "grab"
            }
        },

        modes: {

            grab: {

                distance: 180,

                links: {

                    opacity: 0.8
                }
            }
        }
    }
});


// ============================
// HAMBURGER MENU
// ============================

const menuBtn =
document.querySelector(".menu-btn");

const nav =
document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){

        menuBtn.innerHTML = "✕";

    }else{

        menuBtn.innerHTML = "☰";
    }
});


// ============================
// CLOSE MENU AFTER CLICK
// ============================

document.querySelectorAll("nav a")
.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.innerHTML = "☰";
    });

});


// ============================
// SCROLL REVEAL ANIMATION
// ============================

const revealItems =
document.querySelectorAll(
".glass-card, .skill-card"
);

function revealOnScroll(){

    revealItems.forEach(item => {

        const top =
        item.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            item.style.opacity = "1";

            item.style.transform =
            "translateY(0)";
        }
    });
}

revealItems.forEach(item => {

    item.style.opacity = "0";

    item.style.transform =
    "translateY(50px)";

    item.style.transition =
    "all .8s ease";
});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


// ============================
// FLOATING PROFILE IMAGE
// ============================

const profile =
document.querySelector(
".hero-img img"
);

let position = 0;

setInterval(() => {

    if(position === 0){

        profile.style.transform =
        "translateY(-12px)";

        position = 1;

    }else{

        profile.style.transform =
        "translateY(12px)";

        position = 0;
    }

}, 1800);


// ============================
// ACTIVE NAVIGATION LINK
// ============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 200;

        if(scrollY >= sectionTop){

            current =
            section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add("active");
        }
    });

});


// ============================
// MOUSE GLOW EFFECT
// ============================

const glow =
document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle, rgba(56,189,248,0.15), transparent 70%)";
glow.style.transform =
"translate(-50%, -50%)";
glow.style.zIndex = "-1";

document.body.appendChild(glow);

document.addEventListener(
"mousemove",
(e) => {

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";
});