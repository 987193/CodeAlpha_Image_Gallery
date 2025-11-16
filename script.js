// ✅ Fix Theme Button (works for desktop + mobile)
const themeBtns = document.querySelectorAll(".theme-btn img");

themeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // rotate animation for both buttons
    themeBtns.forEach(b => b.classList.toggle("rotate"));
  });
});

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modelling");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const galleryItems = document.querySelectorAll(".gellery-item");

let visibleImages = [];
let currentIndex = 0;
function updateVisibleImages() {
  visibleImages = Array.from(document.querySelectorAll(".gellery-item img"))
    .filter(img => img.parentElement.style.display !== "none");
}


galleryItems.forEach((item) => {
  const img = item.querySelector("img");
  img.addEventListener("click", () => {
    updateVisibleImages();
    const visibleIndex = visibleImages.indexOf(img);
    if (visibleIndex === -1) return;
    currentIndex = visibleIndex;

    modal.style.display = "flex";
    modalImg.classList.remove("show");
    modalImg.src = img.src;
    modalImg.onload = () => modalImg.classList.add("show");
    document.body.classList.add("modal-open");
  });
});


closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.classList.remove("modal-open");
  modalImg.classList.remove("show");
});


modal.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
    modalImg.classList.remove("show");
  }
});


prevBtn.addEventListener("click", e => {
  e.stopPropagation();
  if (visibleImages.length === 0) return;
  currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
  
  modalImg.classList.remove("show");
  setTimeout(() => {
    modalImg.src = visibleImages[currentIndex].src;
    modalImg.onload = () => modalImg.classList.add("show");
  }, 200);
});


nextBtn.addEventListener("click", e => {
  e.stopPropagation();
  if (visibleImages.length === 0) return;
  currentIndex = (currentIndex + 1) % visibleImages.length;
  
  modalImg.classList.remove("show");
  setTimeout(() => {
    modalImg.src = visibleImages[currentIndex].src;
    modalImg.onload = () => modalImg.classList.add("show");
  }, 200);
});


const filterBtns = document.querySelectorAll(".btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const selectedCategory = btn.dataset.filter.toLowerCase();

    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    galleryItems.forEach(item => {
      const itemCategory = item.dataset.category.toLowerCase();
      item.style.display =
        selectedCategory === "all" || itemCategory === selectedCategory
          ? "block"
          : "none";
    });

    updateVisibleImages();
  });
});


const filterSelect = document.getElementById("categorySelect");
filterSelect.addEventListener("change", () => {
  const selectedCategory = filterSelect.value.toLowerCase();
  galleryItems.forEach(item => {
    const itemCategory = item.dataset.category.toLowerCase();
    item.style.display =
      selectedCategory === "all" || itemCategory === selectedCategory
        ? "block"
        : "none";
  });

  updateVisibleImages();
});
// document.body.classList.add("modal-open");
