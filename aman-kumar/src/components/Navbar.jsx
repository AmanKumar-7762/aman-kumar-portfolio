
import React from "react";
import {
  FaHome,
  FaUser,
  FaCode,
  FaFolderOpen,
  FaBriefcase,
  FaEnvelope
} from "react-icons/fa";

import "./Navbar.css";

const navItems = [
  { id: "home", icon: FaHome, label: "Home" },
  { id: "about", icon: FaUser, label: "About" },
  { id: "skills", icon: FaCode, label: "Skills" },
  { id: "projects", icon: FaFolderOpen, label: "Projects" },
  { id: "experience", icon: FaBriefcase, label: "Experience" },
  { id: "contact", icon: FaEnvelope, label: "Contact" },
];

function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="side-nav">
      {navItems.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            className={activePage === item.id ? "active" : ""}
            onClick={() => onNavigate(item.id)}
            title={item.label}
            aria-label={item.label}
          >
            <Icon />
          </button>
        );
      })}
    </nav>
  );
}

export default Navbar;
