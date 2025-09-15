const sections = document.querySelectorAll("section");
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  // animasi muncul section
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });

  // ubah header saat scroll
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
