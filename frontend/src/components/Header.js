import React, { useState } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { Button } from "./ui";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext"; // import cart context

import logo from "../assets/logoo.png";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);

  const { user, logout } = useAuth();
  const { cart } = useCart(); // get cart
  const navigate = useNavigate();
  const location = useLocation();

  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    logout();
    navigate("/login");
    setNavOpen(false);
  };

  const navLinks = [
    { name: "Home", link: "hero" },
    { name: "Products", link: "Products" },
    { name: "Types", link: "Types" },
    { name: "Services", link: "Services" },
    { name: "Reviews", link: "Reviews" },
    { name: "Contact", link: "Contact" },
  ];

  const handleNavClick = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setNavOpen(false);
  };

  // Highlights the page you are on
  const current = { Home: "/", Products: "/products" };
  const linkClass = (active) =>
    `text-sm font-medium transition-colors hover:text-primary ${active ? "text-primary" : "text-muted"}`;
  const mobileClass = (active) => `block w-full py-3 text-left ${linkClass(active)}`;

  return (
    <header className="fixed w-full top-0 left-0 z-50 bg-surface border-b border-line">
      <div className="container-page flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("hero")}>
          <img src={logo} alt="Logo" className="w-9 h-9" />
          <span className="text-lg md:text-xl font-bold">Hyper Machines</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.link)}
              className={linkClass(location.pathname === current[item.name])}
            >
              {item.name}
            </button>
          ))}

          {isAdmin && (
            <RouterLink to="/admin" className={linkClass(location.pathname === "/admin")}>
              Admin Panel
            </RouterLink>
          )}

          {/* Cart icon only for users */}
          {user && !isAdmin && (
            <Button size="sm" className="relative" onClick={() => navigate("/cart")}>
              <FiShoppingCart />
              Cart
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full bg-danger text-white text-xs">
                  {cart.length}
                </span>
              )}
            </Button>
          )}

          {user ? (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout ({user.username})
            </Button>
          ) : (
            <Button as={RouterLink} to="/login" size="sm">
              Login
            </Button>
          )}
        </nav>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button aria-label="Menu" className="p-2 -mr-2" onClick={() => setNavOpen(!navOpen)}>
            {navOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {navOpen && (
        <div className="lg:hidden bg-surface border-t border-line">
          <div className="container-page py-2">
            {navLinks.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.link)}
                className={mobileClass(location.pathname === current[item.name])}
              >
                {item.name}
              </button>
            ))}

            {isAdmin && (
              <RouterLink
                to="/admin"
                onClick={() => setNavOpen(false)}
                className={mobileClass(location.pathname === "/admin")}
              >
                Admin Panel
              </RouterLink>
            )}

            {/* Cart icon for users in mobile menu */}
            {user && !isAdmin && (
              <button
                onClick={() => {
                  navigate("/cart");
                  setNavOpen(false);
                }}
                className={`${mobileClass(location.pathname === "/cart")} flex items-center gap-2`}
              >
                <FiShoppingCart /> Cart ({cart.length})
              </button>
            )}

            {user ? (
              <button onClick={handleLogout} className={mobileClass(false)}>
                Logout ({user.username})
              </button>
            ) : (
              <RouterLink to="/login" onClick={() => setNavOpen(false)} className={mobileClass(location.pathname === "/login")}>
                Login
              </RouterLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
