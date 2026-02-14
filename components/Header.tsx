"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [menuActive, setMenuActive] = useState(false);

  const closeMenu = () => {
    setMenuActive(false);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (menuActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuActive]);

  return (
    <header>
      <div className="header-black">Free Shipping with $125+ Purchase</div>
      <div className="header-logo">
        <button
          className="hamburger-menu"
          onClick={() => setMenuActive(true)}
          aria-label="Open menu"
        >
          <div className="menu-btn"></div>
          <div className="menu-btn"></div>
          <div className="menu-btn"></div>
        </button>
        <ul className="either"></ul>

        <div className="logo-img">
          <img src="/image/trendtide_logo.svg" className="trendtide-logo" alt="TrendTide" />
        </div>

        <div className={`logo-menu ${menuActive ? "active" : ""}`}>
          <button className="menu-close" onClick={closeMenu} aria-label="Close menu">
            ✕
          </button>
          <Link href="#" onClick={closeMenu}>Woman</Link>
          <Link href="#" onClick={closeMenu}>Man</Link>
          <Link href="#" onClick={closeMenu}>Accessories</Link>
          <Link href="#" onClick={closeMenu}>Sale</Link>
          <Link href="#" onClick={closeMenu}>Brands</Link>
        </div>

        <div className="logo-button">
          <ul className="search" role="button" tabIndex={0} aria-label="Search"></ul>
          <ul className="backet" role="button" tabIndex={0} aria-label="Add to Cart"></ul>
          <button className="connect-wallet-btn">Connect Wallet</button>
        </div>
      </div>
      <div
        className={`menu-overlay ${menuActive ? "active" : ""}`}
        onClick={closeMenu}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && closeMenu()}
        aria-label="Close menu"
      />
    </header>
  );
}
