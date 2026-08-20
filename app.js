document.addEventListener('DOMContentLoaded', () => {

  // 1. Header scroll effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile navigation drawer toggle
  const burgerBtn = document.querySelector('.burger-menu');
  const drawer = document.querySelector('.mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const toggleDrawer = () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      burgerBtn.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      burgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('open');
      burgerBtn.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      burgerBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  };

  burgerBtn.addEventListener('click', toggleDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close drawer after link click
      toggleDrawer();
    });
  });

  // Close drawer if screen expands beyond mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && drawer.classList.contains('open')) {
      toggleDrawer();
    }
  });

  // 3. Intersection Observer for Scroll Reveals
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-card, .gallery-item');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // If we want cascade animations, add delay to grid/card layout
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  // Add observer target setup
  revealElements.forEach((el, index) => {
    // Add default reveal class to gallery-items
    if (!el.classList.contains('reveal-up')) {
      el.classList.add('reveal-up');
    }
    // Stagger delays slightly for a premium, sequential feel
    el.style.transitionDelay = `${(index % 3) * 0.1}s`;
    revealObserver.observe(el);
  });

  // 4. Catering inquiry form submission handler
  const bookingForm = document.getElementById('catering-inquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate API submit delay
      setTimeout(() => {
        // Collect form data
        const formData = new FormData(bookingForm);
        const firstName = formData.get('first_name') || 'Guest';

        submitBtn.textContent = 'Sent!';
        formFeedback.className = 'form-feedback success';
        formFeedback.innerHTML = `<strong>Thank you, ${firstName}!</strong> Your catering inquiry has been received. Chef Lon's catering manager will contact you at <strong>${formData.get('email')}</strong> shortly to discuss details.`;
        
        // Reset form
        bookingForm.reset();
        
        // Restore submit button after delay
        setTimeout(() => {
          submitBtn.textContent = 'Send';
          submitBtn.disabled = false;
        }, 5000);

      }, 1500);
    });
  }

  // 5. Contract download simulation popup
  const downloadBtn = document.getElementById('download-contract-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('The Catering Contract PDF Template is ready! (In production, this link will directly trigger download for: GoodEats_Catering_Contract.pdf)');
    });
  }
});
