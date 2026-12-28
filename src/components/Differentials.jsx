import { differentials } from "../data/differentials";

function Differentials() {
  return (
    <section className="differentials" id="diferenciais">
      <div className="differentials-container">
        <div className="section-heading">
          <p className="eyebrow"><span />O jeito de cuidar</p>
          <h2>Informação e conforto em cada etapa.</h2>
        </div>

        <div className="differentials-grid">
          {differentials.map((differential) => (
            <article className="differential-card" key={differential.id}>
              <h3>{differential.title}</h3>
              <p>{differential.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Differentials;
