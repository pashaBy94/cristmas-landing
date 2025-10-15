const day = document.querySelector(".date__day");
const hour = document.querySelector(".date__hour");
const minute = document.querySelector(".date__minute");
const second = document.querySelector(".date__second");

setInterval(() => {
  const date = new Date();
  const dateHappy = new Date(2025, 0, 1);

  let deltaTime =
    dateHappy.getTime() - date.getTime() - date.getTimezoneOffset() * 60 * 1000;
  const dayTime = Math.max(Math.floor(deltaTime / (1000 * 60 * 60 * 24)), 0);
  deltaTime -= dayTime * (1000 * 60 * 60 * 24);
  const hourTime = Math.max(Math.floor(deltaTime / (1000 * 60 * 60)), 0);
  deltaTime -= hourTime * (1000 * 60 * 60);
  const minutTime = Math.max(Math.floor(deltaTime / (1000 * 60)), 0);
  deltaTime -= minutTime * (1000 * 60);
  const secondTime = Math.max(Math.floor(deltaTime / 1000), 0);
  deltaTime -= minutTime * 1000;
  writeData(dayTime, hourTime, minutTime, secondTime);
}, 1000);

function writeData(dayTime, hourTime, minutTime, secondTime) {
  day.innerHTML = dayTime;
  hour.innerHTML = hourTime;
  minute.innerHTML = minutTime;
  second.innerHTML = secondTime;
}
