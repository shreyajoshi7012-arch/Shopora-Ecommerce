/* eslint-disable no-unused-vars */

// ================== ANKLETS ==================
import anklet1 from "../assets/jewellery/Anklet_1.webp";
import anklet2 from "../assets/jewellery/Anklet_2.webp";
import anklet3 from "../assets/jewellery/Anklet_3.webp";
import anklet4 from "../assets/jewellery/Anklet_4.jpg";
import anklet5 from "../assets/jewellery/Anklet_5.webp";

// ================== BANGLES ==================
import bangles1 from "../assets/jewellery/Bangles_1.jpg";
import bangles2 from "../assets/jewellery/Bangles_2.webp";
import bangles3 from "../assets/jewellery/Bangles_3.jpg";
import bangles4 from "../assets/jewellery/Bangles_4.jpg";
import bangles5 from "../assets/jewellery/Bangles_5.jpg";
import bangles6 from "../assets/jewellery/Bangles_6.jpg";
import bangles7 from "../assets/jewellery/Bangles_7.jpg";
import bangles8 from "../assets/jewellery/Bangles_8.avif";
import bangles9 from "../assets/jewellery/Bangles_9.avif";

// ================== BRACELETS ==================
import bracelet1 from "../assets/jewellery/Bracelet_1.webp";
import bracelet2 from "../assets/jewellery/Bracelet_2.webp";
import bracelet3 from "../assets/jewellery/Bracelet_3.jpeg";
import bracelet4 from "../assets/jewellery/Bracelet_4.avif";
import bracelet5 from "../assets/jewellery/Bracelet_5.jpg";
import bracelet6 from "../assets/jewellery/Bracelet_6.jpg";

// ================== CHOKERS ==================
import chokerChain from "../assets/jewellery/Choker_chain.jpg";
import chokerCrystal from "../assets/jewellery/Choker_crystal.jpg";
import chokerGold from "../assets/jewellery/Choker_gold.jpg";
import chokerPearl from "../assets/jewellery/Choker_pearl.jpg";
import chokerSilver from "../assets/jewellery/Choker_silver.jpg";

// ================== EARRINGS ==================
import earCrystal from "../assets/jewellery/Earrings_cystal.webp";
import earGold from "../assets/jewellery/Earrings_gold.webp";
import earSilver from "../assets/jewellery/Earrings_silver.jpg";

// ================== HOOPS ==================
import hoopBlack from "../assets/jewellery/Hoop_black.webp";
import hoopDiamond from "../assets/jewellery/Hoop_diamond.avif";
import hoopFloral from "../assets/jewellery/Hoop_floral.jpg";
import hoopGold from "../assets/jewellery/Hoop_gold.webp";
import hoopSilver from "../assets/jewellery/Hoop_silver.webp";

// ================== JHUMKAS ==================
import jhumkaBlue from "../assets/jewellery/Jhumka_blue.jpg";
import jhumkaChain from "../assets/jewellery/Jhumka_Chain.webp";
import jhumkaGreen from "../assets/jewellery/Jhumka_green.webp";
import jhumkaWhite from "../assets/jewellery/Jhumka_white.avif";

// ================== PENDANTS ==================
import pendantDiamond from "../assets/jewellery/Pendant_diamond.webp";
import pendantGold from "../assets/jewellery/Pendant_gold.webp";
import pendantRosegold from "../assets/jewellery/Pendant_rosegold.avif";
import pendantSilver from "../assets/jewellery/Pendant_silver.webp";
import pendantWhitegold from "../assets/jewellery/Pendant_whitegold.webp";

// ================== SETS ==================
import set1 from "../assets/jewellery/Set_1.webp";
import set2 from "../assets/jewellery/Set_2.webp";
import set3 from "../assets/jewellery/Set_3.jpg";
import set4 from "../assets/jewellery/Set_4.webp";
import set5 from "../assets/jewellery/Set_5.webp";

// ================== STUDS ==================
import studBlack from "../assets/jewellery/Stud_black.jpeg";
import studDiamond from "../assets/jewellery/Stud_diamond.jpeg";
import studGold from "../assets/jewellery/Stud_gold.jpeg";
import studRosegold from "../assets/jewellery/Stud_rosegold.jpeg";
import studWhitegold from "../assets/jewellery/Stud_whitegold.jpeg";

// ================== PRODUCTS LIST ==================
const jewelleryProducts = [
  { id: 201, name: "Silver Anklet", price: 599, img: anklet1 },
  { id: 202, name: "Gold Anklet", price: 699, img: anklet2 },
  { id: 203, name: "Designer Anklet", price: 799, img: anklet3 },
  { id: 204, name: "Traditional Anklet", price: 649, img: anklet4 },
  { id: 205, name: "Pearl Anklet", price: 899, img: anklet5 },

  { id: 206, name: "Classic Bangles", price: 499, img: bangles1 },
  { id: 207, name: "Wedding Bangles", price: 899, img: bangles2 },
  { id: 208, name: "Golden Bangles", price: 999, img: bangles3 },
  { id: 209, name: "Ethnic Bangles", price: 749, img: bangles4 },
  { id: 210, name: "Designer Bangles", price: 1099, img: bangles5 },

  { id: 211, name: "Charm Bracelet", price: 599, img: bracelet1 },
  { id: 212, name: "Gold Bracelet", price: 799, img: bracelet2 },
  { id: 213, name: "Silver Bracelet", price: 699, img: bracelet3 },

  { id: 214, name: "Crystal Choker", price: 999, img: chokerCrystal },
  { id: 215, name: "Gold Choker", price: 1299, img: chokerGold },
  { id: 216, name: "Pearl Choker", price: 1199, img: chokerPearl },

  { id: 217, name: "Crystal Earrings", price: 499, img: earCrystal },
  { id: 218, name: "Gold Earrings", price: 599, img: earGold },
  { id: 219, name: "Silver Earrings", price: 549, img: earSilver },

  { id: 220, name: "Black Hoop Earrings", price: 399, img: hoopBlack },
  { id: 221, name: "Diamond Hoops", price: 899, img: hoopDiamond },

  { id: 222, name: "Blue Jhumka", price: 699, img: jhumkaBlue },
  { id: 223, name: "Green Jhumka", price: 749, img: jhumkaGreen },

  { id: 224, name: "Diamond Pendant", price: 999, img: pendantDiamond },
  { id: 225, name: "Gold Pendant", price: 899, img: pendantGold },

  { id: 226, name: "Jewellery Set", price: 1999, img: set1 },
  { id: 227, name: "Bridal Set", price: 2499, img: set2 },

  { id: 228, name: "Black Studs", price: 299, img: studBlack },
  { id: 229, name: "Diamond Studs", price: 499, img: studDiamond }
];

export default jewelleryProducts;
