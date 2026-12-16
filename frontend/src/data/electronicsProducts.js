// AIRPODS
import airpodsBlack from "../assets/Electronics/Airpods_black.jpg";
import airpodsPink from "../assets/Electronics/Airpods_pink.webp";
import airpodsWhite from "../assets/Electronics/Airpods_white.jpg";

// CLEANSING BRUSH
import brushElectric from "../assets/Electronics/Cleansingbrush_electric.jpg";
import brushLazer from "../assets/Electronics/Cleansingbrush_lazer.webp";
import brushLuna from "../assets/Electronics/Cleansingbrush_luna.jpg";
import brushScrubber from "../assets/Electronics/Cleansingbrush_scrubber.avif";
import brushSilicone from "../assets/Electronics/Cleansingbrush_silicone.jpg";

// WATCHES
import digiBand from "../assets/Electronics/DigiWatch_Band.avif";
import digiCircle from "../assets/Electronics/DigiWatch_Circle.webp";
import digiPink from "../assets/Electronics/DigiWatch_Pink.jpg";

// HAIR REMOVER
import hairBlade from "../assets/Electronics/Hairremover_blade.jpg";
import hairElectric from "../assets/Electronics/Hairremover_electric.jpg";
import hairThread from "../assets/Electronics/Hairremover_thread.jpg";

// HEADPHONES
import headphoneLav from "../assets/Electronics/Headphone_lavender.jpg";
import headphonePink from "../assets/Electronics/Headphone_pink.jpg";
import headphoneWhite from "../assets/Electronics/Headphone_white.webp";

// MASSAGERS
import mass3d from "../assets/Electronics/Massage_3d_roller.jpg";
import massElectric from "../assets/Electronics/Massage_electricvibrator.webp";
import massGuasha from "../assets/Electronics/Massage_guasha.avif";
import massIce from "../assets/Electronics/Massage_iceroller.webp";
import massRoller from "../assets/Electronics/Massage_roller.avif";

// MIRRORS
import mirrorFlower from "../assets/Electronics/Mirror_Flower.jpg";
import mirrorHeart from "../assets/Electronics/Mirror_heart.jpg";
import mirrorLight from "../assets/Electronics/Mirror_Light.jpg";
import mirrorLong from "../assets/Electronics/Mirror_Long.jpg";
import mirrorPocket from "../assets/Electronics/Mirror_pocket.jpg";
import mirrorSmall from "../assets/Electronics/Mirror_Small.jpg";

// STEAMER
import steamerElectric from "../assets/Electronics/Steamer_Electric.jpg";
import steamerMini from "../assets/Electronics/Steamer_mini.jpg";
import steamerPortable from "../assets/Electronics/Steamer_portable.jpg";

// THERAPY
import therapyFace from "../assets/Electronics/Therapy_faceled.jpg";
import therapyLed from "../assets/Electronics/Therapy_LED.jpg";

// VACUUM
import vacuumBlack from "../assets/Electronics/Vacuum_Black.webp";
import vacuumColour from "../assets/Electronics/Vacuum_Colourful.jpg";
import vacuumPink from "../assets/Electronics/Vacuum_Pink.jpg";

// WATCHES EXTRA
import watchBlack from "../assets/Electronics/Watch_black.jpg";
import watchGold from "../assets/Electronics/Watch_gold.jpg";
import watchMesh from "../assets/Electronics/Watch_MeshStrap.jpg";
import watchPearl from "../assets/Electronics/Watch_pearl.webp";
import watchSquare from "../assets/Electronics/Watch_Square.jpg";

const electronicsProducts = [
  { id: 301, name: "Airpods Black", price: 1999, img: airpodsBlack },
  { id: 302, name: "Airpods Pink", price: 2099, img: airpodsPink },
  { id: 303, name: "Airpods White", price: 1999, img: airpodsWhite },

  { id: 304, name: "Electric Cleansing Brush", price: 1299, img: brushElectric },
  { id: 305, name: "Laser Cleansing Brush", price: 1499, img: brushLazer },
  { id: 306, name: "Luna Cleansing Brush", price: 1699, img: brushLuna },
  { id: 307, name: "Scrubber Brush", price: 999, img: brushScrubber },
  { id: 308, name: "Silicone Brush", price: 899, img: brushSilicone },

  { id: 309, name: "Digital Watch Band", price: 2499, img: digiBand },
  { id: 310, name: "Digital Watch Circle", price: 2699, img: digiCircle },
  { id: 311, name: "Digital Watch Pink", price: 2599, img: digiPink },

  { id: 312, name: "Hair Remover Blade", price: 799, img: hairBlade },
  { id: 313, name: "Electric Hair Remover", price: 1499, img: hairElectric },
  { id: 314, name: "Thread Hair Remover", price: 699, img: hairThread },

  { id: 315, name: "Lavender Headphone", price: 1999, img: headphoneLav },
  { id: 316, name: "Pink Headphone", price: 1899, img: headphonePink },
  { id: 317, name: "White Headphone", price: 2099, img: headphoneWhite },

  { id: 318, name: "3D Face Roller", price: 999, img: mass3d },
  { id: 319, name: "Electric Massager", price: 1999, img: massElectric },
  { id: 320, name: "Guasha Tool", price: 699, img: massGuasha },
  { id: 321, name: "Ice Roller", price: 599, img: massIce },
  { id: 322, name: "Massage Roller", price: 799, img: massRoller },

  { id: 323, name: "Flower Mirror", price: 499, img: mirrorFlower },
  { id: 324, name: "Heart Mirror", price: 449, img: mirrorHeart },
  { id: 325, name: "Light Mirror", price: 1299, img: mirrorLight },
  { id: 326, name: "Long Mirror", price: 699, img: mirrorLong },
  { id: 327, name: "Pocket Mirror", price: 299, img: mirrorPocket },
  { id: 328, name: "Small Mirror", price: 249, img: mirrorSmall },

  { id: 329, name: "Electric Steamer", price: 2499, img: steamerElectric },
  { id: 330, name: "Mini Steamer", price: 1799, img: steamerMini },
  { id: 331, name: "Portable Steamer", price: 1999, img: steamerPortable },

  { id: 332, name: "Face LED Therapy", price: 2999, img: therapyFace },
  { id: 333, name: "LED Therapy Device", price: 3499, img: therapyLed },

  { id: 334, name: "Vacuum Black", price: 3999, img: vacuumBlack },
  { id: 335, name: "Vacuum Colourful", price: 4299, img: vacuumColour },
  { id: 336, name: "Vacuum Pink", price: 4199, img: vacuumPink },

  { id: 337, name: "Watch Black", price: 1999, img: watchBlack },
  { id: 338, name: "Watch Gold", price: 2299, img: watchGold },
  { id: 339, name: "Watch Mesh Strap", price: 2499, img: watchMesh },
  { id: 340, name: "Watch Pearl", price: 2699, img: watchPearl },
  { id: 341, name: "Watch Square", price: 2199, img: watchSquare }
];

export default electronicsProducts;
