import { useState } from 'react';

const initialForm = { name: '', email: '', message: '' };

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'El nombre es obligatorio.';
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(form.name.trim())) {
      newErrors.name = 'El nombre solo puede contener letras';
    }

    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio.';
    } else if (!isValidEmail(form.email.trim())) {
      newErrors.email = 'Ingresá un email válido.';
    }

    if (!form.message.trim()) {
      newErrors.message = 'El mensaje es obligatorio.';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setFeedback({ type: 'error', text: 'Corregí los campos marcados.' });
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        await response.json();
      }
    } catch {
      // /api/contacto es ficticia — se espera error de red en demo
    }

    setFeedback({
      type: 'success',
      text: '¡Mensaje enviado con éxito!',
    });
    setForm(initialForm);
    setLoading(false);
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contacto</h2>
      <div className="contact-form-wrapper">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`form-input${errors.name ? ' error' : ''}`}
              placeholder="Tu nombre"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="form-error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-input${errors.email ? ' error' : ''}`}
              placeholder="tu@email.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="form-error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="message">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              className={`form-textarea${errors.message ? ' error' : ''}`}
              placeholder="Escribí tu mensaje..."
              value={form.message}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="form-error-text">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar'}
          </button>
        </form>

        {feedback && (
          <p
            className={`form-feedback${feedback.type === 'success' ? ' success' : ' error'}`}
          >
            {feedback.text}
          </p>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
