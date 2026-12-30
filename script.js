
/* =====================================
   JAI MATADI GENERAL STORE
   WEBSITE JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION MENU
===================================== */

const navbar = document.querySelector(".navbar");

const navLinks = document.querySelector(".nav-links");

if (navbar && navLinks) {

    // Create mobile menu button

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-label", "Open navigation menu");

    menuButton.setAttribute("aria-expanded", "false");


    // Add button to navigation

    navbar.insertBefore(menuButton, navLinks);


    // Mobile menu styling

    const mobileStyles = document.createElement("style");

    mobileStyles.textContent = `

        .menu-toggle {
            display: none;
            background: #713B32;
            color: #F5C76A;
            border: none;
            padding: 9px 15px;
            font-size: 22px;
            cursor: pointer;
            border-radius: 5px;
        }

        @media (max-width: 768px) {

            .navbar {
                position: relative;
            }

            .menu-toggle {
                display: block;
            }

            .nav-links {
                display: none;
                width: 100%;
                flex-direction: column;
                align-items: center;
                gap: 18px;
                padding: 15px 0;
            }

            .nav-links.active {
                display: flex;
            }

        }

    `;

    document.head.appendChild(mobileStyles);


    // Open and close menu

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuButton.textContent = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


/* =====================================
   2. AUTOMATIC COPYRIGHT YEAR
===================================== */

const copyrightElements = document.querySelectorAll(".copyright");

copyrightElements.forEach(function (element) {

    element.innerHTML = element.innerHTML.replace(
        /2026/g,
        new Date().getFullYear()
    );

});


/* =====================================
   3. CONSOLE MESSAGE
===================================== */

console.log("Jai Matadi Website Loaded Successfully!");
