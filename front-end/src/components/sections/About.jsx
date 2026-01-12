const About = () => {
  return (
    <>
      {/* ===== ABOUT ===== */}
      <section className="about section" id="about">
        <h2 className="section-title" data-heading="My Intro">
          About me
        </h2>

        <div className="about-container container grid">
          <img
            src="https://i.postimg.cc/W1YZxTpJ/about-img.jpg"
            alt=""
            className="about-img"
          />

          <div className="about-data">
            <h3 className="about-heading">
              Hi, I'm Mariam Wallas, based in Canada
            </h3>

            <p className="about-description">
              I'm a web developer, with extensive knowledge and years of
              experience, working with quality work in web technologies, UI and
              UX design
            </p>

            <div className="about-info">
              <div className="about-box">
                <i className="uil uil-award about-icon"></i>
                <h3 className="about-title">Experience</h3>
                <span className="about-subtitle">10 + Years</span>
              </div>

              <div className="about-box">
                <i className="uil uil-suitcase-alt about-icon"></i>
                <h3 className="about-title">Completed</h3>
                <span className="about-subtitle">60 + Projects</span>
              </div>

              <div className="about-box">
                <i className="uil uil-headphones-alt about-icon"></i>
                <h3 className="about-title">Support</h3>
                <span className="about-subtitle">Online 24/7</span>
              </div>
            </div>

            <a href="#contact" className="button">
              <i className="uil uil-navigator button-icon"></i>
              Contact me
            </a>
          </div>
        </div>
      </section>

      {/* ===== QUALIFICATION ===== */}
      <section className="qualification section">
        <h2 className="section-title" data-heading="My Journey">
          Qualifications
        </h2>

        <div className="qualification-container container grid">
          {/* Education */}
          <div className="education">
            <h3 className="qualification-title">
              <i className="uil uil-graduation-cap"></i>
              Education
            </h3>

            <div className="timeline">
              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  XYZ University (Sometown, NJ)
                </h3>
                <p className="timeline-text">BFA in Graphic Design</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2011 - 2013
                </span>
              </div>

              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  ABC University (Sometown, NJ)
                </h3>
                <p className="timeline-text">Diploma in Web Design</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2013 - 2015
                </span>
              </div>

              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  KLM University (Sometown, NJ)
                </h3>
                <p className="timeline-text">BS in Web Development</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2015 - 2017
                </span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="experience">
            <h3 className="qualification-title">
              <i className="uil uil-suitcase"></i>
              Experience
            </h3>

            <div className="timeline">
              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  Copalopa Inc. (Sometown, NJ)
                </h3>
                <p className="timeline-text">Lead / Senior UX Designer</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2018 - Present
                </span>
              </div>

              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  Gabogle Inc. (Sometown, NJ)
                </h3>
                <p className="timeline-text">Web site / UX Designer</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2015 - 2018
                </span>
              </div>

              <div className="timeline-item">
                <div className="circle-dot"></div>
                <h3 className="timeline-title">
                  Copalopa Inc. (Sometown, NJ)
                </h3>
                <p className="timeline-text">Junior UX Designer</p>
                <span className="timeline-date">
                  <i className="uil uil-calendar-alt"></i>
                  2013 - 2015
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
