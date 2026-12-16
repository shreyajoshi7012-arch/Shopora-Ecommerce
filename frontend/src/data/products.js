/* ================= SKINCARE IMAGES ================= */

// TONERS
import beplainToner from "../assets/skincare/beplain_balancing toner.jpeg";
import foreverToner from "../assets/skincare/FOREVER_balancing toner.jpeg";

// SUNSCREENS
import banjaraSunscreen from "../assets/skincare/Banjara's_broad spectrum sunscreen.jpeg";
import bhuSunscreen from "../assets/skincare/Bhu_broad spectrum sunscreen.jpeg";

// NIGHT CREAMS
import lotusNight from "../assets/skincare/LOTUS_nourishing-night-cream.jpeg";
import bodyShopNight from "../assets/skincare/TheBodyShop_nourishing-night-cream.jpeg";

/* ================= TOY IMAGES ================= */

import berryBunny from "../assets/toys/BerryBunny.jpeg";
import blueTeddy from "../assets/toys/BlueTeddy.jpeg";
import brownGiantTeddy from "../assets/toys/BrowGiantTeddyBear.jpeg";
import brownBunny from "../assets/toys/brownBunny.jpeg";
import doremon from "../assets/toys/Doremon.jpeg";
import panda from "../assets/toys/Panda.jpeg";
import panda2 from "../assets/toys/Panda2.jpeg";
import peachKitty from "../assets/toys/PeachKitty.jpeg";
import pinkKitty from "../assets/toys/PinkKitty.jpeg";
import shinchan from "../assets/toys/Shinchan.jpeg";
import shinchan2 from "../assets/toys/Shinchan2.jpeg";
import shinchanSquad from "../assets/toys/ShinchanSquad.jpeg";
import whiteBunnys from "../assets/toys/WhiteBunnys.jpeg";
import whiteGiantTeddy from "../assets/toys/WhiteGiantTeddyBear.jpeg";

/* ================= PRODUCTS ================= */

const products = [
  // 🔹 TONERS
  {
    id: 1,
    name: "Beplain Balancing Toner",
    price: 699,
    mrp: 999,
    rating: 4.6,
    img: beplainToner,
    category: "skincare"
    
  },
  {
    id: 2,
    name: "Forever Balancing Toner",
    price: 599,
    mrp: 899,
    rating: 4.4,
    img: foreverToner,
    category: "skincare"
  },

  // 🔹 SUNSCREENS
  {
    id: 3,
    name: "Banjara Broad Spectrum Sunscreen",
    price: 399,
    mrp: 599,
    rating: 4.3,
    img: banjaraSunscreen,
    category: "skincare"
  },
  {
    id: 4,
    name: "Bhu Broad Spectrum Sunscreen",
    price: 429,
    mrp: 699,
    rating: 4.4,
    img: bhuSunscreen,
    category: "skincare"
  },

  // 🔹 NIGHT CREAMS
  {
    id: 5,
    name: "Lotus Nourishing Night Cream",
    price: 575,
    mrp: 799,
    rating: 4.4,
    img: lotusNight,
    category: "skincare"
  },
  {
    id: 6,
    name: "The Body Shop Night Cream",
    price: 1095,
    mrp: 1399,
    rating: 4.6,
    img: bodyShopNight,
    category: "skincare"
  },

  // 🧸 TOYS
  { id: 101, name: "Berry Bunny", price: 499, img: berryBunny, category: "toys" },
  { id: 102, name: "Blue Teddy", price: 699, img: blueTeddy, category: "toys" },
  { id: 103, name: "Brown Giant Teddy", price: 1299, img: brownGiantTeddy, category: "toys" },
  { id: 104, name: "Brown Bunny", price: 549, img: brownBunny, category: "toys" },
  { id: 105, name: "Doremon Soft Toy", price: 799, img: doremon, category: "toys" },
  { id: 106, name: "Panda Toy", price: 599, img: panda, category: "toys" },
  { id: 107, name: "Cute Panda", price: 649, img: panda2, category: "toys" },
  { id: 108, name: "Peach Kitty", price: 699, img: peachKitty, category: "toys" },
  { id: 109, name: "Pink Kitty", price: 699, img: pinkKitty, category: "toys" },
  { id: 110, name: "Shinchan", price: 799, img: shinchan, category: "toys" },
  { id: 111, name: "Shinchan Fun Toy", price: 849, img: shinchan2, category: "toys" },
  { id: 112, name: "Shinchan Squad", price: 1299, img: shinchanSquad, category: "toys" },
  { id: 113, name: "White Bunnies Set", price: 999, img: whiteBunnys, category: "toys" },
  { id: 114, name: "White Giant Teddy", price: 1499, img: whiteGiantTeddy, category: "toys" }
];

export default products;
