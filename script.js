document.addEventListener('DOMContentLoaded', () => {
  try {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Sticky Header scroll behavior
    if (header) {
      const handleScroll = () => {
        try {
          if (window.scrollY > 50) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
        } catch (_) {}
      };

      window.addEventListener('scroll', handleScroll);
      // Run on load in case the page is already scrolled
      handleScroll();
    }

    // 2. Mobile Menu Toggle
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        try {
          navToggle.classList.toggle('active');
          navMenu.classList.toggle('active');
        } catch (_) {}
      });
    }

    // 3. Close mobile menu when clicking a link
    if (navLinks.length > 0) {
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          try {
            if (navToggle && navMenu) {
              navToggle.classList.remove('active');
              navMenu.classList.remove('active');
            }

            // Update active state in nav links
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
          } catch (_) {}
        });
      });
    }
  } catch (err) {
    console.error('script.js DOMContentLoaded error:', err);
  }
});

// Global Toast System for Stackly public pages
window.showToast = (message, type = 'success') => {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '24px';
    container.style.right = '24px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '12px';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.style.background = '#0C0E12';
  toast.style.color = '#F5F3EC';
  toast.style.padding = '14px 20px';
  toast.style.borderRadius = '12px';
  toast.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
  toast.style.border = '1px solid rgba(255,255,255,0.08)';
  toast.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  toast.style.fontSize = '0.9rem';
  toast.style.fontWeight = '600';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.gap = '10px';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(20px)';
  toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';

  const icon = type === 'success' ? '⚡' : 'ℹ️';
  toast.innerHTML = `<span style="color:#B4F024;">${icon}</span> <span>${message}</span>`;

  container.appendChild(toast);
  toast.offsetHeight; // trigger reflow
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    setTimeout(() => { toast.remove(); }, 300);
  }, 3000);
};

// Page Preloader Fade-out Logic
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 1500);
  }
});
