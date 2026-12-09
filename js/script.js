// ==========================================
// SUBHAHARINI'S PORTFOLIO
// Advanced JavaScript Functionality
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Subhaharini's Portfolio!");

    // 1. THEME TOGGLE FUNCTIONALITY

    const themeToggle = document.getElementById("themeToggle");
    const themeColor = document.getElementById("themeColor");

    // Load previously selected theme
    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    // Apply selected theme
    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        const isLight = theme === "light";

        if (themeToggle) {
            themeToggle.textContent = isLight
                ? "☾ Dark Mode"
                : "☀ Light Mode";

            themeToggle.setAttribute(
                "aria-label",
                isLight
                    ? "Switch to dark theme"
                    : "Switch to light theme"
            );

            themeToggle.setAttribute(
                "aria-pressed",
                String(isLight)
            );
        }

        if (themeColor) {
            themeColor.setAttribute(
                "content",
                isLight ? "#f7f7fc" : "#09090f"
            );
        }

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    // Apply saved theme when page loads
    applyTheme(savedTheme);

    // Switch between light and dark themes
    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

        });

    }


    // 2. CONTACT FORM FUNCTIONALITY

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const status = document.getElementById("form-status");

            if (status) {

                status.textContent =
                    "Your form is ready! Message delivery will be enabled after connecting a form service.";

            }

            contactForm.reset();

        });

    }

});
