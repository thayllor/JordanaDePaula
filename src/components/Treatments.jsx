import { useRef, useState } from "react";
import { treatments } from "../data/treatments";
import TreatmentModal from "./TreatmentModal";
import { profile } from "../data/profile";

const treatmentGroups = [
  {
    id: "prevention",
    title: "Prevenção e cuidado diário",
    items: treatments.filter((treatment) => treatment.category === "prevention"),
  },
  {
    id: "aesthetic",
    title: "Estética e função",
    items: treatments.filter((treatment) => treatment.category === "aesthetic"),
  },
  {
    id: "clinical-surgery",
    title: "Intervenções endodônticas e Cirurgia bucal",
    items: treatments.filter(
      (treatment) => treatment.category === "clinical" || treatment.category === "surgery",
    ),
  },
];

function Treatments() {
  const [selected, setSelected] = useState(null);
  const carouselRefs = useRef({});

  const moveCarousel = (groupId, direction) => {
    const carousel = carouselRefs.current[groupId];
    if (!carousel) return;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.82,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="treatments" id="tratamentos">
        <div className="treatments-container">
          <div className="section-heading">
            <p className="eyebrow"><span />Cuidado feito para cada sorriso</p>
            <h2>Tratamentos</h2>
          </div>

          <div className="treatment-groups">
            {treatmentGroups.map((group) => (
              <section
                className="treatment-group"
                key={group.id}
                aria-labelledby={`${group.id}-title`}
              >
                <div className="treatment-group-heading">
                  <h3 id={`${group.id}-title`}>{group.title}</h3>
                  <div className="carousel-controls" aria-label={`Controles de ${group.title}`}>
                    <button
                      type="button"
                      onClick={() => moveCarousel(group.id, -1)}
                      aria-label={`Voltar em ${group.title}`}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCarousel(group.id, 1)}
                      aria-label={`Avançar em ${group.title}`}
                    >
                      →
                    </button>
                  </div>
                </div>

                <div
                  className="treatments-grid"
                  ref={(element) => { carouselRefs.current[group.id] = element; }}
                  aria-label={`Tratamentos da categoria ${group.title}`}
                  tabIndex={0}
                >
                  {group.items.map((treatment) => (
                    <article key={treatment.id} className="treatment-card">
                      <div className="treatment-content">
                        <span className="treatment-card-mark" aria-hidden="true">
                          <img src={profile.symbol} alt="" />
                        </span>
                        <h4>{treatment.title}</h4>
                        <p>{treatment.shortDescription}</p>
                      </div>
                      <button
                        className="btn-outline"
                        type="button"
                        onClick={() => setSelected(treatment)}
                      >
                        Conhecer o cuidado <span aria-hidden="true">↗</span>
                      </button>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <TreatmentModal treatment={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}

export default Treatments;
