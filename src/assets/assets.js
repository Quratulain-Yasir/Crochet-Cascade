
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import p1 from "./crochet-p-1.png"
import p2 from "./crochet-p-2.png"
import p3 from "./crochet-p-3.png"
import p4 from "./crochet-p-4.png"
import p5 from "./crochet-p-5.png"
import p6 from "./crochet-p-6.png"
import p7 from "./crochet-p-7.png"
import p8 from "./crochet-p-8.png"
import p9 from "./crochet-p-9.png"
import p10 from "./crochet-p-10.png"
import p11 from "./crochet-p-11.png"
import p12 from "./crochet-p-12.png"
import p13 from "./crochet-p-13.png"
import p14 from "./crochet-p-14.png"
import p15 from "./crochet-p-15.png"
import p16 from "./crochet-p-16.png"


export const assets = {
    chats_icon,
    verified_icon,
    info_icon,
    arrow_icon,
    // contact_img,
    // about1_img,
    // about2_img,
    menu_icon,
    cross_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo ,
}

export const quizData1 = [
    {
          id: "skinType",
  question: "How would you describe your skin type?",
  options: [
    { id: "dry", label: "Dry" },
    { id: "oily", label: "Oily" },
    { id: "combination", label: "Combination" },
    { id: "normal", label: "Normal" },
  ],
}
]
export const quizData2 = [    {
  id: "skinConcerns",
  question: "What are your top skin concerns?",
  options: [
    { id: "acne", label: "Acne & Breakouts" },
    { id: "darkSpots", label: "Dark Spots" },
    { id: "wrinkles", label: "Fine Lines & Wrinkles" },
    { id: "dullness", label: "Dullness" },
    { id: "redness", label: "Redness or Inflammation" },
  ],
},]
export const quizData3 = [{
  id: "skinSensitivity",
  question: "How sensitive is your skin?",
  options: [
    { id: "verySensitive", label: "Very Sensitive" },
    { id: "somewhatSensitive", label: "Somewhat Sensitive" },
    { id: "notSensitive", label: "Not Sensitive" },
  ],
},]
export const quizData4 = [{
  id: "routineFrequency",
  question: "How often do you use skincare products?",
  options: [
    { id: "daily", label: "Daily (AM & PM)" },
    { id: "onceDaily", label: "Once a Day" },
    { id: "occasionally", label: "Occasionally" },
    { id: "never", label: "I don’t use any skincare" },
  ],
},]
export const quizData5 = [{
  id: "productPreference",
  question: "What type of skincare products are you interested in?",
  options: [
    { id: "cleanser", label: "Cleanser" },
    { id: "moisturizer", label: "Moisturizer" },
    { id: "serum", label: "Serum" },
    { id: "sunscreen", label: "Sunscreen" },
    { id: "exfoliator", label: "Exfoliator" },
  ],
}] 



export const products = [
  {
    _id: "product1",
    name: "Garden Cardigan",
    image: p1,
    speciality: "Lightweight & Floral",
    quantity: "Free Size",
    sold: "50",
    about:
      "The Garden Cardigan is a soft, breathable knit with floral embroidery, perfect for spring mornings and casual outings.",
    price: "8000",
    colours: ["Green", "White"],
    sizes: ["S", "M", "L"],
    material: "Cotton Blend",
  },
  {
    _id: "product2",
    name: "Autmun Cardigan",
    image: p2,
    speciality: "Warm & Cozy",
    quantity: "Free Size",
    sold: "50",
    about:
      "Stay warm with the Autumn Cardigan — designed with earthy tones and a soft wool blend that’s ideal for layering during chilly evenings.",
    price: "5000",
    colours: ["Brown", "Beige"],
    sizes: ["M", "L", "XL"],
    material: "Wool Blend",
  },
  {
    _id: "product3",
    name: "Autumn Cardigan",
    image: p3,
    speciality: "Peeling Solution Style Knit",
    quantity: "Free Size",
    sold: "100",
    about:
      "A stylish autumn-inspired knit cardigan with bold patterns and soft texture. Perfect for pairing with jeans and boots.",
    price: "5000",
    colours: ["Orange", "Rust Red"],
    sizes: ["S", "M", "L"],
    material: "Acrylic Wool",
  },
  {
    _id: "product4",
    name: "Red Rose Cardigan",
    image: p4,
    speciality: "Elegant & Festive",
    quantity: "1000 units",
    sold: "80",
    about:
      "The Red Rose Cardigan features a striking rose pattern with deep red hues — perfect for festive occasions and winter evenings.",
    price: "5000",
    colours: ["Red", "Black"],
    sizes: ["S", "M", "L", "XL"],
    material: "Wool",
  },
  {
    _id: "product5",
    name: "Red Bow Cardigan",
    image: p5,
    speciality: "Playful & Cute",
    quantity: "Free Size",
    sold: "300",
    about:
      "A charming red cardigan with bow accents, designed for a youthful and stylish look that pairs well with skirts or jeans.",
    price: "4000",
    colours: ["Red", "White"],
    sizes: ["S", "M"],
    material: "Knitted Cotton",
  },
  {
    _id: "product6",
    name: "Maroon Cardigan",
    image: p6,
    speciality: "Classic & Bold",
    quantity: "Free Size",
    sold: "100",
    about:
      "This Maroon Cardigan adds depth and sophistication to any outfit, offering both warmth and a timeless aesthetic.",
    price: "4000",
    colours: ["Maroon"],
    sizes: ["M", "L", "XL"],
    material: "Acrylic Wool",
  },
  {
    _id: "product7",
    name: "Pink White",
    image: p7,
    speciality: "Soft & Feminine",
    quantity: "Free Size",
    sold: "400",
    about:
      "The Pink White Cardigan offers a delicate two-tone design, giving a light and fresh look for daily wear.",
    price: "5000",
    colours: ["Pink", "White"],
    sizes: ["S", "M", "L"],
    material: "Cotton Blend",
  },
  {
    _id: "product8",
    name: "Purple Pink",
    image: p8,
    speciality: "Trendy & Vibrant",
    quantity: "Free Size",
    sold: "800",
    about:
      "A vibrant mix of purple and pink tones in a soft knit fabric, designed to stand out in your wardrobe.",
    price: "5000",
    colours: ["Purple", "Pink"],
    sizes: ["M", "L"],
    material: "Knitted Acrylic",
  },
  {
    _id: "product9",
    name: "Daisy Cardigan",
    image: p9,
    speciality: "Floral & Youthful",
    quantity: "Free Size",
    sold: "700",
    about:
      "Featuring embroidered daisy flowers, this cardigan adds a cheerful vibe to your casual outfits.",
    price: "4000",
    colours: ["Yellow", "White"],
    sizes: ["S", "M"],
    material: "Cotton Knit",
  },
  {
    _id: "product10",
    name: "Sky High Cardigan",
    image: p10,
    speciality: "Cool & Breezy",
    quantity: "Free Size",
    sold: "500",
    about:
      "With its sky-blue palette and light knit, the Sky High Cardigan is perfect for summer evenings and breezy days.",
    price: "6000",
    colours: ["Sky Blue", "White"],
    sizes: ["S", "M", "L"],
    material: "Cotton",
  },
  {
    _id: "product11",
    name: "Cherry Cardigan",
    image: p11,
    speciality: "Bold & Stylish",
    quantity: "Free Size",
    sold: "900",
    about:
      "The Cherry Cardigan comes in a rich cherry-red tone, designed to add a pop of color to your outfit.",
    price: "5000",
    colours: ["Cherry Red"],
    sizes: ["S", "M", "L", "XL"],
    material: "Wool Blend",
  },
  {
    _id: "product12",
    name: "SunFlower",
    image: p12,
    speciality: "Bright & Cheerful",
    quantity: "Free Size",
    sold: "100",
    about:
      "Inspired by sunflowers, this cardigan brings brightness and joy to your wardrobe, ideal for casual daytime wear.",
    price: "3000",
    colours: ["Yellow", "Brown"],
    sizes: ["S", "M"],
    material: "Cotton Blend",
  },
  {
    _id: "product13",
    name: "White Bow Cardigan",
    image: p13,
    speciality: "Elegant & Minimal",
    quantity: "Free Size",
    sold: "50",
    about:
      "A simple yet classy white cardigan with bow details, perfect for layering over dresses and formal wear.",
    price: "3000",
    colours: ["White"],
    sizes: ["S", "M"],
    material: "Knitted Cotton",
  },
  {
    _id: "product14",
    name: "Lialic & White Cardigan",
    image: p14,
    speciality: "Soft Pastel Tones",
    quantity: "Free Size",
    sold: "300",
    about:
      "Combining lilac and white hues, this cardigan is perfect for those who love subtle, pastel-themed outfits.",
    price: "5000",
    colours: ["Lilac", "White"],
    sizes: ["S", "M", "L"],
    material: "Cotton Acrylic",
  },
  {
    _id: "product15",
    name: "Red Rose & White Base Cardigan",
    image: p15,
    speciality: "Romantic & Warm",
    quantity: "Free Size",
    sold: "50",
    about:
      "Designed with a white base and red rose motifs, this cardigan blends elegance with warmth.",
    price: "5000",
    colours: ["White", "Red"],
    sizes: ["M", "L"],
    material: "Wool Blend",
  },
  {
    _id: "product16",
    name: "Pink White Cardigan",
    image: p16,
    speciality: "Casual Everyday Wear",
    quantity: "Free Size",
    sold: "50",
    about:
      "A soft and cozy knit with a pink-and-white pattern, easy to pair with jeans for everyday comfort.",
    price: "3000",
    colours: ["Pink", "White"],
    sizes: ["S", "M"],
    material: "Cotton",
  },
];
