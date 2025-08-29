import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  MessageCircle,
  Bell,
  User,
  Menu,
  X,
  UserCircleIcon,
} from "lucide-react";
import full_logo from "../assets/full_logo.png";
import logo from "../assets/logo.png";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate()

  const isActive = (path: string) => location.pathname === path;

  const navigation = [
    {
      name: "Feed",
      href: "/feed",
      icon: Search,
      active: isActive("/feed") || isActive("/"),
    },
    {
      name: "Messages",
      href: "/messages",
      icon: MessageCircle,
      active: isActive("/messages"),
    },
    { name: "Saved", href: "/saved", icon: Heart, active: isActive("/saved") },
    {
      name: "Notifications",
      href: "/notifications",
      icon: Bell,
      active: isActive("/notifications"),
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      active: isActive("/profile"),
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            {/* Full logo (visible on sm and up) */}

            <span className="hidden sm:block">
              <img src={full_logo} alt="Swaposell Full Logo" className="h-14" />
            </span>

            {/* Compact logo (visible only on mobile) */}
            <span className="block sm:hidden">
              <img src={full_logo} alt="Swaposell Logo" className="h-14" />
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-primary pl-10 pr-4"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    item.active
                      ? "text-brand-primary bg-brand-secondary"
                      : "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100"
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              className="p-2 rounded-lg text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100"
              onClick={() => setOpenSearch(!openSearch)}
            >
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100" onClick={() => navigate('/profile')}>
              <UserCircleIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {openSearch && (
          <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-primary pl-10 pr-4"
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    item.active
                      ? "text-brand-primary bg-brand-secondary"
                      : "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100"
                  }`}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};
