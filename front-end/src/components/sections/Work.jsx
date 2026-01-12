const Work = () => {
  return (
    <section className="work section" id="work">
      <h2 className="section-title" data-heading="My Portfolio">
        Recent Works
      </h2>

      {/* Filters */}
      <div className="work-filters">
        <span className="work-item active-work">All</span>
        <span className="work-item">Web</span>
        <span className="work-item">App</span>
        <span className="work-item">Design</span>
      </div>

      {/* Works */}
      <div className="work-container container grid">
        {/* Work 1 */}
        <div className="work-card">
          <img
            src="https://i.postimg.cc/sxH7qZ3L/work-1.png"
            alt=""
            className="work-img"
          />

          <h3 className="work-title">Web Design</h3>
          <span className="work-button">
            Demo
            <i className="uil uil-arrow-right work-button-icon"></i>
          </span>
        </div>

        {/* Work 2 */}
        <div className="work-card">
          <img
            src="https://i.postimg.cc/qM9T9jvY/work-2.png"
            alt=""
            className="work-img"
          />

          <h3 className="work-title">App Design</h3>
          <span className="work-button">
            Demo
            <i className="uil uil-arrow-right work-button-icon"></i>
          </span>
        </div>

        {/* Work 3 */}
        <div className="work-card">
          <img
            src="https://i.postimg.cc/5tJ5NtwF/work-3.png"
            alt=""
            className="work-img"
          />

          <h3 className="work-title">Brand Design</h3>
          <span className="work-button">
            Demo
            <i className="uil uil-arrow-right work-button-icon"></i>
          </span>
        </div>

        {/* Work 4 */}
        <div className="work-card">
          <img
            src="https://i.postimg.cc/B6xw7d0N/work-4.png"
            alt=""
            className="work-img"
          />

          <h3 className="work-title">Web App</h3>
          <span className="work-button">
            Demo
            <i className="uil uil-arrow-right work-button-icon"></i>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Work;
