// import { shoppingList, discountlist } from "./shoppingList";
import mark from "./assets/mark.svg";
import "./styles.css";
const shoppingBasket = [];

// create container
const container = document.createElement("div");
container.classList = "container";
document.body.appendChild(container);

// create header
const header = document.createElement("header");
header.classList = "header";
container.appendChild(header);

// create logo
const logo = document.createElement("img");
logo.className = "logo";
logo.src = mark;
header.appendChild(logo);

// create basket shopping icon
const basketIcon = document.createElement("i");
basketIcon.className = "fa-solid fa-basket-shopping basketIcon";
header.appendChild(basketIcon);
