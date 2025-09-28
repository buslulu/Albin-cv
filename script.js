// ========================================
// EMPIRE DIGITAL - SCRIPTS ROMAINS
// ========================================

const EmpireDigital = {
  // Configuration
  config: {
    scrollThreshold: 50,
    particleCount: 50,
    animationSpeed: 0.1,
    glowIntensity: 0.5
  },

  // État de l'application
  state: {
    isLoaded: false,
    scrollPosition: 0,
    mouseX: 0,
    mouseY: 0
  },

  // ========================================
  // INITIALISATION
  // ========================================
  init() {
    console.log('%c⚔️ SPQR - Senatus Populusque Romanus ⚔️', 
      'color: #C9A961; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
    
    this.initPreloader();
    this.initNavigation();
    this.initHeroEffects();
    this.initScrollAnimations();
    this.initSkillBars();
    this.initProjectCards();
    this.initTimelineEffects();
    this.initParticles();
    this.initMarbleEffect();
  },

  // ========================================
  // PRELOADER
  // ========================================
  initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
        this.state.isLoaded = true;
        this.triggerEntranceAnimations();
      }, 1500);
    });
  },

  // ========================================
  // ANIMATIONS D'ENTRÉE
  // ========================================
  triggerEntranceAnimations() {
    // Animation du buste
    const bust = document.querySelector('.hero-bust');
    if (bust) {
      bust.style.animation = 'bust-reveal 2s ease forwards';
    }

    // Animation du titre
    const title = document.querySelector('.title-latin');
    if (title) {
      this.typeWriterEffect(title);
    }

    // Animation des colonnes
    const columns = document.querySelectorAll('.column');
    columns.forEach((column, index) => {
      setTimeout(() => {
        column.style.animation = 'column-rise 1.5s ease forwards';
      }, index * 200);
    });
  },

  // ========================================
  // EFFET MACHINE À ÉCRIRE ROMAINE
  // ========================================
  typeWriterEffect(element) {
    const text = element.textContent;
    element.textContent = '';
    element.style.visibility = 'visible';
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        element.textContent += text[index];
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
  },

  // ========================================
  // NAVIGATION IMPÉRIALE
  // ========================================
  initNavigation() {
    const nav = document.querySelector('.nav-imperial');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Effet de scroll sur la navigation
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      
      if (scrolled > this.config.scrollThreshold) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      this.state.scrollPosition = scrolled;
    });

    // Smooth scroll pour les liens
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
          const offset = 80;
          const targetPosition = target.offsetTop - offset;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
      rootMargin: '-20% 0px -70% 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
              // Effet de lueur dorée sur le lien actif
              link.style.textShadow = '0 0 10px rgba(201, 169, 97, 0.8)';
            } else {
              link.style.textShadow = 'none';
            }
          });
        }
      });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
  },

  // ========================================
  // EFFETS HERO
  // ========================================
  initHeroEffects() {
    const hero = document.querySelector('.hero-imperial');
    const bustGlow = document.querySelector('.bust-glow');
    const particles = document.querySelector('.golden-particles');
    
    if (!hero) return;

    // Mouse tracking pour l'effet de lumière
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      this.state.mouseX = x;
      this.state.mouseY = y;
      
      // Effet de lumière qui suit la souris
      if (bustGlow) {
        const translateX = (x - 0.5) * 40;
        const translateY = (y - 0.5) * 40;
        bustGlow.style.transform = `translate(${translateX}px, ${translateY}px)`;
      }
      
      // Parallax des particules
      if (particles) {
        const particleX = (x - 0.5) * 20;
        const particleY = (y - 0.5) * 20;
        particles.style.transform = `translate(${particleX}px, ${particleY}px)`;
      }
    });

    // Parallax scroll effect
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const heroContent = document.querySelector('.hero-content');
      
      if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
      }
    });
  },

  // ========================================
  // ANIMATIONS AU SCROLL
  // ========================================
  initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      '.skill-pillar, .project-tablet, .timeline-event, .contact-stone-tablet'
    );
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('revealed');
            entry.target.style.animation = 'fade-in-up 0.8s ease forwards';
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    animatedElements.forEach(element => {
      element.style.opacity = '0';
      observer.observe(element);
    });
  },

  // ========================================
  // BARRES DE COMPÉTENCES
  // ========================================
  initSkillBars() {
    const skillBars = document.querySelectorAll('.level-bar');
    
    const observerOptions = {
      threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.getAttribute('data-level');
          setTimeout(() => {
            bar.style.width = `${level}%`;
            // Effet de lueur pendant le remplissage
            bar.style.animation = 'gold-pulse 2s ease';
          }, 200);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    skillBars.forEach(bar => observer.observe(bar));
  },

  // ========================================
  // CARTES PROJETS
  // ========================================
  initProjectCards() {
    const cards = document.querySelectorAll('.project-tablet');
    
    cards.forEach(card => {
      // Effet 3D au hover
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `
          perspective(1000px) 
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg) 
          translateZ(10px)
        `;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      });
      
      // Effet de brillance
      card.addEventListener('mouseenter', () => {
        const shine = document.createElement('div');
        shine.className = 'card-shine';
        card.appendChild(shine);
        
        setTimeout(() => {
          shine.remove();
        }, 600);
      });
    });
  },

  // ========================================
  // EFFETS TIMELINE
  // ========================================
  initTimelineEffects() {
    const events = document.querySelectorAll('.timeline-event');
    
    events.forEach((event, index) => {
      const marker = event.querySelector('.event-marker');
      const scroll = event.querySelector('.event-scroll');
      
      // Animation d'entrée décalée
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            marker.style.animation = 'marker-pulse 1s ease forwards';
            scroll.style.animation = 'scroll-unfold 0.8s ease forwards';
            
            // Effet de lumière dorée qui parcourt la carte
            const lightEffect = document.createElement('div');
            lightEffect.style.cssText = `
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(201, 169, 97, 0.4), transparent);
              animation: light-sweep 1s ease;
              pointer-events: none;
            `;
            scroll.appendChild(lightEffect);
            
            setTimeout(() => lightEffect.remove(), 1000);
          }, index * 200);
          observer.disconnect();
        }
      });
      
      observer.observe(event);
      
      // Effet hover amélioré
      scroll.addEventListener('mouseenter', () => {
        const achievements = scroll.querySelectorAll('.achievement-item');
        achievements.forEach((item, i) => {
          setTimeout(() => {
            item.style.animation = 'slide-in-right 0.5s ease forwards';
          }, i * 50);
        });
      });
    });
  },

  // ========================================
  // PARTICULES DORÉES
  // ========================================
  initParticles() {
    const particlesContainer = document.querySelector('.golden-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < this.config.particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: #C9A961;
        box-shadow: 0 0 4px rgba(201, 169, 97, 0.8);
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float-particle ${5 + Math.random() * 10}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
        opacity: ${0.3 + Math.random() * 0.7};
      `;
      particlesContainer.appendChild(particle);
    }
  },

  // ========================================
  // EFFET MARBRE
  // ========================================
  initMarbleEffect() {
    const marbleTexture = document.querySelector('.marble-texture');
    if (!marbleTexture) return;
    
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      marbleTexture.style.transform = `translateY(${scrolled * 0.1}px)`;
    });
  }
};

// ========================================
// ANIMATIONS CSS DYNAMIQUES
// ========================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes bust-reveal {
    0% {
      opacity: 0;
      transform: scale(0.8) translateY(20px);
    }
    50% {
      opacity: 0.5;
    }
    100% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }
  
  @keyframes column-rise {
    0% {
      height: 0;
      opacity: 0;
    }
    100% {
      height: 100%;
      opacity: 1;
    }
  }
  
  @keyframes fade-in-up {
    0% {
      opacity: 0;
      transform: translateY(30px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes gold-pulse {
    0%, 100% {
      box-shadow: 0 0 10px rgba(201, 169, 97, 0.5);
    }
    50% {
      box-shadow: 0 0 30px rgba(201, 169, 97, 0.8);
    }
  }
  
  @keyframes marker-pulse {
    0% {
      transform: translateX(-50%) scale(0);
    }
    50% {
      transform: translateX(-50%) scale(1.5);
    }
    100% {
      transform: translateX(-50%) scale(1);
    }
  }
  
  @keyframes scroll-unfold {
    0% {
      opacity: 0;
      transform: scaleY(0.5);
    }
    100% {
      opacity: 1;
      transform: scaleY(1);
    }
  }
  
  @keyframes float-particle {
    0% {
      transform: translateY(100vh) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  
  @keyframes light-sweep {
    0% {
      left: -100%;
    }
    100% {
      left: 100%;
    }
  }
  
  @keyframes slide-in-right {
    0% {
      opacity: 0;
      transform: translateX(-20px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  .card-shine {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(201, 169, 97, 0.3) 50%,
      transparent 70%
    );
    transform: rotate(45deg) translate(-100%, -100%);
    animation: shine-sweep 0.6s ease;
    pointer-events: none;
  }
  
  @keyframes shine-sweep {
    to {
      transform: rotate(45deg) translate(100%, 100%);
    }
  }
  
  .nav-link.active {
    color: #C9A961;
    position: relative;
  }
  
  .nav-link.active::after {
    width: 100%;
  }
  
  .revealed {
    animation: fade-in-up 0.8s ease forwards;
  }
`;

document.head.appendChild(styleSheet);

// ========================================
// INITIALISATION AU CHARGEMENT
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('%c🏛️ Initialisation de l\'Empire Digital...', 'color: #C9A961; font-size: 16px;');
  EmpireDigital.init();
  
  // Message de bienvenue dans la console
  console.log('%c⚡ AVE CAESAR ⚡', 
    'color: #C9A961; font-size: 24px; font-weight: bold; text-align: center; padding: 20px; background: linear-gradient(90deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%); border: 2px solid #C9A961;');
  
  console.log('%c« Veni, Vidi, Vici » - Julius Caesar', 
    'color: #E8E4DC; font-style: italic; font-size: 14px;');
});

// ========================================
// EASTER EGG - KONAMI CODE
// ========================================

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      activateEasterEgg();
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

function activateEasterEgg() {
  console.log('%c🏆 GLORIA AETERNA! 🏆', 
    'color: gold; font-size: 30px; font-weight: bold; text-shadow: 0 0 20px rgba(255, 215, 0, 1);');
  
  document.body.style.animation = 'golden-flash 1s ease';
  setTimeout(() => {
    document.body.style.animation = '';
  }, 1000);
  
  // Ajouter une couronne dorée au buste
  const bust = document.querySelector('.hero-bust');
  if (bust) {
    bust.style.filter = 'sepia(100%) saturate(200%) hue-rotate(10deg) brightness(1.2)';
    setTimeout(() => {
      bust.style.filter = '';
    }, 3000);
  }
}

// Animation flash doré pour l'easter egg
const easterEggStyle = document.createElement('style');
easterEggStyle.textContent = `
  @keyframes golden-flash {
    0%, 100% {
      filter: brightness(1);
    }
    50% {
      filter: brightness(1.5) sepia(100%) saturate(200%) hue-rotate(10deg);
    }
  }
`;
document.head.appendChild(easterEggStyle);