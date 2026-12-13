/* Left Sidebar Toggle */
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");

if (sidebar && toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isClosed = sidebar.classList.toggle("is-closed");
    toggleBtn.setAttribute("aria-expanded", String(!isClosed));
  });
}

/* Moment Zoom Viewer */
const momentCards = document.querySelectorAll(".moment-card");
const viewer = document.getElementById("moment-viewer");
const viewerClose = document.getElementById("viewer-close");
const viewerImg = document.getElementById("viewer-img");
const viewerTitle = document.getElementById("viewer-title");
const viewerSummary = document.getElementById("viewer-summary");
const viewerStory = document.getElementById("viewer-story");

momentCards.forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");

    if (viewerImg && img) {
      viewerImg.src = img.getAttribute("src") || "";
      viewerImg.alt = img.getAttribute("alt") || "";
    }
    if (viewerTitle) {
      viewerTitle.textContent = card.dataset.title || "";
    }
    if (viewerSummary) {
      viewerSummary.textContent = card.dataset.summary || "";
    }
    if (viewerStory) {
      viewerStory.textContent = card.dataset.story || "";
    }

    if (viewer) {
      viewer.classList.add("is-open");
      viewer.setAttribute("aria-hidden", "false");
    }
  });
});

function closeViewer() {
  if (!viewer) return;
  viewer.classList.remove("is-open");
  viewer.setAttribute("aria-hidden", "true");
}

if (viewerClose) {
  viewerClose.addEventListener("click", closeViewer);
}

if (viewer) {
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) {
      closeViewer();
    }
  });
}

/* Obvious "Hidden" Button */
const obviousSecretBtn = document.getElementById("obvious-secret-btn");

if (obviousSecretBtn) {
  obviousSecretBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const destination = obviousSecretBtn.getAttribute("href") || "secret.html";
    const reactionText =
      obviousSecretBtn.dataset.reaction ||
      "in case you see this? but it's so obvious he put it here";

    obviousSecretBtn.classList.add("is-caught");
    obviousSecretBtn.textContent = reactionText;

    window.setTimeout(() => {
      window.location.href = destination;
    }, 2200);
  });
}