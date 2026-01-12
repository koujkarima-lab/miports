import React from "react";

const Services = () => {
  return (
    <section className="services section" id="services">
      <h2 className="section-title" data-heading="Services">
        What I Offer
      </h2>

      <div className="services-container container grid">
        {/* Service 1 */}
        <div className="services-content">
          <div>
            <i className="uil uil-web-grid services-icon"></i>
            <h3 className="services-title">
              Web <br /> Designer
            </h3>
          </div>

          <span className="services-button">
            View More <i className="uil uil-arrow-right services-button-icon"></i>
          </span>

          <div className="services-modal">
            <div className="services-modal-content">
              <i className="uil uil-times services-modal-close"></i>

              <h3 className="services-modal-title">Web Designer</h3>
              <p className="services-modal-description">
                I offer services with more than 3 years of experience with quality
                work to clients and companies
              </p>

              <ul className="services-modal-services grid">
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    User Interface Development
                  </p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Web Page Development</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    Interactive UX/UI Creations
                  </p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    Company Brand Positioning
                  </p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    Design and Mockup of products for companies
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service 2 */}
        <div className="services-content">
          <div>
            <i className="uil uil-arrow services-icon"></i>
            <h3 className="services-title">
              UI/UX <br /> Designer
            </h3>
          </div>

          <span className="services-button">
            View More <i className="uil uil-arrow-right services-button-icon"></i>
          </span>

          <div className="services-modal">
            <div className="services-modal-content">
              <i className="uil uil-times services-modal-close"></i>

              <h3 className="services-modal-title">UI/UX Designer</h3>
              <p className="services-modal-description">
                I offer services with more than 5 years of experience with quality
                work to clients and companies
              </p>

              <ul className="services-modal-services grid">
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Usability Testing</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">User Research</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Interaction Design</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Responsive Design</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Branding & Style Guides</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Accessibility</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">A/B Testing</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service 3 */}
        <div className="services-content">
          <div>
            <i className="uil uil-edit services-icon"></i>
            <h3 className="services-title">
              Branding <br /> Designer
            </h3>
          </div>

          <span className="services-button">
            View More <i className="uil uil-arrow-right services-button-icon"></i>
          </span>

          <div className="services-modal">
            <div className="services-modal-content">
              <i className="uil uil-times services-modal-close"></i>

              <h3 className="services-modal-title">Branding Designer</h3>
              <p className="services-modal-description">
                I offer services with more than 2 years of experience with quality
                work to clients and companies
              </p>

              <ul className="services-modal-services grid">
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Competitive Analysis</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Accessibility Design</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Project Management</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    Iteration and Refinement
                  </p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">Presenting Designs</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">User Research</p>
                </li>
                <li className="services-modal-service">
                  <i className="uil uil-check-circle services-modal-icon"></i>
                  <p className="services-modal-info">
                    Surveys & Questionnaires
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
