import { useState } from "react";
import { reviews } from "../data/reviews";

const googleReviewsUrl =
  "https://www.google.com/search?q=avalia%C3%A7%C3%B5es+sobre+dra.+jordana+de+paula+%E2%80%A2+dentista+rio+grande";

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
            Ver comentários no Google <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="reviews-carousel">
          <button className="review-arrow" type="button" onClick={() => move(-1)} aria-label="Comentário anterior">
            ←
          </button>
          <article className="review-card" aria-live="polite" aria-atomic="true">
            <span className="review-quote-mark" aria-hidden="true">“</span>
            <blockquote>{activeReview.text}</blockquote>
            <p className="review-author">{activeReview.name}</p>
            <p className="review-source">Comentário compartilhado no Google</p>
          </article>
          <button className="review-arrow" type="button" onClick={() => move(1)} aria-label="Próximo comentário">
            →
          </button>
        </div>

        <div className="review-dots" aria-label="Selecionar comentário">
          {reviews.map((review, index) => (
            <button
              key={review.id}
              className={index === current ? "review-dot is-active" : "review-dot"}
              type="button"
              aria-label={`Mostrar comentário ${index + 1}`}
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
