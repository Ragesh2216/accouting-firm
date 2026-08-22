document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is available
  if (typeof gsap === 'undefined') {
    console.warn('GSAP is not loaded. Skipping animations.');
    return;
  }

  // Register ScrollTrigger plugin safely
  const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';
  if (hasScrollTrigger) {
    try {
      gsap.registerPlugin(ScrollTrigger);
    } catch (e) {
      console.error('ScrollTrigger registration failed:', e);
    }
  }

  // Helper for scroll animations that fail-safes to immediate loading if ScrollTrigger is offline
  const safeAnimateFrom = (target, config, triggerElement = null, startVal = 'top 95%') => {
    try {
      const elements = document.querySelectorAll(target);
      if (elements.length > 0) {
        const animConfig = { ...config };
        if (hasScrollTrigger && triggerElement && document.querySelector(triggerElement)) {
          animConfig.scrollTrigger = {
            trigger: triggerElement,
            start: startVal,
            toggleActions: 'play none none none'
          };
        }
        gsap.from(target, animConfig);
      }
    } catch (err) {
      console.error(`Error animating ${target}:`, err);
      // Fallback: make elements instantly visible if gsap fails
      try {
        document.querySelectorAll(target).forEach(el => el.style.opacity = 1);
      } catch (_) {}
    }
  };

  // Helper for split animations (e.g. Intelligence Section)
  const safeAnimateSplit = (leftTarget, rightTarget, triggerElement) => {
    try {
      if (document.querySelector(leftTarget) && document.querySelector(rightTarget)) {
        const leftConfig = { x: -60, opacity: 0, duration: 1, ease: 'power3.out' };
        const rightConfig = { x: 60, opacity: 0, duration: 1, ease: 'power3.out' };

        if (hasScrollTrigger && document.querySelector(triggerElement)) {
          leftConfig.scrollTrigger = { trigger: triggerElement, start: 'top 95%' };
          rightConfig.scrollTrigger = { trigger: triggerElement, start: 'top 95%' };
        }
        gsap.from(leftTarget, leftConfig);
        gsap.from(rightTarget, rightConfig);
      }
    } catch (err) {
      console.error('Error in split animation:', err);
    }
  };

  // 1. Navbar Page Load Entrance (Always runs immediately)
  try {
    if (document.querySelector('.main-header')) {
      gsap.from('.main-header', {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      });
    }
  } catch (e) {
    console.error('Navbar animation failed:', e);
  }

  // 2. Hero Section Animations (Always runs immediately on page load)
  try {
    if (document.querySelector('.hero-content')) {
      const tl = gsap.timeline();
      tl.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.2
      })
      .from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8')
      .from('.hero-actions', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.7');
    }
  } catch (e) {
    console.error('Hero animation failed:', e);
  }

  // 3. Stats Section Count Up Animation (Failsafe wrapped)
  try {
    if (document.querySelector('.stats-section')) {
      gsap.utils.toArray('.stat-number').forEach(stat => {
        const text = stat.innerText;
        const rawNum = text.replace(/[^0-9.]/g, '');
        const value = parseFloat(rawNum);
        
        if (!isNaN(value)) {
          const isDecimal = rawNum.includes('.');
          const prefix = text.startsWith('₹') ? '₹' : '';
          const suffix = text.replace(/[0-9.₹]/g, '');

          const obj = { val: 0 };
          const animConfig = {
            val: value,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate: () => {
              try {
                if (isDecimal) {
                  stat.innerText = prefix + obj.val.toFixed(1) + suffix;
                } else {
                  stat.innerText = prefix + Math.floor(obj.val).toLocaleString() + suffix;
                }
              } catch (_) {}
            }
          };

          if (hasScrollTrigger) {
            animConfig.scrollTrigger = {
              trigger: stat,
              start: 'top 95%',
              toggleActions: 'play none none none'
            };
          }
          gsap.to(obj, animConfig);
        }
      });
    }
  } catch (e) {
    console.error('Stats count-up animation failed:', e);
  }

  // 4. Bento Grid Services Stagger Entry
  safeAnimateFrom('.bento-card', {
    y: 70,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: 'power3.out'
  }, '.bento-grid', 'top 95%');

  // 5. Intelligence Section Split slide
  safeAnimateSplit('.intelligence-content', '.intelligence-img-wrapper', '.intelligence-section');

  // 6. Values Section Stagger
  safeAnimateFrom('.value-item', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out'
  }, '.values-grid', 'top 95%');

  // 7. Industries Section Stagger Entry
  safeAnimateFrom('.industry-card', {
    scale: 0.93,
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out'
  }, '.industries-grid', 'top 95%');

  // 8. Testimonial Slide-In
  try {
    if (document.querySelector('.testimonial-container')) {
      const leftConfig = { x: -40, opacity: 0, duration: 1, ease: 'power3.out' };
      const rightConfig = { x: 40, opacity: 0, duration: 1, ease: 'power3.out' };
      
      if (hasScrollTrigger && document.querySelector('.testimonial-section')) {
        leftConfig.scrollTrigger = { trigger: '.testimonial-section', start: 'top 95%' };
        rightConfig.scrollTrigger = { trigger: '.testimonial-section', start: 'top 95%' };
      }
      gsap.from('.testimonial-image-column', leftConfig);
      gsap.from('.testimonial-content', rightConfig);
    }
  } catch (e) {
    console.error('Testimonial animation failed:', e);
  }

  // 9. Subpages Hero Title Animation
  try {
    if (document.querySelector('.subpage-hero')) {
      gsap.from('.subpage-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.1
      });

      gsap.from('.subpage-desc', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
      });
    }
  } catch (e) {
    console.error('Subpage hero animation failed:', e);
  }

  // 10. Timeline Section Animation (About Us page)
  safeAnimateFrom('.timeline-item', {
    opacity: 0,
    x: -50,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power3.out'
  }, '.timeline', 'top 92%');

  // 11. Team Members Grid (About Us page)
  safeAnimateFrom('.team-card', {
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out'
  }, '.team-grid', 'top 95%');

  // 12. Pricing Grid Stagger (Services page)
  safeAnimateFrom('.pricing-card', {
    y: 50,
    opacity: 0,
    stagger: 0.15,
    duration: 0.9,
    ease: 'power3.out'
  }, '.pricing-grid', 'top 92%');

  // 13. Blog Post Cards Stagger (Blog page)
  safeAnimateFrom('.blog-card', {
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out'
  }, '.blog-grid', 'top 95%');

  // 14. Blog Featured Post Animation
  try {
    if (document.querySelector('.featured-post-container')) {
      const leftConfig = { x: -40, opacity: 0, duration: 1, ease: 'power3.out' };
      const rightConfig = { x: 40, opacity: 0, duration: 1, ease: 'power3.out' };
      
      if (hasScrollTrigger && document.querySelector('.blog-featured-section')) {
        leftConfig.scrollTrigger = { trigger: '.blog-featured-section', start: 'top 95%' };
        rightConfig.scrollTrigger = { trigger: '.blog-featured-section', start: 'top 95%' };
      }
      gsap.from('.featured-content-col', leftConfig);
      gsap.from('.featured-image-col', rightConfig);
    }
  } catch (e) {
    console.error('Featured post animation failed:', e);
  }

  // 15. Contact Form Slide-in (Contact page)
  try {
    if (document.querySelector('.contact-layout')) {
      const leftConfig = { x: -50, opacity: 0, duration: 1, ease: 'power3.out' };
      const rightConfig = { x: 50, opacity: 0, duration: 1, ease: 'power3.out' };
      
      if (hasScrollTrigger && document.querySelector('.contact-layout')) {
        leftConfig.scrollTrigger = { trigger: '.contact-layout', start: 'top 95%' };
        rightConfig.scrollTrigger = { trigger: '.contact-layout', start: 'top 95%' };
      }
      gsap.from('.contact-info-col', leftConfig);
      gsap.from('.contact-form-wrapper', rightConfig);
    }
  } catch (e) {
    console.error('Contact layout animation failed:', e);
  }

  // 15. Auth Pages Animation (Login & Sign Up)
  try {
    if (document.querySelector('.auth-form-card')) {
      gsap.from('.auth-form-card', {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
      });
      
      if (document.querySelector('.auth-visual-content')) {
        gsap.from('.auth-visual-content', {
          x: 40,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.4
        });
      }
    }
  } catch (e) {
    console.error('Auth page animation failed:', e);
  }

  // 16. Detailed Services Rows Fade-In (Services Page)
  safeAnimateFrom('.service-detail-row', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  }, '.detailed-services-section', 'top 95%');

  // 17. Fallback Timer to guarantee visibility under all circumstances
  setTimeout(() => {
    try {
      const selectors = [
        '.bento-card', 
        '.intelligence-content', 
        '.intelligence-img-wrapper', 
        '.value-item', 
        '.industry-card',
        '.testimonial-image-column',
        '.testimonial-content',
        '.timeline-item',
        '.team-card',
        '.pricing-card',
        '.blog-card',
        '.contact-info-col',
        '.contact-form-wrapper',
        '.service-detail-row',
        '.featured-post-container',
        '.featured-content-col',
        '.featured-image-col'
      ];
      selectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
          const computedStyle = window.getComputedStyle(el);
          if (parseFloat(computedStyle.opacity) === 0 || computedStyle.opacity === '') {
            gsap.to(el, { 
              opacity: 1, 
              y: 0, 
              x: 0, 
              scale: 1, 
              duration: 0.4, 
              overwrite: 'auto',
              onComplete: () => {
                el.style.opacity = '1';
                el.style.transform = 'none';
              }
            });
          }
        });
      });
    } catch (err) {
      console.error('Visibility fallback timer error:', err);
    }
  }, 1200); // 1.2 second fallback check
});
