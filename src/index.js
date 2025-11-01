// import { shoppingList, discountlist } from "./shoppingList";
import { header } from "./header";
import { createMainElement } from "./main";
import { footer } from "./footer";
import "./styles.css";
import { fetchLocalData } from "./storage";
import { renderCart } from "./cart";

fetchLocalData();
renderCart();

// create container
const container = document.createElement("div");
container.classList = "container";
document.body.appendChild(container);

container.appendChild(header);
container.appendChild(createMainElement());
container.appendChild(footer);
