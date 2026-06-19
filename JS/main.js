// 서비스 스크롤 이펙트
const swiper = new Swiper('.service .swiper', {
  loop: false,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 20,
  initialSlide: 2,
  // centeredSlidesBounds: true,
});

const serviceSection = document.querySelector('.service');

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

// 경영 스와이퍼
const businessSwiper = new Swiper('.business .swiper', {
  loop: false,
  slidesPerView: 'auto',
  spaceBetween: 10,
  breakpoints: {
    1001: {
      spaceBetween: 20,
    },
  },
});

// 스토리 스와이퍼
//텍스트 내용
const storyData = [
  {
    platformIcon: 'fa-youtube',
    platformColor: 'red',
    platformName: 'YouTube',
    title: '나의 첫 번째 AI 은행, 카카오뱅크',
    desc: '금융과 생활을 더 편하고 쉽게, 지금 카카오뱅크 AI를 만나보세요.',
    link: 'https://www.youtube.com/',
  },
  {
    platformIcon: 'fa-square-instagram',
    platformColor: 'hotpink',
    platformName: 'Instagram',
    title: '0세부터 시작하는 우리아이통장',
    desc: '부모가 앱에서 간편하게 만들어줄 수 있어요. 소중한 메시지도 남겨보세요.',
    link: 'https://www.instagram.com/',
  },
  {
    platformIcon: 'fa-facebook',
    platformColor: 'blue',
    platformName: 'Facebook',
    title: '내가 받을 수 있는 지원금 한 번에 찾기',
    desc: '내 조건에 맞는 정부지원금을 간편하게 조회·신청하고 알림을 받아보세요.',
    link: 'https://www.facebook.com/',
  },
];
//오른쪽 이미지영역 스와이퍼
const storyswiper = new Swiper('.story .swiper', {
  loop: true,
  observer: true,
  pagination: {
    el: '.story-slide__progress',
    clickable: true,
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    waitForTransition: false,
  },
  navigation: {
    nextEl: '.story-slide__btn--next',
    prevEl: '.story-slide__btn--prev',
  },
  on: {
    slideChange: function () {
      const currentIndex = this.realIndex;
      const currentData = storyData[currentIndex];
      if (currentData) {
        const iconTag = document.querySelector('.story-slide__platform i');
        iconTag.className = 'fa-brands ' + currentData.platformIcon;
        document.querySelector('.story-slide__platform i').style.color =
          currentData.platformColor;
        document.querySelector('.story-slide__platform span').innerText =
          currentData.platformName;
        document.querySelector('.story-slide__heading').innerText =
          currentData.title;
        document.querySelector('.story-slide__desc').innerText =
          currentData.desc;
        document
          .querySelector('.story-slide__link')
          .setAttribute('href', currentData.link);
      }
      const bullets = document.querySelectorAll(
        '.story-slide__progress .swiper-pagination-bullet',
      );
      bullets.forEach((bullet, index) => {
        if (index < currentIndex) {
          bullet.classList.add('is-passed');
        } else {
          bullet.classList.remove('is-passed');
        }
      });
    },
  },
});

//푸터 아코디언
const footerLinkButtons = document.querySelectorAll('.footer-link__title');
const footerEffect = () => {
  footerLinkButtons.forEach((footerLinkButton, ddonkkocheeze) => {
    footerLinkButton.addEventListener('click', () => {
      const footerIndex = ddonkkocheeze + 1;
      console.log('asd' + footerIndex);
      const isActive = footerLinkButton.classList.contains('active');
      if (isActive) {
        footerLinkButton.classList.remove('active');
      } else {
        footerLinkButton.classList.add('active');
      }
    });
  });
};
footerEffect();

// const footereffect = () => {
//   if()
// }
