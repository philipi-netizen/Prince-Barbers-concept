/* =========================================================
   THE PRINCE BARBERS
   PREMIUM INTERACTION SYSTEM
   Matched to the Prince Barbers HTML + CSS
   ========================================================= */

"use strict";


/* =========================================================
   01. DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    document.documentElement.classList.add("js-enabled");

    initLoader();
    initNavigation();
    initSmoothScrolling();
    initScrollReveal();
    initFAQ();
    initActiveNavigation();
    initImageFallbacks();
    initBookingBehavior();

});


/* =========================================================
   02. LOADER
   ========================================================= */

function initLoader() {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    const minimumDisplayTime = 1100;

    const startTime = performance.now();

    function hideLoader() {

        const elapsed =
            performance.now() - startTime;

        const remaining =
            Math.max(
                0,
                minimumDisplayTime - elapsed
            );

        setTimeout(() => {

            loader.classList.add("loaded");

            setTimeout(() => {

                loader.remove();

            }, 1000);

        }, remaining);

    }


    if (document.readyState === "complete") {

        hideLoader();

    } else {

        window.addEventListener(
            "load",
            hideLoader,
            { once: true }
        );

    }

}


/* =========================================================
   03. NAVIGATION
   ========================================================= */

function initNavigation() {

    const header =
        document.querySelector(".site-header");

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;


    /* -----------------------------------------
       MOBILE MENU
       ----------------------------------------- */

    function openMenu() {

        menuToggle.classList.add("active");

        navLinks.classList.add("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        document.body.classList.add(
            "menu-open"
        );

    }


    function closeMenu() {

        menuToggle.classList.remove("active");

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "menu-open"
        );

    }


    function toggleMenu() {

        const isOpen =
            navLinks.classList.contains("active");

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    }


    menuToggle.addEventListener(
        "click",
        toggleMenu
    );


    /* -----------------------------------------
       CLOSE AFTER NAVIGATION
       ----------------------------------------- */

    navLinks
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    closeMenu();

                }
            );

        });


    /* -----------------------------------------
       ESCAPE KEY
       ----------------------------------------- */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("active")
            ) {

                closeMenu();

                menuToggle.focus();

            }

        }
    );


    /* -----------------------------------------
       HEADER SCROLL STATE
       ----------------------------------------- */

    if (header) {

        updateHeader(header);

        let ticking = false;

        window.addEventListener(
            "scroll",
            () => {

                if (!ticking) {

                    window.requestAnimationFrame(
                        () => {

                            updateHeader(header);

                            ticking = false;

                        }
                    );

                    ticking = true;

                }

            },
            { passive: true }
        );

    }

}


/* =========================================================
   HEADER UPDATE
   ========================================================= */

function updateHeader(header) {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


/* =========================================================
   04. SMOOTH SCROLLING
   ========================================================= */

function initSmoothScrolling() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    links.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetID =
                    link.getAttribute("href");

                if (
                    !targetID ||
                    targetID === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetID
                    );

                if (!target) return;


                event.preventDefault();


                const header =
                    document.querySelector(
                        ".site-header"
                    );

                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;


                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight -
                    15;


                window.scrollTo({

                    top:
                        Math.max(
                            0,
                            targetPosition
                        ),

                    behavior: "smooth"

                });


                /*
                 * Update browser URL without
                 * causing another jump.
                 */

                if (
                    history.pushState
                ) {

                    history.pushState(
                        null,
                        "",
                        targetID
                    );

                }

            }
        );

    });

}


/* =========================================================
   05. SCROLL REVEAL
   ========================================================= */

function initScrollReveal() {

    const revealElements =
        document.querySelectorAll(
            ".reveal, .reveal-image"
        );

    if (!revealElements.length) return;


    /*
     * Reduced-motion users don't need
     * intersection animation.
     */

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (prefersReducedMotion) {

        revealElements.forEach(element => {

            element.classList.add(
                "visible"
            );

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12,

                rootMargin:
                    "0px 0px -60px 0px"
            }
        );


    revealElements.forEach(
        element => {

            observer.observe(element);

        }
    );

}


/* =========================================================
   06. PREMIUM STAGGERED REVEALS
   ========================================================= */

function initStaggeredReveals() {

    const groups =
        document.querySelectorAll(
            ".services-grid, .gallery-grid, .social-grid"
        );

    groups.forEach(group => {

        const children =
            group.children;

        Array.from(children).forEach(
            (child, index) => {

                child.style.transitionDelay =
                    `${index * 80}ms`;

            }
        );

    });

}


/*
 * Run immediately after the main reveal
 * system has been created.
 */

initStaggeredReveals;


/* =========================================================
   07. FAQ ACCORDION
   ========================================================= */

function initFAQ() {

    const faqItems =
        document.querySelectorAll(
            ".faq-item"
        );

    if (!faqItems.length) return;


    faqItems.forEach(item => {

        const question =
            item.querySelector(
                ".faq-question"
            );

        if (!question) return;


        question.setAttribute(
            "aria-expanded",
            "false"
        );


        question.addEventListener(
            "click",
            () => {

                const isActive =
                    item.classList.contains(
                        "active"
                    );


                /*
                 * Close every other FAQ.
                 * This keeps the accordion
                 * clean on mobile.
                 */

                faqItems.forEach(
                    otherItem => {

                        if (
                            otherItem !== item
                        ) {

                            otherItem.classList.remove(
                                "active"
                            );

                            const otherButton =
                                otherItem.querySelector(
                                    ".faq-question"
                                );

                            if (
                                otherButton
                            ) {

                                otherButton.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                            }

                        }

                    }
                );


                if (isActive) {

                    item.classList.remove(
                        "active"
                    );

                    question.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                } else {

                    item.classList.add(
                        "active"
                    );

                    question.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                }

            }
        );

    });

}


/* =========================================================
   08. ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation() {

    const navAnchors =
        document.querySelectorAll(
            '.nav-links a[href^="#"]'
        );

    if (!navAnchors.length) return;


    const sections = [];


    navAnchors.forEach(anchor => {

        const id =
            anchor.getAttribute("href");

        const section =
            document.querySelector(id);

        if (section) {

            sections.push({

                section,

                anchor

            });

        }

    });


    if (!sections.length) return;


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        navAnchors.forEach(
                            anchor => {

                                anchor.classList.remove(
                                    "active"
                                );

                            }
                        );


                        const matching =
                            sections.find(
                                item =>
                                    item.section ===
                                    entry.target
                            );


                        if (
                            matching
                        ) {

                            matching.anchor.classList.add(
                                "active"
                            );

                        }

                    }

                });

            },
            {
                threshold: 0.2,

                rootMargin:
                    "-30% 0px -55% 0px"
            }
        );


    sections.forEach(
        ({ section }) => {

            observer.observe(
                section
            );

        }
    );

}


/* =========================================================
   09. IMAGE FALLBACKS
   ========================================================= */

function initImageFallbacks() {

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.classList.add(
                    "image-error"
                );


                /*
                 * Don't repeatedly trigger
                 * the same failed source.
                 */

                image.removeAttribute(
                    "src"
                );

                image.setAttribute(
                    "alt",
                    "Prince Barbers image"
                );

            },
            {
                once: true
            }
        );

    });

}


/* =========================================================
   10. BOOKING BEHAVIOR
   ========================================================= */

function initBookingBehavior() {

    const mobileBooking =
        document.querySelector(
            ".mobile-booking"
        );

    if (!mobileBooking) return;


    let lastScrollY =
        window.scrollY;

    let ticking = false;


    function updateBooking() {

        const currentScroll =
            window.scrollY;


        /*
         * When the visitor scrolls down,
         * keep booking visible.
         *
         * When rapidly scrolling back upward,
         * slightly reduce visual dominance.
         */

        if (
            currentScroll > lastScrollY &&
            currentScroll > 250
        ) {

            mobileBooking.style.transform =
                "translateY(0)";

        }


        if (
            currentScroll < lastScrollY
        ) {

            mobileBooking.style.transform =
                "translateY(0)";

        }


        lastScrollY =
            Math.max(
                0,
                currentScroll
            );

        ticking = false;

    }


    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                window.requestAnimationFrame(
                    updateBooking
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   11. HERO PARALLAX
   ========================================================= */

function initHeroParallax() {

    const hero =
        document.querySelector(".hero");

    const heroImage =
        document.querySelector(
            ".hero-image img"
        );


    if (
        !hero ||
        !heroImage
    ) {
        return;
    }


    /*
     * Disable parallax on touch devices.
     * It feels better and saves battery.
     */

    const isTouch =
        window.matchMedia(
            "(hover: none)"
        ).matches;


    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (
        isTouch ||
        reducedMotion
    ) {
        return;
    }


    let ticking = false;


    function updateParallax() {

        const rect =
            hero.getBoundingClientRect();


        const viewportHeight =
            window.innerHeight;


        if (
            rect.bottom < 0 ||
            rect.top > viewportHeight
        ) {

            ticking = false;

            return;

        }


        const progress =
            -rect.top /
            Math.max(
                1,
                hero.offsetHeight
            );


        const movement =
            progress * 35;


        heroImage.style.transform =
            `translate3d(0, ${movement}px, 0) scale(1.03)`;


        ticking = false;

    }


    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                window.requestAnimationFrame(
                    updateParallax
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   12. SERVICE CARD MICRO-INTERACTION
   ========================================================= */

function initServiceCards() {

    const cards =
        document.querySelectorAll(
            ".service-card"
        );


    const isTouch =
        window.matchMedia(
            "(hover: none)"
        ).matches;


    if (isTouch) return;


    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    ((y / rect.height) - 0.5)
                    * -3;


                const rotateY =
                    ((x / rect.width) - 0.5)
                    * 3;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-2px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}


/* =========================================================
   13. SOCIAL CARD MICRO-INTERACTION
   ========================================================= */

function initSocialCards() {

    const cards =
        document.querySelectorAll(
            ".social-card"
        );


    const isTouch =
        window.matchMedia(
            "(hover: none)"
        ).matches;


    if (isTouch) return;


    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left
                    ) /
                    rect.width;


                const y =
                    (
                        event.clientY -
                        rect.top
                    ) /
                    rect.height;


                const moveX =
                    (x - 0.5) * 10;


                const moveY =
                    (y - 0.5) * 10;


                card.style.transform =
                    `translate3d(
                        ${moveX}px,
                        ${moveY}px,
                        0
                    )`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}


/* =========================================================
   14. SCROLL PROGRESS
   ========================================================= */

function initScrollProgress() {

    const progress =
        document.querySelector(
            ".scroll-progress"
        );


    if (!progress) return;


    let ticking = false;


    function updateProgress() {

        const scrollTop =
            window.scrollY;


        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        const percentage =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;


        progress.style.width =
            `${percentage}%`;


        ticking = false;

    }


    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                window.requestAnimationFrame(
                    updateProgress
                );

                ticking = true;

            }

        },
        {
            passive: true
        }
    );


    updateProgress();

}


/* =========================================================
   15. INITIALIZE OPTIONAL PREMIUM EFFECTS
   ========================================================= */

initHeroParallax();
initServiceCards();
initSocialCards();
initScrollProgress();


/* =========================================================
   16. PAGE VISIBILITY
   ========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.hidden
        ) {

            document.body.classList.add(
                "page-hidden"
            );

        } else {

            document.body.classList.remove(
                "page-hidden"
            );

        }

    }
);


/* =========================================================
   17. RESIZE SAFETY
   ========================================================= */

let resizeTimer;

window.addEventListener(
    "resize",
    () => {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                () => {

                    /*
                     * If the visitor resized from
                     * mobile → desktop, make sure
                     * the mobile menu doesn't remain
                     * locked open.
                     */

                    if (
                        window.innerWidth >= 900
                    ) {

                        const nav =
                            document.querySelector(
                                ".nav-links"
                            );

                        const toggle =
                            document.querySelector(
                                ".menu-toggle"
                            );


                        if (nav) {

                            nav.classList.remove(
                                "active"
                            );

                        }


                        if (toggle) {

                            toggle.classList.remove(
                                "active"
                            );

                            toggle.setAttribute(
                                "aria-expanded",
                                "false"
                            );

                        }


                        document.body.classList.remove(
                            "menu-open"
                        );

                    }

                },
                150
            );

    }
);


/* =========================================================
   END OF THE PRINCE BARBERS JS
   ========================================================= */