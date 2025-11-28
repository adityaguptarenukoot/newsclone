"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, Globe, Sun, Clock, Video, Bell } from "lucide-react";

const mainCategories = [
  { name: "Home", href: "/" },
  { name: "India", href: "/india" },
  { name: "World", href: "/world" },
  { name: "Cities", href: "/cities" },
  { name: "Opinion", href: "/opinion" },
  { name: "Business", href: "/business" },
  { name: "Astrology", href: "/astrology" },
];

const moreCategories = [
  { name: "Technology", href: "/tech" },
  { name: "Sports", href: "/sports" },
  { name: "Entertainment", href: "/entertainment" },
  { name: "Lifestyle", href: "/lifestyle" },
  { name: "Education", href: "/education" },
  { name: "Health", href: "/health" },
  { name: "Cricket", href: "/cricket" },
  { name: "Photos", href: "/photos" },
  { name: "Videos", href: "/videos" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      {/* Top info bar */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9 text-xs">
            {/* Left side - Date, Time, Weather */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Friday, November 28, 2025</span>
              </div>
              <div className="hidden md:flex items-center gap-1.5 text-yellow-300">
                <Sun className="w-3.5 h-3.5" />
                <span>New Delhi 24°C</span>
              </div>
            </div>

            {/* Right side - Quick links */}
            <div className="flex items-center gap-4">
              <button className="hidden sm:flex items-center gap-1 hover:text-blue-400 transition-colors">
                <Video className="w-3.5 h-3.5" />
                <span>Live TV</span>
              </button>
              <button className="hover:text-blue-400 transition-colors">
                E-Paper
              </button>
              <button className="hidden md:block hover:text-blue-400 transition-colors">
                <Globe className="w-4 h-4" />
              </button>
              <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-[11px] font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex flex-col leading-none">
                <span className="text-[9px] tracking-[0.4em] text-gray-500 uppercase">
                  HINDUSTAN
                </span>
                <span className="text-3xl font-black tracking-tight text-gray-900">
                  TIMES
                </span>
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {mainCategories.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[13px] font-semibold text-gray-700 hover:text-blue-600 transition-colors uppercase tracking-wide relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
              
              {/* More dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="text-[13px] font-semibold text-gray-700 hover:text-blue-600 transition-colors uppercase tracking-wide flex items-center gap-1"
                >
                  More
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {showMoreMenu && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    {moreCategories.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setShowMoreMenu(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:block p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all">
                <Bell className="w-5 h-5" />
              </button>
              <button className="hidden sm:block p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all">
                <Search className="w-5 h-5" />
              </button>
              <button className="hidden sm:block px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-sm">
                Login
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary navigation bar - Breaking News / Quick Links */}
      <div className="hidden lg:block bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-9 text-xs gap-6">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-600 text-white font-bold rounded uppercase">
                Breaking
              </span>
              <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors line-clamp-1">
                Parliament passes major infrastructure bill
              </Link>
            </div>
            <span className="text-gray-400">|</span>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Latest News
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Trending
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Web Stories
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 max-h-[80vh] overflow-y-auto">
            {/* Mobile search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search news..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
              </div>
            </div>

            {/* Main categories */}
            <div className="mb-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Main Sections
              </h3>
              <div className="space-y-1">
                {mainCategories.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* More categories */}
            <div className="mb-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                More Sections
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {moreCategories.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors text-center border border-gray-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile actions */}
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <button className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                Login / Register
              </button>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                  Live TV
                </button>
                <button className="flex-1 px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                  E-Paper
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
