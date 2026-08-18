/* ----------------------------------------------------
   SWETHA PORTFOLIO - CORE LOGIC & INTERACTION FRAMEWORK
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Custom Mouse Follower Cursor (Desktop Only) ---
  const cursorDot = document.getElementById('custom-cursor');
  const cursorGlow = document.getElementById('custom-cursor-glow');
  
  // Detect if touch device or reduced motion
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (isTouchDevice || prefersReducedMotion) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorGlow) cursorGlow.style.display = 'none';
  } else {
    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instantly position small dot
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });
    
    // Smooth trailing follow for glow cursor using interpolation
    const updateGlow = () => {
      const ease = 0.15;
      glowX += (mouseX - glowX) * ease;
      glowY += (mouseY - glowY) * ease;
      
      if (cursorGlow) {
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
      }
      
      requestAnimationFrame(updateGlow);
    };
    updateGlow();
    
    // Add hover states on links and buttons
    const hoverables = document.querySelectorAll('a, button, .tilt-card, .link-card-interactive');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.8)';
        cursorDot.style.backgroundColor = '#ff7e29'; // Shift to orange accent on hover
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorGlow.style.borderColor = 'rgba(255, 126, 41, 0.6)';
      });
      
      el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorDot.style.backgroundColor = '#00f0ff';
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorGlow.style.borderColor = 'rgba(0, 240, 255, 0.4)';
      });
    });
  }

  // --- 2. Ambient Canvas Particles Backdrop ---
  const initAmbientBackdrop = () => {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    
    if (prefersReducedMotion) {
      canvas.style.display = 'none';
      return;
    }
    
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Particle class
    class SearchParticle {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.color = Math.random() > 0.65 ? 'rgba(0, 240, 255, 0.15)' : 'rgba(255, 126, 41, 0.08)';
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Wrap edges
        if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
          this.reset();
        }
      }
      
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const particleCount = Math.min(Math.floor((width * height) / 18000), 75);
    const particles = Array.from({ length: particleCount }, () => new SearchParticle());
    
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid overlay effect with gradient logic on scroll
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      requestAnimationFrame(animate);
    };
    animate();
    
    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  };
  initAmbientBackdrop();

  // --- 3. Google Search Intent Mockup - Auto Typist ---
  const typistElement = document.getElementById('typing-placeholder');
  if (typistElement) {
    const searchQueries = [
      "event decoration tenkasi",
      "best wedding decorators in tenkasi",
      "balloon decoration shop tenkasi",
      "flower decorators near me",
      "Lotus Events Tenkasi Tamil Nadu"
    ];
    
    let queryIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const handleTyping = () => {
      const currentQuery = searchQueries[queryIndex];
      
      if (isDeleting) {
        typistElement.textContent = currentQuery.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deleting is faster
      } else {
        typistElement.textContent = currentQuery.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }
      
      if (!isDeleting && charIndex === currentQuery.length) {
        // Pauses at full query
        isDeleting = true;
        typingSpeed = 2000; 
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        queryIndex = (queryIndex + 1) % searchQueries.length;
        typingSpeed = 500; // Delay before starting next query
      }
      
      setTimeout(handleTyping, typingSpeed);
    };
    
    // Init typing loop with delay
    setTimeout(handleTyping, 1000);
  }

  // --- 4. Interactive 3D Cursor Card Tilt (Vanilla CSS/JS) ---
  const tiltCards = document.querySelectorAll('.tilt-card, .skill-card');
  
  if (!isTouchDevice && !prefersReducedMotion) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x coordinate inside element
        const y = e.clientY - rect.top;  // y coordinate inside element
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Tilt bounds (max tilt 8 degrees)
        const tiltX = ((centerY - y) / centerY) * 8;
        const tiltY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
      });
      
      card.addEventListener('mouseleave', () => {
        // Smoothly return card to original positions
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // --- 5. Navbar Scrolled Transformation & Scroll Progress Bar ---
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scroll-bar');
  
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Navbar glass effect
    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Scroll progress indicators
    if (scrollProgressBar && docHeight > 0) {
      const scrollPercentage = (scrollTop / docHeight) * 100;
      scrollProgressBar.style.width = `${scrollPercentage}%`;
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger instantly on load in case of page refresh mid-doc

  // --- 6. Mobile Side Menu Overlay Navigation Toggle ---
  const menuToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (menuToggle && navMenu) {
    const toggleMenu = () => {
      const isOpen = navMenu.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', !isOpen);
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    };
    
    menuToggle.addEventListener('click', toggleMenu);
    
    // Auto-close menu when choosing anchors
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  // --- 7. Intersection Observer for Scroll Reveals ---
  const scrollElements = document.querySelectorAll('.reveal-on-scroll');
  
  if (prefersReducedMotion) {
    scrollElements.forEach(el => el.classList.add('active'));
  } else {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once revealed, we can unobserve if we only want animate-in once
          scrollObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.15, // Fire when 15% of element is in view
      rootMargin: "0px 0px -50px 0px" // Slight offset for natural pacing
    });
    
    scrollElements.forEach(el => {
      scrollObserver.observe(el);
    });
  }
  
});
