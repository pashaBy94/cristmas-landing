const carousel = document.querySelector(".carousel");
const buttonLeft = document.querySelector(".slider__left");
const buttonRight = document.querySelector(".slider__right");

window.onload = () => {
  if (carousel) {
    slide();
    window.addEventListener("resize", slide);
  }
};

function slide() {
  carousel.scrollTo(0, 0);
  let position = 0;
  const timer = 230;
  let trottle = null;
  const { deltaScroll, step } = calculateSize();
  checkDisabled(position, deltaScroll);
  const controlPanel = document.querySelector(".slider__control");
  controlPanel.addEventListener("click", (ev) => {
    if (!trottle) {
      trottle = setTimeout(() => {
        clearInterval(trottle);
        trottle = null;
      }, timer);
      if (ev.target.closest(".slider__left")) {
        position = Math.max(0, position - step);
        carousel.scrollBy({
          top: 0,
          left: -step,
          behavior: "smooth",
        });
      }
      if (ev.target.closest(".slider__right")) {
        position = Math.min(deltaScroll, position + step);

        if (position === deltaScroll) {
          carousel.scrollBy({
            top: 0,
            left: step + 1,
            behavior: "smooth",
          });
        } else {
          carousel.scrollBy({
            top: 0,
            left: step,
            behavior: "smooth",
          });
        }
      }
      checkDisabled(position, deltaScroll);
    }
  });
}

function calculateSize() {
  const slider = document.querySelector(".slider__carousel");
  const sizeSlider = slider.getBoundingClientRect();
  let widthScroll = 0;
  let deltaScroll = 0;
  let step = 0;
  const gap = 20;
  const items = document.querySelectorAll(".slider__item");
  for (let i = 0; i < items.length; i++) {
    widthScroll += items[i].getBoundingClientRect().width;
  }
  deltaScroll = widthScroll - sizeSlider.width + gap * (items.length - 1);
  step = sizeSlider.width > 768 ? deltaScroll / 3 : deltaScroll / 6;
  return { widthScroll, deltaScroll, step };
}

function checkDisabled(position, deltaScroll) {
  buttonLeft.disabled = position <= 0;
  buttonRight.disabled = position >= deltaScroll;
}
