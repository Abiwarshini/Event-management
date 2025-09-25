import React, { useState } from "react";
import { Home, Star, MapPin, Mail, LogIn, UserPlus } from "lucide-react";
 // create this file

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar-header">
      <nav className="navbar">
        {/* Brand */}
        <div className="brand">
          <span className="brand-primary">Event</span>
          <span className="brand-secondary">oria</span>
        </div>

        {/* Hamburger menu (mobile) */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        {/* Nav links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <a href="#home"><Home size={18}/> Home</a>
          </li>
          <li>
            <a href="#features"><Star size={18}/> Features</a>
          </li>
          <li>
            <a href="#venues"><MapPin size={18}/> Venues</a>
          </li>
          <li>
            <a href="#contact"><Mail size={18}/> Contact</a>
          </li>
        </ul>

        {/* CTA buttons */}
        <div className="nav-cta">
          <a href="/login" className="btn btn-ghost"><LogIn size={18}/> Login</a>
          <a href="/signup" className="btn btn-primary"><UserPlus size={18}/> Sign Up</a>
        </div>
      </nav>
    </header>
  );
}
