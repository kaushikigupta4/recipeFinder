import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoutHandler = () => {
    logout();
    setTimeout(() => navigate("/login"), 0);
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600">
        Recipe Finder 🍳
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-6">
        <Link
          to="/favorites"
          className="text-red-500 font-medium hover:underline"
        >
          Favorites ❤️
        </Link>

        {user ? (
          <>
            <Link
              to="/recipe/myrecipes"
              className="text-blue-600 hover:text-blue-700 transition"
            >
              My Recipes
            </Link>
            <button
              onClick={logoutHandler}
              className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
            <span className="text-gray-700 font-medium ml-2">
              Hi, {user.name}
            </span>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </Link>
        )}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-700 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-4 md:hidden">
          <Link
            to="/favorites"
            className="text-red-500 font-medium hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            Favorites ❤️
          </Link>

          {user ? (
            <>
              <Link
                to="/recipe/myrecipes"
                className="text-blue-600 hover:text-blue-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                My Recipes
              </Link>
              <button
                onClick={() => {
                  logoutHandler();
                  setMenuOpen(false);
                }}
                className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
              <span className="text-gray-700 font-medium">
                Hi, {user.name}
              </span>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
