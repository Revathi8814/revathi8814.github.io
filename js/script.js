
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. MOBILE NAVIGATION — ALL PAGES
    // =========================================

    const header = document.querySelector(".site-header");

    const menuToggle =
        document.getElementById("menuToggle") ||
        header?.querySelector(".menu-toggle");

    const navLinks =
        document.getElementById("navLinks") ||
        header?.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        function openMenu() {
            navLinks.classList.add("active", "open");
            menuToggle.classList.add("active");
            menuToggle.setAttribute("aria-expanded", "true");
        }

        function closeMenu() {
            navLinks.classList.remove("active", "open", "show");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        menuToggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const isOpen =
                navLinks.classList.contains("active") ||
                navLinks.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                closeMenu();
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });

        closeMenu();
    }


    // =========================================
    // 2. SCROLL REVEAL ANIMATIONS
    // =========================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            element.classList.remove("visible");
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // =========================================
    // 3. FOOTER YEAR
    // =========================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================================
    // 4. ACTIVE NAVIGATION LINK
    // =========================================

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage) {
            const normalizedPage = linkPage.split("#")[0];

            if (normalizedPage === currentPage) {
                link.classList.add("active");
            } else if (normalizedPage !== "index.html") {
                link.classList.remove("active");
            }
        }

    });


    // =========================================
    // 5. NAVBAR SCROLL EFFECT
    // =========================================

    if (header) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 30) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        }, { passive: true });

    }


    // =========================================
    // 6. SMOOTH ANCHOR NAVIGATION
    // =========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

});
