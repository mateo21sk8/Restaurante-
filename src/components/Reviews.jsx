import { Star } from 'lucide-react';
import './Reviews.css';

const reviews = [
  {
    id: 1,
    name: "Ana Martínez",
    text: "El mejor restaurante de la ciudad. La combinación de la comida y el ambiente botánico te transporta a otro lugar. La ensalada de la casa es obligatoria.",
    rating: 5,
    date: "Hace 2 semanas"
  },
  {
    id: 2,
    name: "Carlos Rivera",
    text: "Servicio impecable y platos de autor increíbles. Fui con mi pareja por nuestro aniversario y la experiencia fue mágica. Totalmente recomendado.",
    rating: 5,
    date: "Hace 1 mes"
  },
  {
    id: 3,
    name: "Laura Gómez",
    text: "El diseño del lugar es espectacular, perfecto para fotos. Además, la comida no se queda atrás, los cortes de carne son de primer nivel.",
    rating: 5,
    date: "Hace 2 meses"
  }
];

const Reviews = () => {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="text-center mb-8">
          <span className="hero-subtitle">Experiencias</span>
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card glass-panel">
              <div className="stars mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="var(--color-secondary)" color="var(--color-secondary)" />
                ))}
              </div>
              <p className="review-text mb-4">"{review.text}"</p>
              <div className="review-author">
                <span className="author-name">{review.name}</span>
                <span className="review-date">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
