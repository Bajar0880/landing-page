const burger = document.getElementById('burger');
    const menu = document.getElementById('mobile-menu');

    // Toggle mobile menu visibility
    burger.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

//photo gallery
let currentIndex = 0;
  const slides = document.querySelectorAll('.slide');
  const thumbs = document.querySelectorAll('.thumb');

  function showSlide(index) {

    slides.forEach((slide, i) => {
      slide.classList.toggle('opacity-100', i === index);
      slide.classList.toggle('opacity-0', i !== index);
    });
    
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('ring-rose-400', i === index);
    });
  }

  function showNextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  setInterval(showNextSlide, 4000);

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      currentIndex = i;
      showSlide(i);
    });
  });

  showSlide(0);