const Header = () => {
  const navLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Servicios', href: '#about' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <header className="header">
      <div className="header-content">
        <span className="header-logo">MiLanding</span>
        <nav>
          <ul className="header-nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
