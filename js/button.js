const playButton = document.getElementById("playButton");
const playText = document.getElementById("playText");
const playIcon = document.getElementById("playIcon");
const video = document.getElementById("introVideo");

playButton.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    playText.textContent = "Pausar video";
    playIcon.textContent = "⏸";
    playIcon.classList.remove("play-icon");
  } else {
    video.pause();
    playText.textContent = "Dale al play!";
    playIcon.textContent = "▶";
    playIcon.classList.add("play-icon");
  }
});

video.addEventListener("ended", () => {
  playText.textContent = "Dale al play!";
  playIcon.textContent = "▶";
  playIcon.classList.add("play-icon");
});
