document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Header Scrolled State
  // ==========================================================================
  const header = document.querySelector('.header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // ==========================================================================
  // 2. Mobile Navigation Toggle
  // ==========================================================================
  const burgerMenu = document.querySelector('.burger-menu');
  const navMobile = document.querySelector('.nav-mobile');
  const navMobileLinks = document.querySelectorAll('.nav-mobile .nav-link');
  
  if (burgerMenu && navMobile) {
    burgerMenu.addEventListener('click', () => {
      burgerMenu.classList.toggle('active');
      navMobile.classList.toggle('active');
      
      // Prevent body scrolling when menu is open
      if (navMobile.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // Close menu when a link is clicked
    navMobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navMobile.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================================================
  // 3. Reveal on Scroll (Intersection Observer)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once the element is animated, we can unobserve it
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1, // Trigger when 10% of the element is visible
      rootMargin: '0px 0px -50px 0px' // Offset slightly before viewport boundary
    });
    
    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }

  // ==========================================================================
  // 4. Testimonials Slider (Review Carousel)
  // ==========================================================================
  const reviews = document.querySelectorAll('.review-card');
  const prevBtn = document.querySelector('.reviews-prev');
  const nextBtn = document.querySelector('.reviews-next');
  
  if (reviews.length > 0) {
    let currentReviewIndex = 0;
    
    const showReview = (index) => {
      reviews.forEach((review, idx) => {
        review.classList.remove('active');
        if (idx === index) {
          review.classList.add('active');
        }
      });
    };
    
    // Initial display
    showReview(currentReviewIndex);
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        currentReviewIndex--;
        if (currentReviewIndex < 0) {
          currentReviewIndex = reviews.length - 1;
        }
        showReview(currentReviewIndex);
      });
      
      nextBtn.addEventListener('click', () => {
        currentReviewIndex++;
        if (currentReviewIndex >= reviews.length) {
          currentReviewIndex = 0;
        }
        showReview(currentReviewIndex);
      });
    }

    // Auto-advance reviews every 8 seconds
    let autoPlayInterval = setInterval(() => {
      currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
      showReview(currentReviewIndex);
    }, 8000);

    // Reset interval when user interacts
    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      autoPlayInterval = setInterval(() => {
        currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
        showReview(currentReviewIndex);
      }, 8000);
    };

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', resetAutoPlay);
      nextBtn.addEventListener('click', resetAutoPlay);
    }
  }

  // ==========================================================================
  // 5. Active Link Highlight
  // ==========================================================================
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Absolute link or sub-page match
    if (href === '/' && (currentPath === '/' || currentPath === '/index.html' || currentPath === '')) {
      link.classList.add('active');
    } else if (href !== '/' && (currentPath.includes(href) || window.location.href.includes(href))) {
      link.classList.add('active');
    }
  });

  // ==========================================================================
  // 6. Contact Form Submission (Visual Feedback)
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate submission loading
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>SKICKAR...</span>';
      
      setTimeout(() => {
        // Clear inputs
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Show success status
        formStatus.classList.add('success');
        formStatus.innerText = 'Tack för ditt meddelande! Vi återkommer till dig så snart som möjligt.';
        
        // Hide success message after 7 seconds
        setTimeout(() => {
          formStatus.classList.remove('success');
        }, 7000);
      }, 1200);
    });
  }
});
