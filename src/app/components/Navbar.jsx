"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "h-12 bg-orange-600 shadow-lg"
          : "h-16 bg-orange-500 shadow-md"
      } text-white`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl md:text-2xl font-bold tracking-wide"
          >
            ShareMeRecipe
          </Link>

          {/* Center Menu (Desktop) */}
          <div className="hidden md:flex flex-1 justify-center space-x-6 items-center">
            <Link
              href="/"
              className="hover:text-orange-200 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="hover:text-orange-200 transition-colors duration-200"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="hover:text-orange-200 transition-colors duration-200"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="hover:text-orange-200 transition-colors duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Add Recipe */}
            <Link
              href="/create"
              className="bg-white text-orange-500 font-semibold px-4 py-2 rounded hover:bg-orange-100 transition-colors duration-200"
            >
              Add Recipe
            </Link>

            {/* User Icon with Dropdown */}
            <div className="relative group">
              <div className="p-2 rounded-full hover:bg-orange-600 cursor-pointer transition-colors duration-200">
                <FaUser className="text-xl md:text-2xl" />
              </div>

              <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link
                  href="/register"
                  className="block px-6 py-3 hover:bg-gray-100"
                >
                  Register
                </Link>
                <Link
                  href="/login"
                  className="block px-6 py-3 hover:bg-gray-100"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <FiX className="text-2xl" />
              ) : (
                <FiMenu className="text-2xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-orange-400">
          <Link
            href="/"
            className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/blog"
            className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
          >
            Contact
          </Link>
          <Link
            href="/create"
            className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
          >
            Add Recipe
          </Link>
          <div className="border-t border-orange-300 mt-2">
            <Link
              href="/register"
              className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
            >
              Register
            </Link>
            <Link
              href="/login"
              className="block px-4 py-2 hover:bg-orange-300 transition-colors duration-200"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
