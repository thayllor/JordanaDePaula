import { useState } from "react";
import logo from "../assets/brand-logo-dark.png";
import { scrollToSection } from "../utils/scrollToSection";

const navItems = [
  { label: "Primeira consulta", sectionId: "#primeira-consulta" },
  { label: "Tratamentos", sectionId: "#tratamentos" },
  { label: "Sobre", sectionId: "#sobre" },
  { label: "Localização", sectionId: "#localizacao" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigation = (sectionId) => {
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <nav className="navbar" aria-label="Navegação principal">
      <div className="navbar-container">
        <button
          className="navbar-logo"
          type="button"
          onClick={() => handleNavigation("#inicio")}
          aria-label="Ir para o início"
        >
          <img src={logo} alt="Dra. Jordana de Paula" className="logo-image" />
        </button>

        <button
          className="navbar-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Fechar" : "Menu"}
        </button>

        <ul
          className={`navbar-menu ${isOpen ? "is-open" : ""}`}
          id="primary-navigation"
        >
          {navItems.map((item) => (
            <li key={item.sectionId}>
              <button type="button" onClick={() => handleNavigation(item.sectionId)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="navbar-booking"
          onClick={() => handleNavigation("#contato")}
        >
          Agendar
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
