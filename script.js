const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageSwitch = document.getElementById("languageSwitch");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

let currentLanguage = "en";
languageSwitch.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageSwitch.innerHTML = currentLanguage === "en" ? "EN <span>/</span> AR" : "AR <span>/</span> EN";
  languageSwitch.setAttribute("aria-label", currentLanguage === "en" ? "Switch to Arabic" : "Switch to English");
});
