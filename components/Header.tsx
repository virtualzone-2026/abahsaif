"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories, informationPages } from "@/lib/site-content";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menus = categories;
  return (
    <header className="header-container">
      {/* LAPIS 1: TOPBAR MODERN */}
      <div className="top-bar">
        <div className="container flex-row-center">

          {/* SISI KIRI: MENU */}
          <button type="button" className="top-left-menu" aria-expanded={isMenuOpen} aria-controls="site-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className="menu-circle-icon">☰</div>
            <span className="menu-label">MENU</span>
          </button>

          {/* SISI TENGAH: SEARCH PILL */}
          <div className="top-center-search">
            <form className="search-pill-container" action="/search" method="get" role="search">
              <input type="search" name="q" placeholder="Cari materi..." aria-label="Cari materi" maxLength={100} required className="search-pill-input" />
              <button type="submit" aria-label="Cari" className="search-pill-button">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
              </button>
            </form>
          </div>

          {/* SISI KANAN: DAFTAR MPC & MASUK */}
          <div className="top-right-group">
            <Link href="/kontak" className="btn-blue-pill">Info MPC</Link>
            <Link href="/studio" target="_blank" rel="noopener noreferrer" className="btn-outline-pill">
              Masuk
            </Link>
          </div>

        </div>
      </div>

      {isMenuOpen && <nav id="site-menu" className="menu-panel" aria-label="Menu situs">
        <div className="container menu-panel-links">
          {[...categories, ...informationPages].map(item => <Link key={item.slug} href={`/${item.slug}`} onClick={() => setIsMenuOpen(false)}>{item.title}</Link>)}
        </div>
      </nav>}

      {/* LAPIS 2: LOGO SECTION */}
      <div className="logo-section">
        <div className="container">
          <Link href="/" className="logo-flex-wrapper">
            <Image src="/abah-saif.jpeg" alt="Logo" width={55} height={55} className="logo-rounded" />
            <div className="logo-text-box">
              <span className="main-logo-title">
                ABAH<span className="green">SAIF</span><span className="gray">.WEB.ID</span>
              </span>
              <p className="tagline">Menggali Ilmu, Membuka Cahaya</p>
            </div>
          </Link>
        </div>
      </div>

      {/* LAPIS 3: NAVBAR BIRU */}
      <nav className="main-nav">
        <div className="container">
          <ul className="nav-menu-list">
            <li className="nav-item home-box">
              <Link href="/" className="nav-anchor">HOME</Link>
            </li>
            {menus.map((m) => (
              <li key={m.slug} className="nav-item">
                <Link href={`/${m.slug}`} className="nav-anchor">
                  {m.title.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}