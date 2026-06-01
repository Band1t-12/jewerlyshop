const revealElements = document.querySelectorAll(
  '.product-card, .about, .packaging, .quality-item, .custom-panel > *, .footer > *'
);

revealElements.forEach(el => {
  el.classList.add('reveal');
});

window.addEventListener('scroll', () => {
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (revealTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
});
