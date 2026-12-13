
function initializeCatalogue() {

  const search = document.getElementById("catalogueSearch");
  const results = document.getElementById("catalogueResults");
  const resultCount = document.getElementById("resultCount");

  const classFilter = document.getElementById("classFilter");
  const typeFilter = document.getElementById("typeFilter");
  const degreeFilter = document.getElementById("degreeFilter");

  if (!search || !results) return;

  const entries = Array.isArray(window.DUSK_CATALOGUE)
    ? window.DUSK_CATALOGUE
    : [];


  // HELPERS

  function normalize(value) {
    return String(value ?? "").toLowerCase().trim();
  }

  function toArray(value) {
    if (Array.isArray(value)) return value;
    if (value === null || value === undefined || value === "") return [];
    return [value];
  }

  function getClasses(entry) {
    return [
      ...toArray(entry.class),
      ...toArray(entry.classes)
    ];
  }


  // FILTERING

  function matchesFilters(entry, query) {

    const searchableText = [
      entry.name,
      entry.description,
      entry.category,
      entry.type,
      entry.degree,
      ...getClasses(entry),
      ...toArray(entry.prerequisites),
      ...toArray(entry.keywords),
      ...toArray(entry.tags)
    ].map(normalize).join(" ");

    const matchesSearch =
      !query || searchableText.includes(query);

    const selectedClass = normalize(classFilter?.value);
    const selectedType = normalize(typeFilter?.value);
    const selectedDegree = normalize(degreeFilter?.value);

    const matchesClass =
      !selectedClass ||
      getClasses(entry).some(
        value => normalize(value) === selectedClass
      );

    const matchesType =
      !selectedType ||
      normalize(entry.type) === selectedType;

    const matchesDegree =
      !selectedDegree ||
      normalize(entry.degree) === selectedDegree;

    return (
      matchesSearch &&
      matchesClass &&
      matchesType &&
      matchesDegree
    );
  }


  // CREATE ENTRY

  function createEntryElement(entry) {

    const article = document.createElement("article");
    article.className = "catalogue-entry";

    const title = document.createElement("h3");

    if (entry.url) {
      const link = document.createElement("a");
      link.href = entry.url;
      link.textContent = entry.name || "Unnamed Entry";
      title.appendChild(link);
    } else {
      title.textContent = entry.name || "Unnamed Entry";
    }

    const metadata = document.createElement("small");

    metadata.className = "catalogue-metadata";

    metadata.textContent = [
      ...getClasses(entry),
      entry.type,
      entry.degree,
      entry.category
    ].filter(Boolean).join(" · ");

    article.appendChild(title);
    article.appendChild(metadata);

    if (entry.description) {
      const description = document.createElement("p");
      description.textContent = entry.description;
      article.appendChild(description);
    }

    const prerequisites = toArray(entry.prerequisites);

    if (prerequisites.length > 0) {
      const prerequisiteText = document.createElement("small");

      prerequisiteText.className = "catalogue-prerequisites";
      prerequisiteText.textContent =
        "Prerequisites: " + prerequisites.join(", ");

      article.appendChild(prerequisiteText);
    }

    return article;
  }


  // RENDER CATALOGUE

  function renderCatalogue() {

    const query = normalize(search.value);

    const filteredEntries = entries.filter(entry =>
      matchesFilters(entry, query)
    );

    if (resultCount) {
      const count = filteredEntries.length;

      resultCount.textContent =
        `${count} ${count === 1 ? "entry" : "entries"} found`;
    }

    results.replaceChildren();

    if (filteredEntries.length === 0) {
      const message = document.createElement("p");

      message.className = "catalogue-empty";
      message.textContent = "No entries match your search.";

      results.appendChild(message);
      return;
    }

    const fragment = document.createDocumentFragment();

    filteredEntries.forEach(entry => {
      fragment.appendChild(createEntryElement(entry));
    });

    results.appendChild(fragment);
  }


  // EVENT LISTENERS

  search.addEventListener("input", renderCatalogue);

  [classFilter, typeFilter, degreeFilter].forEach(filter => {
    if (filter) {
      filter.addEventListener("change", renderCatalogue);
    }
  });


  // INITIAL DISPLAY

  renderCatalogue();

}

// DUSK CATALOGUE DATA

window.DUSK_CATALOGUE = [

  {
    id: "duelist",
    name: "Duelist",
    type: "stance",
    category: "Defense",
    class: "Vigilante",
    degree: null,

    description:
      "A defensive stance focused on parrying incoming attacks.",

    prerequisites: [],
    keywords: ["parry", "physical damage", "defense"],

    url: "/compendium/stances#duelist"
  },

  {
    id: "example-perk",
    name: "Example Perk",
    type: "perk",
    category: "Combat",
    class: "Vigilante",
    degree: "Minor",

    description:
      "An example perk that improves a character's defensive capabilities.",

    prerequisites: ["Duelist"],
    keywords: ["defense", "reaction"],

    url: "/compendium/perks#example-perk"
  },

  {
    id: "example-formula",
    name: "Example Formula",
    type: "formula",
    category: "Elemental",
    class: null,
    degree: null,

    description:
      "An example spell formula dealing elemental damage.",

    prerequisites: [],
    keywords: ["spell", "damage", "elemental"],

    url: "/compendium/magic/formulas#example-formula"
  },
  {
    id: "another-perk",
    name: "Another Perk",
    type: "perk",
    category: "Exploration",
    class: "Ranger",
    degree: "Moderate",

    description:
      "A short summary of what this perk does.",

    prerequisites: [],
    keywords: ["travel", "tracking"],

    url: "/compendium/perks#another-perk"
  }
];
