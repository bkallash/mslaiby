document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Mobile menu toggle logic removed since navigation is hidden on mobile

  // --- Smooth Scroll to Section ---
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-scroll-to');
      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // --- Active Nav Link Highlighting on Scroll ---
  const sections = ['home', 'about', 'gallery', 'approach', 'testimonials', 'qualifications', 'contact'];
  const desktopNavLinks = document.querySelectorAll('.desktop-nav-link');

  const updateActiveNav = () => {
    let currentSection = 'home';
    for (const sectionId of sections) {
      const el = document.getElementById(sectionId);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Section is active if top is near top of viewport or it spans across the trigger line
        if (rect.top <= 120 && rect.bottom >= 120) {
          currentSection = sectionId;
          break;
        }
      }
    }

    desktopNavLinks.forEach(link => {
      const section = link.getAttribute('data-scroll-to');
      if (section === currentSection) {
        link.classList.remove('text-secondary-600', 'hover:text-primary-600');
        link.classList.add('text-primary-600');
      } else {
        link.classList.remove('text-primary-600');
        link.classList.add('text-secondary-600', 'hover:text-primary-600');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav(); // Initial call

  // --- Scroll Reveal Animations ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        revealObserver.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
  });

  // Prevent default contact form submit
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('شكراً لرسالتك! هذا النموذج للعرض التجريبي فقط.');
      contactForm.reset();
    });
  }

  // Set current year in footer
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --- Auto-rotating Photo Gallery for Mobile ---
  const galleryTrack = document.getElementById('gallery-track');
  const galleryDots = document.querySelectorAll('#gallery-dots button');
  let currentSlide = 0;
  const slideCount = galleryDots.length;
  let autoplayInterval;

  const showSlide = (index) => {
    if (!galleryTrack) return;
    currentSlide = index;
    
    // Update track position
    const isRTL = document.documentElement.dir === 'rtl';
    const offset = isRTL ? (currentSlide * 100) : (-currentSlide * 100);
    galleryTrack.style.transform = `translateX(${offset}%)`;
    
    // Update active dot styling
    galleryDots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.remove('bg-secondary-300');
        dot.classList.add('bg-primary-600');
      } else {
        dot.classList.remove('bg-primary-600');
        dot.classList.add('bg-secondary-300');
      }
    });
  };

  const nextSlide = () => {
    showSlide((currentSlide + 1) % slideCount);
  };

  const startAutoplay = () => {
    // Only run slider autoplay if window is in mobile view (width < 768px)
    if (window.innerWidth < 768) {
      if (!autoplayInterval) {
        autoplayInterval = setInterval(nextSlide, 3000); // changes every 3 seconds
      }
    } else {
      stopAutoplay();
      // Reset track transform on desktop so it behaves like a normal grid
      if (galleryTrack) {
        galleryTrack.style.transform = 'none';
      }
    }
  };

  const stopAutoplay = () => {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  };

  // Click handler for dots
  galleryDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const slideIndex = parseInt(dot.getAttribute('data-slide'));
      showSlide(slideIndex);
      stopAutoplay(); // pause autoplay on user interaction
      startAutoplay(); // restart autoplay
    });
  });

  // Handle window resizing to start/stop autoplay appropriately
  window.addEventListener('resize', startAutoplay);
  
  // Initial check
  startAutoplay();
});
