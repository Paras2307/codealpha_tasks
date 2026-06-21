document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".gallery-card");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");

  const lightbox = document.getElementById("lightbox");
  const lightboxOverlay = document.getElementById("lightboxOverlay");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCategory = document.getElementById("lightboxCategory");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxAuthor = document.getElementById("lightboxAuthor");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activeCategory = "all";
  let activeSearch = "";
  let currentLightboxIndex = 0;

  function getVisibleCards() {
    return Array.from(document.querySelectorAll(".gallery-card:not(.hidden)"));
  }

  function filterGallery() {
    let visibleCount = 0;

    cards.forEach(card => {
      const category = card.dataset.category;
      const title = card.dataset.title.toLowerCase();
      const description = card.dataset.description.toLowerCase();
      const artist = card.dataset.artist.toLowerCase();

      const matchesCategory = (activeCategory === "all" || category === activeCategory);
      const matchesSearch = title.includes(activeSearch) || 
                            description.includes(activeSearch) || 
                            artist.includes(activeSearch);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    if (visibleCount === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
    }
  }

  function openLightbox(cardElement) {
    const visibleCards = getVisibleCards();
    currentLightboxIndex = visibleCards.indexOf(cardElement);
    
    updateLightboxContent();
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const visibleCards = getVisibleCards();
    if (visibleCards.length === 0) return;

    if (currentLightboxIndex < 0) currentLightboxIndex = visibleCards.length - 1;
    if (currentLightboxIndex >= visibleCards.length) currentLightboxIndex = 0;

    const card = visibleCards[currentLightboxIndex];
    
    lightboxImg.src = card.dataset.src;
    lightboxImg.alt = card.dataset.title;
    lightboxCategory.textContent = card.dataset.category;
    lightboxTitle.textContent = card.dataset.title;
    lightboxDesc.textContent = card.dataset.description;
    lightboxAuthor.textContent = card.dataset.artist;
  }

  function nextImage() {
    currentLightboxIndex++;
    updateLightboxContent();
  }

  function prevImage() {
    currentLightboxIndex--;
    updateLightboxContent();
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      activeCategory = button.dataset.filter;
      filterGallery();
    });
  });

  searchInput.addEventListener("input", (e) => {
    activeSearch = e.target.value.toLowerCase().trim();
    filterGallery();
  });

  cards.forEach(card => {
    card.addEventListener("click", () => openLightbox(card));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxOverlay.addEventListener("click", closeLightbox);

  lightboxNext.addEventListener("click", nextImage);
  lightboxPrev.addEventListener("click", prevImage);

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight") {
      nextImage();
    } else if (e.key === "ArrowLeft") {
      prevImage();
    }
  });
});
