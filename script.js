var typed = new Typed('#element', {
  strings: ['a passionate developer.', 'a problem solver.', 'a creative thinker.'],
  typeSpeed: 60,
  backSpeed: 30,
  loop: true
});

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const imgContainer = document.querySelector(".img-container");
const prImgs = document.querySelectorAll(".pr-img");

let currentIndex = 0;
let sliderTimer;

function updateSlider() {
  if (currentIndex >= prImgs.length) currentIndex = 0;
  if (currentIndex < 0) currentIndex = prImgs.length - 1;
  imgContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function autoSlide() {
  sliderTimer = setInterval(() => {
    currentIndex++;
    updateSlider();
  }, 2500);
}

prevBtn.addEventListener("click", () => {
  currentIndex--;
  updateSlider();
  clearInterval(sliderTimer);
  autoSlide();
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  updateSlider();
  clearInterval(sliderTimer);
  autoSlide();
});

autoSlide();
