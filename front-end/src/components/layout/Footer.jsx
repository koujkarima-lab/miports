const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bg">
        <div className="footer-container container grid">
          <div>
            <h1 className="footer-title">Mariam</h1>
            <span className="footer-subtitle">Frontend Developer</span>
          </div>

          <ul className="footer-links">
            <li>
              <a href="#services" className="footer-links">Services</a>
            </li>
            <li>
              <a href="#work" className="footer-links">Work</a>
            </li>
            <li>
              <a href="#contact" className="footer-links">Contact</a>
            </li>
          </ul>

          <div className="footer-socials">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social"
            >
              <i className="uil uil-facebook-f"></i>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social"
            >
              <i className="uil uil-instagram"></i>
            </a>

            <a
              href="https://www.x.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social"
            >
              <i className="uil uil-twitter"></i>
            </a>
          </div>
        </div>

        <p className="footer-copy">
          &#169; <a href="https://codepen.io/leonam-silva-de-souza">ULTRA CODE</a>. All
          rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;

