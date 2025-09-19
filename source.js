const toggleButton = document.querySelector("#toggle-button");
const mobileMenu = document.querySelector(".mobile-nav");
const overlay = document.querySelector(".bg-overlay");
const closeButton = document.querySelector(".close-mobile-menu");
const dropDownBtn = document.querySelectorAll(".dropdown-button");
const dropDownMenu = document.querySelectorAll(".DD-container");
const upDownArrow = document.querySelectorAll(".UpDown-arrow");
const ddBtnText = document.querySelectorAll(".DD-btn-text");

toggleButton.addEventListener("click", openCloseMobileNav);
closeButton.addEventListener("click", openCloseMobileNav);
overlay.addEventListener("click", () => {
  if (mobileMenu.classList.contains("open")) {
    openCloseMobileNav();
  }
});

function openCloseMobileNav() {
  mobileMenu.classList.toggle("open");
  overlay.classList.toggle("open");
  const isOpen = mobileMenu.classList.contains("open");
  toggleButton.setAttribute("aria-expanded", String(isOpen));

  // close drop-down when mobile bar closed.
  for (let i = 0; i < dropDownMenu.length; i++) {
    if (dropDownMenu[i].classList.contains("open")) {
      dropDownMenu[i].classList.remove("open");
      upDownArrow[i].classList.remove("open");
      ddBtnText[i].classList.add("Gray-500");
      dropDownBtn[i].setAttribute("aria-expanded", "false");
    }
  }
}

// DropDown buttons(Desktop + Mobile) ----------->
for (let i = 0; i < dropDownBtn.length; i++) {
  dropDownBtn[i].addEventListener("click", () => {
    dropDownMenu[i].classList.toggle("open");
    const expanded = dropDownMenu[i].classList.contains("open");
    upDownArrow[i].classList.toggle("open");
    ddBtnText[i].classList.toggle("Gray-500");
    dropDownBtn[i].setAttribute("aria-expanded", String(expanded));
  });
}

// Close mobile menu when escape key pressed----->
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
    openCloseMobileNav();
  }
});

// // close mobiel menu after 830vw. if open
function closeMobileMenu() {
  if (mobileMenu.classList.contains("open")) {
    openCloseMobileNav();
  }
}
// Define breakpoint
const bp = window.matchMedia("(min-width: 51.875em)");
bp.addEventListener("change", closeMobileMenu);
