console.log("JS connected");


// hamburger menu
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// video controls
const video = document.getElementById("myVideo");
const playBtn = document.querySelector(".tm-btn-play");
const pauseBtn = document.querySelector(".tm-btn-pause");

playBtn.addEventListener("click", () => {
  video.play();
  playBtn.style.display = "none";
  pauseBtn.style.display = "block";
});

pauseBtn.addEventListener("click", () => {
  video.pause();
  pauseBtn.style.display = "none";
  playBtn.style.display = "block";
});




