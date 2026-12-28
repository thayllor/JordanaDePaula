import { WHATSAPP_URL } from "../constants/contact";

function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="contact-container">
        <p className="eyebrow"><span />Vamos cuidar de ti</p>
        <h2>Teu próximo passo começa com uma conversa.</h2>
        <p className="contact-copy">
          Me conta o que tu estás buscando, a gente conversa sobre isso e
          encontramos o melhor horário para te receber.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-light"
        >
          Fale comigo no Whats
        </a>
        <p className="contact-location">
          Atendimento particular, com horário agendado.
        </p>
      </div>
    </section>
  );
}

export default Contact;
