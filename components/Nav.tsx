// components/layout/Nav.tsx
"use client";
import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white relative">

      {/* Hamburger Menu */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex flex-col gap-1.5 p-1 z-50"
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-black transition-all duration-300 
          ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
        />
        <span className={`block w-6 h-0.5 bg-black transition-all duration-300 
          ${menuOpen ? "opacity-0" : ""}`}
        />
        <span className={`block w-6 h-0.5 bg-black transition-all duration-300 
          ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
        />
      </button>

      {/* Logo - Centrado */}
      <Link href="/" className="absolute left-1/2 -translate-x-1/2">
        <span className="text-xl font-bold text-black">Little Lemon</span>
      </Link>

      {/* Basket Icon */}
      <button
        aria-label="Basket"
        className="p-1"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Basket */}
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
          {/* Plus */}
          <line x1="19" y1="2" x2="19" y2="6" />
          <line x1="17" y1="4" x2="21" y2="4" />
        </svg>
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg 
                        border-t border-gray-100 z-40 py-4">
          <ul className="flex flex-col">
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/#about" },
              { label: "Menu", href: "/#menu" },
              { label: "Reservations", href: "/booking" },
              { label: "Order Online", href: "/#order" },
              { label: "Login", href: "/login" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-6 py-3 text-gray-800 font-medium
                             hover:bg-yellow-50 hover:text-yellow-600 
                             transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}