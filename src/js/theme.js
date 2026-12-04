(function () {
    const STORAGE_KEY = "bigode-theme";

    function getPreferredTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

		if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function applyTheme(theme) {
        const normalizedTheme = theme === "dark" ? "dark" : "light";

        document.documentElement.dataset.theme = normalizedTheme;

        const toggleButton = document.getElementById("themeToggle");

        if (toggleButton) {
            const isDark = normalizedTheme === "dark";

            toggleButton.textContent = isDark
                ? "☀ Light mode"
                : "☾ Dark mode";

            toggleButton.setAttribute("aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode");
            toggleButton.setAttribute("aria-pressed", String(isDark));
        }
        return normalizedTheme;
    }

    // Apply the theme before the page is rendered.
    let currentTheme = applyTheme(getPreferredTheme());

    function init() {
        const toggleButton = document.getElementById("themeToggle");

        if (!toggleButton) return;

        toggleButton.addEventListener("click", function () {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            localStorage.setItem(STORAGE_KEY, currentTheme);
            applyTheme(currentTheme);
        });
        applyTheme(currentTheme);
    }

    if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", init);
    else init();
})();
