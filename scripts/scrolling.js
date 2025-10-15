const buttonScroll = document.querySelector(".button-scroller");
scrollToTop = scrollToTop();
window.addEventListener("scroll", scrollToTop);
buttonScroll.addEventListener("click", () => scrollTo(0, 0), false);

function scrollToTop() {
  let trottle = null;
  return function () {
    if (trottle) return;
    trottle = setTimeout(() => {
      if (scrollY <= 300) {
        buttonScroll.classList.remove("visible");
        buttonScroll.classList.add("hidden");
      } else {
        buttonScroll.classList.add("visible");
        buttonScroll.classList.remove("hidden");
      }
      clearInterval(trottle);
      trottle = null;
    }, 150);
  };
}
