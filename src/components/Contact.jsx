import { WHATSAPP_URL } from "../constants/contact";
import { siteConfig } from "../data/site";

function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="contact-container">
        <p className="eyebrow"><span />Vamos conversar</p>
        <h2>Teu próximo passo começa com uma conversa.</h2>
        <p className="contact-copy">
          Conta o que tu estás buscando. A gente conversa sobre a consulta e
          encontra um horário para te receber.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-light"
        >
          Chamar no WhatsApp
        </a>
        <p className="contact-location">
          <strong>Consultório</strong>
          <span>{siteConfig.address}</span>
        </p>
      </div>
    </section>
  );
}

export default Contact;
