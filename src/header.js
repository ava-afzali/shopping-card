import mark from "./assets/mark.svg";
import { cart } from "./cart";

// create header
export const header = document.createElement("header");
header.classList = "header";

// create logo
const logo = document.createElement("img");
logo.className = "logo";
logo.src = mark;
header.appendChild(logo);

// create basket shopping icon
export const basketIcon = document.createElement("i");
basketIcon.className = "fa-solid fa-basket-shopping basketIcon";
header.appendChild(basketIcon);
basketIcon.addEventListener("click", () => {
  // TODO:
  cart.classList.toggle("showbar");
});
