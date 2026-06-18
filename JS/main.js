const swiper = new Swiper('.main-service .swiper', {
  loop: false,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 20,
  initialSlide: 2,
  // centeredSlidesBounds: true,
});

const serviceSection = document.querySelector('.main-service');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      //화면 들어옴
      if (entry.isIntersecting) {
        serviceSection.classList.add('is-visible');
      }
      //나감
      else {
        serviceSection.classList.remove('is-visible');
        swiper.slideTo(2, 0);
      }
    });
  },
  { threshold: 0.2 },
);

observer.observe(serviceSection);

const businessSwiper = new Swiper('.main-business .swiper', {
  loop: false,
  slidesPerView: 'auto',
  spaceBetween: 10,
  breakpoints: {
    1001: {
      spaceBetween: 20,
    },
  },
});
