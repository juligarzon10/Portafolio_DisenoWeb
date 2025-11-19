document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".member-card, .note-card, .cv-main section"
  );

 
  animatedElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("reveal");
    }, 150 * index); 
  });
});

const toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}
