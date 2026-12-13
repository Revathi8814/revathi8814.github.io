
// REVATHI PORTFOLIO - JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // Automatically update copyright year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Revathi. All rights reserved.`;
    }

    // Highlight the current navigation page
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
        }

    });

});
