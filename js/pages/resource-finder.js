// Future Campus Resource Finder search and filtering will go here.
// Campus resource entries. Keep these grouped by the filter category keys below.
const resources = [
  {
    name: "University Advising",
    category: "academic",
    tag: "Academic",
    icon: "📚",
    description:
      "Connect with advising services, degree-planning tools, and student-success resources.",
    url: "https://www.csun.edu/university-advising",
  },
  {
    name: "Learning Resource Center",
    category: "academic",
    tag: "Academic",
    icon: "✎",
    description:
      "Free tutoring, writing support, workshops, and study skills for CSUN students.",
    url: "https://www.csun.edu/learning-resource-center",
  },
  {
    name: "University Library",
    category: "academic",
    tag: "Academic",
    icon: "▤",
    description:
      "Access research support, study spaces, collections, and library services.",
    url: "https://library.csun.edu/",
  },
  {
    name: "University Catalog & Road Maps",
    category: "academic",
    tag: "Academic",
    icon: "▣",
    description:
      "Explore degree requirements and official four-year degree road maps.",
    url: "https://catalog.csun.edu/resources/road-map/",
  },
  {
    name: "Financial Aid & Scholarships",
    category: "basic",
    tag: "Money & basics",
    icon: "$",
    description:
      "Explore grants, loans, work-study, scholarships, and financial aid help.",
    url: "https://www.csun.edu/financialaid",
  },
  {
    name: "Student Finance",
    category: "basic",
    tag: "Money & basics",
    icon: "■",
    description: "Get help with student account payments, fees, and billing.",
    url: "https://www.csun.edu/stufin",
  },
  {
    name: "CSUN with A HEART",
    category: "basic",
    tag: "Money & basics",
    icon: "♥",
    description: "Find basic-needs services and support available to CSUN students.",
    url: "https://www.csun.edu/heart",
  },
  {
    name: "CSUN Food Pantry",
    category: "basic",
    tag: "Money & basics",
    icon: "▦",
    description:
      "Learn about food and personal-care support through the campus pantry.",
    url: "https://www.csun.edu/heart/foodpantry",
  },
  {
    name: "Student Housing",
    category: "basic",
    tag: "Money & basics",
    icon: "⌂",
    description:
      "Explore on-campus housing, residence life, and application information.",
    url: "https://www.csun.edu/housing",
  },
  {
    name: "Klotz Student Health Center",
    category: "wellness",
    tag: "Health & wellness",
    icon: "⚕",
    description:
      "View student health services, appointment information, and care resources.",
    url: "https://www.csun.edu/shc",
  },
  {
    name: "University Counseling Services",
    category: "wellness",
    tag: "Health & wellness",
    icon: "♡",
    description:
      "Explore counseling and mental-health services for currently enrolled students.",
    url: "https://www.csun.edu/counseling",
  },
  {
    name: "Oasis Wellness Center",
    category: "wellness",
    tag: "Health & wellness",
    icon: "✚",
    description:
      "Find wellness programs and services through the University Student Union.",
    url: "https://www.csun.edu/oasis",
  },
  {
    name: "Disability Resources & Educational Services",
    category: "access",
    tag: "Access & community",
    icon: "♿",
    description: "Learn about disability accommodations and support services.",
    url: "https://www.csun.edu/dres",
  },
  {
    name: "National Center on Deafness",
    category: "access",
    tag: "Access & community",
    icon: "🤟",
    description:
      "Find communication access and services for deaf and hard-of-hearing students.",
    url: "https://www.csun.edu/ncod",
  },
  {
    name: "Educational Opportunity Program",
    category: "access",
    tag: "Access & community",
    icon: "★",
    description:
      "Explore EOP programs and student access and retention support.",
    url: "https://www.csun.edu/csun-eop",
  },
  {
    name: "International & Exchange Student Center",
    category: "access",
    tag: "Access & community",
    icon: "◎",
    description:
      "Find advising and services for international and exchange students.",
    url: "https://w2.csun.edu/international",
  },
  {
    name: "Career Center",
    category: "life",
    tag: "Career & campus life",
    icon: "💼",
    description:
      "Get career exploration, resume support, job-search tips, and internship guidance.",
    url: "https://www.csun.edu/career/students",
  },
  {
    name: "Veterans Resource Center",
    category: "life",
    tag: "Career & campus life",
    icon: "★",
    description:
      "Connect with academic, personal, and professional support for student veterans.",
    url: "https://www.csun.edu/vrc/about",
  },
  {
    name: "Campus Events",
    category: "life",
    tag: "Career & campus life",
    icon: "📅",
    description:
      "Browse upcoming events, programs, and activities hosted by the University Student Union.",
    url: "https://news.csun.edu/events/category/usu/month/",
  },
  {
    name: "Associated Students",
    category: "life",
    tag: "Career & campus life",
    icon: "☆",
    description:
      "Find student leadership, programs, services, events, and involvement.",
    url: "https://www.csun.edu/as",
  },
  {
    name: "Student Technology Resources",
    category: "life",
    tag: "Career & campus life",
    icon: "▣",
    description:
      "Browse software, services, and technology support available to students.",
    url: "https://www.csun.edu/it/software-services/students",
  },
  {
    name: "CSUN Police Services",
    category: "safety",
    tag: "Safety & transit",
    icon: "⚑",
    description:
      "Find campus police services, safety information, and emergency support.",
    url: "https://www.csun.edu/police",
  },
  {
    name: "Parking & Transportation",
    category: "safety",
    tag: "Safety & transit",
    icon: "⇄",
    description:
      "View parking permits, parking information, and transportation options.",
    url: "https://www.csun.edu/parking",
  },
];

// Category cards and filter labels.
const categories = [
  {
    key: "academic",
    title: "Academic Support",
    icon: "📚",
    description: "Tutoring, advising, research, and degree planning.",
  },
  {
    key: "basic",
    title: "Money & Basic Needs",
    icon: "💰",
    description: "Financial aid, food, housing, and student account help.",
  },
  {
    key: "wellness",
    title: "Health & Wellness",
    icon: "🏥",
    description: "Medical, counseling, and wellness services.",
  },
  {
    key: "access",
    title: "Access & Community",
    icon: "♿️",
    description: "Accessibility, student success, and community support.",
  },
  {
    key: "life",
    title: "Career & Campus Life",
    icon: "💼",
    description: "Career development, events, involvement, and technology.",
  },
  {
    key: "safety",
    title: "Safety & Transit",
    icon: "🚦",
    description: "Campus police, parking, and transportation.",
  },
];

const grid = document.getElementById("resource-grid");
const search = document.getElementById("search");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");
const filterButtons = Array.from(document.querySelectorAll(".filter"));

function readPageState(key) {
  try {
    return sessionStorage.getItem(key) || "";
  } catch (error) {
    return "";
  }
}

function writePageState(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch (error) {
    // The page still works when browser storage is unavailable.
  }
}

let activeFilter = readPageState("campusResourcesFilter") || "all";

if (!filterButtons.some((button) => button.dataset.filter === activeFilter)) {
  activeFilter = "all";
}

search.value = readPageState("campusResourcesSearch");

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === activeFilter;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function getMatchingResources(categoryKey, query) {
  return resources.filter((resource) => {
    const matchesCategory = resource.category === categoryKey;
    const searchableText = `${resource.name} ${resource.tag} ${resource.description}`;
    const matchesSearch = !query || searchableText.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

function renderResourceGroup(category, items) {
  const resourceLinks = items
    .map(
      (resource) => `
        <li class="resource-item">
          <a href="${resource.url}">
            <span class="resource-copy">
              <strong>${resource.name}</strong>
              <small>${resource.description}</small>
            </span>
            <span class="resource-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </li>
      `,
    )
    .join("");

  return `
    <article class="group-card" id="category-${category.key}">
      <div class="group-heading">
        <span class="group-icon" aria-hidden="true">${category.icon}</span>
        <div class="group-intro">
          <h3>${category.title}</h3>
          <p>${category.description}</p>
        </div>
      </div>
      <ul class="resource-list">${resourceLinks}</ul>
    </article>
  `;
}

function renderResources() {
  const query = search.value.trim().toLowerCase();
  const visibleCategories = categories.filter(
    (category) => activeFilter === "all" || category.key === activeFilter,
  );

  const renderedGroups = visibleCategories
    .map((category) => {
      const matchingItems = getMatchingResources(category.key, query);

      return matchingItems.length
        ? renderResourceGroup(category, matchingItems)
        : "";
    })
    .join("");

  const visibleCount = resources.filter((resource) => {
    const matchesCategory =
      activeFilter === "all" || resource.category === activeFilter;
    const searchableText = `${resource.name} ${resource.tag} ${resource.description}`;
    const matchesSearch = !query || searchableText.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  }).length;

  grid.innerHTML = renderedGroups;
  resultCount.textContent =
    `Showing ${visibleCount} resources across ${grid.children.length} categories`;
  grid.style.display = renderedGroups ? "grid" : "none";
  noResults.style.display = renderedGroups ? "none" : "block";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    writePageState("campusResourcesFilter", activeFilter);
    updateFilterButtons();
    renderResources();
  });
});

search.addEventListener("input", () => {
  writePageState("campusResourcesSearch", search.value);
  renderResources();
});
document.querySelectorAll('.quick-card[href^="#category-"]').forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();

    const targetId = card.getAttribute("href").slice(1);

    activeFilter = "all";
    search.value = "";
    writePageState("campusResourcesFilter", activeFilter);
    writePageState("campusResourcesSearch", "");
    updateFilterButtons();
    renderResources();

    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);

      if (target) {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    });
  });
});
updateFilterButtons();
renderResources();
