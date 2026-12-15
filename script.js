const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "打开导航" : "关闭导航");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开导航");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".media-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.type !== filter;
    });
  });
});

const mediaDialog = document.querySelector(".media-dialog");
const dialogImage = document.querySelector(".dialog-image");
const dialogCaption = document.querySelector(".dialog-caption");

document.querySelectorAll(".media-photo").forEach((card) => {
  card.addEventListener("click", () => {
    dialogImage.src = card.dataset.image;
    dialogImage.alt = card.querySelector("img").alt;
    dialogCaption.textContent = card.dataset.title;
    mediaDialog.showModal();
  });
});

document.querySelectorAll(".media-video").forEach((card) => {
  card.addEventListener("click", () => {
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
    dialogCaption.textContent = `${card.dataset.title} · 视频资料待补充，请按 README 中的说明添加素材。`;
    mediaDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => mediaDialog.close());
mediaDialog.addEventListener("click", (event) => {
  if (event.target === mediaDialog) mediaDialog.close();
});
mediaDialog.addEventListener("close", () => {
  dialogImage.removeAttribute("src");
  dialogImage.alt = "";
});

document.querySelector("#year").textContent = new Date().getFullYear();
