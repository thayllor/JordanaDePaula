import { useEffect, useState } from "react";
import consultationRoom from "../assets/consultorio/consultorio1.jpeg";
import treatmentRoom from "../assets/consultorio/consultorio2.jpeg";

const photos = [
  {
    src: treatmentRoom,
    alt: "Sala de atendimento odontológico do consultório",
  },
  {
    src: consultationRoom,
    alt: "Mesa e cadeiras do espaço de consulta",
  },
];

function OfficeGallery() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActivePhoto(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [activePhoto]);

  return (
    <section className="office-gallery" id="consultorio">
      <div className="office-gallery-container">
        <div className="section-heading">
          <p className="eyebrow"><span />Nosso espaço</p>
          <h2>Consultório</h2>
        </div>

        <div className="office-gallery-grid">
          {photos.map((photo) => (
            <button
              className="office-gallery-photo"
              key={photo.src}
              type="button"
              aria-label={`Ampliar: ${photo.alt}`}
              onClick={() => setActivePhoto(photo)}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="office-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada: ${activePhoto.alt}`}
          onClick={() => setActivePhoto(null)}
          onMouseLeave={() => setActivePhoto(null)}
        >
          <button
            className="office-lightbox-close"
            type="button"
            aria-label="Fechar imagem ampliada"
            onClick={() => setActivePhoto(null)}
          >
            ×
          </button>
          <img
            className="office-lightbox-image"
            src={activePhoto.src}
            alt={activePhoto.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default OfficeGallery;
