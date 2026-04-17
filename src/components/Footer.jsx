import { MapPin, Phone, Mail, Camera, Share2, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#" className="logo mb-4" style={{ display: 'inline-block' }}>
            Restaurante <span>Botánico</span>
          </a>
          <p className="footer-desc mb-6">
            Una experiencia gastronómica inmersiva donde la naturaleza y el sabor se encuentran.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram"><Camera /></a>
            <a href="#" aria-label="Facebook"><Share2 /></a>
            <a href="#" aria-label="Twitter"><MessageCircle /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><a href="#home">Inicio</a></li>
            <li><a href="#about">Nosotros</a></li>
            <li><a href="#menu">Menú</a></li>
            <li><a href="#gallery">Galería</a></li>
            <li><a href="#reviews">Reseñas</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contacto</h3>
          <ul>
            <li>
              <MapPin size={20} className="contact-icon" />
              <span>Av. Principal 123, Distrito Gastronómico</span>
            </li>
            <li>
              <Phone size={20} className="contact-icon" />
              <span>+1 234 567 8900</span>
            </li>
            <li>
              <Mail size={20} className="contact-icon" />
              <span>reservas@restaurantebotanico.com</span>
            </li>
          </ul>
        </div>

        <div className="footer-hours">
          <h3>Horarios</h3>
          <ul>
            <li><span>Lunes - Jueves:</span> 12:00 PM - 10:00 PM</li>
            <li><span>Viernes - Sábado:</span> 12:00 PM - 11:30 PM</li>
            <li><span>Domingo:</span> 12:00 PM - 9:00 PM</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Restaurante Botánico. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
