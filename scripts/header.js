const navigation = document.querySelector(".header__nav");
const toggler = document.querySelector(".header__checkbox");
const header = document.querySelector(".header");
const body = document.querySelector("body");
header.addEventListener("click", (ev) => {
  if ([...ev.target.classList].includes("header__burger")) {
    if (!toggler.checked) body.style.overflow = "hidden";
    else body.style.overflow = "auto";
  }
  if ([...ev.target.classList].includes("button-link")) {
    body.style.overflow = "auto";
    if (toggler.checked) {
      toggler.checked = false;
      ev.preventDefault();
      setTimeout(() => document.location.replace(ev.target.href), 160);
    }
  }
});
