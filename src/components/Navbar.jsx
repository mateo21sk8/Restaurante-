import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          Restaurante <span>Botánico</span>
        </a>

        <div className="nav-links desktop-only">
          <a href="#about">Nosotros</a>
          <a href="#menu">Menú</a>
          <a href="#gallery">Galería</a>
          <a href="#reviews">Reseñas</a>
        </div>

        <div className="nav-actions desktop-only">
          <button className="btn btn-primary">Reservar Mesa</button>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu glass-panel">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Nosotros</a>
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>Menú</a>
          <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>Galería</a>
          <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Reseñas</a>
          <button className="btn btn-primary w-full mt-4">Reservar Mesa</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
