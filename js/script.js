/* =====================================================
   TYPING ANIMATION
===================================================== */

const typingElement =
    document.getElementById("typing");

const typingWords = [
    "Frontend and Backend Web Developer",
    "Telegram Bot Developer",
    "Reliable MVP Delivery Partner",
    "Problem Solver and Technology Enthusiast",
    "programmer and software developer"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeEffect() {

    if (!typingElement) {
        return;
    }

    const currentWord =
        typingWords[wordIndex];


    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1600
            );

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >=
                typingWords.length
            ) {

                wordIndex = 0;
            }
        }
    }


    const speed =
        deleting ? 50 : 100;


    setTimeout(
        typeEffect,
        speed
    );
}


typeEffect();



/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton =
    document.getElementById("menuButton");

const sidebar =
    document.getElementById("sidebar");

const navLinks =
    document.querySelectorAll(".nav-link");


/* =====================================================
   GET MENU ICON
===================================================== */

function getMenuIcon() {

    if (!menuButton) {
        return null;
    }

    return menuButton.querySelector("i");
}



/* =====================================================
   UPDATE MENU ICON
===================================================== */

function updateMenuIcon() {

    if (!menuButton) {
        return;
    }

    const icon =
        getMenuIcon();

    const isOpen =
        sidebar &&
        sidebar.classList.contains("mobile-open");


    if (icon) {

        if (isOpen) {

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        } else {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );
        }
    }


    menuButton.setAttribute(
        "aria-label",
        isOpen
            ? "Close menu"
            : "Open menu"
    );


    menuButton.setAttribute(
        "aria-expanded",
        isOpen
            ? "true"
            : "false"
    );
}



/* =====================================================
   OPEN / CLOSE MOBILE MENU
===================================================== */

function closeMobileMenu() {

    // Close the mobile hamburger menu
    const mobileNavToggle =
        document.getElementById("mobile-nav-toggle");

    if (mobileNavToggle) {
        mobileNavToggle.checked = false;
    }

    // Close the old sidebar if it exists
    if (typeof sidebar !== "undefined" && sidebar) {
        sidebar.classList.remove("mobile-open");
    }

    updateMenuIcon();
}


function openMobileMenu() {

    if (!sidebar) {
        return;
    }

    sidebar.classList.add(
        "mobile-open"
    );

    updateMenuIcon();
}



/* =====================================================
   MOBILE MENU BUTTON
===================================================== */

if (
    menuButton &&
    sidebar
) {

    menuButton.addEventListener(
        "click",
        function () {

            const isOpen =
                sidebar.classList.contains(
                    "mobile-open"
                );


            if (isOpen) {

                closeMobileMenu();

            } else {

                openMobileMenu();
            }
        }
    );
}
/* =====================================================
   CLOSE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    function (event) {

        if (
            !sidebar ||
            !menuButton
        ) {
            return;
        }


        const isMobile =
            window.innerWidth <= 768;


        if (!isMobile) {
            return;
        }


        const isMenuOpen =
            sidebar.classList.contains(
                "mobile-open"
            );


        if (!isMenuOpen) {
            return;
        }


        const clickedInsideSidebar =
            sidebar.contains(
                event.target
            );


        const clickedMenuButton =
            menuButton.contains(
                event.target
            );


        if (
            !clickedInsideSidebar &&
            !clickedMenuButton
        ) {

            closeMobileMenu();
        }
    }
);



/* =====================================================
   CLOSE MOBILE MENU WHEN RESIZING
   FROM MOBILE TO DESKTOP
===================================================== */

window.addEventListener(
    "resize",
    function () {

        if (
            window.innerWidth > 768 &&
            sidebar
        ) {

            closeMobileMenu();
        }
    }
);



/* =====================================================
   REVEAL SECTIONS ON SCROLL
===================================================== */

const sections =
    document.querySelectorAll(
        ".content-section"
    );


if (
    "IntersectionObserver" in window
) {

    const revealObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "show"
                            );


                            revealObserver.unobserve(
                                entry.target
                            );
                        }
                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    sections.forEach(
        function (section) {

            revealObserver.observe(
                section
            );
        }
    );

} else {

    sections.forEach(
        function (section) {

            section.classList.add(
                "show"
            );
        }
    );
}

/* =====================================================
   PORTFOLIO SECTION NAVIGATION
===================================================== */

const mainContent = document.querySelector(".main-content");

const navLogo = document.querySelector(".nav-logo");
const aboutSection = document.getElementById("about");


function updateActiveNavigation() {

    const scrollMarker = window.innerHeight * 0.35;
    let activeSectionId = "home";

    navLinks.forEach(function (link) {
        const sectionId = link.getAttribute("href").slice(1);
        const section = document.getElementById(sectionId);

        if (
            section &&
            section.getClientRects().length > 0 &&
            section.getBoundingClientRect().top <= scrollMarker
        ) {
            activeSectionId = sectionId;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + activeSectionId
        );
    });

}


/* =====================================================
   SCROLL TO THE SELECTED SECTION
===================================================== */

function showSection(sectionId, updateAddress = true) {

    const selectedSection =
        document.getElementById(sectionId);

    // Make sure the selected section belongs to main content
    if (
        !mainContent ||
        !selectedSection ||
        !mainContent.contains(selectedSection) ||
        !selectedSection.matches("section[id]")
    ) {
        console.error("Portfolio section not found:", sectionId);
        return;
    }

    selectedSection.classList.add("show");

    mainContent.classList.toggle(
        "single-section-view",
        sectionId !== "home"
    );

    mainContent.querySelectorAll("section[id].active-section").forEach(function (section) {
        section.classList.remove("active-section");
    });

    if (sectionId !== "home") {
        selectedSection.classList.add("active-section");
    }

    if (aboutSection) {
        aboutSection.classList.toggle(
            "show-about-photo",
            sectionId === "about"
        );
    }

    navLinks.forEach(function (link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + sectionId
        );
    });

    if (
        updateAddress &&
        window.location.hash !== "#" + sectionId
    ) {
        history.pushState(
            { sectionId: sectionId },
            "",
            "#" + sectionId
        );
    }

    selectedSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    updateActiveNavigation();

}


/* =====================================================
   NAVIGATION CLICK EVENTS
===================================================== */

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) {
            return;
        }

        const sectionId = href.substring(1);

        const targetSection =
            document.getElementById(sectionId);

        if (
            !targetSection ||
            !mainContent.contains(targetSection)
        ) {
            return;
        }

        event.preventDefault();

        showSection(sectionId);

        closeMobileMenu();

    });

});

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

document.querySelectorAll(".back-to-top").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        showSection("home");
    });
});


/* =====================================================
   WORKFLOW BUTTON - OPEN CONTACT SECTION
===================================================== */

document.querySelectorAll(".workflow-floating-cta").forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        showSection("thanks");

    });

});


/* =====================================================
   LOGO - SHOW COMPLETE PORTFOLIO
===================================================== */

if (navLogo) {

    navLogo.addEventListener("click", function (event) {

        event.preventDefault();

        showSection("home");

    });

}


/* =====================================================
   BROWSER BACK AND FORWARD
===================================================== */

window.addEventListener("popstate", function () {

    const sectionId =
        window.location.hash.substring(1) || "home";

    const targetSection =
        document.getElementById(sectionId);

    if (
        targetSection &&
        mainContent.contains(targetSection)
    ) {

        showSection(sectionId, false);

    } else {

        showSection("home", false);

    }

});


/* =====================================================
   INITIALIZE PORTFOLIO
===================================================== */

function initializePortfolio() {

    const initialSection =
        window.location.hash.substring(1) || "home";

    const targetSection =
        document.getElementById(initialSection);

    if (
        targetSection &&
        mainContent.contains(targetSection)
    ) {

        showSection(initialSection, false);

    } else {

        showSection("home", false);

    }

    updateActiveNavigation();
    updateMenuIcon();

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio
    );

} else {

    initializePortfolio();

}


/* =====================================================
   INITIALIZE MENU STATE
===================================================== */

updateMenuIcon();
