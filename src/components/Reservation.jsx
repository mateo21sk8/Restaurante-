import React, { useState } from 'react';
import './Reservation.css';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Reservation Data:', formData);
    setSubmitted(true);
    // Reset form after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '2',
        requests: ''
      });
    }, 5000);
  };

  return (
    <section className="reservation" id="reservations">
      <div className="reservation-container">
        <div className="reservation-header">
          <h2 className="section-title">Reserva tu Mesa</h2>
          <p className="section-subtitle">Únete a nosotros para una experiencia gastronómica inolvidable</p>
        </div>

        {submitted ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>¡Reserva Recibida!</h3>
            <p>Gracias, {formData.name}. Hemos recibido tu solicitud para el {formData.date} a las {formData.time}. Te contactaremos pronto para confirmar.</p>
          </div>
        ) : (
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Nombre Completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">Fecha</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Hora</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="guests">Número de Personas</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Persona' : 'Personas'}</option>
                  ))}
                  <option value="9+">Más de 8 personas</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="requests">Solicitudes Especiales (Opcional)</label>
                <textarea
                  id="requests"
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="Alergias, celebraciones, etc."
                  rows="3"
                ></textarea>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Confirmar Reserva
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Reservation;
