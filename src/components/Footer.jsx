const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <ul className="footer-social">
          <li>
            <a href="#" aria-label="Twitter">
              Twitter
            </a>
          </li>
          <li>
            <a href="#" aria-label="Instagram">
              Instagram
            </a>
          </li>
          <li>
            <a href="#" aria-label="LinkedIn">
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="footer-copy">
          &copy; {currentYear} MiLanding. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
