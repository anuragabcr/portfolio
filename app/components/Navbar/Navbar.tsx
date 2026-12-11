"use client";

import { useState } from "react";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { motion } from "motion/react";

import "./Navbar.scss";

const navList = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Recognition", id: "recognition" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <nav className="app__navbar" aria-label="Main navigation">
      <ul className="app__navbar-links">
        {navList.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ul>

      <div className="app__navbar-menu">
        <button
          type="button"
          className="app__navbar-toggle"
          aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={toggle}
          aria-controls="mobile-navigation"
          onClick={() => setToggle(!toggle)}
        >
          {toggle ? <HiX /> : <HiMenuAlt4 />}
        </button>
        {toggle && (
          <motion.div
            id="mobile-navigation"
            className="app__navbar-menu-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <ul>
              {navList.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setToggle(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
