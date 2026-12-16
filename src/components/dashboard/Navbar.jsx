import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { UserButton } from "@clerk/react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white/95 backdrop-blur-sm px-4 md:px-8 py-3 shadow-xs transition-all">
      {/* الشعار */}
      <Link to="/" className="flex items-center gap-2">
        <img
          src={logo}
          alt="Logo"
          className="h-20 w-auto object-contain invert opacity-85 hover:opacity-100 transition-opacity"
        />
      </Link>

      {/* الجانب الأيمن: رابط سريع + زر الحساب */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Back to Site
        </Link>

        <div className="h-5 w-px bg-gray-200" />

        <UserButton
          appearance={{
            elements: {
              avatarBox: "w-9 h-9",
            },
          }}
        />
      </div>
    </header>
  );
}