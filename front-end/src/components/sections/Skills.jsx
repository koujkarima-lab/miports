const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <h2 className="section-title" data-heading="My Abilities">
        My Experience
      </h2>

      <div className="skills-container container grid">
        {/* Frontend */}
        <div className="skills-content">
          <h3 className="skills-title">Frontend Developer</h3>

          <div className="skills-box">
            <div className="skills-group">
              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">HTML</h3>
                  <span className="skills-level">Advanced</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">CSS</h3>
                  <span className="skills-level">Advanced</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">JavaScript</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>
            </div>

            <div className="skills-group">
              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">React</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">Bootstrap</h3>
                  <span className="skills-level">Advanced</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">Git</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="skills-content">
          <h3 className="skills-title">Backend Developer</h3>

          <div className="skills-box">
            <div className="skills-group">
              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">Node JS</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">Express</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">MongoDB</h3>
                  <span className="skills-level">Basic</span>
                </div>
              </div>
            </div>

            <div className="skills-group">
              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">MySQL</h3>
                  <span className="skills-level">Basic</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">Firebase</h3>
                  <span className="skills-level">Basic</span>
                </div>
              </div>

              <div className="skills-data">
                <i className="uil uil-check-circle"></i>
                <div>
                  <h3 className="skills-name">REST API</h3>
                  <span className="skills-level">Intermediate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
