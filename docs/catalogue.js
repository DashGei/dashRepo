
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // ELEMENT REFERENCES
    // ==========================================

    const searchInput = document.getElementById("catalogueSearch");
    const typeFilter = document.getElementById("typeFilter");
    const classFilter = document.getElementById("classFilter");
    const degreeFilter = document.getElementById("degreeFilter");
    const sortFilter = document.getElementById("sortFilter");

    const requirementFilters = document.getElementById("requirementFilters");
    const clearButton = document.getElementById("clearFilters");

    const entriesContainer = document.getElementById("catalogueEntries");
    const resultCount = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");

    // Stop if the catalogue is not present on this page.
    if (
        !searchInput ||
        !entriesContainer ||
        !resultCount
    ) {
        return;
    }


    // ==========================================
    // READ HTML ENTRIES
    // ==========================================

    const entries = Array.from(
        entriesContainer.querySelectorAll(".catalogue-entry")
    );


    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    function normalize(value) {
        return String(value ?? "")
            .toLowerCase()
            .trim();
    }

    function splitValues(value) {
        return String(value ?? "")
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);
    }

    function getEntryName(entry) {
        const heading = entry.querySelector("h2, h3");

        return heading
            ? heading.textContent.trim()
            : "";
    }

    function getEntryClasses(entry) {
        return splitValues(entry.dataset.classes)
            .map(normalize);
    }

    function getEntryRequirements(entry) {
        return Array.from(
            entry.querySelectorAll("[data-requirement-key]")
        ).map(tag => normalize(tag.dataset.requirementKey));
    }


    // ==========================================
    // POPULATE SELECT FILTERS
    // ==========================================

    function populateSelect(select, values, defaultLabel) {

        if (!select) return;

        const options = new Map();

        values.forEach(value => {

            const label = String(value).trim();
            const key = normalize(label);

            if (key && !options.has(key)) {
                options.set(key, label);
            }

        });

        select.replaceChildren();

        const defaultOption = document.createElement("option");

        defaultOption.value = "";
        defaultOption.textContent = defaultLabel;

        select.appendChild(defaultOption);

        Array.from(options.entries())
            .sort((a, b) =>
                a[1].localeCompare(b[1], undefined, {
                    sensitivity: "base"
                })
            )
            .forEach(([value, label]) => {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = label;

                select.appendChild(option);

            });

    }

    // Build class options from HTML entries.
    populateSelect(
        classFilter,
        entries.flatMap(entry =>
            splitValues(entry.dataset.classes)
        ),
        "All Classes"
    );

    // Build degree options from HTML entries.
    populateSelect(
        degreeFilter,
        entries
            .map(entry => entry.dataset.degree)
            .filter(Boolean)
            .map(value =>
                value.charAt(0).toUpperCase() + value.slice(1)
            ),
        "All Degrees"
    );


    // ==========================================
    // BUILD REQUIREMENT FILTERS
    // ==========================================

    if (requirementFilters) {

        const requirements = new Map();

        entries.forEach(entry => {

            const tags = entry.querySelectorAll(
                "[data-requirement-key]"
            );

            tags.forEach(tag => {

                const key = tag.dataset.requirementKey.trim();
                const label = tag.textContent.trim();

                if (key && !requirements.has(key)) {
                    requirements.set(key, label);
                }

            });

        });

        Array.from(requirements.entries())
            .sort((a, b) =>
                a[1].localeCompare(b[1], undefined, {
                    sensitivity: "base"
                })
            )
            .forEach(([key, label]) => {

                const wrapper = document.createElement("label");

                const checkbox = document.createElement("input");

                checkbox.type = "checkbox";
                checkbox.value = key;

                const text = document.createElement("span");
                text.textContent = label;

                wrapper.appendChild(checkbox);
                wrapper.appendChild(text);

                requirementFilters.appendChild(wrapper);

            });

    }


    // ==========================================
    // FILTER ENTRIES
    // ==========================================

    function matchesSearch(entry, query) {

        if (!query) return true;

        const searchableText = normalize([

            entry.textContent,
            entry.dataset.keywords,
            entry.dataset.classes,
            entry.dataset.type,
            entry.dataset.degree

        ].join(" "));

        return searchableText.includes(query);

    }

    function matchesRequirements(entry, selectedRequirements) {

        // No selected requirements means no restriction.
        if (selectedRequirements.size === 0) {
            return true;
        }

        const entryRequirements = new Set(
            getEntryRequirements(entry)
        );

        // OR matching: any selected requirement can match.
        return Array.from(selectedRequirements)
            .some(requirement =>
                entryRequirements.has(normalize(requirement))
            );

    }

    function matchesEntry(entry) {

        const query = normalize(searchInput.value);

        const selectedType = normalize(typeFilter?.value);
        const selectedClass = normalize(classFilter?.value);
        const selectedDegree = normalize(degreeFilter?.value);

        const selectedRequirements = new Set(
            requirementFilters
                ? Array.from(
                    requirementFilters.querySelectorAll(
                        'input[type="checkbox"]:checked'
                    )
                ).map(checkbox => checkbox.value)
                : []
        );

        // Search text.
        if (!matchesSearch(entry, query)) {
            return false;
        }

        // Entry type.
        if (
            selectedType &&
            normalize(entry.dataset.type) !== selectedType
        ) {
            return false;
        }

        // Class.
        if (
            selectedClass &&
            !getEntryClasses(entry).includes(selectedClass)
        ) {
            return false;
        }

        // Degree.
        if (
            selectedDegree &&
            normalize(entry.dataset.degree) !== selectedDegree
        ) {
            return false;
        }

        // Requirements.
        if (
            !matchesRequirements(entry, selectedRequirements)
        ) {
            return false;
        }

        return true;

    }


    // ==========================================
    // SORT AND DISPLAY RESULTS
    // ==========================================

    function renderCatalogue() {

        const sortOrder = sortFilter?.value || "az";

        const sortedEntries = [...entries].sort((a, b) => {

            const comparison = getEntryName(a).localeCompare(
                getEntryName(b),
                undefined,
                { sensitivity: "base" }
            );

            return sortOrder === "za"
                ? -comparison
                : comparison;

        });

        let visibleCount = 0;

        sortedEntries.forEach(entry => {

            const visible = matchesEntry(entry);

            entry.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

            // Keep DOM order consistent with sorting.
            entriesContainer.appendChild(entry);

        });

        resultCount.textContent =
            `Showing ${visibleCount} of ${entries.length} entries`;

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

    }


    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    searchInput.addEventListener("input", renderCatalogue);

    typeFilter?.addEventListener("change", renderCatalogue);
    classFilter?.addEventListener("change", renderCatalogue);
    degreeFilter?.addEventListener("change", renderCatalogue);
    sortFilter?.addEventListener("change", renderCatalogue);

    requirementFilters?.addEventListener(
        "change",
        renderCatalogue
    );

    clearButton?.addEventListener("click", () => {

        searchInput.value = "";

        if (typeFilter) typeFilter.value = "";
        if (classFilter) classFilter.value = "";
        if (degreeFilter) degreeFilter.value = "";
        if (sortFilter) sortFilter.value = "az";

        requirementFilters
            ?.querySelectorAll('input[type="checkbox"]')
            .forEach(checkbox => {
                checkbox.checked = false;
            });

        renderCatalogue();

    });


    // ==========================================
    // INITIALIZE
    // ==========================================

    renderCatalogue();

});