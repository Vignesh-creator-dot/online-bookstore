
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { FaHeart } from 'react-icons/fa';

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <PiBookOpenTextLight className="text-2xl text-white" />
          </div>

          <span className="text-2xl font-bold text-gray-900">
            Book<span className="text-indigo-600">Store</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-3 sm:gap-6">

          <Link
            to="/"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Home
          </Link>

          {!user ? (
            <>
              <Link
                to="/login"
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-semibold transition"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="hidden sm:block text-gray-600 font-medium">
                Hi, {user.name}
              </span>

              {/* Wishlist Button */}
              <Link
                to="/wishlist"
                className="flex items-center gap-2 text-red-500 hover:text-red-700 font-semibold transition"
              >
                <FaHeart className="text-lg" />
                <span>Wishlist</span>
              </Link>

              {/* Dashboard */}
              <Link
                to="/dashboard"
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Dashboard
              </Link>

              {/* Admin Add Book */}
              {user.role === 'admin' && (
                <Link
                  to="/create"
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-semibold shadow-sm transition"
                >
                  <MdOutlineAddBox className="text-xl" />
                  Add Book
                </Link>
              )}

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-lg font-semibold transition"
              >
                Logout
              </button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
