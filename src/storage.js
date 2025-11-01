import { shoppingBasket } from "./data";

export function saveData(list) {
  if (list) localStorage.setItem("data", JSON.stringify(list));
}

export function fetchLocalData() {
  const items = localStorage.getItem("data");
  const list = items ? JSON.parse(items) : [];
  shoppingBasket.length = 0;

  shoppingBasket.push(...list);
}
