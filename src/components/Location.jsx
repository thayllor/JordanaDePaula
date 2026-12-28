import locationPhoto from "../assets/imagem-exterior.jpeg";

const mapCoordinates = "-32.032359,-52.0946934";
const mapEmbedUrl = `https://maps.google.com/maps?output=embed&q=${encodeURIComponent(mapCoordinates)}&z=15`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapCoordinates)}`;

function Location() {
  return (
    <section className="location" id="localizacao">
      <div className="location-container">
        <div className="location-heading">
          <p className="eyebrow"><span />Como chegar</p>
          <h2>Consultório no Centro de Rio Grande</h2>
          <p>Rua Zalony, 160 · Edifício Le Grand · Sala 607</p>
          <a className="location-directions" href={mapLink} target="_blank" rel="noreferrer">
            Abrir rota no Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="location-media">
          <figure className="location-photo">
            <img src={locationPhoto} alt="Fachada do Edifício Le Grand, na Rua Zalony, 160" loading="lazy" />
            <figcaption>Edifício Le Grand · Rua Zalony, 160</figcaption>
          </figure>
          <div className="location-map">
            <iframe
              src={mapEmbedUrl}
              title="Mapa do consultório da Dra. Jordana no Centro de Rio Grande"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
