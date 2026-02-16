    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
          const href = a.getAttribute('href');
          if (!href || href === '#') return;
          const target = document.querySelector(href);
          if (!target) return;
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        });
      });
  
      // Scroll progress
      const progress = document.getElementById('scrollProgress');
      const updateProgress = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h ? (window.scrollY / h) * 100 : 0;
        progress.style.width = p + '%';
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
  
      // Animations
      const animated = document.querySelectorAll('[data-anim]');
      const animObs = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('show');
            animObs.unobserve(en.target);
          }
        });
      }, { threshold: 0.15 });
      animated.forEach(n => animObs.observe(n));
  
      // Form submission
      document.getElementById('contactForm')?.addEventListener('submit', e => {
        e.preventDefault();
        alert('✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
        e.target.reset();
      });
  
      console.log('🚀 3J Trading Academy sayt muvaffaqiyatli yuklandi!');
    </script>