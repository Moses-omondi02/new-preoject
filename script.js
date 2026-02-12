// Wait until DOM loads
document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       1. CREATE MOBILE MENU TOGGLE
    =============================== */

    const nav = document.querySelector(".nav");
    const navCenter = document.querySelector(".nav-center");

    // Create hamburger button
    const menuToggle = document.createElement("div");
    menuToggle.classList.add("menu-toggle");
    menuToggle.innerHTML = "☰";
    nav.prepend(menuToggle);

    // Toggle menu on click
    menuToggle.addEventListener("click", function () {
        navCenter.classList.toggle("active");
    });


    /* ===============================
       2. CLOSE MENU WHEN LINK CLICKED
    =============================== */

    const navLinks = document.querySelectorAll(".nav-center a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navCenter.classList.remove("active");
        });
    });


    /* ===============================
       3. SMOOTH SCROLLING
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* ===============================
       4. BUTTON INTERACTIONS
    =============================== */

    const contactBtn = document.querySelector(".contact-btn");
    const ctaBtns = document.querySelectorAll(".cta-btn");

    contactBtn.addEventListener("click", function () {
        alert("Contact form coming soon!");
    });

    ctaBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            document.querySelector("#about").scrollIntoView({
                behavior: "smooth"
            });
        });
    });


    /* ===============================
       5. SIMPLE SCROLL ANIMATION
    =============================== */

    const cards = document.querySelectorAll(".card");

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;

            if (cardTop < triggerBottom) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    }

    // Initial styles for animation
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.6s ease";
    });

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Run once on load

});
