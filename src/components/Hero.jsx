import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/botanico_hero_1776461456678.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img src={heroImage} alt="Interior del Restaurante Botánico" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content fade-in">
        <span className="hero-subtitle">Una experiencia natural</span>
        <h1 className="hero-title">
          Gastronomía en medio de<br />
          <span className="text-secondary">la selva urbana</span>
        </h1>
        <p className="hero-description">
          Descubre un santuario donde la alta cocina se encuentra con la naturaleza. 
          Ingredientes frescos, ambiente mágico y sabores que despiertan los sentidos.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary">
            Ver el Menú <ArrowRight size={20} className="ml-2" />
          </button>
          <button className="btn btn-outline">
            Ubicación
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
