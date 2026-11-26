// Minuscules + sans accents : "Aïcha" = "aicha"
function normaliser(texte) {
  return texte.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

// Affiche seulement les étudiants qui correspondent au terme (nom, prénom ou filière)
function rechercher(terme) {
  const motif = normaliser(terme);
  const cartes = document.querySelectorAll("#etudiants article");

  cartes.forEach((carte) => {
    const nom = carte.querySelector("h3").textContent;
    const filiere = carte.querySelector("p").textContent.replace("Filière :", "");
    const correspond = normaliser(`${nom} ${filiere}`).includes(motif);

    carte.hidden = !correspond; // cache ou montre la carte
  });
}

// Branchement sur le formulaire
const formulaire = document.querySelector("#recherche form");
const champ = document.querySelector("#champ-recherche");

formulaire.addEventListener("submit", (e) => {
  e.preventDefault(); // empêche le rechargement de la page
  rechercher(champ.value);
});

// Recherche en direct pendant la frappe (facultatif)
champ.addEventListener("input", () => rechercher(champ.value));