// Select the hamburger button
const hamburger = document.getElementById("hamburger");

// Select the navigation menu
const navMenu = document.getElementById("navMenu");

// When the hamburger is clicked
hamburger.addEventListener("click", function() {

    // Open or close the menu
    navMenu.classList.toggle("active");

    // Animate the hamburger icon
    hamburger.classList.toggle("active");

    // Update accessibility state
    const isOpen = navMenu.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);

});

// Close menu when a navigation link is clicked
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        hamburger.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

    });

});