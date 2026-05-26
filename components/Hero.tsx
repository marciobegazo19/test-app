// components/home/Hero.tsx
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#495E57] px-6 py-10">

      {/* Title */}
      <h1 className="text-4xl font-bold text-[#F4CE14] leading-tight">
        Little Lemon
      </h1>

      {/* Subtitle */}
      <h2 className="text-xl font-medium text-white mt-1">
        Chicago
      </h2>

      {/* Description */}
      <p className="text-white text-sm leading-relaxed mt-4 max-w-xs">
        We are a family owned Mediterranean restaurant, focused on traditional
        recipes served with a modern twist.
      </p>

      {/* Reserve Button */}
      <Link
        href="/booking"
        className="inline-block mt-6 px-6 py-3 bg-[#F4CE14] text-black 
                   font-semibold rounded-full hover:bg-yellow-300 
                   transition-colors duration-200"
      >
        Reserve a table
      </Link>
    </section>
  );
}