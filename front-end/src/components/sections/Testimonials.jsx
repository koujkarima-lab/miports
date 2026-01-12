import React from "react";

const Testimonials = () => {
  return (
    <section className="testimonials section">
      <h2 className="section-title" data-heading="My clients say">
        Testimonials
      </h2>

      <div className="testimonials-container container swiper">
        <div className="swiper-wrapper">
          {/* Testimonial 1 */}
          <div className="testimonial-card swiper-slide">
            <div className="testimonial-quote">
              <i className="bx bxs-quote-alt-left"></i>
            </div>

            <p className="testimonial-description">
              Working with Miriam was an absolute pleasure from start to finish.
              They took the time to truly understand our business needs and
              translated them into a stunning and highly functional website.
            </p>

            <h3 className="testimonial-date">March 30, 2025</h3>

            <div className="testimonial-profile">
              <img
                src="https://i.postimg.cc/MTr9j4Yn/client1.jpg"
                alt=""
                className="testimonial-profile-img"
              />

              <div className="testimonial-profile-data">
                <span className="testimonial-profile-name">
                  Chen Xiuying
                </span>
                <span className="testimonail-profile-detail">
                  Marketing Director
                </span>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="testimonial-card swiper-slide">
            <div className="testimonial-quote">
              <i className="bx bxs-quote-alt-left"></i>
            </div>

            <p className="testimonial-description">
              Miriam truly understood our business needs through her modern and
              sleek design, making a site incredibly user-friendly. With her
              help, we had a significant increase in engagement and customer
              sales.
            </p>

            <h3 className="testimonial-date">January 18, 2025</h3>

            <div className="testimonial-profile">
              <img
                src="https://i.postimg.cc/wvV7f8rB/client2.jpg"
                alt=""
                className="testimonial-profile-img"
              />

              <div className="testimonial-profile-data">
                <span className="testimonial-profile-name">
                  Joshua Middletown
                </span>
                <span className="testimonail-profile-detail">
                  Sales Director
                </span>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="testimonial-card swiper-slide">
            <div className="testimonial-quote">
              <i className="bx bxs-quote-alt-left"></i>
            </div>

            <p className="testimonial-description">
              I was blown away by the website Miriam created for my business!
              Miriam crafted an incredibly user-friendly experience that allows
              our customers to access information on any device. Since the
              launch, I've seen a significant increase in inquiries and
              bookings.
            </p>

            <h3 className="testimonial-date">November 29, 2024</h3>

            <div className="testimonial-profile">
              <img
                src="https://i.postimg.cc/pdP9DL0S/client3.jpg"
                alt=""
                className="testimonial-profile-img"
              />

              <div className="testimonial-profile-data">
                <span className="testimonial-profile-name">
                  Melanie Stone
                </span>
                <span className="testimonail-profile-detail">
                  Business Owner
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="swiper-pagination"></div>
      </div>
    </section>
  );
};

export default Testimonials;
