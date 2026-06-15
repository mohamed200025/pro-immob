// Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });

    // Search tabs
    function setTab(el) {
      document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
      el.classList.add('active');
    }

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));

    // Favorite toggle
    document.querySelectorAll('.card-fav').forEach(btn => {
      btn.addEventListener('click', function () {
        const svg = this.querySelector('svg');
        const active = svg.getAttribute('fill') === '#EF4444';
        svg.setAttribute('fill', active ? 'none' : '#EF4444');
        svg.setAttribute('stroke', active ? '#94A3B8' : '#EF4444');
      });
    });

    // Form submit mock
    document.querySelector('.btn-send').addEventListener('click', function () {
      this.textContent = '✓ Message envoyé !';
      this.style.background = '#10B981';
      setTimeout(() => {
        this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer le message';
        this.style.background = '';
      }, 3000);
    });
