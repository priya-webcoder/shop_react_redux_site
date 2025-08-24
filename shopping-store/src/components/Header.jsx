import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector((store) => store.bag);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="\public\cart-shoping.jpg"
              alt="Store Logo"
              className="h-15 w-auto "
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Home
            </a>
            <a
              href="/"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Shop
            </a>
            <a
              href="/"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Collections
            </a>
            <a
              href="/"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Sale
            </a>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-gray-500"
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-600 hover:text-black transition-colors flex items-center gap-2">
              <FiUser size={20} />
              <span>Profile</span>
            </button>
            <button className="text-gray-600 hover:text-black transition-colors relative flex items-center gap-2">
              <FiHeart size={20} />
              <span>Wishlist</span>
            </button>
            <Link
              to="/bag"
              className="text-gray-600 hover:text-black transition-colors relative flex items-center gap-2"
            >
              <FiShoppingBag size={20} />
              <span>Bag</span>
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {bag.length}
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <div className="px-2">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-gray-500"
                />
              </div>
              <a
                href="/"
                className="text-gray-600 hover:text-black transition-colors px-2"
              >
                Home
              </a>
              <a
                href="/"
                className="text-gray-600 hover:text-black transition-colors px-2"
              >
                Shop
              </a>
              <a
                href="/"
                className="text-gray-600 hover:text-black transition-colors px-2"
              >
                Collections
              </a>
              <a
                href="/"
                className="text-gray-600 hover:text-black transition-colors px-2"
              >
                Sale
              </a>
              <div className="flex justify-around py-4 border-t">
                <button className="text-gray-600 hover:text-black transition-colors">
                  <FiUser size={20} />
                </button>
                <button className="text-gray-600 hover:text-black transition-colors">
                  <FiHeart size={20} />
                </button>
                <button className="text-gray-600 hover:text-black transition-colors">
                  <FiShoppingBag size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
