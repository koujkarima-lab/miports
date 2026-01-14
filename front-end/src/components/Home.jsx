import Sidebar from "./layout/Sidebar";
import Footer from "./layout/Footer";
import Contact from "./sections/Contact";
import About from "./sections/About";
import HomeSection from "./sections/HomeSection";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";
import MultiImageUpload from "./sections/MultiImageUpload";



import React, { useEffect } from 'react'

const Home = () => {
  useEffect(() => {
    // Toggling Skill Tabs
    const tabs = document.querySelectorAll('[data-target]');
    const tabContent = document.querySelectorAll('[data-content]');

    const tabsClickHandlers = [];
    tabs.forEach(tab => {
      const handler = () => {
        const target = document.querySelector(tab.dataset.target);

        tabContent.forEach(tabContents => {
          tabContents.classList.remove('skills-active');
        });

        if (target) target.classList.add('skills-active');

        tabs.forEach(tb => {
          tb.classList.remove('skills-active');
        });

        tab.classList.add('skills-active');
      };
      tab.addEventListener('click', handler);
      tabsClickHandlers.push({ tab, handler });
    });

    // Mix it up Sorting (init only if mixitup is available)
    let mixerPortfolio = null;
    try {
      if (window.mixitup) {
        mixerPortfolio = window.mixitup('.work-container', {
          selectors: { target: '.work-card' },
          animation: { duration: 300 }
        });
      }
    } catch (e) {
      // ignore if mixitup isn't present
    }

    // Active link changing
    const linkWork = document.querySelectorAll('.work-item');
    const activeWorkHandler = function(e) {
      linkWork.forEach(l => l.classList.remove('active-work'));
      e.currentTarget.classList.add('active-work');
    };
    linkWork.forEach(l => l.addEventListener('click', activeWorkHandler));

    // Portfolio Popup
    const portfolioClickHandler = (e) => {
      if (e.target.classList.contains('work-button')){
        togglePortfolioPopup();
        portfolioItemDetails(e.target.parentElement);
      }
    };
    document.addEventListener('click', portfolioClickHandler);

    function togglePortfolioPopup() {
      const popup = document.querySelector('.portfolio-popup');
      if (popup) popup.classList.toggle('open');
    }

    const portfolioClose = document.querySelector('.portfolio-popup-close');
    const portfolioCloseHandler = () => togglePortfolioPopup();
    if (portfolioClose) portfolioClose.addEventListener('click', portfolioCloseHandler);

    function portfolioItemDetails(portfolioItem) {
      const imgEl = document.querySelector('.pp-thumbnail img');
      const subtitleEl = document.querySelector('.portfolio-popup-subtitle span');
      const bodyEl = document.querySelector('.portfolio-popup-body');
      if (imgEl) imgEl.src = portfolioItem.querySelector('.work-img')?.src || '';
      if (subtitleEl) subtitleEl.innerHTML = portfolioItem.querySelector('.work-title')?.innerHTML || '';
      if (bodyEl) bodyEl.innerHTML = portfolioItem.querySelector('.portfolio-item-details')?.innerHTML || '';
    }

    // Services Popup
    const modalViews = document.querySelectorAll('.services-modal');
    const modelBtns = document.querySelectorAll('.services-button');
    const modalCloses = document.querySelectorAll('.services-modal-close');

    const modelBtnHandlers = [];
    modelBtns.forEach((modelBtn, i) => {
      const handler = () => {
        if (modalViews[i]) modalViews[i].classList.add('active-modal');
      };
      modelBtn.addEventListener('click', handler);
      modelBtnHandlers.push({ modelBtn, handler });
    });

    const modalCloseHandlers = [];
    modalCloses.forEach((modalClose) => {
      const handler = () => {
        modalViews.forEach((modalView) => {
          modalView.classList.remove('active-modal');
        });
      };
      modalClose.addEventListener('click', handler);
      modalCloseHandlers.push({ modalClose, handler });
    });

    // Swiper Testimonial (init only if available)
    if (window.Swiper) {
      new window.Swiper(".testimonials-container", {
        spaceBetween: 24,
        loop: true,
        grabCursor: true,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: { 576: { slidesPerView: 2 }, 768: { slidesPerView: 2, spaceBetween: 48 } }
      });
    }

    // Input Animation
    const inputs = document.querySelectorAll('.input');
    const focusHandlers = [];
    const blurHandlers = [];
    inputs.forEach((input) => {
      const focusFunc = function() {
        let parent = this.parentNode;
        parent.classList.add('focus');
      };
      const blurFunc = function() {
        let parent = this.parentNode;
        if(this.value == "") {
          parent.classList.remove('focus');
        }
      };
      input.addEventListener('focus', focusFunc);
      input.addEventListener('blur', blurFunc);
      focusHandlers.push({ input, focusFunc });
      blurHandlers.push({ input, blurFunc });
    });

    // Scroll Section Active Link
    const sections = document.querySelectorAll('section[id]');
    function navHighlighter() {
      let scrollY = window.pageYOffset;
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id');

        const navLink = document.querySelector('.nav-menu a[href*=' + sectionId + ']');
        if (navLink) {
          if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active-link');
          }else {
            navLink.classList.remove('active-link');
          }
        }
      });
    }
    window.addEventListener('scroll', navHighlighter);

    // Activating Sidebar
    const navMenu = document.getElementById('sidebar');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');

    const navToggleHandler = () => { if(navMenu) navMenu.classList.add('show-sidebar'); };
    const navCloseHandler = () => { if(navMenu) navMenu.classList.remove('show-sidebar'); };

    if(navToggle) navToggle.addEventListener('click', navToggleHandler);
    if(navClose) navClose.addEventListener('click', navCloseHandler);

    // Cleanup on unmount
    return () => {
      tabsClickHandlers.forEach(({tab, handler}) => tab.removeEventListener('click', handler));
      try { if(mixerPortfolio && mixerPortfolio.destroy) mixerPortfolio.destroy(true); } catch(e) {}
      linkWork.forEach(l => l.removeEventListener('click', activeWorkHandler));
      document.removeEventListener('click', portfolioClickHandler);
      if (portfolioClose) portfolioClose.removeEventListener('click', portfolioCloseHandler);
      modelBtnHandlers.forEach(({modelBtn, handler}) => modelBtn.removeEventListener('click', handler));
      modalCloseHandlers.forEach(({modalClose, handler}) => modalClose.removeEventListener('click', handler));
      focusHandlers.forEach(({input, focusFunc}) => input.removeEventListener('focus', focusFunc));
      blurHandlers.forEach(({input, blurFunc}) => input.removeEventListener('blur', blurFunc));
      window.removeEventListener('scroll', navHighlighter);
      if(navToggle) navToggle.removeEventListener('click', navToggleHandler);
      if(navClose) navClose.removeEventListener('click', navCloseHandler);
    };
  }, []);

  return (
    <>
        <div className="nav-toggle" id="nav-toggle">
        <i className="uil uil-bars"></i>
    </div>

    <Sidebar />
    <main className="main">
        <HomeSection />
        <About />
        <Skills />
        <Work />
        <section style={{ padding: "40px" }}>
        <h2>Upload Images</h2>
        <MultiImageUpload />
      </section>
       <Services />
       <Testimonials />
       <Contact />
    </main>
    <Footer />
    </>
  )
}

export default Home