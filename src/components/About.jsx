import reactIcon from '../assets/react.svg';

const cards = [
  {
    title: 'Rápido',
    text: 'Sitios optimizados que cargan en milisegundos, mejorando tu SEO y experiencia de usuario.',
  },
  {
    title: 'Responsive',
    text: 'Diseño adaptable a cualquier dispositivo: móvil, tablet o escritorio, sin perder calidad.',
  },
  {
    title: 'Personalizado',
    text: 'Cada proyecto es único. Diseñamos a medida según la identidad de tu marca.',
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title">¿Por qué elegirnos?</h2>
      <p className="about-description">
        Combinamos diseño moderno con las mejores tecnologías para entregarte una
        landing page que convierta visitantes en clientes.
      </p>
      <div className="about-grid">
        {cards.map((card) => (
          <div key={card.title} className="about-card">
            <div className="about-card-icon">
              <img src={reactIcon} alt="" className="about-icon-img" />
            </div>
            <h3 className="about-card-title">{card.title}</h3>
            <p className="about-card-text">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
