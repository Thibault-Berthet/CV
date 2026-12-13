// Année courante dans le pied de page
document.getElementById("annee").textContent = new Date().getFullYear();

// Bouton "retour en haut"
const boutonHaut = document.getElementById("bouton-haut");

window.addEventListener(
  "scroll",
  () => {
    boutonHaut.hidden = window.scrollY < 400;
  },
  { passive: true }
);

boutonHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Lien de navigation actif selon la section visible
const liensNavigation = document.querySelectorAll(".navigation a");
const sections = Array.from(liensNavigation)
  .map((lien) => document.querySelector(lien.getAttribute("href")))
  .filter(Boolean);

const observateurNavigation = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        liensNavigation.forEach((lien) =>
          lien.classList.toggle(
            "actif",
            lien.getAttribute("href") === "#" + entree.target.id
          )
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => observateurNavigation.observe(section));

// Apparition des sections au défilement (désactivée si mouvement réduit)
const sectionsAReveler = document.querySelectorAll(".section");
const mouvementReduit = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!mouvementReduit) {
  const observateurSections = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          observateurSections.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sectionsAReveler.forEach((section) => {
    section.classList.add("reveler");
    observateurSections.observe(section);
  });
}
