import { createProductCardElement } from "./shopping-card";

import { shoppingList } from "./shoppingList";

import { remove, renderCart } from "./cart";
import { shoppingBasket } from "./shoppingList";
import { saveData } from "./storage";

export function createMainElement() {
  const main = document.createElement("main");
  main.classList = "main";

  // section one
  const sectionOne = document.createElement("section");
  sectionOne.classList = "section";
  main.appendChild(sectionOne);

  // title
  const title = document.createElement("h1");
  title.classList = "title";
  title.innerHTML = "Products";
  sectionOne.appendChild(title);

  // section content
  const sectionContent = document.createElement("div");
  sectionContent.classList = "sectionContent";
  sectionOne.appendChild(sectionContent);

  // create main page
  shoppingList.forEach((product, index) => {
    const productInBasket = shoppingBasket.find(
      (item) => item.id === product.id
    );
    const quantity = productInBasket ? productInBasket.quantity : 0;
    const productCardElement = createProductCardElement(product, quantity);
    sectionContent.appendChild(productCardElement);
  });

  return main;
}

// update quantity box
function updateQuantityBox(addToCardBtn, productContent, product) {}
