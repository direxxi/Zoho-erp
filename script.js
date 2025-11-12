const svgIcons = {
  crm: '<svg viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>',
  sign: '<svg viewBox="0 0 24 24" fill="white"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
  bigin:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  forms:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
  voice:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>',
  salesiq:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/></svg>',
  bookings:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>',
  campaigns:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  social:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  backstage:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>',
  books:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>',
  expense:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>',
  inventory:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1 0-2 .9-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1.1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4h16v3z"/></svg>',
  invoice:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>',
  checkout:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  workdrive:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>',
  cliq: '<svg viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>',
  sheet:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
  analytics:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
  creator:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>',
  flow: '<svg viewBox="0 0 24 24" fill="white"><path d="M9 17l3-2.94c-.39-.04-.68-.06-1-.06-2.67 0-8 1.34-8 4v2h9l-3-3zm2-5c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m4.47 8.5L12 17l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41z"/></svg>',
  projects:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>',
  sprints:
    '<svg viewBox="0 0 24 24" fill="white"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>',
};

const zohoApps = {
  sales: [
    {
      name: "Zoho CRM",
      iconKey: "crm",
      color: "bg-red-500",
      description:
        "Manage customer relationships and sales pipeline effectively",
    },
    {
      name: "Zoho Sign",
      iconKey: "sign",
      color: "bg-blue-500",
      description: "Digital signature solution for secure document signing",
    },
    {
      name: "Zoho Bigin",
      iconKey: "bigin",
      color: "bg-green-500",
      description: "Simple CRM for small businesses and startups",
    },
    {
      name: "Zoho Forms",
      iconKey: "forms",
      color: "bg-yellow-500",
      description: "Create online forms and collect data seamlessly",
    },
    {
      name: "Zoho Voice",
      iconKey: "voice",
      color: "bg-purple-500",
      description: "Cloud-based business phone system",
    },
    {
      name: "Zoho SalesIQ",
      iconKey: "salesiq",
      color: "bg-pink-500",
      description: "Live chat and visitor tracking for websites",
    },
    {
      name: "Zoho Bookings",
      iconKey: "bookings",
      color: "bg-indigo-500",
      description: "Online appointment scheduling made easy",
    },
  ],
  marketing: [
    {
      name: "Zoho Campaigns",
      iconKey: "campaigns",
      color: "bg-orange-500",
      description: "Email marketing automation and campaign management",
    },
    {
      name: "Zoho Sign",
      iconKey: "sign",
      color: "bg-blue-500",
      description: "Digital signature solution for marketing documents",
    },
    {
      name: "Zoho Social",
      iconKey: "social",
      color: "bg-cyan-500",
      description: "Social media management and scheduling",
    },
    {
      name: "Zoho Backstage",
      iconKey: "backstage",
      color: "bg-red-500",
      description: "Event management and registration platform",
    },
  ],
  finance: [
    {
      name: "Zoho Books",
      iconKey: "books",
      color: "bg-green-600",
      description: "Complete accounting software for your business",
    },
    {
      name: "Zoho Expense",
      iconKey: "expense",
      color: "bg-blue-600",
      description: "Expense tracking and reimbursement management",
    },
    {
      name: "Zoho Inventory",
      iconKey: "inventory",
      color: "bg-purple-600",
      description: "Inventory and order management system",
    },
    {
      name: "Zoho Invoice",
      iconKey: "invoice",
      color: "bg-yellow-600",
      description: "Create and send professional invoices",
    },
    {
      name: "Zoho Checkout",
      iconKey: "checkout",
      color: "bg-pink-600",
      description: "Accept online payments easily",
    },
  ],
  email: [
    {
      name: "Zoho Mail",
      iconKey: "mail",
      color: "bg-blue-500",
      description: "Business email hosting with advanced features",
    },
    {
      name: "Zoho WorkDrive",
      iconKey: "workdrive",
      color: "bg-orange-500",
      description: "Cloud storage and file management",
    },
    {
      name: "Zoho Cliq",
      iconKey: "cliq",
      color: "bg-purple-500",
      description: "Team chat and collaboration platform",
    },
    {
      name: "Zoho Sheet",
      iconKey: "sheet",
      color: "bg-green-500",
      description: "Collaborative spreadsheet application",
    },
  ],
  analytics: [
    {
      name: "Zoho Analytics",
      iconKey: "analytics",
      color: "bg-indigo-600",
      description: "Business intelligence and analytics platform",
    },
  ],
  developer: [
    {
      name: "Zoho Creator",
      iconKey: "creator",
      color: "bg-red-600",
      description: "Low-code application development platform",
    },
    {
      name: "Zoho Flow",
      iconKey: "flow",
      color: "bg-blue-600",
      description: "Integration platform to connect your apps",
    },
  ],
  people: [
    {
      name: "Zoho Projects",
      iconKey: "projects",
      color: "bg-cyan-600",
      description: "Project management and collaboration tool",
    },
    {
      name: "Zoho Sprints",
      iconKey: "sprints",
      color: "bg-orange-600",
      description: "Agile project management for teams",
    },
  ],
};

// Recommendation Logic
const recommendations = {
  retail: {
    base: ["Zoho CRM", "Zoho Inventory", "Zoho Books", "Zoho Invoice"],
    sales: ["Zoho CRM", "Zoho Inventory", "Zoho Books", "Zoho SalesIQ"],
    finance: ["Zoho Books", "Zoho Inventory", "Zoho Invoice", "Zoho Expense"],
    marketing: ["Zoho CRM", "Zoho Campaigns", "Zoho Social", "Zoho SalesIQ"],
    projects: ["Zoho Projects", "Zoho Inventory", "Zoho CRM"],
  },
  education: {
    base: ["Zoho CRM", "Zoho Bookings", "Zoho Mail", "Zoho Forms"],
    sales: ["Zoho CRM", "Zoho Campaigns", "Zoho Forms", "Zoho Bookings"],
    finance: ["Zoho Books", "Zoho Invoice", "Zoho Expense"],
    marketing: [
      "Zoho Campaigns",
      "Zoho Social",
      "Zoho Backstage",
      "Zoho Forms",
    ],
    projects: ["Zoho Projects", "Zoho Mail", "Zoho Cliq"],
  },
  healthcare: {
    base: ["Zoho CRM", "Zoho Bookings", "Zoho Sign", "Zoho Books"],
    sales: ["Zoho CRM", "Zoho Bookings", "Zoho Forms"],
    finance: ["Zoho Books", "Zoho Expense", "Zoho Invoice"],
    hr: ["Zoho Bookings", "Zoho Sign", "Zoho Mail"],
    projects: ["Zoho Projects", "Zoho Cliq", "Zoho WorkDrive"],
  },
  it: {
    base: ["Zoho CRM", "Zoho Projects", "Zoho Sprints", "Zoho Books"],
    sales: ["Zoho CRM", "Zoho SalesIQ", "Zoho Sign", "Zoho Campaigns"],
    finance: ["Zoho Books", "Zoho Invoice", "Zoho Expense"],
    projects: ["Zoho Projects", "Zoho Sprints", "Zoho Cliq", "Zoho WorkDrive"],
    analytics: ["Zoho Analytics", "Zoho Creator", "Zoho Flow"],
  },
  realestate: {
    base: ["Zoho CRM", "Zoho Sign", "Zoho Books", "Zoho Forms"],
    sales: ["Zoho CRM", "Zoho Sign", "Zoho SalesIQ", "Zoho Campaigns"],
    finance: ["Zoho Books", "Zoho Invoice", "Zoho Expense"],
    marketing: ["Zoho Campaigns", "Zoho Social", "Zoho Forms"],
    projects: ["Zoho Projects", "Zoho WorkDrive"],
  },
  consulting: {
    base: ["Zoho CRM", "Zoho Projects", "Zoho Books", "Zoho Invoice"],
    sales: ["Zoho CRM", "Zoho SalesIQ", "Zoho Sign", "Zoho Bookings"],
    finance: ["Zoho Books", "Zoho Invoice", "Zoho Expense"],
    projects: ["Zoho Projects", "Zoho Sprints", "Zoho Cliq", "Zoho WorkDrive"],
    analytics: ["Zoho Analytics", "Zoho Creator"],
  },
  manufacturing: {
    base: ["Zoho Inventory", "Zoho Books", "Zoho CRM", "Zoho Projects"],
    sales: ["Zoho CRM", "Zoho Inventory", "Zoho SalesIQ"],
    finance: ["Zoho Books", "Zoho Inventory", "Zoho Expense", "Zoho Invoice"],
    projects: ["Zoho Projects", "Zoho Sprints", "Zoho WorkDrive"],
    analytics: ["Zoho Analytics", "Zoho Inventory"],
  },
  financial: {
    base: ["Zoho Books", "Zoho CRM", "Zoho Expense", "Zoho Invoice"],
    sales: ["Zoho CRM", "Zoho SalesIQ", "Zoho Sign", "Zoho Campaigns"],
    finance: ["Zoho Books", "Zoho Expense", "Zoho Invoice", "Zoho Checkout"],
    analytics: ["Zoho Analytics", "Zoho Books", "Zoho Creator"],
    projects: ["Zoho Projects", "Zoho Cliq", "Zoho WorkDrive"],
  },
};

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  showCategory("sales");
});

// Smooth scroll function
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Show category function
function showCategory(category) {
  const container = document.getElementById("apps-container");
  const apps = zohoApps[category];

  // Update active tab
  document.querySelectorAll(".tab-button").forEach((btn) => {
    btn.classList.remove("active");
    btn.classList.add("bg-gray-100");
  });
  event.target.classList.add("active");
  event.target.classList.remove("bg-gray-100");

  container.innerHTML = "";

  apps.forEach((app, index) => {
    const appCard = document.createElement("div");
    appCard.className =
      "card-hover bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100";
    appCard.innerHTML = `
            <div class="flex items-start gap-4 mb-4">
                <div class="app-icon ${app.color}">${
      svgIcons[app.iconKey]
    }</div>
                <div class="flex-1">
                    <h3 class="text-lg font-bold text-gray-900 mb-1">${
                      app.name
                    }</h3>
                </div>
            </div>
            <p class="text-gray-600 text-sm mb-6">${app.description}</p>
            <div class="flex gap-2">
                <button class="flex-1 px-4 py-2 bg-gray-100 text-gray-900 rounded-full hover:bg-gray-200 transition-all duration-300 font-medium text-sm">
                    Learn More
                </button>
                <button class="flex-1 px-4 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all duration-300 font-medium text-sm">
                    Book Demo
                </button>
            </div>
        `;

    // Add fade-in animation with delay
    setTimeout(() => {
      appCard.classList.add("fade-in");
    }, index * 50);

    container.appendChild(appCard);
  });
}

// Generate recommendations
function generateRecommendations() {
  const businessType = document.getElementById("business-type").value;
  const companySize = document.getElementById("company-size").value;
  const primaryGoal = document.getElementById("primary-goal").value;

  // Validation
  if (!businessType || !companySize || !primaryGoal) {
    alert("Please fill in all fields to get your recommendations.");
    return;
  }

  // Get recommendations
  let recommendedApps = [];

  if (
    recommendations[businessType] &&
    recommendations[businessType][primaryGoal]
  ) {
    recommendedApps = recommendations[businessType][primaryGoal];
  } else if (recommendations[businessType]) {
    recommendedApps = recommendations[businessType].base;
  } else {
    // Default recommendations
    recommendedApps = ["Zoho CRM", "Zoho Books", "Zoho Projects", "Zoho Mail"];
  }

  // Add size-specific recommendations
  if (companySize === "small") {
    recommendedApps = [
      ...new Set([...recommendedApps, "Zoho Bigin", "Zoho Invoice"]),
    ];
  } else if (companySize === "enterprise") {
    recommendedApps = [
      ...new Set([
        ...recommendedApps,
        "Zoho Analytics",
        "Zoho Creator",
        "Zoho Flow",
      ]),
    ];
  }

  // Limit to top 6 recommendations
  recommendedApps = recommendedApps.slice(0, 6);

  // Display results
  displayRecommendations(recommendedApps);
}

// Display recommendations
function displayRecommendations(apps) {
  const resultsContainer = document.getElementById("recommended-apps");
  const formContainer = document.getElementById("quiz-form");
  const resultsSection = document.getElementById("quiz-results");

  // Hide form, show results
  formContainer.classList.add("hidden");
  resultsSection.classList.remove("hidden");

  // Clear previous results
  resultsContainer.innerHTML = "";

  // Find app details and display
  apps.forEach((appName, index) => {
    // Find the app in our data structure
    let appDetails = null;
    let appColor = "bg-gray-500";
    let appIcon = svgIcons.crm; // default icon

    for (const category in zohoApps) {
      const found = zohoApps[category].find((app) => app.name === appName);
      if (found) {
        appDetails = found;
        appColor = found.color;
        appIcon = svgIcons[found.iconKey] || svgIcons.crm;
        break;
      }
    }

    if (!appDetails) {
      // Create basic details if not found
      appDetails = {
        name: appName,
        description: "Essential tool for your business operations",
      };
    }

    const appCard = document.createElement("div");
    appCard.className =
      "flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors";
    appCard.innerHTML = `
            <div class="app-icon ${appColor}">${appIcon}</div>
            <div class="flex-1">
                <h4 class="font-bold text-gray-900">${appDetails.name}</h4>
                <p class="text-sm text-gray-600">${appDetails.description}</p>
            </div>
            <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
        `;

    // Add fade-in animation with delay
    setTimeout(() => {
      appCard.classList.add("fade-in");
    }, index * 100);

    resultsContainer.appendChild(appCard);
  });

  // Scroll to results
  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 300);
}

// Reset quiz
function resetQuiz() {
  const formContainer = document.getElementById("quiz-form");
  const resultsSection = document.getElementById("quiz-results");

  // Clear form
  document.getElementById("business-type").value = "";
  document.getElementById("company-size").value = "";
  document.getElementById("primary-goal").value = "";

  // Show form, hide results
  formContainer.classList.remove("hidden");
  resultsSection.classList.add("hidden");

  // Scroll to form
  setTimeout(() => {
    document
      .getElementById("quiz-section")
      .scrollIntoView({ behavior: "smooth", block: "center" });
  }, 100);
}

// Add smooth scrolling to all internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
