const page = document.body.dataset.page;

function createHearts() {
  const heartsRoot = document.getElementById("hearts");
  if (!heartsRoot) {
    return;
  }

  const total = window.innerWidth < 520 ? 28 : 42;
  for (let i = 0; i < total; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";

    const size = 6 + Math.random() * 9;
    heart.style.width = `${size}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `${Math.random() * 24 - 14}%`;
    heart.style.animationDuration = `${8 + Math.random() * 10}s`;
    heart.style.animationDelay = `${Math.random() * 6}s`;
    heart.style.opacity = String(0.35 + Math.random() * 0.55);

    heartsRoot.appendChild(heart);
  }
}

function setupHome() {
  const popup = document.getElementById("messagePopup");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const goOptionsBtn = document.getElementById("goOptionsBtn");

  if (!popup || !surpriseBtn || !goOptionsBtn) {
    return;
  }

  const showPopup = () => {
    popup.hidden = false;
  };

  setTimeout(showPopup, 900);
  surpriseBtn.addEventListener("click", showPopup);

  goOptionsBtn.addEventListener("click", () => {
    window.location.href = "options.html";
  });
}

function setupAlbum() {
  const photos = document.querySelectorAll(".photo");
  photos.forEach((photo, index) => {
    photo.style.animationDelay = `${index * 0.1}s`;
  });
}

createHearts();

if (page === "home") {
  setupHome();
}

if (page === "album") {
  setupAlbum();
}
