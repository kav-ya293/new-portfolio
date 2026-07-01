document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-item');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
  }

  // Segmented Control Tabs (Hero Section)
  const segmentBtns = document.querySelectorAll('.segment-btn');
  segmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      segmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const target = btn.getAttribute('data-target');
      // Highlight the corresponding polaroid card in the stack
      const card1 = document.querySelector('.card-1');
      const card2 = document.querySelector('.card-2');
      const card3 = document.querySelector('.card-3');

      if (target === 'backend' && card2) {
        card2.style.zIndex = '12';
        card1.style.zIndex = '10';
        card3.style.zIndex = '8';
      } else if (target === 'frontend' && card3) {
        card3.style.zIndex = '12';
        card1.style.zIndex = '8';
        card2.style.zIndex = '10';
      } else if (target === 'cloud' && card1) {
        card1.style.zIndex = '12';
        card2.style.zIndex = '8';
        card3.style.zIndex = '10';
      }
    });
  });

  // Search Tabs Query Logic (Conversational Search Section)
  const searchTabBtns = document.querySelectorAll('.search-tab-btn');
  const demoSearchInput = document.getElementById('demo-search-input');
  const resultsOverlay = document.querySelector('.search-results-overlay');

  const queryMockData = {
    'Find Docker containers running Spring Boot': `
      <div class="result-item font-tnt">
        <span class="result-status success">online</span>
        <span class="result-name">kavya-springboot-api-service</span>
        <span class="result-ip">10.244.0.42</span>
      </div>
    `,
    'Explain JDBC connection pooling optimization': `
      <div class="result-item font-tnt" style="flex-direction: column; align-items: flex-start; gap: 4px;">
        <span class="result-status" style="background: var(--color-action-blue);">hikariCP config</span>
        <span style="color: rgba(255,255,255,0.85); font-size:12px;">maximumPoolSize: 15</span>
        <span style="color: rgba(255,255,255,0.85); font-size:12px;">minimumIdle: 5</span>
        <span style="color: rgba(255,255,255,0.85); font-size:12px;">connectionTimeout: 30000ms</span>
      </div>
    `,
    'Show responsive CSS Grid portfolio layout': `
      <div class="result-item font-tnt" style="flex-direction: column; align-items: flex-start; gap: 4px;">
        <span class="result-status" style="background: #9b59b6;">css grid rules</span>
        <code style="color: #ffde7d; font-size: 11px;">grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));</code>
        <code style="color: #ffde7d; font-size: 11px;">gap: var(--spacing-24);</code>
      </div>
    `
  };

  searchTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      searchTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const queryText = btn.getAttribute('data-query');
      if (demoSearchInput) {
        demoSearchInput.value = queryText;
      }

      if (resultsOverlay && queryMockData[queryText]) {
        resultsOverlay.innerHTML = queryMockData[queryText];
      }
    });
  });

  // Contact Form V2 Handler
  const form = document.getElementById('portfolio-contact-form-v2');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'Message Sent ✓';
        submitBtn.style.borderColor = '#27c93f';
        submitBtn.style.color = '#27c93f';
        
        form.reset();

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.borderColor = '';
          submitBtn.style.color = '';
        }, 3000);
      }, 1200);
    });
  }

  // 3D Card Hover Interaction (Aceternity UI style)
  const cardContainer = document.getElementById('slogan-3d-card');
  if (cardContainer) {
    const cardBody = cardContainer.querySelector('.card-3d-body');
    const cardItems = cardContainer.querySelectorAll('.card-3d-item');

    cardContainer.addEventListener('mousemove', (e) => {
      const rect = cardContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (max 15 degrees)
      const rotateX = ((centerY - y) / centerY) * 15;
      const rotateY = ((x - centerX) / centerX) * 15;

      cardBody.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

      // Translate 3D layer elements along Z-axis
      cardItems.forEach(item => {
        const zValue = item.getAttribute('data-z') || 0;
        item.style.transform = `translateZ(${zValue}px)`;
      });
    });

    cardContainer.addEventListener('mouseleave', () => {
      cardBody.style.transform = `rotateY(0deg) rotateX(0deg)`;
      cardItems.forEach(item => {
        item.style.transform = `translateZ(0px)`;
      });
    });
  }

  // Generic 3D Card Hover Interaction for all .tilt-card-3d elements (skills/features)
  const tiltCards = document.querySelectorAll('.tilt-card-3d');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (max 10 degrees to keep text clean and readable)
      const rotateX = ((centerY - y) / centerY) * 10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
    });
  });
});
