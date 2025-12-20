const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/img", express.static(path.join(__dirname, "public/img")));

const PORT = process.env.PORT || 5000;

const productGroups = [
  { id: 1, name: "Hot Coffee", slug: "coffee", img: "/img/coffee-cup.jpg" },
  { id: 2, name: "Cold Coffee", slug: "cold-coffee", img: "/img/matcha-latte-transparent-glass-with-flower.jpg" },
  { id: 3, name: "Croissants", slug: "croissants", img: "/img/french-croissants-cardboard-box-cloth.jpg" },
  { id: 4, name: "Sandwiches", slug: "sandwiches", img: "/img/panini-sandwich-with-ham-cheese-tomato-arugula-black-slate-background.jpg" },
  { id: 5, name: "Cakes & Muffins", slug: "cakes", img: "/img/fresh-homemade-delicious-blueberry-muffins.jpg" },
  { id: 6, name: "Brunch Specials", slug: "brunch", img: "/img/english-breakfast-toast-egg-bacon-vegetables-rustic-style-wooden-table.jpg" },
];


const services = [
  { id: 1, name: "Mocha Coffee", price: "R80 - R180", img: "/img/hot-mocha-coffee.jpg" },
  { id: 2, name: "Cappuccino", price: "R100 - R180", img: "/img/cup-cappuccino-cake-table.jpg" },
  { id: 3, name: "Latte", price: "R100 - R180", img: "/img/front-view-cup-cappuccino-with-sugar.jpg" },

  { id: 4, name: "Iced Coffee", price: "R80 - R180", img: "/img/coffee-drink-with-whipped-cream.jpg" },
  { id: 5, name: "Matcha Smoothie", price: "R100 - R180", img: "/img/green-tea-milkshake-with-whipped-cream.jpg" },
  { id: 6, name: "Coffee Milkshake", price: "R120 - R200", img: "/img/chocolate-smoothie.jpg" },

  { id: 7, name: "Plain Croissant", price: "R40", img: "/img/french-croissants-cardboard-box-cloth.jpg" },
  { id: 8, name: "Chocolate covered Croissant", price: "R85.99", img: "/img/side-view-baked-croissant-with-chocolate-wooden-board.jpg" },
  { id: 9, name: "Custom filled Croissant", price: "R80 - R166.31", img: "/img/freshly-baked-croissants-with-raspberry-jam-raspberry-fruits.jpg" },

  { id: 10, name: "Avocado Sandwich", price: "R50 - R100", img: "/img/delicious-toast-with-veggie-cream-flat-lay.jpg" },
  { id: 11, name: "Panini Sandwich", price: "R80 - R180", img: "/img/turkish-iskender-doner-with-mixed-foods-melted-cheese-tablecloth.jpg" },
  { id: 12, name: "Triple Sandwich", price: "R80 - R150", img: "/img/grilled-sandwich-with-bacon-fried-egg-tomato-lettuce-served-wooden-cutting-board.jpg" },

  { id: 13, name: "Carrot Cake", price: "R80", img: "/img/delicious-healthy-dessert-with-carrot.jpg" },
  { id: 14, name: "Chocolate Muffin", price: "R48.67", img: "/img/chocolate-muffin-with-chocolate-sauce-side-view.jpg" },
  { id: 15, name: "Chocolate Cake", price: "R86", img: "/img/flat-lay-chocolate-cake-slices-plates-with-blueberries.jpg" },

  { id: 16, name: "Pancakes", price: "R60 - R186.14", img: "/img/pancakes-with-berries-syrup-rustic-style.jpg" },
  { id: 17, name: "Oats Bowl", price: "R100 - R210", img: "/img/porridge-breakfast-super-bowl-healthy-lifestyle.jpg" },
  { id: 18, name: "English Breakfast", price: "R70 - R190", img: "/img/english-breakfast-toast-egg-bacon-vegetables-rustic-style-wooden-table.jpg" },
];

const gallery = [
  { id: 1, title: "Mocha Coffee", img: "hot-mocha-coffee.jpg" },
  { id: 2, title: "Cappuccino", img: "cup-cappuccino-cake-table.jpg" },
  { id: 3, title: "Latte", img: "front-view-cup-cappuccino-with-sugar.jpg" },
  { id: 4, title: "Hot Cup of Coffee", img: "steaming-cup-coffee-saucer-with-coffee-beans-scattered-around.jpg" },

  { id: 5, title: "Iced Coffee", img: "coffee-drink-with-whipped-cream.jpg" },
  { id: 6, title: "Matcha Smoothie", img: "green-tea-milkshake-with-whipped-cream.jpg" },
  { id: 7, title: "Coffee Milkshake", img: "chocolate-smoothie.jpg" },

  { id: 8, title: "Plain Croissant", img: "french-croissants-cardboard-box-cloth.jpg" },
  { id: 9, title: "Chocolate Croissant", img: "side-view-baked-croissant-with-chocolate-wooden-board.jpg" },
  { id: 10, title: "Raspberry Croissant", img: "freshly-baked-croissants-with-raspberry-jam-raspberry-fruits.jpg" },
  { id: 11, title: "Filled Croissant", img: "flat-lay-assortment-delicious-sandwiches-meal.jpg" },

  { id: 12, title: "Avocado Sandwich", img: "delicious-toast-with-veggie-cream-flat-lay.jpg" },
  { id: 13, title: "Panini Sandwich", img: "turkish-iskender-doner-with-mixed-foods-melted-cheese-tablecloth.jpg" },
  { id: 14, title: "Triple Sandwich", img: "grilled-sandwich-with-bacon-fried-egg-tomato-lettuce-served-wooden-cutting-board.jpg" },
  { id: 15, title: "Ham & Cheese Sandwich", img: "pepperoni-toast-with-cheese-served-win-bamboo-plate.jpg" },

  { id: 16, title: "Carrot Cake", img: "delicious-healthy-dessert-with-carrot.jpg" },
  { id: 17, title: "Chocolate Muffin", img: "chocolate-muffin-with-chocolate-sauce-side-view.jpg" },
  { id: 18, title: "Chocolate Cake", img: "flat-lay-chocolate-cake-slices-plates-with-blueberries.jpg" },
  { id: 19, title: "Blueberry Muffin", img: "fresh-homemade-delicious-blueberry-muffins.jpg" },

  { id: 20, title: "Pancakes", img: "pancakes-with-berries-syrup-rustic-style.jpg" },
  { id: 21, title: "Oats Bowl", img: "porridge-breakfast-super-bowl-healthy-lifestyle.jpg" },
  { id: 22, title: "English Breakfast", img: "english-breakfast-toast-egg-bacon-vegetables-rustic-style-wooden-table.jpg" },
];


app.get("/api/products", (req, res) => res.json(productGroups));
app.get("/api/services", (req, res) => res.json(services));
app.get("/api/gallery", (req, res) => res.json(gallery));

const messages = [];

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  messages.push({ name, email, message, date: new Date() });
  console.log("New message received:", messages[messages.length - 1]);

  res.json({ success: true, message: "Message received!" });
});

app.get("/", (req, res) => {
  res.send("DailyBite Buzz API is running");
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
