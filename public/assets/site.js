const mobile = window.matchMedia("(max-width: 760px)");
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");

function syncMenu() {
  toggle.hidden = !mobile.matches;
  toggle.setAttribute("aria-expanded", "false");
  menu.hidden = mobile.matches;
}

syncMenu();
mobile.addEventListener("change", syncMenu);
toggle.addEventListener("click", () => {
  const open = menu.hidden;
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !menu.hidden) {
    syncMenu();
    toggle.focus();
  }
});

const gallery = document.querySelector("[data-gallery]");
if (gallery) {
  const images = [...gallery.querySelectorAll("img")];
  const controls = gallery.querySelector(".gallery-controls");
  const count = gallery.querySelector("[data-count]");
  let index = 0;
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-slide]");
    if (!button) return;

    images[index].classList.remove("is-current");
    images[index].setAttribute("aria-hidden", "true");
    index = (index + Number(button.dataset.slide) + images.length) % images.length;
    images[index].classList.add("is-current");
    images[index].removeAttribute("aria-hidden");
    count.textContent = `${index + 1} / ${images.length}`;
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("has-entered");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .1 });

  document.querySelectorAll("[data-reveal]").forEach((section) => {
    if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
  });
}

if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  document.querySelectorAll("form.submission").forEach((form) => {
    const note = form.querySelector(".preview-note");
    note.hidden = false;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      note.textContent = "입력을 확인했습니다. 미리보기에서는 신청이나 문의가 전송되지 않습니다.";
    });
  });
}
