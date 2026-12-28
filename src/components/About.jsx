import { profile } from "../data/profile";
import { siteConfig } from "../data/site";

function About() {
  return (
    <section className="about" id="sobre">
      <div className="about-container">
        <div className="about-image">
          <img src={profile.aboutPhoto} alt={profile.aboutPhotoAlt} loading="lazy" />
        </div>

        <div className="about-content">
          <p className="eyebrow"><span />Um encontro de cuidado</p>
          <h2>Tu não precisas ter pressa para cuidar do teu sorriso.</h2>
          <p>{profile.biography}</p>
          <p className="professional-registration">{siteConfig.cro}</p>

          <ul className="about-highlights">
            {profile.highlights.map((highlight) => (
              <li className="highlight" key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
