// components/home/Specials.tsx
"use client";
import { useState } from "react";
import MenuItem from "./MenuItem";

const categories = ["Lunch", "Mains", "Desserts", "A La Carte", "Specials"];

const menuItems = {
  Lunch: [
    {
      name: "Greek Salad",
      description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago.",
      price: "$12.99",
    },
    {
      name: "Bruschetta",
      description: "Our Bruschetta is made from grilled bread that has been smeared with garli.",
      price: "$7.99",
    },
    {
      name: "Grilled Fish",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      price: "$20.00",
    },
  ],
  Mains: [
    {
      name: "Pasta Carbonara",
      description: "Classic Italian pasta with eggs, cheese, pancetta and black pepper.",
      price: "$15.99",
    },
    {
      name: "Grilled Salmon",
      description: "Fresh Atlantic salmon grilled to perfection with herbs and lemon.",
      price: "$24.99",
    },
    {
      name: "Lamb Chops",
      description: "Tender lamb chops marinated in Mediterranean spices and grilled.",
      price: "$28.99",
    },
  ],
  Desserts: [
    {
      name: "Lemon Cake",
      description: "Our signature lemon cake made with fresh lemons and cream cheese frosting.",
      price: "$6.99",
    },
    {
      name: "Baklava",
      description: "Traditional Greek pastry with layers of filo, honey and mixed nuts.",
      price: "$5.99",
    },
    {
      name: "Tiramisu",
      description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone.",
      price: "$7.99",
    },
  ],
  "A La Carte": [
    {
      name: "Hummus",
      description: "Freshly made hummus with olive oil, paprika and warm pita bread.",
      price: "$8.99",
    },
    {
      name: "Stuffed Grape Leaves",
      description: "Hand-rolled grape leaves stuffed with rice, herbs and lemon.",
      price: "$9.99",
    },
    {
      name: "Calamari",
      description: "Lightly breaded and fried calamari served with marinara sauce.",
      price: "$11.99",
    },
  ],
  Specials: [
    {
      name: "Chef's Special",
      description: "Ask your server about today's special made with the freshest ingredients.",
      price: "$22.99",
    },
    {
      name: "Seasonal Risotto",
      description: "Creamy risotto made with seasonal vegetables and parmesan cheese.",
      price: "$18.99",
    },
    {
      name: "Mediterranean Platter",
      description: "A sharing platter of our finest Mediterranean appetizers and dips.",
      price: "$32.99",
    },
  ],
};

export default function Specials() {
  const [activeCategory, setActiveCategory] = useState("Lunch");

  return (
    <section className="px-6 py-8">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6">ORDER FOR DELIVERY!</h2>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                        transition-colors duration-200
                        ${activeCategory === category
                          ? "bg-yellow-400 text-black"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="flex flex-col gap-4">
        {menuItems[activeCategory as keyof typeof menuItems].map((item) => (
          <MenuItem
            key={item.name}
            name={item.name}
            description={item.description}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}