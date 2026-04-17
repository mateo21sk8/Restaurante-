import dish1 from '../assets/botanico_dish1_1776461471515.png';
import dish2 from '../assets/botanico_dish2_1776461484257.png';
import './MenuHighlights.css';

const dishes = [
  {
    id: 1,
    name: "Ensalada Botánica de la Casa",
    description: "Hojas verdes frescas, flores comestibles, vegetales asados con vinagreta de la casa.",
    price: "$14",
    image: dish1,
    popular: true
  },
  {
    id: 2,
    name: "Corte Prime con Puré de Hierbas",
    description: "Corte perfectamente asado acompañado de espárragos y nuestro puré verde artesanal.",
    price: "$32",
    image: dish2,
    popular: true
  }
];

const MenuHighlights = () => {
  return (
    <section className="section menu-highlights" id="menu">
      <div className="container">
        <div className="text-center mb-8">
          <span className="hero-subtitle">Nuestra Oferta</span>
          <h2 className="section-title">Platos Especiales</h2>
          <p className="section-description">
            Descubre los favoritos de nuestros clientes, preparados con ingredientes locales y pasión.
          </p>
        </div>

        <div className="menu-grid">
          {dishes.map((dish) => (
            <div key={dish.id} className="menu-card glass-panel">
              <div className="menu-image">
                <img src={dish.image} alt={dish.name} />
                {dish.popular && <span className="badge">Más Pedido</span>}
              </div>
              <div className="menu-info">
                <div className="menu-header">
                  <h3>{dish.name}</h3>
                  <span className="price">{dish.price}</span>
                </div>
                <p className="menu-desc">{dish.description}</p>
                <button className="btn btn-outline w-full mt-4">Agregar al Pedido</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: 'var(--space-8)' }}>
          <button className="btn btn-primary">Ver Menú Completo</button>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
