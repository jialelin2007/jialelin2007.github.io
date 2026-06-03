const header = document.querySelector("[data-nav]");

const setHeaderShadow = () => {
  if (!header) return;
  header.style.boxShadow = window.scrollY > 12
    ? "0 8px 24px rgba(23, 32, 38, 0.08)"
    : "none";
};

setHeaderShadow();
window.addEventListener("scroll", setHeaderShadow, { passive: true });

