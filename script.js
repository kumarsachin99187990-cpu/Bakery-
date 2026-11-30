// ==============================
// MAISON CRÈME JAVASCRIPT
// ==============================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");

  menuToggle.innerHTML = nav.classList.contains("open")
    ? '<i data-lucide="x"></i>'
    : '<i data-lucide="menu"></i>';

  lucide.createIcons();
});

// CLOSE NAV AFTER CLICK

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    lucide.createIcons();
  });
});


// PRODUCT FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    productCards.forEach(card => {

      const category = card.dataset.category;

      if (
        selectedFilter === "all" ||
        selectedFilter === category
      ) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }

    });

  });

});


// SHOPPING BASKET

let basketCount = 0;
let basketTotal = 0;

const cartToast = document.getElementById("cartToast");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");

let toastTimer;

document.querySelectorAll(".add-btn").forEach(button => {

  button.addEventListener("click", () => {

    const productName = button.dataset.name;
    const productPrice = Number(button.dataset.price);

    basketCount++;
    basketTotal += productPrice;

    cartCount.textContent = basketCount;
    cartMessage.textContent = `${productName} added`;

    cartToast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      cartToast.classList.remove("show");
    }, 2500);

    button.innerHTML = 'Added <i data-lucide="check"></i>';
    lucide.createIcons();

    setTimeout(() => {
      button.innerHTML = 'Add to basket <i data-lucide="plus"></i>';
      lucide.createIcons();
    }, 1200);

  });

});


// INITIALIZE ICONS

lucide.createIcons();


// SMOOTH IMAGE LOADING

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.backgroundColor = "#eee9df";
    img.style.objectFit = "contain";
  });
});
