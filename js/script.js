
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. MOBILE NAVIGATION — ALL PAGES
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function openMenu() {
            navLinks.classList.add("active");
            navLinks.classList.add("open");
            menuToggle.setAttribute("aria-expanded", "true");
        }

        function closeMenu() {
            navLinks.classList.remove("active", "open", "show");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        function toggleMenu(event) {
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
        }

        menuToggle.addEventListener("click", toggleMenu);

        // Close after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                closeMenu();
            });
        });

        // Close when clicking outside the menu
        document.addEventListener("click", function (event) {
            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close when switching back to desktop view
        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });

        // Start with the menu closed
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

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else if (
            linkPage &&
            !linkPage.startsWith("#") &&
            linkPage !== "index.html"
        ) {
            link.classList.remove("active");
        }

    });


    // =========================================
    // 5. NAVBAR SCROLL EFFECT
    // =========================================

    const header = document.querySelector(".site-header");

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
