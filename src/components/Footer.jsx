import { Link } from "react-router-dom";
import logo from "../assets/brand-logo-dark.png";
import { siteConfig } from "../data/site";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={logo} alt="Dra. Jordana de Paula, Cirurgiã-Dentista" />
          <p>{siteConfig.cro}</p>
        </div>

        <div className="footer-contact">
          <h2>Contato</h2>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp {siteConfig.whatsappDisplay}
          </a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            Instagram {siteConfig.instagramHandle}
          </a>
          <Link to="/privacidade">Política de privacidade</Link>
        </div>

        <div className="footer-location">
          <h2>Onde me encontrar</h2>
          <p>{siteConfig.address}</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Dra. Jordana de Paula. Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;
