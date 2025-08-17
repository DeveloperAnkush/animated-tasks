import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'swiper/css';
import 'swiper/css/navigation';
import './ServiceSection.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const ServiceSection = () => {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  // Service data - exact same as original
  const services = [
    {
      id: 1,
      title: "Product Design",
      description: "Mouno provide best digital product design for firms who are launching new products. We have best designers here",
      link: "https://demo.casethemes.net/mouno/service/product-design/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M53 27.0028C53 21.8373 51.491 16.8583 48.637 12.5857C50.6489 9.47734 51.881 5.8999 52.1805 2.16422C52.1918 2.02858 52.141 1.8986 52.0449 1.80252C51.9488 1.70644 51.8188 1.65558 51.6832 1.66688C47.9362 1.96642 44.3475 3.20976 41.2278 5.23867C37.0004 2.46941 32.0836 1 27.0028 1C21.9221 1 17.0052 2.46375 12.7722 5.23867C9.65819 3.20976 6.0638 1.96642 2.31681 1.66688C2.18118 1.65558 2.04554 1.70644 1.95511 1.80252C1.85904 1.8986 1.81382 2.02858 1.81948 2.16422C2.11901 5.8999 3.35105 9.47734 5.363 12.5857C2.50897 16.8583 1 21.8373 1 27.0028C1 32.1062 2.47506 37.0287 5.26693 41.2674C3.31149 44.3362 2.11336 47.8627 1.81948 51.5362C1.80817 51.6719 1.85904 51.8019 1.95511 51.8979C2.03989 51.9827 2.15857 52.0336 2.27725 52.0336C2.28856 52.0336 2.29986 52.0336 2.31116 52.0336C5.96772 51.7397 9.48299 50.5529 12.5405 48.6144C16.8244 51.4854 21.8147 53.0057 26.9972 53.0057C32.1797 53.0057 37.17 51.4854 41.4539 48.6144C44.517 50.5529 48.0266 51.7397 51.6888 52.0336C51.7001 52.0336 51.7114 52.0336 51.7227 52.0336C51.8414 52.0336 51.9601 51.9884 52.0449 51.8979C52.141 51.8019 52.1862 51.6719 52.1805 51.5362C51.8866 47.8627 50.6885 44.3362 48.7331 41.2674C51.5249 37.0287 53 32.1005 53 27.0028Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
        </svg>
      )
    },
    {
      id: 2,
      title: "Graphics Design",
      description: "Mouno's objective is to reach the firm in such a level from where we can create opportunity for young professionals.",
      link: "https://demo.casethemes.net/mouno/service/graphics-design/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M27 1C12.6406 1 1 12.6406 1 27C1 41.3594 12.6406 53 27 53C41.3594 53 53 41.3594 53 27C53 12.6406 41.3594 1 27 1ZM27 49C14.8438 49 5 39.1562 5 27C5 14.8438 14.8438 5 27 5C39.1562 5 49 14.8438 49 27C49 39.1562 39.1562 49 27 49Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M27 13C19.2812 13 13 19.2812 13 27C13 34.7188 19.2812 41 27 41C34.7188 41 41 34.7188 41 27C41 19.2812 34.7188 13 27 13ZM27 37C21.4844 37 17 32.5156 17 27C17 21.4844 21.4844 17 27 17C32.5156 17 37 21.4844 37 27C37 32.5156 32.5156 37 27 37Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Database Design",
      description: "Mouno provide best digital product design for firms who are launching new products. We have best designers here",
      link: "https://demo.casethemes.net/mouno/service/database-design/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M45 9H9C6.79086 9 5 10.7909 5 13V41C5 43.2091 6.79086 45 9 45H45C47.2091 45 49 43.2091 49 41V13C49 10.7909 47.2091 9 45 9Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M13 17H41V37H13V17Z" fill="none" stroke="currentcolor" strokeWidth="1"/>
          <path d="M17 21H37V25H17V21Z" fill="currentcolor"/>
          <path d="M17 29H29V33H17V29Z" fill="currentcolor"/>
        </svg>
      )
    },
    {
      id: 4,
      title: "3D Modeling",
      description: "Mouno provide best digital product design for firms who are launching new products. We have best 3D artists here",
      link: "https://demo.casethemes.net/mouno/service/3d-modeling/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M27 5L35 17H19L27 5Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M27 49L19 37H35L27 49Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M5 27L17 19V35L5 27Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M49 27L37 35V19L49 27Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
        </svg>
      )
    },
    {
      id: 5,
      title: "Software Moduling",
      description: "Mouno provide best digital product design for firms who are launching new products. We have best designers here",
      link: "https://demo.casethemes.net/mouno/service/software-moduling/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 9H21V21H9V9Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M33 9H45V21H33V9Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M9 33H21V45H9V33Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M33 33H45V45H33V33Z" fill="currentcolor" stroke="currentcolor" strokeWidth="0.5"/>
          <path d="M25 13H29V17H25V13Z" fill="currentcolor"/>
          <path d="M13 25H17V29H13V25Z" fill="currentcolor"/>
          <path d="M37 25H41V29H37V25Z" fill="currentcolor"/>
          <path d="M25 37H29V41H25V37Z" fill="currentcolor"/>
        </svg>
      )
    },
    {
      id: 6,
      title: "Digital marketing",
      description: "Mouno provide best digital product design for firms who are launching new products. We have best designers here",
      link: "https://demo.casethemes.net/mouno/service/digital-marketing/",
      icon: (
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M27 1L49 13.5V40.5L27 53L5 40.5V13.5L27 1Z" fill="none" stroke="currentcolor" strokeWidth="1"/>
          <path d="M27 1V27M27 27L49 13.5M27 27L5 13.5M27 27V53" stroke="currentcolor" strokeWidth="1"/>
          <circle cx="27" cy="27" r="3" fill="currentcolor"/>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const initAnimations = () => {
      // Initialize scroll animations with Intersection Observer
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const element = entry.target;
              const delay = parseInt(element.dataset.animationDelay) || 0;
              
              setTimeout(() => {
                element.classList.add('animated');
                
                // Handle highlight word animations
                const highlightWords = element.querySelectorAll('.highlight-word');
                highlightWords.forEach((word, index) => {
                  setTimeout(() => {
                    word.style.setProperty('--after-scale', '1');
                  }, index * 200 + 300);
                });
              }, delay);
              
              observer.unobserve(element);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      // Observe animation elements
      const animationElements = sectionRef.current?.querySelectorAll('.simple-fade-in, .simple-slide-up');
      animationElements?.forEach(el => observer.observe(el));

      return () => observer.disconnect();
    };

    const initDirectionalHover = () => {
      const hoverElements = sectionRef.current?.querySelectorAll('.hover-rotate3d-direction, .hover-translate3d-direction');
      if (!hoverElements?.length) return;

      const directions = { 0: "top", 1: "right", 2: "bottom", 3: "left" };
      
      const getDirection = (e, element) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const width = rect.width;
        const height = rect.height;
        const dx = x - (width / 2) * (width > height ? height / width : 1);
        const dy = y - (height / 2) * (height > width ? width / height : 1);
        return Math.round(Math.atan2(dy, dx) / 1.57079633 + 5) % 4;
      };

      class DirectionalHover {
        constructor(element) {
          this.element = element;
          this.activeClass = "";
          
          element.addEventListener('mouseenter', (e) => this.update(e, 'in'));
          element.addEventListener('mouseleave', (e) => this.update(e, 'out'));
        }

        update(event, type) {
          let directionItem = this.element.querySelector('.direction-item');
          if (!directionItem) {
            directionItem = document.createElement('span');
            directionItem.className = 'direction-item';
            this.element.prepend(directionItem);
          }

          const animationType = this.element.classList.contains('hover-rotate3d-direction') 
            ? 'rotate3d' 
            : this.element.classList.contains('hover-translate3d-direction') 
            ? 'translate3d' 
            : '';

          if (!animationType) return;

          const dataDirection = this.element.dataset.direction;
          let className = `${animationType}-${type}-${directions[getDirection(event, this.element)]}`;

          if (this.activeClass) {
            this.element.classList.remove(this.activeClass);
          }
          this.activeClass = className;
          this.element.classList.add(this.activeClass);
        }
      }

      hoverElements.forEach(element => {
        new DirectionalHover(element);
      });
    };

    const initWOWAnimations = () => {
      // Simple WOW-like animation implementation
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animated');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      const wowElements = sectionRef.current?.querySelectorAll('.wow');
      wowElements?.forEach(el => {
        el.style.visibility = 'visible';
        observer.observe(el);
      });

      return () => observer.disconnect();
    };

    // Initialize all animations with delay
    const timeoutId = setTimeout(() => {
      initAnimations();
      initDirectionalHover();
      initWOWAnimations();
    }, 250);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleSlideChange = (swiper) => {
    // Update button states
    if (prevButtonRef.current && nextButtonRef.current) {
      if (swiper.isBeginning) {
        prevButtonRef.current.classList.add('swiper-button-disabled');
      } else {
        prevButtonRef.current.classList.remove('swiper-button-disabled');
      }
      
      if (swiper.isEnd) {
        nextButtonRef.current.classList.add('swiper-button-disabled');
      } else {
        nextButtonRef.current.classList.remove('swiper-button-disabled');
      }
    }
  };

  return (
    <div className="service-section-wrapper" ref={sectionRef}>
      <div
        className="elementor-element elementor-element-99bad79 e-con-full e-flex e-con e-parent"
        data-id="99bad79"
        data-element_type="container"
        id="services"
        data-settings='{"background_background":"classic"}'
      >
        <div
          className="elementor-element elementor-element-42d8a1d e-flex e-con-boxed e-con e-child"
          data-id="42d8a1d"
          data-element_type="container"
          data-settings='{"background_background":"classic"}'
        >
          <div className="e-con-inner">
            <div
              className="elementor-element elementor-element-c1176f0 e-con-full e-flex e-con e-child"
              data-id="c1176f0"
              data-element_type="container"
            >
              <div className="heading-with-navigation">
                <div className="heading-content">
                  <div
                    className="elementor-element elementor-element-5c352b9 elementor-widget elementor-widget-pxl_heading"
                    data-id="5c352b9"
                    data-element_type="widget"
                    data-widget_type="pxl_heading.default"
                  >
                    <div className="elementor-widget-container">
                      <div className="pxl-heading-wrapper">
                        <div
                          className="pxl-heading-subtitle heading-subtitle-default simple-fade-in"
                          data-animation-delay="0"
                        >
                          <div className="pxl-subtitle-text">
                            <span className="pxl-text-highlight">//</span>
                            OUR SERVICE
                          </div>
                        </div>
                        <h2
                          className="pxl-heading-title heading-title-default simple-slide-up"
                          data-animation-delay="200"
                        >
                          <span className="pxl-title-text">
                            <span className="pxl-text-highlight">
                              Offering versatile
                            </span>
                            {' '}digital services
                          </span>
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="navigation-buttons">
                  <div
                    className="elementor-element elementor-element-42c1baf elementor-widget-mobile_extra__width-inherit elementor-widget elementor-widget-pxl_navigation_carousel"
                    data-id="42c1baf"
                    data-element_type="widget"
                    data-widget_type="pxl_navigation_carousel.default"
                  >
                    <div className="elementor-widget-container">
                      <div
                        id="nav-services-carousel"
                        className="pxl-navigation-carousel swiper-navigation wow fadeInRight"
                      >
                        <div
                          className="pxl-swiper-button pxl-swiper-button-prev swiper-button-prev swiper-button-default"
                          ref={prevButtonRef}
                          onClick={() => swiperRef.current?.slidePrev()}
                        >
                          <span className="pxl-icon icon-prev">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="50"
                              height="19"
                              viewBox="0 0 50 19"
                              fill="currentcolor"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M10.0102 18.404C9.98583 18.4628 9.9501 18.5162 9.90507 18.5612C9.86008 18.6063 9.80666 18.642 9.74786 18.6664C9.68906 18.6907 9.62603 18.7033 9.56237 18.7033C9.49872 18.7033 9.43569 18.6907 9.37689 18.6664C9.31808 18.642 9.26466 18.6063 9.21968 18.5612L0.500931 9.84247C0.455898 9.79749 0.42017 9.74407 0.395794 9.68527C0.371418 9.62646 0.358871 9.56343 0.358871 9.49978C0.358871 9.43612 0.371418 9.37309 0.395794 9.31429C0.42017 9.25549 0.455898 9.20207 0.500931 9.15708L9.21968 0.438335C9.26468 0.393332 9.31811 0.357633 9.37691 0.333277C9.43571 0.308922 9.49873 0.296387 9.56237 0.296387C9.62602 0.296387 9.68904 0.308922 9.74784 0.333277C9.80664 0.357633 9.86007 0.393332 9.90507 0.438335C9.95007 0.483338 9.98577 0.536765 10.0101 0.595565C10.0345 0.654365 10.047 0.717386 10.047 0.78103C10.047 0.844675 10.0345 0.907696 10.0101 0.966496C9.98577 1.0253 9.95007 1.07872 9.90507 1.12373L2.01339 9.0154L20 9.0154V9H50V10H20V9.98415L2.01339 9.98415L9.90507 17.8758C9.9501 17.9208 9.98583 17.9742 10.0102 18.033C10.0346 18.0918 10.0471 18.1549 10.0471 18.2185C10.0471 18.2822 10.0346 18.3452 10.0102 18.404Z"
                              />
                            </svg>
                          </span>
                        </div>
                        <div
                          className="pxl-swiper-button pxl-swiper-button-next swiper-button-next swiper-button-default"
                          ref={nextButtonRef}
                          onClick={() => swiperRef.current?.slideNext()}
                        >
                          <span className="pxl-icon icon-next">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="50"
                              height="19"
                              viewBox="0 0 50 19"
                              fill="currentcolor"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M39.9898 18.404C40.0142 18.4628 40.0499 18.5162 40.0949 18.5612C40.1399 18.6063 40.1933 18.642 40.2521 18.6664C40.3109 18.6907 40.374 18.7033 40.4376 18.7033C40.5013 18.7033 40.5643 18.6907 40.6231 18.6664C40.6819 18.642 40.7353 18.6063 40.7803 18.5612L49.4991 9.84247C49.5441 9.79749 49.5798 9.74407 49.6042 9.68527C49.6286 9.62646 49.6411 9.56343 49.6411 9.49978C49.6411 9.43612 49.6286 9.37309 49.6042 9.31429C49.5798 9.25549 49.5441 9.20207 49.4991 9.15708L40.7803 0.438335C40.7353 0.393332 40.6819 0.357633 40.6231 0.333277C40.5643 0.308922 40.5013 0.296387 40.4376 0.296387C40.374 0.296387 40.311 0.308922 40.2522 0.333277C40.1934 0.357633 40.1399 0.393332 40.0949 0.438335C40.0499 0.483338 40.0142 0.536765 39.9899 0.595565C39.9655 0.654365 39.953 0.717386 39.953 0.78103C39.953 0.844675 39.9655 0.907696 39.9899 0.966496C40.0142 1.0253 40.0499 1.07872 40.0949 1.12373L47.9866 9.0154L30 9.0154V9H0V10H30V9.98415L47.9866 9.98415L40.0949 17.8758C40.0499 17.9208 40.0142 17.9742 39.9898 18.033C39.9654 18.0918 39.9529 18.1549 39.9529 18.2185C39.9529 18.2822 39.9654 18.3452 39.9898 18.404Z"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-2a9ae63 elementor-widget elementor-widget-pxl_text_editor"
                data-id="2a9ae63"
                data-element_type="widget"
                data-widget_type="pxl_text_editor.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_text_editor-2a9ae63-2180"
                    className="pxl-text-editor-wrapper link-default link-hover-default simple-slide-up"
                    data-animation-delay="400"
                  >
                    <p>
                      <span className="highlight-word">Mouno</span> provide best{' '}
                      <span className="highlight-word">digital product design</span>
                      {' '}for firms who are{' '}
                      <span className="highlight-word">launching new products</span>.
                      We have best <span className="highlight-word">3D artists</span> here to serve best
                      <span className="highlight-word">outputs</span>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="elementor-element elementor-element-f716737 e-con-full e-flex e-con e-child"
          data-id="f716737"
          data-element_type="container"
          data-settings='{"background_background":"classic"}'
        >
          <div
            className="elementor-element elementor-element-3cab06d e-flex e-con-boxed e-con e-child"
            data-id="3cab06d"
            data-element_type="container"
          >
            <div className="e-con-inner">
              <div
                className="elementor-element elementor-element-cbf8add elementor-widget__width-inherit elementor-widget elementor-widget-pxl_service"
                data-id="cbf8add"
                data-element_type="widget"
                data-widget_type="pxl_service.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-swiper pxl-service-carousel pxl-layout-service pxl-layout-service1">
                    <Swiper
                      modules={[Navigation]}
                      effect="slide"
                      direction="horizontal"
                      loop={true}
                      speed={300}
                      spaceBetween={26}
                      watchOverflow={true}
                      observer={true}
                      observeParents={true}
                      onSwiper={(swiper) => (swiperRef.current = swiper)}
                      onSlideChange={handleSlideChange}
                      navigation={{
                        prevEl: '.pxl-swiper-button-prev',
                        nextEl: '.pxl-swiper-button-next',
                      }}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                          spaceBetween: 20
                        },
                        576: {
                          slidesPerView: 1,
                          spaceBetween: 24
                        },
                        768: {
                          slidesPerView: 1,
                          spaceBetween: 26
                        },
                        992: {
                          slidesPerView: 1,
                          spaceBetween: 26
                        },
                        1200: {
                          slidesPerView: 1,
                          spaceBetween: 26
                        }
                      }}
                    >
                      {/* Create groups of 6 services (2 rows × 3 columns) */}
                      {Array.from({ length: Math.ceil(services.length / 6) }, (_, groupIndex) => {
                        const startIndex = groupIndex * 6;
                        const groupServices = services.slice(startIndex, startIndex + 6);
                        
                        return (
                          <SwiperSlide key={`group-${groupIndex}`}>
                            <div className="service-grid-container">
                              <div className="service-grid">
                                {groupServices.map((service, index) => (
                                  <div
                                    key={service.id}
                                    className={`pxl-post-item hover-parent hover-rotate3d-direction wow fadeInUp service-grid-item service-grid-item-${index + 1}`}
                                    data-direction="all"
                                  >
                                    <span className="pxl-post-icon pxl-sub-icon">
                                      {service.icon}
                                    </span>
                                    <div className="pxl-post-content">
                                      <div className="pxl-post-icon pxl-main-icon">
                                        {service.icon}
                                      </div>
                                      <h5 className="pxl-post-title hover-text-default">
                                        <span className="pxl-title-text">
                                          {service.title}
                                        </span>
                                      </h5>
                                      <p className="pxl-post-excerpt">
                                        {service.description}
                                      </p>
                                      <span className="btn pxl-post-btn pxl-btn-link pxl-btn-link1">
                                        <span className="pxl-btn-text">Learn More</span>
                                        <span className="pxl-btn-icon">
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="14"
                                            height="13"
                                            viewBox="0 0 14 13"
                                            fill="none"
                                            color="inherit"
                                          >
                                            <path
                                              d="M13 6.14286L7.85714 11.2857M13 6.14286L7.85714 1M13 6.14286L1 6.14286"
                                              stroke="currentcolor"
                                              strokeWidth="1.71429"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                        </span>
                                      </span>
                                    </div>
                                    <a
                                      href={service.link}
                                      className="pxl-item-link"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </SwiperSlide>
                        );
                      })}
                    </Swiper>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection; 