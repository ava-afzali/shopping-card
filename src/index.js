import { shoppingList, discountlist } from "./shoppingList";
import mark from "./assets/mark.svg";
import "./styles.css";
let shoppingBasket = [];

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
basketIcon.addEventListener("click", () => {
  cart.classList.toggle("showbar");
});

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

// add to shopping basket
function addToCard(addToCardBtn, productContent, product) {
  shoppingBasket.push({ ...product, quantity: 1 });
  const newproduct = shoppingBasket.find((p) => product.id === p.id);
  updateQuantityBox(addToCardBtn, productContent, newproduct);
  renderCart();
}

// remove from shopping basket
function remove(item) {
  const updateBasket = shoppingBasket.filter((product) => {
    return item.id != product.id;
  });
  shoppingBasket = updateBasket;
  renderCart(shoppingBasket);
}

// update quantity box
function updateQuantityBox(addToCardBtn, productContent, product) {
  const controlCardBox = document.createElement("div");
  controlCardBox.classList = "controlCardBox";
  productContent.appendChild(controlCardBox);

  // create remove button
  const removeBtn = document.createElement("button");
  removeBtn.classList.add("quantityBtn");
  removeBtn.innerHTML = "Remove";
  controlCardBox.appendChild(removeBtn);
  removeBtn.addEventListener("click", () => {
    remove(product);
    controlCardBox.replaceWith(addToCardBtn);
  });

  // container of plus button and qantity and minus button
  const quantityBox = document.createElement("div");
  quantityBox.classList = "quantityBox";
  controlCardBox.appendChild(quantityBox);

  // create minus button
  const minusBtn = document.createElement("button");
  minusBtn.innerHTML = "-";
  minusBtn.classList.add("quantityBtn");
  quantityBox.appendChild(minusBtn);
  minusBtn.addEventListener("click", () => {
    if (product.quantity > 1) {
      product.quantity -= 1;
      productQuantity.innerHTML = `${product.quantity}`;
    } else {
      remove(product);
      controlCardBox.replaceWith(addToCardBtn);
    }
    renderCart();
  });

  // quantity
  const productQuantity = document.createElement("span");
  productQuantity.innerHTML = `${product.quantity}`;
  quantityBox.appendChild(productQuantity);

  // create plusButton
  const plusBtn = document.createElement("button");
  plusBtn.classList.add("quantityBtn");
  plusBtn.innerHTML = "+";
  quantityBox.appendChild(plusBtn);
  plusBtn.addEventListener("click", () => {
    product.quantity += 1;
    productQuantity.innerHTML = `${product.quantity}`;
    renderCart();
  });

  addToCardBtn.replaceWith(controlCardBox);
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
  const addToCardBtn = document.createElement("button");
  addToCardBtn.className = "cardBtn";
  addToCardBtn.innerHTML = "Add to card";
  productContent.appendChild(addToCardBtn);
  addToCardBtn.addEventListener("click", (event) => {
    addToCard(addToCardBtn, productContent, product);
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

// create shopping cart
const cart = document.createElement("div");
cart.classList = "cart";
cart.innerHTML = "<h2 class='cartText'>Shopping cart</h2>";
document.body.appendChild(cart);

// cart content
const cartContent = document.createElement("div");
cartContent.classList = "cartContent";
cart.appendChild(cartContent);

//ul for cart items
const cartItems = document.createElement("ul");
cartItems.classList = "cartItems ";
cartContent.appendChild(cartItems);

// cart summery
const cartSummery = document.createElement("div");
cartSummery.classList = "cartSummery";

function subtotal(list) {
  const total = list.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  return total;
}

function renderCart() {
  cartItems.innerHTML = "";
  saveData(shoppingBasket);

  shoppingBasket.forEach((item) => {
    const itemContent = document.createElement("li");
    itemContent.classList = "itemContent";
    itemContent.innerHTML = `
  <img src="${item.image}" class="cartImg">
  <div class='cartContent'>
  <div class="cartInfo">
  <div>
  <h2>${item.name}</h2>
  <p>${item.type}</p>
  </div>
  
  <h3>${item.price * item.quantity}$</h3>
  
  
  </div>
  <div class='cartControl'>
  <p>Qty ${item.quantity}</p>
  <button class="quantityBtn removeCart" >Remove</button>
  </div>
  </div>
  `;
    cartItems.appendChild(itemContent);

    const removeCart = itemContent.querySelector(".removeCart");

    removeCart.addEventListener("click", () => {
      remove(item);
      renderCart();
      console.log(shoppingList);
      function render(item) {
        let finditem = shoppingList.find((p) => p.id === item.id);

        // finditem.quantity = 0;

        // productQuantity.innerHTML = `${finditem.quantity}`;
      }
    });
  });

  cartSummery.innerHTML = `
<div class=subtotal>
<h2 class="cartText">Subtotal</h2>
<h2 class="cartText" id="subtotal">${subtotal(shoppingBasket)}$</h2>
</div>
<p>Shipping and taxes calculated at checkout.</p>
<button class="cardBtn checkoutBtn">Checkout</button>
`;

  cartContent.appendChild(cartSummery);
}

function saveData(list) {
  // list.innerHTML save mikone toye variable data

  localStorage.setItem("data", JSON.stringify(list));
}

function showTask() {
  const items = localStorage.getItem("data");
  const list = JSON.parse(items);
  shoppingBasket.length = 0;
  shoppingBasket.push(...list);
}

// showTask();
