import { WHATSAPP_URL } from "../constants/contact";

const steps = [
  {
    number: "01",
    title: "A gente conversa primeiro",
    description:
      "Antes de qualquer exame, conversamos sobre o que te trouxe até aqui, suas experiências e o que pode deixar esse momento mais confortável.",
  },
  {
    number: "02",
    title: "Uma avaliação com calma",
    description:
      "Observo dentes, gengiva e outras estruturas da boca. Com uma câmera, você acompanha as imagens e entende o que estou vendo.",
  },
  {
    number: "03",
    title: "Exames quando fazem falta",
    description:
      "Se alguma região precisar de uma análise mais profunda, conversamos sobre exames complementares para apoiar o diagnóstico.",
  },
  {
    number: "04",
    title: "Um plano feito em conjunto",
    description:
      "Depois da consulta, organizo as possibilidades e prioridades. Você recebe o plano pelo WhatsApp, com orientações e explicações em áudio.",
  },
];

function FirstVisit() {
  return (
    <section className="first-visit" id="primeira-consulta">
      <div className="first-visit-container">
        <div className="first-visit-heading">
          <p className="eyebrow"><span />Sua primeira consulta</p>
          <h2>Você vai saber o que está acontecendo em cada etapa.</h2>
          <p>
            O atendimento começa na conversa. A ideia é que você tenha tempo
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
