// app/layout.tsx
import type { Metadata } from "next";
import Nav from "../components/Nav";

export const metadata: Metadata = {
  title: "Little Lemon",
  description: "Family owned Mediterranean restaurant in Chicago",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white min-h-screen flex flex-col">
        <Nav />
        {children}
      </body>
    </html>
  );
}