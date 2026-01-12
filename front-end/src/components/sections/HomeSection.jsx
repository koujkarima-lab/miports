const HomeSection = () => {
  return (
    <section className="home section" id="home">
      <div className="home-container container grid">
        <div className="home-social">
          <span className="home-social-follow">Follow Me</span>

          <div className="home-social-links">
            <a
              href="https://www.facebook.com"
              target="_blank"
              className="home-social-link"
            >
              <i className="uil uil-facebook-f"></i>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              className="home-social-link"
            >
              <i className="uil uil-instagram"></i>
            </a>

            <a
              href="https://www.x.com"
              target="_blank"
              className="home-social-link"
            >
              <i className="uil uil-twitter"></i>
            </a>
          </div>
        </div>

        <div className="home-img"></div>

        <div className="home-data">
          <h1 className="home-title">Hi, I’m Mariam</h1>
          <h3 className="home-subtitle">Frontend Developer</h3>
          <p className="home-description">
            High level experience in web design and development knowledge,
            producing quality work.
          </p>

          <a href="#contact" className="button">
            <i className="uil uil-navigator button-icon"></i>
            Contact Me
          </a>
        </div>

        <div className="my-info">
          <div className="info-item">
            <i className="uil uil-whatsapp info-icon"></i>
            <div>
              <h3 className="info-title">Whatsapp</h3>
              <span className="info-subtitle">999-888-777</span>
            </div>
          </div>

          <div className="info-item">
            <i className="uil uil-envelope-edit info-icon"></i>
            <div>
              <h3 className="info-title">Email</h3>
              <span className="info-subtitle">example@mail.com</span>
            </div>
          </div>

          <div className="info-item">
            <i className="uil uil-map-marker info-icon"></i>
            <div>
              <h3 className="info-title">Location</h3>
              <span className="info-subtitle">Morocco</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
