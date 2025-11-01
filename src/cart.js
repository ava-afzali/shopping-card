import { saveData } from "./storage";
import { shoppingBasket } from "./data";
import { createProductCardElement } from "./shopping-card";

// remove from shopping basket
export function remove(item) {
  const updateBasket = shoppingBasket.filter((product) => {
    return item.id != product.id;
  });
  shoppingBasket.splice(0, shoppingBasket.length, ...updateBasket);
}

// create shopping cart
export const cart = document.createElement("div");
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

export function renderCart() {
  cartItems.innerHTML = "";
  // saveData(shoppingBasket);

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
      saveData(shoppingBasket);
      renderCart();
      const oldProduct = document.querySelector(".product");
      const newProduct = createProductCardElement(item, 0);
      oldProduct.replaceWith(newProduct);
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
