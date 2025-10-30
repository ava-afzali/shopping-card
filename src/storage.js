import { shoppingBasket } from "./shoppingList";

export function saveData(list) {
  // list.innerHTML save mikone toye variable data
  if (list) localStorage.setItem("data", JSON.stringify(list));
}

export function fetchLocalData() {
  const items = localStorage.getItem("data");
  const list = items ? JSON.parse(items) : [];
  shoppingBasket.length = 0;

  shoppingBasket.push(...list);
}
