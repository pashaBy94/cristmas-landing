import data from "./../assets/data.json" with { type: "json" };

const images = {
  "for work": "./images/gift-for-work.png",
  "for harmony": "./images/gift-for-harmony.png",
  "for health": "./images/gift-for-health.png",
  star: "./images/logo.svg",
};
const imagesGifts = {
  "for work": "./../../images/gift-for-work.png",
  "for harmony": "./../../images/gift-for-harmony.png",
  "for health": "./../../images/gift-for-health.png",
  star: "./../../images/logo.svg",
};

const listCard = document.querySelector(".gifts-list");
listCard.addEventListener("click", (ev) => {
  const card = ev.target.closest(".gifts-list__item");
  if (card) {
    const id = card.getAttribute("id");
    console.log(id);
    const cardData = data.find(
      (item) => item.name.trim().split(" ").join("") === id
    );

    drawModal(cardData);
    const dialog = document.querySelector(".modal");
    dialog.showModal();
    if (window.innerWidth - document.body.clientWidth > 10)
      document.body.style.paddingRight = "17px";
    document.body.style.overflow = "hidden";

    dialog.addEventListener("click", (ev) => {
      if (
        ev.target.closest(".modal__close") ||
        !ev.target.closest(".modal__body")
      ) {
        dialog.close();
        dialog.remove();
        document.body.style.overflow = "auto";
        document.body.style.paddingRight = "0";
      }
    });
  }
});

function drawModal({
  name,
  category,
  description,
  superpowers: { live, create, love, dream },
}) {
  const ul = document.querySelector(".gifts-list");
  let srcImage;
  let starImage;
  if (ul.closest(".best-gifts")) {
    srcImage = images[category.toLowerCase()];
    starImage = images.star;
  } else {
    srcImage = imagesGifts[category.toLowerCase()];
    starImage = imagesGifts.star;
  }
  const modal = `<dialog class="modal">
  <div class="modal__body">
    <div class="modal__close"></div>
    <img
      src="${srcImage}"
      alt="Error Laugher"
      class="modal__image"
    />
    <div class="modal__wrap">
      <div class="modal__content">
        <strong class="modal__caption">${category}</strong>
        <h3 class="modal__title">${name}</h3>
        <p class="modal__text">
          ${description}
        </p>
      </div>
      <div class="modal__characteristics">
        <h4 class="modal__subtitle">Adds superpowers to:</h4>
        <div class="modal__paragraph">
          <span class="modal__characteristics-type">Live</span>
          <span class="modal__characteristics-value">${live}</span>
          <div class="modal__characteristics-images">
            ${countStar(live, starImage)}
          </div>
        </div>
        <div class="modal__paragraph">
          <span class="modal__characteristics-type">Create</span>
          <span class="modal__characteristics-value">${create}</span>
          <div class="modal__characteristics-images">
          ${countStar(create, starImage)}
          </div>
        </div>
        <div class="modal__paragraph">
          <span class="modal__characteristics-type">Love</span>
          <span class="modal__characteristics-value">${love}</span>
          <div class="modal__characteristics-images">
          ${countStar(love, starImage)}
          </div>
        </div>
        <div class="modal__paragraph">
          <span class="modal__characteristics-type">Dream</span>
          <span class="modal__characteristics-value">${dream}</span>
          <div class="modal__characteristics-images">
          ${countStar(dream, starImage)}
          </div>
        </div>
      </div>
    </div>
  </div>
  </dialog>`;
  document.body.insertAdjacentHTML("beforeend", modal);
  function countStar(count, starImage) {
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += `<img
              class="modal__characteristics-star ${
                i >= count / 100 ? "opacity10" : ""
              }"
              src="${starImage}"
              alt="star"
            />`;
    }
    return result;
  }
}
