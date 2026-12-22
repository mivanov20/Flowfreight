const lightLogo = new URL("../assets/uploads/light logo.png", import.meta.url).href;
const darkLogo = new URL("../assets/uploads/dark logo.png", import.meta.url).href;

const workflowMessages = {
  onboarding: "Start with a client intake checklist, define responsibilities, and lock down communication channels in week one.",
  dispatch: "Set daily check-in slots, assign escalation rules, and use one shared status board for dispatch, billing, and support.",
  reporting: "Close each week with KPI snapshots, exceptions log updates, and owner review so decisions stay data-driven."
};

const milestoneMessages = {
  "30": "Core process map documented and owner approvals captured.",
  "60": "Team handoffs standardized and weekly performance tracking running.",
  "90": "Workflow audits complete and improvement plan launched for next quarter."
};

const answersInventory = [
  {
    id: "start-ab-trucking",
    topic: "start-business",
    question: "What do I need to start and run a trucking company in Alberta?",
    answer: "Set up both the business and the carrier operation. Confirm your business structure, insurance, operating registrations, safety setup, and recordkeeping from day one.",
    conditions: ["province", "operating status"],
    related: ["sole-vs-corp", "nccr-deadline"],
    updatedAt: "2026-08-30",
    featured: true
  },
  {
    id: "sole-vs-corp",
    topic: "start-business",
    question: "Do I need to incorporate as an owner-operator?",
    answer: "Not always. You can operate as a sole proprietor or corporation. The right choice depends on liability, tax planning, and how you plan to scale.",
    conditions: ["operating status", "filing period"],
    related: ["t1-or-t2", "start-ab-trucking"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "usdot-mc-needed",
    topic: "registrations",
    question: "Do Canadian carriers need both USDOT and MC authority for U.S. loads?",
    answer: "For many for-hire cross-border operations, yes. A USDOT number identifies the carrier, while MC authority defines whether the operation is authorized for regulated freight.",
    conditions: ["jurisdiction", "type of operation"],
    related: ["authority-pending", "ucr-what"],
    updatedAt: "2026-08-30",
    featured: true
  },
  {
    id: "authority-pending",
    topic: "registrations",
    question: "Can I haul freight while FMCSA authority is still pending?",
    answer: "Usually no for regulated for-hire freight. A pending application or assigned MC number is not the same as active authority.",
    conditions: ["jurisdiction", "type of operation", "current government requirements"],
    related: ["usdot-mc-needed"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "ucr-what",
    topic: "registrations",
    question: "What is UCR and does a Canadian carrier need it?",
    answer: "UCR is an annual U.S. registration for carriers in interstate or international commerce. If your operation is subject to UCR, renew each year.",
    conditions: ["jurisdiction", "type of operation"],
    related: ["usdot-mc-needed"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "nccr-deadline",
    topic: "compliance",
    question: "When is an Alberta New Carrier Compliance Review due?",
    answer: "For carriers in Alberta's Pre-Entry Program, the NCCR is typically required within 9 to 12 months after SFC issuance and before the first anniversary.",
    conditions: ["province", "operating status", "current government requirements"],
    related: ["nccr-missed", "start-ab-trucking"],
    updatedAt: "2026-08-30",
    featured: true
  },
  {
    id: "nccr-missed",
    topic: "compliance",
    question: "What happens if I miss the NCCR deadline?",
    answer: "Your Safety Fitness Certificate can be suspended, and NSC-regulated vehicles cannot legally operate until requirements are completed.",
    conditions: ["province", "operating status"],
    related: ["nccr-deadline"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "facility-audit-records",
    topic: "audits",
    question: "What records are usually reviewed in a facility audit?",
    answer: "Audits commonly review safety and maintenance programs, driver files, HOS records, inspections, vehicle maintenance, insurance, and carrier profile records.",
    conditions: ["province", "type of operation", "filing period"],
    related: ["audit-corrections"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "audit-corrections",
    topic: "audits",
    question: "Do audit deficiencies need to be corrected?",
    answer: "Yes. Carriers are expected to correct identified deficiencies and maintain compliant records and controls going forward.",
    conditions: ["province", "current government requirements"],
    related: ["facility-audit-records"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "bookkeeping-behind",
    topic: "bookkeeping",
    question: "My bookkeeping is behind. Where do we start?",
    answer: "Start with what you have. We identify the last completed period, reconcile accounts, flag missing records, and move forward in sequence.",
    conditions: ["filing period"],
    related: ["missing-receipts", "bookkeeping-records"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "missing-receipts",
    topic: "bookkeeping",
    question: "Can bookkeeping start if receipts are missing?",
    answer: "Yes, in many cases. Statements show that spending occurred, but CRA expense claims still need support, so missing documents should be replaced where possible.",
    conditions: ["jurisdiction", "filing period"],
    related: ["bookkeeping-behind"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "bookkeeping-records",
    topic: "bookkeeping",
    question: "Which records should trucking companies keep for bookkeeping?",
    answer: "Keep settlement statements, invoices, fuel and repair receipts, statements, loan or lease records, and other documents behind each business transaction.",
    conditions: ["type of operation", "filing period"],
    related: ["ifta-records", "bookkeeping-behind"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "t1-or-t2",
    topic: "income-tax",
    question: "What income tax return does an owner-operator file?",
    answer: "It depends on business structure: sole proprietors typically report on a T1 with T2125, while corporations file a T2 and owners still file personal T1 returns.",
    conditions: ["operating status", "filing period"],
    related: ["sole-vs-corp", "corp-no-income"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "corp-no-income",
    topic: "income-tax",
    question: "Does a corporation file a tax return even with no revenue?",
    answer: "Generally yes. A resident corporation usually still files its annual T2 return even if inactive or at a loss.",
    conditions: ["operating status", "filing period", "jurisdiction"],
    related: ["t1-or-t2", "at1-alberta"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "at1-alberta",
    topic: "income-tax",
    question: "Does an Alberta corporation also file an AT1 return?",
    answer: "Often yes if it has a permanent establishment in Alberta, with limited exemptions in specific cases.",
    conditions: ["province", "operating status", "current government requirements"],
    related: ["corp-no-income"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "ifta-needed",
    topic: "ifta",
    question: "Who needs IFTA registration?",
    answer: "IFTA generally applies when a qualifying commercial vehicle operates in Alberta and at least one other IFTA jurisdiction.",
    conditions: ["vehicle weight", "jurisdiction", "type of operation"],
    related: ["ifta-no-travel", "ifta-trip-permit"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "ifta-no-travel",
    topic: "ifta",
    question: "Do I still file IFTA if my truck did not travel this quarter?",
    answer: "Yes, if your IFTA account is active. A quarterly return is still required even with no distance.",
    conditions: ["filing period", "jurisdiction", "operating status"],
    related: ["ifta-needed"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "ifta-records",
    topic: "ifta",
    question: "What records do I need for IFTA reporting?",
    answer: "Keep distance records and fuel invoices that show where miles were driven and where fuel was purchased.",
    conditions: ["filing period", "jurisdiction"],
    related: ["bookkeeping-records"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "ifta-trip-permit",
    topic: "ifta",
    question: "Can occasional out-of-province travel use trip permits instead of IFTA?",
    answer: "Sometimes yes. For infrequent travel, fuel tax trip permits may be an alternative to maintaining a full IFTA account.",
    conditions: ["jurisdiction", "type of operation", "vehicle weight"],
    related: ["ifta-needed"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "cross-border-first-load",
    topic: "us-operations",
    question: "What should be ready before my first U.S. load?",
    answer: "Confirm active U.S. registrations and authority, plus customs setup for both directions: SCAC and ACE for U.S.-bound loads, CBSA carrier code and ACI/eManifest for Canada-bound loads.",
    conditions: ["jurisdiction", "type of operation", "current government requirements"],
    related: ["usdot-mc-needed", "scac-vs-cbsa"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "scac-vs-cbsa",
    topic: "us-operations",
    question: "What is the difference between SCAC and a CBSA carrier code?",
    answer: "SCAC identifies the carrier in U.S. systems. A CBSA carrier code identifies the carrier in Canadian customs systems.",
    conditions: ["jurisdiction"],
    related: ["cross-border-first-load", "paps-pars"],
    updatedAt: "2026-08-30",
    featured: false
  },
  {
    id: "paps-pars",
    topic: "us-operations",
    question: "What is the difference between PAPS and PARS?",
    answer: "PAPS is generally used for Canada-to-U.S. commercial entries and starts with SCAC. PARS is used for U.S.-to-Canada entries and starts with the CBSA carrier code.",
    conditions: ["jurisdiction", "type of operation"],
    related: ["scac-vs-cbsa"],
    updatedAt: "2026-08-30",
    featured: false
  }
];

function initWorkflowPlanner() {
  const output = document.getElementById("workflow-output");
  const buttons = document.querySelectorAll("[data-workflow-phase]");

  if (!output || buttons.length === 0) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const phase = button.getAttribute("data-workflow-phase");
      const message = workflowMessages[phase] || "";

      buttons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");
      output.textContent = message;
    });
  });
}

function initMilestones() {
  const output = document.getElementById("milestone-output");
  const buttons = document.querySelectorAll("[data-milestone]");

  if (!output || buttons.length === 0) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.getAttribute("data-milestone");
      output.textContent = milestoneMessages[key] || "";

      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });
}

function initComplianceTracker() {
  const progress = document.getElementById("compliance-progress");
  const checks = document.querySelectorAll("#compliance-list input[type='checkbox']");

  if (!progress || checks.length === 0) {
    return;
  }

  const storageKey = "flowfreight-compliance-checks";
  const saved = localStorage.getItem(storageKey);
  const state = saved ? JSON.parse(saved) : {};

  checks.forEach((check) => {
    const id = check.getAttribute("data-checklist-item");
    check.checked = Boolean(state[id]);

    check.addEventListener("change", () => {
      state[id] = check.checked;
      localStorage.setItem(storageKey, JSON.stringify(state));
      updateProgress();
    });
  });

  function updateProgress() {
    const done = Array.from(checks).filter((check) => check.checked).length;
    progress.textContent = `${done} of ${checks.length} complete`;
  }

  updateProgress();
}

function initEstimator() {
  const form = document.getElementById("bookkeeping-estimator");
  const output = document.getElementById("estimator-output");

  if (!form || !output) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const txCount = Number(document.getElementById("tx-count")?.value || 0);
    const accountCount = Number(document.getElementById("account-count")?.value || 0);
    const payroll = document.getElementById("payroll-active")?.value;

    let hours = txCount / 75 + accountCount * 0.8;
    if (payroll === "yes") {
      hours += 2.5;
    }

    const rounded = Math.max(1, hours).toFixed(1);
    output.textContent = `Estimated monthly effort: ${rounded} hours.`;
  });
}

function initThemeToggle() {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const logoImages = document.querySelectorAll("img[data-logo-light][data-logo-dark]");
  const storageKey = "flowfreight-theme";

  if (!toggle) {
    return;
  }

  const savedTheme = localStorage.getItem(storageKey);
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  function updateLogoSources(theme) {
    logoImages.forEach((image) => {
      const lightSrc = image.getAttribute("data-logo-light");
      const darkSrc = image.getAttribute("data-logo-dark");
      const bundled = theme === "dark" ? darkLogo : lightLogo;
      const nextSrc = bundled || (theme === "dark" ? darkSrc : lightSrc);

      if (!nextSrc) {
        return;
      }

      image.onerror = () => {
        if (image.src.endsWith(encodeURI(lightSrc || ""))) {
          return;
        }
        if (lightSrc) {
          image.src = lightSrc;
        }
      };

      image.src = nextSrc;
    });
  }

  function applyTheme(theme) {
    const nextTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem(storageKey, nextTheme);

    toggle.setAttribute("aria-checked", String(nextTheme === "dark"));

    updateLogoSources(nextTheme);
  }

  toggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  applyTheme(initialTheme);
}

function isInRevealView(element) {
  const rect = element.getBoundingClientRect();
  const bottomLimit = window.innerHeight * 0.92;
  return rect.top < bottomLimit && rect.bottom > 0;
}

function initScrollReveal() {
  revealOnScroll(document.querySelectorAll(
    "main.page-content > section:not(#top):not(.hero):not(.photo-hero), .site-footer"
  ));
}

/** Fades blocks in as they scroll into view and out again as they leave it. */
function revealOnScroll(blocks) {
  if (blocks.length === 0) {
    return;
  }

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canObserve = "IntersectionObserver" in window && !reduceMotion;

  blocks.forEach((block) => {
    block.classList.add("reveal-on-scroll");
    if (!canObserve || isInRevealView(block)) {
      block.classList.add("is-visible");
    }
  });

  if (!canObserve) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  blocks.forEach((block) => observer.observe(block));
}

function initMenuToggle() {
  const menuToggle = document.querySelector(".menu-toggle");
  const themePopup = document.querySelector(".theme-popup");

  if (!menuToggle || !themePopup) {
    return;
  }

  function setMenuState(isOpen) {
    themePopup.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = themePopup.classList.contains("is-open");
    setMenuState(!isOpen);
  });

  themePopup.querySelectorAll("button, a").forEach((item) => {
    item.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }
    if (!themePopup.contains(target) && !menuToggle.contains(target)) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}

function initAnswersPage() {
  const page = document.querySelector(".answers-page");
  if (!page) {
    return;
  }

  const searchInput = document.getElementById("answers-search");
  const topicButtons = document.querySelectorAll(".answer-topic-btn");
  const featuredContainer = document.getElementById("answers-featured");
  const recentContainer = document.getElementById("answers-recent");
  const resultsContainer = document.getElementById("answers-results");
  const summary = document.getElementById("answers-results-summary");
  const seeAllButton = document.getElementById("answers-see-all");

  if (!searchInput || !featuredContainer || !recentContainer || !resultsContainer || !summary || !seeAllButton) {
    return;
  }

  const byId = Object.fromEntries(answersInventory.map((item) => [item.id, item]));
  const selectedTopic = new URLSearchParams(window.location.search).get("topic");
  let activeTopic = selectedTopic === "us-operations" ? "us-operations" : "all";
  let showAll = false;

  function renderCard(item) {
    const relatedLinks = item.related
      .map((id) => byId[id])
      .filter(Boolean)
      .map((relatedItem) => `<button type="button" class="answer-related-link" data-related-id="${relatedItem.id}">${relatedItem.question}</button>`)
      .join("");

    const conditionLine = item.conditions.length > 0
      ? `<p class="answer-conditions"><strong>Check first:</strong> ${item.conditions.join(", ")}.</p>`
      : "";

    return `
      <article class="card answer-card" data-answer-id="${item.id}">
        <p class="answer-topic">${item.topic.replace("-", " ").replace("us operations", "u.s. operations")}</p>
        <h3>${item.question}</h3>
        <p>${item.answer}</p>
        ${conditionLine}
        ${relatedLinks ? `<p class="answer-related"><strong>Related answers:</strong> ${relatedLinks}</p>` : ""}
      </article>
    `;
  }

  function filteredInventory() {
    const query = searchInput.value.trim().toLowerCase();
    return answersInventory.filter((item) => {
      const topicMatch = activeTopic === "all" ? item.topic !== "us-operations" : item.topic === activeTopic;
      if (!topicMatch) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = `${item.question} ${item.answer} ${item.topic} ${item.conditions.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderFeatured() {
    const items = answersInventory
      .filter((item) => item.featured && (activeTopic === "all" ? item.topic !== "us-operations" : item.topic === activeTopic))
      .slice(0, 3);
    featuredContainer.innerHTML = items.map(renderCard).join("");
  }

  function renderRecent() {
    const items = [...answersInventory]
      .filter((item) => activeTopic === "all" ? item.topic !== "us-operations" : item.topic === activeTopic)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.question.localeCompare(b.question))
      .slice(0, 4);
    recentContainer.innerHTML = items.map(renderCard).join("");
  }

  function renderResults() {
    const filtered = filteredInventory();
    const visible = showAll ? filtered : filtered.slice(0, 6);

    if (visible.length === 0) {
      resultsContainer.innerHTML = "<p>No answers matched. Try changing topic or search terms.</p>";
      summary.textContent = "No matching answers.";
      seeAllButton.hidden = true;
      return;
    }

    resultsContainer.innerHTML = visible.map(renderCard).join("");
    summary.textContent = `Showing ${visible.length} of ${filtered.length} answers.`;

    if (filtered.length <= 6) {
      seeAllButton.hidden = true;
      return;
    }

    seeAllButton.hidden = false;
    seeAllButton.textContent = showAll ? "Show Fewer Answers" : "Show More Answers";
  }

  function updateTopicState(nextTopic) {
    activeTopic = nextTopic;
    showAll = false;
    topicButtons.forEach((button) => {
      const isActive = button.getAttribute("data-topic") === nextTopic;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
    renderFeatured();
    renderRecent();
    renderResults();
  }

  searchInput.addEventListener("input", () => {
    showAll = false;
    renderResults();
  });

  topicButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const topic = button.getAttribute("data-topic") || "all";
      updateTopicState(topic);
    });
  });

  seeAllButton.addEventListener("click", () => {
    showAll = !showAll;
    renderResults();
  });

  page.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.classList.contains("answer-related-link")) {
      return;
    }
    const relatedId = target.getAttribute("data-related-id");
    const relatedItem = relatedId ? byId[relatedId] : null;
    if (!relatedItem) {
      return;
    }
    const topicButton = Array.from(topicButtons).find((button) => button.getAttribute("data-topic") === relatedItem.topic);
    if (topicButton) {
      updateTopicState(relatedItem.topic);
    }
    searchInput.value = relatedItem.question;
    showAll = true;
    renderResults();
    resultsContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderFeatured();
  renderRecent();
  renderResults();
}

const pageByTopic = {
  "start-business": { url: "start-business.html", name: "Start a Business" },
  registrations: { url: "us-operations.html", name: "U.S. Operations" },
  "us-operations": { url: "us-operations.html", name: "U.S. Operations" },
  compliance: { url: "compliance.html", name: "Compliance Services" },
  audits: { url: "compliance.html", name: "Compliance Services" },
  bookkeeping: { url: "bookkeeping-tax.html", name: "Bookkeeping & Tax" },
  "income-tax": { url: "bookkeeping-tax.html", name: "Bookkeeping & Tax" },
  ifta: { url: "bookkeeping-tax.html", name: "Bookkeeping & Tax" },
  pricing: { url: "pricing.html", name: "Pricing" }
};

const pricingAnswer = {
  id: "pricing",
  topic: "pricing",
  question: "How much do your services cost?",
  answer: "Starting prices for each service are listed on this page.",
  keywords: "price prices pricing cost costs fee fees rate rates quote charge"
};

const searchStopWords = new Set("a an and are can do does for how i if in is it my much need of on or the to we what when who with you your".split(" "));

// The "Browse By Topics" questions, loaded when the search box is set up.
let topicAnswers = [];

/** Returns up to five answers that match the words in the query, best match first. */
function findAnswers(query) {
  const words = (text) => text.toLowerCase().replace(/u\.s\./g, "us").split(/[^a-z0-9]+/).filter(Boolean);
  const terms = words(query).filter((term) => term.length > 1 && !searchStopWords.has(term))
    .map((term) => term.length > 3 ? term.replace(/s$/, "") : term);
  const hits = (list, term) => list.some((word) => term.length > 2 ? word.startsWith(term) : word === term);

  return [...topicAnswers, pricingAnswer]
    .map((item) => {
      const title = words(`${item.question} ${item.topic} ${item.keywords || ""}`);
      const blocks = item.blocks || [];
      const headings = words(blocks.filter(([kind]) => kind === "h").map(([, text]) => text).join(" "));
      const body = words(item.answer || blocks.map(([, text]) => text).join(" "));
      const score = terms.reduce((total, term) => total + (hits(title, term) ? 3 : hits(headings, term) ? 2 : hits(body, term) ? 1 : 0), 0);
      return { item, score };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((match) => match.item);
}

const answerUrl = (item) => item.blocks ? `answer.html?q=${item.id}` : `${pageByTopic[item.topic].url}?answer=${item.id}`;

/** Lists matching answers under the search box; Enter opens the best match. */
function initAnswerSearch() {
  const input = document.getElementById("answers-search");
  const list = document.getElementById("answers-suggestions");

  if (!input || !list) {
    return;
  }

  const linkClass = "block rounded-2xl border border-[rgba(246,243,238,0.18)] bg-[rgba(7,9,14,0.88)] px-4 py-3 text-[#f6f3ee] hover:border-gold focus-visible:border-gold";

  function addLink(href, title, note) {
    const link = document.createElement("a");
    link.href = href;
    link.className = linkClass;
    const heading = document.createElement("strong");
    heading.className = "block leading-[1.35]";
    heading.textContent = title;
    const detail = document.createElement("span");
    detail.className = "block text-[0.85rem] text-[#ffb068]";
    detail.textContent = note;
    link.append(heading, detail);
    list.append(link);
  }

  import("./answers-data.js").then(({ answers }) => {
    topicAnswers = answers;
    // Refresh the list if the visitor typed before the questions arrived.
    input.dispatchEvent(new Event("input"));
  });

  input.addEventListener("input", () => {
    list.replaceChildren();
    if (!input.value.trim()) {
      return;
    }
    const matches = findAnswers(input.value);
    matches.forEach((item) => addLink(answerUrl(item), item.question, item.blocks ? "Read the answer →" : `Go to ${pageByTopic[item.topic].name} →`));
    if (matches.length === 0) {
      addLink("contact.html", "No answer matched that search.", "Ask us on the Contact page →");
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || !input.value.trim()) {
      return;
    }
    const [best] = findAnswers(input.value);
    window.location.href = best ? answerUrl(best) : "contact.html";
  });
}

/** Shows the searched question and its answer at the top of the page the visitor was sent to. */
function initAnswerBanner() {
  const id = new URLSearchParams(window.location.search).get("answer");
  const item = [pricingAnswer, ...answersInventory].find((entry) => entry.id === id);
  const main = document.querySelector("main");

  if (!item || !main) {
    return;
  }

  const banner = document.createElement("section");
  banner.className = "w-full border-b border-line bg-surface px-gutter py-6 text-left";
  banner.setAttribute("aria-label", "Answer to your search");
  const heading = document.createElement("h2");
  heading.className = "text-[1.3rem] leading-[1.3] font-extrabold";
  heading.textContent = item.question;
  const text = document.createElement("p");
  text.className = "mt-2 max-w-[62rem] leading-[1.6] text-muted";
  text.textContent = item.answer;
  banner.append(heading, text);
  main.prepend(banner);
}

/** Gives every information box on the Bookkeeping & Tax page the height of the tallest one. */
function initEqualCards() {
  const cards = document.querySelectorAll("#bookkeeping-services .service-card, #income-tax-services .service-card");

  if (cards.length === 0) {
    return;
  }

  function equalize() {
    cards.forEach((card) => { card.style.minHeight = ""; });
    const tallest = Math.max(...Array.from(cards, (card) => card.offsetHeight));
    cards.forEach((card) => { card.style.minHeight = `${tallest}px`; });
  }

  equalize();
  window.addEventListener("resize", equalize);
  document.fonts?.ready.then(equalize);
}

/** Opens a list of questions under a "Browse By Topics" button. */
async function initTopicDropdowns() {
  const section = document.getElementById("browse-by-topic");
  if (!section) {
    return;
  }

  const { answers } = await import("./answers-data.js");
  const buttons = Array.from(section.querySelectorAll("button[data-topic]"));
  const tabs = buttons[0].parentElement;
  const menu = document.createElement("ul");
  menu.id = "topic-questions";
  menu.hidden = true;
  menu.className = "absolute top-full z-20 mt-2 max-h-[60vh] w-[min(34rem,100%)] overflow-y-auto rounded-[18px] border border-line bg-surface p-2 shadow-card [&>li+li]:mt-2";
  tabs.classList.add("relative");
  section.classList.add("relative", "z-10");
  tabs.append(menu);
  let openButton = null;

  function close() {
    menu.hidden = true;
    openButton?.setAttribute("aria-expanded", "false");
    openButton = null;
  }

  function open(button) {
    close();
    menu.replaceChildren(...answers.filter((item) => item.topic === button.dataset.topic).map((item) => {
      const link = document.createElement("a");
      link.href = `answer.html?q=${item.id}`;
      link.className = "block rounded-xl border border-line px-3 py-2 leading-[1.4] hover:border-gold hover:bg-[rgba(255,122,26,0.12)] hover:text-accent focus-visible:text-accent";
      link.textContent = item.question;
      const row = document.createElement("li");
      row.append(link);
      return row;
    }));
    menu.hidden = false;
    menu.style.left = `${Math.max(0, Math.min(button.offsetLeft, tabs.clientWidth - menu.offsetWidth))}px`;
    menu.style.top = `${button.offsetTop + button.offsetHeight}px`;
    button.setAttribute("aria-expanded", "true");
    openButton = button;
  }

  buttons.forEach((button) => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", menu.id);
    // A mouse opens the list by hovering; touch and keyboard open and close it by clicking.
    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && openButton !== button) {
        open(button);
      }
    });
    button.addEventListener("click", (event) => {
      if (openButton !== button) {
        open(button);
      } else if (event.pointerType !== "mouse") {
        close();
      }
    });
  });
  // The short delay lets the pointer cross the gap between a button and its list.
  let closeTimer;
  tabs.addEventListener("pointerenter", () => clearTimeout(closeTimer));
  tabs.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") {
      closeTimer = setTimeout(close, 250);
    }
  });
  document.addEventListener("click", (event) => {
    if (!tabs.contains(event.target)) {
      close();
    }
  });
  // The list is positioned from the button, so a new width would leave it out of place.
  // Phones change height while scrolling, which must not close it.
  let width = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth !== width) {
      width = window.innerWidth;
      close();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      openButton?.focus();
      close();
    }
  });
}

/** Photos for answer pages, named by question id. */
const answerPhotos = import.meta.glob("../assets/answers/*.webp", { eager: true, query: "?url", import: "default" });

/** Puts the question's photo and title together in one card above the answer. */
function showAnswerPhoto(item) {
  const src = answerPhotos[`../assets/answers/${item.id}.webp`];
  if (!src) {
    return;
  }

  const topic = document.getElementById("answer-topic");
  const card = document.createElement("div");
  card.className = "card-box mb-8";
  const photo = document.createElement("img");
  photo.className = "block aspect-[3/2] w-full object-cover";
  photo.src = src;
  photo.width = 1200;
  photo.height = 800;
  // The photo only illustrates the question printed under it.
  photo.alt = "";
  const title = document.createElement("div");
  title.className = "px-[1.35rem] pt-5 [&>h1]:mt-3";
  topic.before(card);
  title.append(topic, document.getElementById("answer-question"));
  card.append(photo, title);
}

/** Fills answer.html with the question named in the address, e.g. ?q=ifta-1. */
async function initAnswerDetail() {
  const body = document.getElementById("answer-body");
  if (!body) {
    return;
  }

  const { answers, topicNames } = await import("./answers-data.js");
  const id = new URLSearchParams(window.location.search).get("q");
  const item = answers.find((entry) => entry.id === id);
  if (!item) {
    return;
  }

  document.title = `FlowFreight | ${item.question}`;
  document.getElementById("answer-topic").textContent = topicNames[item.topic];
  document.getElementById("answer-question").textContent = item.question;
  showAnswerPhoto(item);
  body.replaceChildren();
  let list = null;
  item.blocks.forEach(([kind, text]) => {
    const element = document.createElement({ h: "h2", p: "p", li: "li" }[kind]);
    element.textContent = text;
    if (kind === "li") {
      if (!list) {
        list = document.createElement("ul");
        list.className = "mt-3 list-disc pl-6 leading-[1.6]";
        body.append(list);
      }
      list.append(element);
      return;
    }
    list = null;
    element.className = kind === "h" ? "mt-8 mb-2 text-[1.25rem] leading-[1.3] font-extrabold tracking-[-0.02em]" : "mt-3 leading-[1.6]";
    body.append(element);
  });

  // The page is built after initScrollReveal has run, so its blocks are added here.
  const page = document.getElementById("answer-page");
  revealOnScroll([...page.children].flatMap((child) => (child === body ? [...body.children] : [child])));
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMenuToggle();
  initScrollReveal();
  initAnswersPage();
  initWorkflowPlanner();
  initMilestones();
  initComplianceTracker();
  initEstimator();
  initAnswerSearch();
  initAnswerBanner();
  initEqualCards();
  initTopicDropdowns();
  initAnswerDetail();
});
