/* LIVE DATE & TIME DISPLAY
   Updates the #datetime bar above the footer every second */
function updateDateTime() {
  const datetimeEl = document.getElementById("datetime");
  if (!datetimeEl) return;
  datetimeEl.textContent = new Date().toLocaleString();
}

updateDateTime();
setInterval(updateDateTime, 1000);


/* DARK MODE / LIGHT MODE TOGGLE
   Saves the user's preference in localStorage so it persists across pages */
const themeToggle = document.getElementById("themeToggle");

// Apply saved theme immediately on page load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

function updateToggleText() {
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "Light Mode"
    : "Dark Mode";
}

if (themeToggle) {
  updateToggleText();

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const currentTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("theme", currentTheme);
    updateToggleText();
  });
}


/* INTERACTIVE PROJECT CARDS (EQUAL HEIGHTS + TECHNOLOGIES TOGGLE) */
const cards = document.querySelectorAll(".project-card");


function equalizeProjectCardHeights() {
  if (cards.length === 0) return;

  // On mobile (single column), let each card size naturally
  if (window.innerWidth <= 800) {
    cards.forEach(function (card) {
      card.style.minHeight = "";
    });
    return;
  }

  let maxHeight = 0;
  cards.forEach(function (card) {
    const wasActive = card.classList.contains("active");
    card.classList.remove("active");
    card.style.minHeight = "";

    if (card.offsetHeight > maxHeight) {
      maxHeight = card.offsetHeight;
    }

    if (wasActive) {
      card.classList.add("active");
    }
  });

  cards.forEach(function (card) {
    card.style.minHeight = maxHeight + "px";
  });
}

if (cards.length > 0) {
  window.addEventListener("load", equalizeProjectCardHeights);
  window.addEventListener("resize", equalizeProjectCardHeights);
  equalizeProjectCardHeights();
}

// Hovering over a card expands its Technologies section; clicking pins/unpins it
cards.forEach(function (card) {
  card.addEventListener("mouseenter", function () {
    card.classList.add("active");
  });

  card.addEventListener("mouseleave", function () {
    if (!card.classList.contains("pinned")) {
      card.classList.remove("active");
    }
  });

  card.addEventListener("click", function (event) {
    if (event.target.closest("a")) return;
    const isPinned = card.classList.toggle("pinned");
    card.classList.toggle("active", isPinned);
  });
});


/* PROJECT GALLERY — TABBED 3-PHOTO AUTO-ROTATING COVERFLOW
   Each project tab loads 3 photos: 1 centered in front, 2 stacked behind */
const projectGalleries = {
  cafe: {
    portrait: true,
    items: [
      { src: "images/cafe-search.png", caption: "Personal Cafe — Craving Search & Nearby Matches" },
      { src: "images/cafe-saved.png", caption: "Personal Cafe — Saved Cafes" },
      { src: "images/cafe-profile.png", caption: "Personal Cafe — Profile & Dietary Preferences" }
    ]
  },
  blocker: {
    portrait: true,
    items: [
      { src: "images/blocker-controls.png", caption: "AI Blocker — Blocking AI Requests & Custom Domains" },
      { src: "images/blocker-extension.png", caption: "AI Blocker — Safari Extension" },
      { src: "images/blocker-app.png", caption: "AI Blocker — iOS App & Pro Sync" }
    ]
  },
  lostandfound: {
    portrait: true,
    items: [
      { src: "images/lostandfound-chat.png", caption: "Lost & Found — Messaging & Safe Campus Handoff" },
      { src: "images/lostandfound-report.png", caption: "Lost & Found — Report an Item" },
      { src: "images/lostandfound-verify.png", caption: "Lost & Found — Old Westbury Campus Verification" }
    ]
  }
};

const coverflowStage = document.getElementById("coverflowStage");
const galleryCaption = document.getElementById("galleryCaption");
const galleryTabs = document.querySelectorAll(".gallery-tab");

if (coverflowStage) {
  const slides = Array.from(coverflowStage.querySelectorAll(".coverflow-slide"));
  let activeProject = "cafe";
  let centerIndex = 0;
  let rotationTimer = null;

  // uses CSS classes (.is-center, .is-left, .is-right) based on which slide is centered
  function applyPositions() {
    const items = projectGalleries[activeProject].items;
    const leftIndex = (centerIndex + 2) % 3; 
    const rightIndex = (centerIndex + 1) % 3; 

    slides.forEach(function (slide, i) {
      slide.classList.remove("is-left", "is-center", "is-right");
      if (i === centerIndex) {
        slide.classList.add("is-center");
      } else if (i === leftIndex) {
        slide.classList.add("is-left");
      } else if (i === rightIndex) {
        slide.classList.add("is-right");
      }
    });

    if (galleryCaption && items[centerIndex]) {
      galleryCaption.textContent = items[centerIndex].caption;
    }
  }


  function loadProject(projectKey) {
    activeProject = projectKey;
    const gallery = projectGalleries[projectKey];
    coverflowStage.classList.toggle("is-portrait", !!gallery.portrait);

    slides.forEach(function (slide, i) {
      const img = slide.querySelector("img");
      img.src = gallery.items[i].src;
      img.alt = gallery.items[i].caption;
    });

    centerIndex = 0;
    applyPositions();
  }

  // Auto-rotates the 3 photos every 3.5 seconds
  function startAutoRotate() {
    clearInterval(rotationTimer);
    rotationTimer = setInterval(function () {
      centerIndex = (centerIndex + 1) % 3;
      applyPositions();
    }, 3500);
  }

  // Clicking either side photo brings it to the front and resets the timer
  slides.forEach(function (slide, i) {
    slide.addEventListener("click", function () {
      if (i !== centerIndex) {
        centerIndex = i;
        applyPositions();
        startAutoRotate();
      }
    });
  });

  // Clicking a project tab switches the gallery to that project's 3 photos
  galleryTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      galleryTabs.forEach(function (t) {
        t.classList.remove("active");
      });
      tab.classList.add("active");
      loadProject(tab.dataset.project);
      startAutoRotate();
    });
  });

  loadProject(activeProject);
  startAutoRotate();
}


/* CONTACT FORM CLIENT-SIDE VALIDATION
   Validates Name (min 3 chars), Email (valid format), Subject (required),
   and Message (min 20 chars) before opening a pre-filled email. */
const contactForm = document.getElementById("contactForm");

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    // Reset previous error messages before re-checking
    showError("nameError", "");
    showError("emailError", "");
    showError("subjectError", "");
    showError("messageError", "");

    if (name === "") {
      showError("nameError", "Name is required");
      isValid = false;
    } else if (name.length < 3) {
      showError("nameError", "Name must be at least 3 characters");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      showError("emailError", "Email is required");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      showError("emailError", "Please enter a valid email address");
      isValid = false;
    }

    if (subject === "") {
      showError("subjectError", "Subject is required");
      isValid = false;
    }

    if (message === "") {
      showError("messageError", "Message is required");
      isValid = false;
    } else if (message.length < 20) {
      showError("messageError", "Message must be at least 20 characters");
      isValid = false;
    }

    // GitHub Pages has no server to submit to, so never submit the form itself
    event.preventDefault();
    if (!isValid) return;

    // Open the visitor's email app with the message already filled in
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.location.href = "mailto:laurasedra9@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    document.getElementById("formStatus").textContent =
      "Your email app should open with this message ready to send. If it doesn't, email me at laurasedra9@gmail.com.";
  });
}


/* BACK TO TOP BUTTON
   Appears once the user scrolls down 50px and smoothly scrolls back to top */
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", function () {
    backToTopBtn.style.display = window.scrollY > 50 ? "block" : "none";
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* MOBILE HAMBURGER MENU
   Toggles the collapsible nav dropdown on narrow screens (<= 600px) */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}
