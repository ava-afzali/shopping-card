import { shoppingList, discountlist } from "./shoppingList";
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

// main
const main = document.createElement("main");
main.classList = "main";
container.appendChild(main);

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

// add to shopping basket function
function addCard(product) {
  const existingItem = shoppingBasket.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    shoppingBasket.push({ ...product, quantity: 1 });
  }
}

// create main page
shoppingList.forEach((product, index) => {
  // product container
  const productContainer = document.createElement("div");
  productContainer.className = "product";
  sectionContent.appendChild(productContainer);

  // image container of product
  const imgContainer = document.createElement("div");
  imgContainer.className = "imgcontainer";
  productContainer.appendChild(imgContainer);

  // image of product
  const Productimage = document.createElement("img");
  Productimage.className = "Productimage";
  Productimage.src = product.image;
  imgContainer.appendChild(Productimage);

  // content of product
  const productContent = document.createElement("div");
  productContent.className = "productContent";
  productContainer.appendChild(productContent);

  // product name
  const productName = document.createElement("h2");
  productName.innerHTML = `${product.name}`;
  productContent.appendChild(productName);
  // product price
  const productPrice = document.createElement("h3");
  productPrice.innerHTML = `${product.price}$`;
  productContent.appendChild(productPrice);

  // product button
  const addCardBtn = document.createElement("button");
  addCardBtn.className = "addCardBtn";
  addCardBtn.innerHTML = "Add to card";
  productContent.appendChild(addCardBtn);
  addCardBtn.addEventListener("click", () => {
    addCard(product);
  });
});

// footer
const footer = document.createElement("footer");
footer.classList = "footer";
container.appendChild(footer);

const copyrigtText = document.createElement("span");
copyrigtText.classList = "copyrightText";
copyrigtText.innerHTML = "@ 2025 Shopify ";
footer.appendChild(copyrigtText);

// social media
const socialMedias = document.createElement("div");
socialMedias.classList = "socialMedias";
footer.appendChild(socialMedias);

const twitter = document.createElement("i");
twitter.classList = "fa-brands fa-twitter ";
socialMedias.appendChild(twitter);

const facebook = document.createElement("i");
facebook.classList = "fa-brands fa-facebook";
socialMedias.appendChild(facebook);

const youtube = document.createElement("i");
youtube.classList = "fa-brands fa-youtube";
socialMedias.appendChild(youtube);

const telegram = document.createElement("i");
telegram.classList = "fa-brands fa-telegram";
socialMedias.appendChild(telegram);
