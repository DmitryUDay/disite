const cards = document.querySelectorAll('.floatCard');

    const MAX_ROTATE = 15; 

    cards.forEach(card => {
      const baseTransform = window.getComputedStyle(card).transform;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        const x = (e.clientX - rect.left) / rect.width * 2 - 1;
        const y = (e.clientY - rect.top) / rect.height * 2 - 1;

        const rotateY = x * MAX_ROTATE;
        const rotateX = -y * MAX_ROTATE;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });