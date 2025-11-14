import React from "react";
import NavBar from "./NavBar";


export default function Header({ navConfig, homeConfig }) {
  return (
    <header className="site-header">
      <NavBar
        logoSrc={navConfig.logoSrc}
        logoAlt={navConfig.logoAlt}
        links={navConfig.links}
      />
      
    </header>
  );
}
