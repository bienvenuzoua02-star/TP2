const form = document.getElementById("form");
const saisie = document.getElementById("saisie");
const erreur = document.getElementById("erreur");
const liste = document.getElementById("liste");

let taches = charger();

function charger() {
  try {
    return JSON.parse(localStorage.getItem("taches")) || [];
  } catch (e) {
    return [];
  }
}

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function afficher() {
  const restantes = taches.filter((t) => !t.terminee).length;
  document.getElementById("compteur").textContent =
    `Total : ${taches.length} | Restantes : ${restantes} | Terminées : ${taches.length - restantes}`;
  liste.innerHTML = "";
  taches.forEach((tache, index) => {
    const li = document.createElement("li");
    if (tache.terminee) li.classList.add("terminee");

    const caseCochee = document.createElement("input");
    caseCochee.type = "checkbox";
    caseCochee.checked = tache.terminee;
    caseCochee.setAttribute("aria-label", "Marquer comme terminée");
    caseCochee.addEventListener("change", () => {
      tache.terminee = caseCochee.checked;
      mettreAJour();
    });

    const texte = document.createElement("span");
    texte.textContent = tache.texte;

    const bouton = document.createElement("button");
    bouton.textContent = "Supprimer";
    bouton.className = "supprimer";
    bouton.addEventListener("click", () => {
      taches.splice(index, 1);
      mettreAJour();
    });

    li.append(caseCochee, texte, bouton);
    liste.appendChild(li);
  });
}

function mettreAJour() {
  sauvegarder();
  afficher();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const texte = saisie.value.trim();
  if (texte === "") {
    erreur.textContent = "Veuillez saisir une tâche.";
    return;
  }
  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  saisie.value = "";
  mettreAJour();
});

afficher();

// Mode sombre (retour de la Sprint Review)
const boutonTheme = document.getElementById("theme");

function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}

boutonTheme.addEventListener("click", () => {
  const sombre = !document.body.classList.contains("sombre");
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
  appliquerTheme(sombre);
});

appliquerTheme(localStorage.getItem("theme") === "sombre");
