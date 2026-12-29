import { useEffect } from "react";
import { WHATSAPP_URL } from "../constants/contact";
import { cleaningFlow } from "../data/cleaningFlow";

function TreatmentModal({ treatment, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="treatment-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">
          ×
        </button>

        <p className="eyebrow"><span />Cuidado personalizado</p>
        <h2 id="treatment-modal-title">{treatment.title}</h2>
        {treatment.id === "limpeza" ? (
          <ol className="cleaning-flow" aria-label="Etapas da limpeza dental">
            {cleaningFlow.map((step, index) => (
              <li className="cleaning-flow-step" key={step.title}>
                <span className="cleaning-flow-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="modal-description">
            {treatment.longDescription.split(/\n\s*\n/).map((paragraph, index) => (
              <p key={`${treatment.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        )}

        <div className="modal-buttons">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Conversar sobre este tratamento
          </a>
        </div>
      </div>
    </div>
  );
}

export default TreatmentModal;
