// =================================
// VELORA — SCROLL ANIMATIONS
// =================================

const revealElements = document.querySelectorAll(
    ".collections, .arrivals-section, .story-section, .campaign-section, .statement-section, .newsletter-section, .footer"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show");
            }

        });

    }, {
        threshold: 0.05
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach((element) => {
        element.classList.add("show");
    });
}


// =================================
// VELORA — MOBILE NAVIGATION
// =================================

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    navbar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });

}

// =================================
// VELORA — PRELOADER
// =================================

window.addEventListener("load", () => {

    const preloader = document.querySelector("#preloader");

    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 2200);
    }

});

// =================================
// VELORA — ACTIVE NAVIGATION
// =================================

const pageSections = document.querySelectorAll(
    "#men, #women, #collections, #about"
);

const navLinks = document.querySelectorAll(".navbar a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.navbar a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

pageSections.forEach((section) => {
    sectionObserver.observe(section);
});
// VELORA CUSTOM CURSOR
const customCursor = document.querySelector(".custom-cursor");
const cursorRing = document.querySelector(".cursor-ring");

if (customCursor && cursorRing) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        customCursor.style.left = mouseX + "px";
        customCursor.style.top = mouseY + "px";
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        cursorRing.style.left = ringX + "px";
        cursorRing.style.top = ringY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button").forEach((element) => {
        element.addEventListener("mouseenter", () => {
            cursorRing.classList.add("hovered");
        });

        element.addEventListener("mouseleave", () => {
            cursorRing.classList.remove("hovered");
        });
    });
}
// =================================
// VELORA LOGO REPLAY ANIMATION
// =================================

const veloraLogo = document.querySelector(".logo");

function replayLogoAnimation() {
    if (!veloraLogo) return;

    veloraLogo.classList.remove("logo-replay");

    void veloraLogo.offsetWidth;

    veloraLogo.classList.add("logo-replay");
}

// Play when website loads
window.addEventListener("load", replayLogoAnimation);

// Replay when scrolling back to the top
let wasAwayFromTop = false;

window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        wasAwayFromTop = true;
    }

    if (window.scrollY <= 5 && wasAwayFromTop) {
        replayLogoAnimation();
        wasAwayFromTop = false;
    }
});
// =================================
// VELORA HERO ANIMATION REPLAY
// =================================

const heroSection = document.querySelector(".hero");

if (heroSection) {

    let leftTop = false;

    function replayHero() {
        heroSection.classList.remove("hero-replay");

        void heroSection.offsetWidth;

        heroSection.classList.add("hero-replay");
    }

    window.addEventListener("scroll", () => {

        if (window.scrollY > 150) {
            leftTop = true;
        }

        if (window.scrollY <= 5 && leftTop) {
            replayHero();
            leftTop = false;
        }

    });
}