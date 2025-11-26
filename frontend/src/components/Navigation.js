import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Login from './Login';
import Register from './Register';
import ShoppingCart from './ShoppingCart';
import Checkout from './Checkout';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-coffee-dark">
            The Halia Restaurant
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-coffee-dark transition-colors"
            >
              Contact
            </button>
            
            {/* Cart Icon */}
            <button
              onClick={() => setShowCart(true)}
              className="relative text-gray-700 hover:text-coffee-dark transition-colors"
            >
              <FaShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-coffee-dark text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>

            {/* Login/User */}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700 flex items-center gap-2">
                  <FaUser />
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="bg-coffee-dark hover:bg-coffee-light text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-coffee-dark hover:bg-coffee-light text-white px-4 py-2 rounded-lg transition-colors"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu - Right Side Icons */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setShowCart(true)}
              className="relative text-gray-700"
            >
              <FaShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-coffee-dark text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
            <button
              className="text-gray-700"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
            <div className="flex flex-col space-y-4 px-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-coffee-dark transition-colors py-2"
              >
                Contact
              </button>
              <div className="border-t pt-4">
                {user ? (
                  <div className="space-y-2">
                    <div className="text-gray-700 py-2">
                      <FaUser className="inline mr-2" />
                      {user.name}
                    </div>
                    <button
                      onClick={logout}
                      className="w-full bg-coffee-dark hover:bg-coffee-light text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setShowLogin(true);
                      setIsOpen(false);
                    }}
                    className="w-full bg-coffee-dark hover:bg-coffee-light text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}
      {showRegister && (
        <Register
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
      {showCart && (
        <ShoppingCart
          onClose={() => setShowCart(false)}
          onCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}
      {showCheckout && (
        <Checkout
          onClose={() => setShowCheckout(false)}
          onOrderSuccess={() => {
            setShowCheckout(false);
          }}
        />
      )}
    </nav>
  );
};

export default Navigation;

