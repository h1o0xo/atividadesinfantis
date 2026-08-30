// Dynamic Interactive Scripts for Upsell Page (+5.000 Atividades Educativas Infantis)

document.addEventListener('DOMContentLoaded', () => {
  // Hero Image Slider Rotation (16 WebP Screenshots)
  const heroImages = document.querySelectorAll('.hero-slide-img');
  const dotsContainer = document.getElementById('hero-dots-container');
  let currentSlide = 0;

  if (heroImages.length > 0 && dotsContainer) {
    dotsContainer.innerHTML = '';
    heroImages.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = `hero-dot h-1.5 rounded-full transition-all cursor-pointer ${idx === 0 ? 'bg-purple-600 w-4' : 'bg-slate-300 w-1.5'}`;
      dotsContainer.appendChild(dot);
    });

    const heroDots = dotsContainer.querySelectorAll('.hero-dot');

    function showSlide(index) {
      heroImages.forEach((img, i) => {
        if (i === index) {
          img.classList.remove('opacity-0', 'pointer-events-none');
          img.classList.add('opacity-100');
        } else {
          img.classList.remove('opacity-100');
          img.classList.add('opacity-0', 'pointer-events-none');
        }
      });

      heroDots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.remove('bg-slate-300', 'w-1.5');
          dot.classList.add('bg-purple-600', 'w-4');
        } else {
          dot.classList.remove('bg-purple-600', 'w-4');
          dot.classList.add('bg-slate-300', 'w-1.5');
        }
      });
    }

    heroDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        currentSlide = idx;
        showSlide(currentSlide);
      });
    });

    setInterval(() => {
      currentSlide = (currentSlide + 1) % heroImages.length;
      showSlide(currentSlide);
    }, 3000);
  }
});
