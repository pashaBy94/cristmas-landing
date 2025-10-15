// prettier-ignore
import data from "./../assets/data.json" with { type: "json" };

const filterGifts = document.querySelector('.gifts__filter');
const buttons = document.querySelectorAll('.button-simple')
const ul = document.querySelector(".gifts-list");
let resultGifts = data;

const images = {
  "for work": "./images/gift-for-work.png",
  "for harmony": "./images/gift-for-harmony.png",
  "for health": "./images/gift-for-health.png",
};
const imagesGifts = {
  "for work": "./../../images/gift-for-work.png",
  "for harmony": "./../../images/gift-for-harmony.png",
  "for health": "./../../images/gift-for-health.png",
};

if (ul.closest(".best-gifts")) {
  const arr = [];
  for (let i = 0; i < 4; i++) {
    const ind = Math.floor(Math.random() * data.length);
    arr.push(data[ind]);
  }
  resultGifts = arr;
}
console.log(resultGifts);

if (resultGifts) paintCards(resultGifts);
if (filterGifts)
  filterGifts.addEventListener("click", (ev) => {
    if (ev.target.closest(".button-simple")) {
      [...buttons].forEach(item=>item.classList.remove('button-actived'))
      ev.target.classList.add('button-actived');
      paintCards(filterCards(ev.target.id, resultGifts))
    }
  });

function filterCards(type, gifts) {
  if(type === 'all') return gifts
    return gifts.filter((item) => item.category.toLowerCase().includes(type));
}

function paintCards(resultGifts) {
  ul.innerHTML = '';
  resultGifts.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("gifts-list__item");
    li.classList.add("for-work");
    li.setAttribute('id', item.name.trim().split(' ').join(''))
    const figure = document.createElement("figure");
    figure.classList.add("gifts-list__card");
    li.appendChild(figure);
    const img = document.createElement("img");
    img.src = images[item?.category.toLowerCase()];
    if (ul.closest(".best-gifts")) {
      img.src = images[item?.category.toLowerCase()];
    } else {
      img.src = imagesGifts[item.category.toLowerCase()];
    }
    img.alt = item.name;
    img.classList.add("gifts-list__image");
    figure.appendChild(img);
    const div = document.createElement("div");
    div.classList.add("gifts-list__description");
    figure.appendChild(div);
    const strong = document.createElement("strong");
    strong.classList.add("gifts-list__item-type");
    strong.classList.add(item.category.toLowerCase().replace("for", "").trim());
    strong.innerText = item.category.toUpperCase();
    div.appendChild(strong);
    const h3 = document.createElement("h3");
    h3.classList.add("gifts-list__item-title");
    h3.innerText = item.name;
    div.appendChild(h3);
    ul.appendChild(li);
  });
}
