import { useEffect, useRef, useState } from "react";
import { treatments } from "../data/treatments";
import TreatmentModal from "./TreatmentModal";
import { profile } from "../data/profile";

const treatmentGroups = [
  {
    id: "prevention",
    title: "Prevenção e cuidado diário",
    description: "Cuidado atento à saúde da boca e ao teu conforto.",
    items: treatments.filter((treatment) => treatment.category === "prevention"),
  },
  {
    id: "aesthetic",
    title: "Estética e função",
    description: "Possibilidades pensadas para saúde, função e harmonia.",
    items: treatments.filter((treatment) => treatment.category === "aesthetic"),
  },
  {
    id: "clinical-surgery",
    title: "Cuidados clínicos e cirurgia oral",
    description: "Avaliação e planejamento individual para cada necessidade.",
    items: treatments.filter(
      (treatment) => treatment.category === "clinical" || treatment.category === "surgery",
    ),
  },
];

function Treatments() {
  const [selected, setSelected] = useState(null);
  const [portalPhase, setPortalPhase] = useState("idle");
  const portalRef = useRef(null);
  const portalStarted = useRef(false);
  const carouselRefs = useRef({});

  useEffect(() => {
    const portal = portalRef.current;
    if (!portal) return undefined;
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    if (mobileQuery.matches) {
      portalStarted.current = true;
      setPortalPhase("content");
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      setPortalPhase("content");
      return undefined;
    }

    const timers = [];
    let observer;
    const showMobileContent = () => {
      if (!mobileQuery.matches || portalStarted.current) return;
      portalStarted.current = true;
      observer?.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      setPortalPhase("content");
    };
    observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || portalStarted.current) return;

      portalStarted.current = true;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPortalPhase("content");
        return;
      }

      setPortalPhase("showing");
      timers.push(window.setTimeout(() => setPortalPhase("opening"), 470));
      timers.push(window.setTimeout(() => setPortalPhase("mouth-away"), 1050));
      timers.push(window.setTimeout(() => setPortalPhase("content"), 1920));
    }, { threshold: 0.9 });

    observer.observe(portal.querySelector(".treatment-mouth svg") || portal);
    mobileQuery.addEventListener("change", showMobileContent);
    return () => {
      mobileQuery.removeEventListener("change", showMobileContent);
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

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
            <p className="treatments-subtitle">
              Cada indicação começa com uma conversa e uma avaliação cuidadosa.
            </p>
          </div>
            <div ref={portalRef} className={`treatment-portal phase-${portalPhase}`}>
            <div className="treatment-mouth" aria-hidden="true">
              <svg viewBox="0 0 900 440" role="presentation">
                <path className="mouth-cavity" d="M62 220 C72 142 195 96 450 96 C705 96 828 142 838 220 C828 298 705 344 450 344 C195 344 72 298 62 220Z" />
                <g className="mouth-upper-jaw">
                  <g className="mouth-upper-teeth">
                    {Array.from({ length: 9 }, (_, index) => {
                      const x = 195 + index * 57;
                      return <path key={`upper-${index}`} d={`M${x} 158 Q${x + 27} 148 ${x + 54} 158 L${x + 49} 212 Q${x + 27} 226 ${x + 5} 212Z`} />;
                    })}
                  </g>
                  <path className="mouth-upper-lip" d="M34 220 C70 172 155 112 250 100 C320 90 370 122 410 138 C425 125 438 116 450 116 C462 116 475 125 490 138 C530 122 580 90 650 100 C745 112 830 172 866 220 C740 200 690 184 620 194 C560 202 515 220 485 222 C470 223 460 220 450 218 C440 220 430 223 415 222 C385 220 340 202 280 194 C210 184 160 200 34 220Z" />
                </g>
                <g className="mouth-lower-jaw">
                  {Array.from({ length: 9 }, (_, index) => {
                    const x = 195 + index * 57;
                    return <path className="mouth-lower-tooth" key={`lower-${index}`} d={`M${x} 282 Q${x + 27} 292 ${x + 54} 282 L${x + 49} 228 Q${x + 27} 214 ${x + 5} 228Z`} />;
                  })}
                  <path className="mouth-tongue" d="M190 285 C270 215 630 215 710 285 C650 350 250 350 190 285Z" />
                  <path className="mouth-lower-lip" d="M34 220 C110 245 190 270 280 282 C350 292 405 285 450 282 C495 285 550 292 620 282 C710 270 790 245 866 220 C800 320 720 370 620 382 C540 398 485 404 450 404 C415 404 360 398 280 382 C180 370 100 320 34 220Z" />
                </g>
              </svg>
            </div>
            <div className="treatment-content-clip" id="treatment-portal-content" aria-hidden={portalPhase !== "content"} inert={portalPhase !== "content"}>
              <div className="treatment-content-grow">
                <div className="treatment-groups">
                  {treatmentGroups.map((group) => (
                    <section
                      className="treatment-group"
                      key={group.id}
                      aria-labelledby={`${group.id}-title`}
                    >
                      <div className="treatment-group-heading">
                        <div>
                          <h3 id={`${group.id}-title`}>{group.title}</h3>
                          <p>{group.description}</p>
                        </div>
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
            </div>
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
