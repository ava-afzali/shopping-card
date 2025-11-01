import AppleWatch from "./assets/AppleWatch.png";
import IpadPro from "./assets/IpadPro.png";
import Iphone17Pro from "./assets/Iphone17Pro.png";
import MacbookAir from "./assets/MacbookAir.png";
import SamsungS10Plus from "./assets/SamsungS10Plus.png";
import SamsungS24 from "./assets/SamsungS24.png";
import SamsungS25Ultra from "./assets/SamsungS25Ultra.png";
import Xiaomi17Pro from "./assets/Xiaomi17Pro.png";

export const shoppingList = [
  {
    id: 1,
    name: "Iphone 17 Pro",
    price: 1800,
    image: Iphone17Pro,
    type: "Mobile",
  },
  { id: 2, name: "Ipad Pro", price: 1600, image: IpadPro, type: "Tablet" },
  { id: 3, name: "Samsung S24", price: 800, image: SamsungS24, type: "Mobile" },
  {
    id: 4,
    name: "Samsung S25 Ultra",
    price: 1200,
    image: SamsungS25Ultra,
    type: "Mobile",
  },
  {
    id: 5,
    name: "Xiaomi 17 Pro",
    price: 600,
    image: Xiaomi17Pro,
    type: "Mobile",
  },
  {
    id: 6,
    name: "Macbook Air",
    price: 1300,
    image: MacbookAir,
    type: "Laptop",
  },
  { id: 7, name: "Apple Watch", price: 800, image: AppleWatch, type: "Watch" },
  {
    id: 8,
    name: "Samsung S10 +",
    price: 1200,
    image: SamsungS10Plus,
    type: "Mobile",
  },
];

export const discountlist = [
  { discount: " 1", percent: 10 },
  { discount: "2", percent: 20 },
  { discount: "3", percent: 30 },
];

export const shoppingBasket = [];
