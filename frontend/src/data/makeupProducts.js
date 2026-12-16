// src/data/makeupProducts.js

import blushD1 from "../assets/makeup/Blush_d1.webp";
import blushF1 from "../assets/makeup/Blush_f1.webp";
import compactFair from "../assets/makeup/Compact_fair.webp";
import compactMedium from "../assets/makeup/Compact_medium.webp";
import concealer1 from "../assets/makeup/Concealer_1.jpg";
import eyeliner1 from "../assets/makeup/Eyeliner_1.webp";
import lipstickF1 from "../assets/makeup/Lipstick_F1.webp";
import lipstickM1 from "../assets/makeup/Lipstick_m1.webp";
import foundationIvory from "../assets/makeup/Foundation_Ivory.webp";
import foundationHoney from "../assets/makeup/Foundation_Honey.webp";

const makeupProducts = [
  {
    id: 501,
    name: "Ivory Foundation",
    price: 499,
    img: foundationIvory,
    skinTones: ["Alabaster", "Ivory", "Porcelain"],
    outOfStock: true
  },
  {
    id: 502,
    name: "Honey Foundation",
    price: 549,
    img: foundationHoney,
    skinTones: ["Honey", "Caramel", "Bronze"]
  },
  {
    id: 503,
    name: "Soft Pink Blush",
    price: 299,
    img: blushF1,
    skinTones: ["Alabaster", "Ivory"]
  },
  {
    id: 504,
    name: "Deep Rose Blush",
    price: 329,
    img: blushD1,
    skinTones: ["Chocolate", "Espresso", "Mahogany"]
  },
  {
    id: 505,
    name: "Fair Compact",
    price: 399,
    img: compactFair,
    skinTones: ["Ivory", "Porcelain"]
  },
  {
    id: 506,
    name: "Medium Compact",
    price: 399,
    img: compactMedium,
    skinTones: ["Beige", "Sand", "Taupe"]
  },
  {
    id: 507,
    name: "Classic Eyeliner",
    price: 199,
    img: eyeliner1,
    skinTones: ["ALL"]
  },
  {
    id: 508,
    name: "Nude Lipstick",
    price: 349,
    img: lipstickF1,
    skinTones: ["Ivory", "Cream", "Beige"]
  },
  {
    id: 509,
    name: "Brown Lipstick",
    price: 349,
    img: lipstickM1,
    skinTones: ["Coffee", "Chocolate", "Walnut"]
  },
  {
    id: 510,
    name: "Concealer",
    price: 299,
    img: concealer1,
    skinTones: ["ALL"]
  }
];

export default makeupProducts;
