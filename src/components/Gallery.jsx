import gallery1 from '../assets/botanico_gallery1_1776461688554.png';
import gallery2 from '../assets/botanico_gallery2_1776461700922.png';
import hero from '../assets/botanico_hero_1776461456678.png';
import './Gallery.css';

const Gallery = () => {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="text-center mb-8">
          <span className="hero-subtitle">Ambiente</span>
          <h2 className="section-title">Nuestros Espacios</h2>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item large">
            <img src={gallery1} alt="Terraza del restaurante" />
            <div className="gallery-overlay">
              <span>Terraza Botánica</span>
            </div>
          </div>
          
          <div className="gallery-item">
            <img src={hero} alt="Interior del restaurante" />
            <div className="gallery-overlay">
              <span>Salón Principal</span>
            </div>
          </div>
          
          <div className="gallery-item">
            <img src={gallery2} alt="Barra del restaurante" />
            <div className="gallery-overlay">
              <span>Bar de Autor</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
