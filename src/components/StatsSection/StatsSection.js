import React, { useEffect, useRef } from 'react';
import './StatsSection.css';

const StatsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Initialize stroke animations - EXACT COPY from original
    const initStrokeAnimations = () => {
      const dynamicSvgs = document.querySelectorAll('.dynamic-svg');
      
      if (!dynamicSvgs.length) return;

      dynamicSvgs.forEach(function(svg, index) {
        const textElement = svg.querySelector('text:first-child');
        if (!textElement) return;
        
        // Get text bounding box to set SVG width
        const bbox = textElement.getBBox();
        svg.style.width = bbox.width + 'px';
        
        // Create ScrollTrigger for animation - EXACT COPY
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                // Remove visibility-hidden class
                textElement.classList.remove('visibility-hidden');
                
                // Add animated-text-stroke class to trigger animation
                textElement.classList.add('animated-text-stroke');
                
                observer.unobserve(entry.target);
              }
            });
          },
          { 
            threshold: 0.2, 
            rootMargin: '0px 0px -20% 0px' 
          }
        );
        
        observer.observe(svg);
      });
    };

    // Initialize hover effects
    const initHoverEffects = () => {
      const counterElements = document.querySelectorAll('.e-con.e-child');
      
      counterElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
          const svg = element.querySelector('.svg-counter-border');
          const counter = element.querySelector('.pxl-counter-number');
          
          if (svg) svg.style.transform = 'scale(1.05)';
          if (counter) counter.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', () => {
          const svg = element.querySelector('.svg-counter-border');
          const counter = element.querySelector('.pxl-counter-number');
          
          if (svg) svg.style.transform = 'scale(1)';
          if (counter) counter.style.transform = 'translateY(0)';
        });
      });
    };

    // Initialize fallbacks for older browsers
    const initFallbacks = () => {
      if (!('IntersectionObserver' in window)) {
        setTimeout(() => {
          const svgTexts = document.querySelectorAll('.dynamic-svg text');
          svgTexts.forEach(text => {
            text.classList.remove('visibility-hidden');
            text.classList.add('animated-text-stroke');
          });
        }, 1000);
      }
    };

    // Initialize all animations
    const timer = setTimeout(() => {
      initStrokeAnimations();
      initHoverEffects();
      initFallbacks();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="stats-section-wrapper" ref={sectionRef}>
      {/* Statistics Section - EXACT COPY from original */}
      <div
        className="elementor-element elementor-element-ec766c0 e-grid e-con-boxed e-con e-child"
        data-id="ec766c0"
        data-element-type="container"
      >
        <div 
          className="e-con-inner" 
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '80px',
            width: '100%',
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '40px 20px'
          }}
        >
          {/* Counter 1: Years of Experience */}
          <div
            className="elementor-element elementor-element-564884b e-con-full e-flex1 e-con e-child"
            data-id="564884b"
            data-element-type="container"
          >
            <div
              className="elementor-element elementor-element-078da44 elementor-widget elementor-widget-pxl_icon"
              data-id="078da44"
              data-element-type="widget"
              data-widget-type="pxl_icon.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-icon-wrapper">
                  <span className="pxl-icon-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="svg-counter-border"
                      viewBox="0 0 288 196"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M240 0H288V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M240 196H288V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 0H0V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 196H0V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-ee25ec7 elementor-widget__width-inherit elementor-absolute e-transform elementor-widget elementor-widget-pxl_counter"
              data-id="ee25ec7"
              data-element-type="widget"
              data-widget-type="pxl_counter.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-counter-wrapper pxl-counter-wrapper1 counter-stroke1">
                  <div className="pxl-counter-number">
                    <svg className="dynamic-svg" xmlns="http://www.w3.org/2000/svg">
                      <text
                        className="visibility-hidden"
                        x="50%"
                        y="60%"
                        dominantBaseline="central"
                        textAnchor="middle"
                      >
                        <tspan className="pxl-number-value" data-target="25">25</tspan>
                      </text>
                    </svg>
                  </div>
                  <h6 className="pxl-counter-title">
                    <span className="pxl-title-text">Years of Experience</span>
                  </h6>
                </div>
              </div>
            </div>
          </div>

          {/* Counter 2: Projects Completed */}
          <div
            className="elementor-element elementor-element-98784e2 e-con-full e-flex1 e-con e-child"
            data-id="98784e2"
            data-element-type="container"
          >
            <div
              className="elementor-element elementor-element-89b0550 elementor-widget__width-inherit elementor-widget elementor-widget-pxl_icon"
              data-id="89b0550"
              data-element-type="widget"
              data-widget-type="pxl_icon.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-icon-wrapper">
                  <span className="pxl-icon-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="svg-counter-border"
                      viewBox="0 0 288 196"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M240 0H288V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M240 196H288V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 0H0V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 196H0V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-5e10cfa elementor-widget__width-inherit elementor-absolute e-transform elementor-widget elementor-widget-pxl_counter"
              data-id="5e10cfa"
              data-element-type="widget"
              data-widget-type="pxl_counter.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-counter-wrapper pxl-counter-wrapper1 counter-stroke1">
                  <div className="pxl-counter-number">
                    <svg className="dynamic-svg" xmlns="http://www.w3.org/2000/svg">
                      <text
                        className="visibility-hidden"
                        x="50%"
                        y="60%"
                        dominantBaseline="central"
                        textAnchor="middle"
                      >
                        <tspan className="pxl-number-value" data-target="1">1</tspan>
                        <tspan className="pxl-number-suffix">M</tspan>
                      </text>
                    </svg>
                  </div>
                  <h6 className="pxl-counter-title">
                    <span className="pxl-title-text">Projects Completed</span>
                  </h6>
                </div>
              </div>
            </div>
          </div>

          {/* Counter 3: Expert Employees */}
          <div
            className="elementor-element elementor-element-f326d7e e-con-full e-flex1 e-con e-child"
            data-id="f326d7e"
            data-element-type="container"
          >
            <div
              className="elementor-element elementor-element-ebf0d1a elementor-widget__width-inherit elementor-widget elementor-widget-pxl_icon"
              data-id="ebf0d1a"
              data-element-type="widget"
              data-widget-type="pxl_icon.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-icon-wrapper">
                  <span className="pxl-icon-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="svg-counter-border"
                      viewBox="0 0 288 196"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M240 0H288V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M240 196H288V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 0H0V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 196H0V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-e9dff3e elementor-widget__width-inherit elementor-absolute e-transform elementor-widget elementor-widget-pxl_counter"
              data-id="e9dff3e"
              data-element-type="widget"
              data-widget-type="pxl_counter.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-counter-wrapper pxl-counter-wrapper1 counter-stroke1">
                  <div className="pxl-counter-number">
                    <svg className="dynamic-svg" xmlns="http://www.w3.org/2000/svg">
                      <text
                        className="visibility-hidden"
                        x="50%"
                        y="60%"
                        dominantBaseline="central"
                        textAnchor="middle"
                      >
                        <tspan className="pxl-number-value" data-target="150">150</tspan>
                      </text>
                    </svg>
                  </div>
                  <h6 className="pxl-counter-title">
                    <span className="pxl-title-text">Expert Employees</span>
                  </h6>
                </div>
              </div>
            </div>
          </div>

          {/* Counter 4: Prestigious Award */}
          <div
            className="elementor-element elementor-element-08b4f9d e-con-full e-flex1 e-con e-child"
            data-id="08b4f9d"
            data-element-type="container"
          >
            <div
              className="elementor-element elementor-element-9e1bce2 elementor-widget__width-inherit elementor-widget elementor-widget-pxl_icon"
              data-id="9e1bce2"
              data-element-type="widget"
              data-widget-type="pxl_icon.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-icon-wrapper">
                  <span className="pxl-icon-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="svg-counter-border"
                      viewBox="0 0 288 196"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M240 0H288V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M240 196H288V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 0H0V48"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M48 196H0V148"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-ce14d0b elementor-widget__width-inherit elementor-absolute e-transform elementor-widget elementor-widget-pxl_counter"
              data-id="ce14d0b"
              data-element-type="widget"
              data-widget-type="pxl_counter.default"
            >
              <div className="elementor-widget-container">
                <div className="pxl-counter-wrapper pxl-counter-wrapper1 counter-stroke1">
                  <div className="pxl-counter-number">
                    <svg className="dynamic-svg" xmlns="http://www.w3.org/2000/svg">
                      <text
                        className="visibility-hidden"
                        x="50%"
                        y="60%"
                        dominantBaseline="central"
                        textAnchor="middle"
                      >
                        <tspan className="pxl-number-value" data-target="20">20</tspan>
                      </text>
                    </svg>
                  </div>
                  <h6 className="pxl-counter-title">
                    <span className="pxl-title-text">Prestigious Award</span>
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection; 