// GLOBAL NAVIGATION
function initializeNavigation() {
    const toggle = document.getElementById("quickNavToggle");
    const panel = document.getElementById("quickNavPanel");

    if (!toggle || !panel) return;

    toggle.addEventListener("click", () => {
        const open =
            toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
    });
}


// CATALOGUE
function initializeCatalogue() {
    const search = document.getElementById("catalogueSearch");
    const results = document.getElementById("catalogueResults");

    if (!search || !results) return;

    search.addEventListener("input", renderCatalogue);
}


// INITIALIZE COMPONENTS
initializeNavigation();










