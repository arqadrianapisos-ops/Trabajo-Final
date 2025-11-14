import React from "react";

export default function NavBar({ logoSrc, logoAlt, links }) {
  return (
    <nav className="navbar" aria-label="navegación principal">
      <a className="logo" href="#home">
        <img src={logoSrc} alt={logoAlt} className="logo-img" />
      </a>

      <input
        type="checkbox"
        id="nav-toggle"
        className="nav-checkbox"
        aria-hidden="true"
      />

      <label
        htmlFor="nav-toggle"
        className="nav-button"
        aria-label="Abrir/cerrar menú"
        role="button"
        tabIndex={0}
      >
        ☰
      </label>

      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
