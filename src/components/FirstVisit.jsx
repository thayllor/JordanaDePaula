import { WHATSAPP_URL } from "../constants/contact";

const steps = [
  {
    number: "01",
    title: "A gente conversa primeiro",
    description:
      "Antes de qualquer exame, conversamos sobre o que te trouxe até aqui, tuas experiências e o que pode deixar esse momento mais confortável.",
  },
  {
    number: "02",
    title: "Uma análise detalhada",
    description:
      "Observo dentes, gengiva e outras estruturas da boca. Com uma câmera, tu acompanhas as imagens e vês exatamente o que estou vendo em tempo real.",
  },
  {
    number: "03",
    title: "Exames (se preciso)",
    description:
      "Se alguma região precisar de uma análise mais profunda, conversamos sobre exames complementares para apoiar o diagnóstico.",
  },
  {
    number: "04",
    title: "Um plano feito em conjunto",
    description:
      "Depois da consulta, organizo as possibilidades de tratamento, conforme a prioridade do teu sorriso. Tu recebes o plano pelo WhatsApp, com orientações e explicações em áudio.",
  },
];

function FirstVisit() {
  return (
    <section className="first-visit" id="primeira-consulta">
      <div className="first-visit-container">
        <div className="first-visit-heading">
          <p className="eyebrow"><span />Tua primeira consulta</p>
          <h2>Tu vais saber o que está acontecendo em cada etapa.</h2>
          <p>
            O atendimento começa na conversa. A ideia é que tu tenhas tempo
            para perguntar, entender e decidir com segurança.
          </p>
        </div>

        <ol className="visit-steps">
          {steps.map((step) => (
            <li className="visit-step" key={step.number}>
              <span className="visit-step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Quero marcar minha primeira consulta
        </a>
      </div>
    </section>
  );
}

export default FirstVisit;
