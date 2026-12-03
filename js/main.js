document.addEventListener("DOMContentLoaded", () => {
  // mobile navigation
  const btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  // footer year
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // gallery lightbox
  const box = document.querySelector(".lightbox");
  if (!box) return;
  const img = box.querySelector("img"), cap = box.querySelector("p"), close = box.querySelector("button");
  let opener = null;
  const hide = () => { box.classList.remove("open"); if (opener) opener.focus(); };
  document.querySelectorAll(".gallery button").forEach((b) => {
    b.addEventListener("click", () => {
      opener = b;
      const photo = b.querySelector("img");
      img.src = photo.currentSrc || photo.src;
      img.alt = photo.alt;
      cap.textContent = b.closest("figure").querySelector("figcaption").textContent;
      box.classList.add("open");
      close.focus();
    });
  });
  box.addEventListener("click", (e) => { if (e.target !== img && e.target !== cap) hide(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) hide(); });
  document.addEventListener("langchange", () => {
    if (box.classList.contains("open") && opener) cap.textContent = opener.closest("figure").querySelector("figcaption").textContent;
  });
});
