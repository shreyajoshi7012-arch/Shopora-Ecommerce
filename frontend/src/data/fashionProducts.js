/* 🔹 A-LINE DRESSES */
import AlineBlue from "../assets/fashion/A-line_blue.jpeg";
import AlineBrown from "../assets/fashion/A-line_brown.jpeg";
import AlinePink from "../assets/fashion/A-line_pink.jpeg";

/* 🔹 BELTED TOPS */
import BeltedBlack from "../assets/fashion/BeltedTop_black.jpeg";
import BeltedBrown from "../assets/fashion/BeltedTop_brown.jpeg";

/* 🔹 BOAT NECK */
import BoatNeckBlack from "../assets/fashion/Boat-Neck_black.jpeg";
import BoatNeckMaroon from "../assets/fashion/Boat-Neck_maroon.jpeg";

/* 🔹 BODYCON */
import Bodycon1 from "../assets/fashion/Bodycon1.jpeg";
import Bodycon2 from "../assets/fashion/Bodycon2.jpeg";

/* 🔹 EMPIRE WAIST */
import Empire1 from "../assets/fashion/Empirewaist_1.jpg";
import Empire2 from "../assets/fashion/Empirewaist_2.jpg";

/* 🔹 FLARED SKIRT */
import Flared1 from "../assets/fashion/Flaredskirt_1.jpg";
import Flared2 from "../assets/fashion/Flaredskirt_2.jpg";

/* 🔹 JEANS */
import HighWaistBlack from "../assets/fashion/HighWaist_jeans_black.jpeg";
import MidRise1 from "../assets/fashion/Midrise_jeans_1.jpg";

/* 🔹 LAYERED DRESS */
import Layered1 from "../assets/fashion/Layereddress_1.jpg";

/* 🔹 PEPLUM */
import Peplum1 from "../assets/fashion/Peplum_1.jpg";
import Peplum2 from "../assets/fashion/Peplum_2.jpg";

/* 🔹 RUFFLE */
import Ruffle1 from "../assets/fashion/Ruffle_1.jpg";

/* 🔹 SKATER */
import Skater1 from "../assets/fashion/Skaterskirt_1.jpg";

/* 🔹 V-NECK */
import Vneck1 from "../assets/fashion/Vnecktop_1.jpg";

/* 🔹 WIDE LEG */
import WideLegBlack from "../assets/fashion/Wide-leg_black.jpeg";
import WideLegOlive from "../assets/fashion/Wide-leg_olive.jpeg";

const fashionProducts = [
  /* A-LINE */
  {
    id: 1001,
    name: "A-Line Dress (Blue)",
    price: 1499,
    img: AlineBlue,
    bodyTypes: ["Pear", "Hourglass", "Rectangle"],
    outOfStock: true
  },
  {
    id: 1002,
    name: "A-Line Dress (Brown)",
    price: 1499,
    img: AlineBrown,
    bodyTypes: ["Pear", "Rectangle"]
  },
  {
    id: 1003,
    name: "A-Line Dress (Pink)",
    price: 1499,
    img: AlinePink,
    bodyTypes: ["Pear", "Rectangle"]
  },

  /* BELTED */
  {
    id: 1004,
    name: "Belted Top (Black)",
    price: 999,
    img: BeltedBlack,
    bodyTypes: ["Apple", "Rectangle"]
  },
  {
    id: 1005,
    name: "Belted Top (Brown)",
    price: 999,
    img: BeltedBrown,
    bodyTypes: ["Apple"]
  },

  /* BOAT NECK */
  {
    id: 1006,
    name: "Boat Neck Top (Black)",
    price: 899,
    img: BoatNeckBlack,
    bodyTypes: ["Pear", "Rectangle"]
  },
  {
    id: 1007,
    name: "Boat Neck Top (Maroon)",
    price: 899,
    img: BoatNeckMaroon,
    bodyTypes: ["Pear", "Rectangle"]
  },

  /* BODYCON */
  {
    id: 1008,
    name: "Bodycon Dress",
    price: 1799,
    img: Bodycon1,
    bodyTypes: ["Hourglass"]
  },
  {
    id: 1009,
    name: "Bodycon Dress (Style 2)",
    price: 1899,
    img: Bodycon2,
    bodyTypes: ["Hourglass"]
  },

  /* EMPIRE */
  {
    id: 1010,
    name: "Empire Waist Dress",
    price: 1599,
    img: Empire1,
    bodyTypes: ["Apple", "Pear"]
  },
  {
    id: 1011,
    name: "Empire Waist Dress (Floral)",
    price: 1599,
    img: Empire2,
    bodyTypes: ["Apple", "Pear"]
  },

  /* FLARED */
  {
    id: 1012,
    name: "Flared Skirt",
    price: 1099,
    img: Flared1,
    bodyTypes: ["Pear", "Hourglass"]
  },
  {
    id: 1013,
    name: "Flared Skirt (Style 2)",
    price: 1099,
    img: Flared2,
    bodyTypes: ["Pear", "Hourglass"]
  },

  /* JEANS */
  {
    id: 1014,
    name: "High Waist Jeans",
    price: 1799,
    img: HighWaistBlack,
    bodyTypes: ["Pear", "Rectangle"]
  },
  {
    id: 1015,
    name: "Mid Rise Jeans",
    price: 1699,
    img: MidRise1,
    bodyTypes: ["Apple", "Rectangle"]
  },

  /* LAYERED */
  {
    id: 1016,
    name: "Layered Dress",
    price: 1999,
    img: Layered1,
    bodyTypes: ["Pear", "Rectangle"]
  },

  /* PEPLUM */
  {
    id: 1017,
    name: "Peplum Top",
    price: 999,
    img: Peplum1,
    bodyTypes: ["Apple", "Pear"]
  },
  {
    id: 1018,
    name: "Peplum Top (Style 2)",
    price: 999,
    img: Peplum2,
    bodyTypes: ["Apple", "Pear"]
  },

  /* RUFFLE */
  {
    id: 1019,
    name: "Ruffle Dress",
    price: 1699,
    img: Ruffle1,
    bodyTypes: ["Pear", "Hourglass"]
  },

  /* SKATER */
  {
    id: 1020,
    name: "Skater Skirt",
    price: 1099,
    img: Skater1,
    bodyTypes: ["Pear", "Hourglass"]
  },

  /* V-NECK */
  {
    id: 1021,
    name: "V-Neck Top",
    price: 899,
    img: Vneck1,
    bodyTypes: ["Apple", "Rectangle"]
  },

  /* WIDE LEG */
  {
    id: 1022,
    name: "Wide Leg Pants (Black)",
    price: 1299,
    img: WideLegBlack,
    bodyTypes: ["Pear", "Apple", "Rectangle"]
  },
  {
    id: 1023,
    name: "Wide Leg Pants (Olive)",
    price: 1299,
    img: WideLegOlive,
    bodyTypes: ["Pear", "Apple", "Rectangle"]
  }
];

export default fashionProducts;
