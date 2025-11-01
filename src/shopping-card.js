import { shoppingBasket } from "./data";
import { saveData } from "./storage";
import { renderCart } from "./cart";
import { remove } from "./cart";

export function createProductCardElement(product, quantity) {
  // product container
  const productContainer = document.createElement("div");
  productContainer.className = "product";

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

  if (quantity === 0) {
    // product button
    const addToCardBtn = document.createElement("button");
    addToCardBtn.className = "cardBtn";
    addToCardBtn.innerHTML = "Add to cart";
    productContent.appendChild(addToCardBtn);
    addToCardBtn.addEventListener("click", (event) => {
      // TODO:
      addToCard(productContainer, product);
    });
  } else {
    const controlCardBox = document.createElement("div");
    controlCardBox.classList = "controlCardBox";

    // container of plus button and qantity and minus button
    const quantityBox = document.createElement("div");
    quantityBox.classList = "quantityBox";

    // create minus button
    const minusBtn = document.createElement("button");
    minusBtn.innerHTML = "-";
    minusBtn.classList.add("quantityBtn");
    quantityBox.appendChild(minusBtn);
    minusBtn.addEventListener("click", () => {
      const findproductincart = shoppingBasket.find((p) => p.id === product.id);
      if (findproductincart.quantity > 1) {
        quantity = findproductincart.quantity -= 1;

        productQuantity.innerHTML = `${quantity}`;
      } else {
        remove(product);
        const newProductElement = createProductCardElement(product, 0);
        productContainer.replaceWith(newProductElement);

        // controlCardBox.replaceWith(addToCardBtn);
      }
      saveData(shoppingBasket);
      renderCart();
    });

    // quantity
    const productQuantity = document.createElement("span");
    productQuantity.innerHTML = `${quantity}`;
    quantityBox.appendChild(productQuantity);

    // create plusButton
    const plusBtn = document.createElement("button");
    plusBtn.classList.add("quantityBtn");
    plusBtn.innerHTML = "+";
    quantityBox.appendChild(plusBtn);
    plusBtn.addEventListener("click", () => {
      quantity += 1;
      productQuantity.innerHTML = `${quantity}`;
      const findproductincart = shoppingBasket.find((p) => p.id === product.id);

      findproductincart.quantity = quantity;
      saveData(shoppingBasket);
      renderCart();
    });

    // create remove button
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("quantityBtn");
    removeBtn.innerHTML = "Remove";
    controlCardBox.appendChild(removeBtn);
    removeBtn.addEventListener("click", () => {
      remove(product);
      const newProductElement = createProductCardElement(product, 0);
      productContainer.replaceWith(newProductElement);
    });

    controlCardBox.appendChild(quantityBox);
    productContent.appendChild(controlCardBox);
  }

  return productContainer;
}

// add to shopping basket
export function addToCard(productContainer, product) {
  shoppingBasket.push({ ...product, quantity: 1 });

  const newProductElement = createProductCardElement(product, 1);
  productContainer.replaceWith(newProductElement);
  saveData(shoppingBasket);
  renderCart();
}
