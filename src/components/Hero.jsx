import { WHATSAPP_URL } from "../constants/contact";
import { profile } from "../data/profile";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span />Odontologia com acolhimento</p>
          <p className="hero-subtitle">{profile.title} · Centro de Rio Grande, RS</p>
          <h1 className="hero-title">Um cuidado que começa por te ouvir.</h1>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-buttons">
          <a href="#primeira-consulta" className="btn btn-secondary">
            Como funciona a consulta
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Agendar Consulta
          </a>
          </div>

          <div className="hero-note">
            <img src={profile.symbol} alt="" aria-hidden="true" />
            <span>Para cada diva ou divo, um plano construído em conjunto.</span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo-backdrop" />
          <img src={profile.photo} alt={profile.photoAlt} className="hero-image" />
          <img className="hero-tooth-float" src={profile.symbol} alt="" aria-hidden="true" />
          <div className="hero-photo-caption">
            <span>Jordana de Paula</span>
            <small>Cirurgiã-Dentista · CRO RS 33647</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
