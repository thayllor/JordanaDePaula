import { useState } from "react";
import { reviews } from "../data/reviews";

const googleReviewsUrl = "https://share.google/QYgBfxNG5U9XflqL3";

function Reviews() {
  const [current, setCurrent] = useState(0);
  const activeReview = reviews[current];

  const move = (direction) => {
    setCurrent((index) => (index + direction + reviews.length) % reviews.length);
  };

  return (
    <section className="reviews" id="avaliacoes">
      <div className="reviews-container">
        <div className="reviews-heading">
          <p className="eyebrow"><span />Palavras de quem já passou por aqui</p>
          <h2>O cuidado também se conta em confiança.</h2>
          <a href={googleReviewsUrl} target="_blank" rel="noreferrer">
            Ver avaliações no Google <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="reviews-carousel">
          <button className="review-arrow" type="button" onClick={() => move(-1)} aria-label="Avaliação anterior">
            ←
          </button>
          <article className="review-card" aria-live="polite" aria-atomic="true">
            <span className="review-quote-mark" aria-hidden="true">“</span>
            <blockquote>{activeReview.text}</blockquote>
            <p className="review-author">{activeReview.name}</p>
            <p className="review-source">Avaliação compartilhada no Google</p>
          </article>
          <button className="review-arrow" type="button" onClick={() => move(1)} aria-label="Próxima avaliação">
            →
          </button>
        </div>

        <div className="review-dots" aria-label="Selecionar avaliação">
          {reviews.map((review, index) => (
            <button
              key={review.id}
              className={index === current ? "review-dot is-active" : "review-dot"}
              type="button"
              aria-label={`Mostrar avaliação ${index + 1}`}
              aria-current={index === current}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
