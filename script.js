const openMenuBtn = document.querySelector(".open-menu");
const closeMenuBtn = document.querySelector(".close-menu");
const navElement = document.querySelector("nav");
const overlayElement = document.querySelector(".overlay");
const dropdownButtons = document.querySelectorAll(".nav-link");

function setMobileMenuState(isOpen) {
  if (!navElement || !overlayElement) return;
  navElement.classList.toggle("open", isOpen);
  overlayElement.classList.toggle("active", isOpen);
  overlayElement.setAttribute("aria-hidden", String(!isOpen));
  if (openMenuBtn) {
    openMenuBtn.setAttribute("aria-expanded", String(isOpen));
  }
}

if (openMenuBtn) {
  openMenuBtn.addEventListener("click", () => {
    setMobileMenuState(true);
  });
}

if (closeMenuBtn) {
  closeMenuBtn.addEventListener("click", () => {
    setMobileMenuState(false);
  });
}

if (overlayElement) {
  overlayElement.addEventListener("click", () => {
    setMobileMenuState(false);
  });
}


dropdownButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const parentItem = button.closest(".nav-item");
    const dropdownList = parentItem ? parentItem.querySelector(".dropdown-list") : null;
    if (!dropdownList) return;

    const willShow = !dropdownList.classList.contains("show");

    document.querySelectorAll(".dropdown-list.show").forEach((openList) => {
      if (openList !== dropdownList) {
        openList.classList.remove("show");
        const otherBtn = openList.parentElement?.querySelector(".nav-link");
        if (otherBtn) {
          otherBtn.classList.remove("link-open");
          otherBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    dropdownList.classList.toggle("show", willShow);
    button.classList.toggle("link-open", willShow);
    button.setAttribute("aria-expanded", String(willShow));
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".dropdown-list.show").forEach((openList) => {
    openList.classList.remove("show");
    const btn = openList.parentElement?.querySelector(".nav-link");
    if (btn) {
      btn.classList.remove("link-open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
});