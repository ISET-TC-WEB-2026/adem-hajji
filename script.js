const disciplines = ["Football", "Basketball", "Tennis", "Natation", "Running", "Fitness"];

const FRAIS_LIVRAISON = 7;

const produits = [
  {
    id: 1, nom: "Tapis de yoga vert", prix: 40, categorie: "Fitness", vedette: false,
    image: "images/produit1.jpg",
    resume: "Tapis épais et antidérapant.",
    description: "Un tapis confortable qui ne glisse pas sur le sol, même quand les mains sont humides. Son épaisseur protège bien les genoux et le dos pendant les exercices.",
    caracteristiques: ["Longueur : 180 cm", "Épaisseur : 6 mm", "Surface antidérapante"]
  },
  {
    id: 2, nom: "Haltères en caoutchouc", prix: 90, categorie: "Fitness", vedette: false,
    image: "images/produit2.jpg",
    resume: "Paire d'haltères avec poignée en acier.",
    description: "Une paire d'haltères solides pour s'entraîner à la maison ou en salle. Les disques en caoutchouc protègent le sol et la poignée accroche bien la main.",
    caracteristiques: ["Poids : 2 x 5 kg", "Disques en caoutchouc", "Poignée en acier"]
  },
  {
    id: 3, nom: "Montre de sport noire", prix: 220, categorie: "Running", vedette: false,
    image: "images/produit3.jpg",
    resume: "Montre étanche avec bracelet en silicone.",
    description: "Une montre simple et élégante qui accompagne chaque entraînement. Le bracelet en silicone est confortable et reste en place pendant la course.",
    caracteristiques: ["Écran rond", "Étanche", "Bracelet en silicone"]
  },
  {
    id: 4, nom: "Chaussures de running grises", prix: 150, categorie: "Running", vedette: true,
    image: "images/produit4.jpg",
    resume: "Chaussures légères avec bon amorti.",
    description: "Des chaussures pensées pour les sorties de tous les jours. La semelle amortit bien les chocs et le dessus en mesh laisse respirer le pied.",
    caracteristiques: ["Dessus en mesh respirant", "Semelle amortissante", "Pointures 38 à 46"]
  },
  {
    id: 5, nom: "Palmes de natation", prix: 45, categorie: "Natation", vedette: false,
    image: "images/produit5.jpg",
    resume: "Palmes courtes en caoutchouc souple.",
    description: "Des palmes qui aident à avancer plus vite et à travailler les jambes. Elles sont souples et confortables, pour la piscine comme pour la mer.",
    caracteristiques: ["Caoutchouc souple", "Pointures 36 à 46", "Piscine et mer"]
  },
  {
    id: 6, nom: "Lunettes de natation", prix: 25, categorie: "Natation", vedette: false,
    image: "images/produit6.jpg",
    resume: "Lunettes anti-buée avec protection UV.",
    description: "Des lunettes confortables qui ne laissent pas entrer l'eau. Le traitement anti-buée garde une vue claire pendant tout l'entraînement.",
    caracteristiques: ["Verres anti-buée", "Protection UV", "Sangle réglable"]
  },
  {
    id: 7, nom: "Balles de tennis (tube de 3)", prix: 15, categorie: "Tennis", vedette: false,
    image: "images/produit7.jpg",
    resume: "Tube de 3 balles pour tous les terrains.",
    description: "Des balles qui rebondissent bien et gardent leur pression longtemps. Elles conviennent aux entraînements comme aux petits matchs, sur terre battue ou en dur.",
    caracteristiques: ["Lot de 3 balles", "Feutre résistant", "Tous terrains"]
  },
  {
    id: 8, nom: "Raquette de tennis jaune", prix: 180, categorie: "Tennis", vedette: true,
    image: "images/produit8.jpg",
    resume: "Raquette légère pour jouer vite.",
    description: "Une raquette facile à manier qui offre un bon mélange de puissance et de contrôle. Idéale pour progresser sur les coups droits et les services.",
    caracteristiques: ["Poids : 290 g", "Cadre en graphite", "Tamis 100 pouces carrés"]
  },
  {
    id: 9, nom: "Chaussures de basket montantes", prix: 140, categorie: "Basketball", vedette: false,
    image: "images/produit9.jpg",
    resume: "Chaussures montantes qui tiennent la cheville.",
    description: "Des chaussures pensées pour les sauts et les changements de direction. La tige montante maintient la cheville et la semelle accroche bien sur le parquet.",
    caracteristiques: ["Tige montante", "Dessus en cuir synthétique", "Pointures 38 à 46"]
  },
  {
    id: 10, nom: "Ballon de basket Indoor/Outdoor", prix: 52, categorie: "Basketball", vedette: true,
    image: "images/produit10.jpg",
    resume: "Ballon taille 7, salle et extérieur.",
    description: "Un ballon résistant qui garde un bon rebond sur le parquet comme sur le bitume. Les rainures offrent une bonne prise en main.",
    caracteristiques: ["Taille 7", "Caoutchouc renforcé", "Rebond stable"]
  },
  {
    id: 11, nom: "Chaussures de football à crampons", prix: 120, categorie: "Football", vedette: false,
    image: "images/produit11.jpg",
    resume: "Crampons moulés pour terrain sec.",
    description: "Des chaussures qui accrochent bien sur le gazon et donnent de bonnes sensations de frappe. Le dessus souple s'adapte vite au pied.",
    caracteristiques: ["Crampons moulés", "Dessus synthétique", "Pointures 38 à 46"]
  },
  {
    id: 12, nom: "Ballon de football Pro", prix: 45, categorie: "Football", vedette: true,
    image: "images/produit12.jpg",
    resume: "Ballon taille 5 pour match et entraînement.",
    description: "Un ballon solide et bien équilibré, parfait pour jouer sur gazon. Sa surface donne de bonnes sensations à chaque passe.",
    caracteristiques: ["Taille 5", "Surface en cuir synthétique", "Cousu main"]
  }
];

function lirePanier() {
  const donnees = localStorage.getItem("panier");
  if (donnees) {
    return JSON.parse(donnees);
  }
  return [];
}

function sauvegarderPanier(panier) {
  localStorage.setItem("panier", JSON.stringify(panier));
  afficherCompteur();
}

function trouverProduit(id) {
  return produits.find(function (p) {
    return p.id === id;
  });
}

function ajouterAuPanier(id, quantite) {
  const panier = lirePanier();
  const ligne = panier.find(function (l) {
    return l.id === id;
  });

  if (ligne) {
    ligne.quantite = ligne.quantite + quantite;
  } else {
    panier.push({ id: id, quantite: quantite });
  }

  sauvegarderPanier(panier);
  afficherMessage("Produit ajouté au panier ✔");
}

function calculerSousTotal() {
  let total = 0;
  const panier = lirePanier();
  for (const ligne of panier) {
    const produit = trouverProduit(ligne.id);
    total = total + produit.prix * ligne.quantite;
  }
  return total;
}

function afficherCompteur() {
  const compteur = document.getElementById("compteur");
  if (!compteur) return;

  let nombre = 0;
  for (const ligne of lirePanier()) {
    nombre = nombre + ligne.quantite;
  }
  compteur.textContent = nombre;
}

function afficherMessage(texte) {
  let boite = document.getElementById("message");
  if (!boite) {
    boite = document.createElement("div");
    boite.id = "message";
    boite.setAttribute("role", "status");
    document.body.appendChild(boite);
  }
  boite.textContent = texte;
  boite.classList.add("visible");
  setTimeout(function () {
    boite.classList.remove("visible");
  }, 2000);
}

function creerCarte(p) {
  return `
    <article class="carte">
      <a href="produit.html?id=${p.id}">
        <img src="${p.image}" alt="${p.nom}">
      </a>
      <div class="carte-texte">
        <p class="discipline">${p.categorie}</p>
        <h3><a href="produit.html?id=${p.id}">${p.nom}</a></h3>
        <p class="courte">${p.resume}</p>
        <p class="prix">${p.prix} DT</p>
        <button class="btn btn-ajouter" data-id="${p.id}">Ajouter au panier</button>
      </div>
    </article>
  `;
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-ajouter")) {
    const id = Number(e.target.dataset.id);
    ajouterAuPanier(id, 1);
  }
});

function pageAccueil() {
  let html = "";
  for (const p of produits) {
    if (p.vedette) {
      html = html + creerCarte(p);
    }
  }
  document.getElementById("liste-vedettes").innerHTML = html;
}

function pageCatalogue() {
  const champRecherche = document.getElementById("recherche");
  const champFiltre = document.getElementById("filtre");
  const zone = document.getElementById("catalogue");
  const compteurResultats = document.getElementById("nb-resultats");

  const categorieUrl = new URLSearchParams(window.location.search).get("cat");
  if (categorieUrl && disciplines.includes(categorieUrl)) {
    champFiltre.value = categorieUrl;
  }

  function afficherCatalogue() {
    const texte = champRecherche.value.toLowerCase().trim();
    const discipline = champFiltre.value;

    const resultat = produits.filter(function (p) {
      const bonNom = p.nom.toLowerCase().includes(texte);
      const bonneDiscipline = (discipline === "Toutes" || p.categorie === discipline);
      return bonNom && bonneDiscipline;
    });

    let html = "";
    for (const d of disciplines) {
      const liste = resultat.filter(function (p) {
        return p.categorie === d;
      });

      if (liste.length > 0) {
        html = html + `<h2 class="titre-discipline">${d}</h2><div class="grille">`;
        for (const p of liste) {
          html = html + creerCarte(p);
        }
        html = html + "</div>";
      }
    }

    if (html === "") {
      html = '<p class="vide">Aucun produit trouvé. Essaie un autre mot ou une autre discipline.</p>';
    }

    zone.innerHTML = html;
    compteurResultats.textContent = resultat.length + " produit(s) trouvé(s)";
  }

  champRecherche.addEventListener("input", afficherCatalogue);
  champFiltre.addEventListener("change", afficherCatalogue);
  afficherCatalogue();
}

function pageFiche() {
  const zone = document.getElementById("fiche");

  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const p = trouverProduit(id);

  if (!p) {
    zone.innerHTML = '<p class="vide">Produit introuvable. <a href="produits.html">Retour au catalogue</a></p>';
    return;
  }

  document.title = p.nom + " - SportShop";

  let liste = "";
  for (const c of p.caracteristiques) {
    liste = liste + "<li>" + c + "</li>";
  }

  zone.innerHTML = `
    <img src="${p.image}" alt="${p.nom}">
    <div class="fiche-infos">
      <p class="discipline">${p.categorie}</p>
      <h1>${p.nom}</h1>
      <p class="fiche-prix">${p.prix} DT</p>
      <p>${p.description}</p>
      <h2>Caractéristiques</h2>
      <ul>${liste}</ul>
      <div class="quantite-zone">
        <label for="quantite">Quantité</label>
        <input type="number" id="quantite" value="1" min="1" max="20">
      </div>
      <button class="btn" id="btn-fiche">Ajouter au panier</button>
    </div>
  `;

  document.getElementById("btn-fiche").addEventListener("click", function () {
    const quantite = Number(document.getElementById("quantite").value);
    if (quantite >= 1 && quantite <= 20) {
      ajouterAuPanier(p.id, quantite);
    } else {
      afficherMessage("Choisis une quantité entre 1 et 20");
    }
  });
}

function afficherPanier() {
  const zone = document.getElementById("panier-liste");
  const recap = document.getElementById("recap-panier");
  const panier = lirePanier();

  if (panier.length === 0) {
    zone.innerHTML = '<p class="vide">Ton panier est vide pour le moment. <a href="produits.html">Découvre nos produits</a>.</p>';
    recap.hidden = true;
    return;
  }

  let html = "";
  for (const ligne of panier) {
    const p = trouverProduit(ligne.id);
    html = html + `
      <div class="ligne-panier">
        <img src="${p.image}" alt="${p.nom}">
        <div>
          <h3>${p.nom}</h3>
          <p>${p.prix} DT l'unité</p>
        </div>
        <div class="ligne-actions">
          <div class="qte">
            <button data-action="moins" data-id="${p.id}" aria-label="Diminuer la quantité">−</button>
            <span>${ligne.quantite}</span>
            <button data-action="plus" data-id="${p.id}" aria-label="Augmenter la quantité">+</button>
          </div>
          <strong>${p.prix * ligne.quantite} DT</strong>
          <button class="btn-suppr" data-action="supprimer" data-id="${p.id}">Supprimer</button>
        </div>
      </div>
    `;
  }
  zone.innerHTML = html;

  const sousTotal = calculerSousTotal();
  document.getElementById("sous-total").textContent = sousTotal + " DT";
  document.getElementById("livraison").textContent = FRAIS_LIVRAISON + " DT";
  document.getElementById("total").textContent = (sousTotal + FRAIS_LIVRAISON) + " DT";
  recap.hidden = false;
}

function pagePanier() {
  afficherPanier();

  document.getElementById("panier-liste").addEventListener("click", function (e) {
    const bouton = e.target.closest("button");
    if (!bouton) return;

    const id = Number(bouton.dataset.id);
    const action = bouton.dataset.action;
    let panier = lirePanier();
    const ligne = panier.find(function (l) {
      return l.id === id;
    });

    if (action === "plus" && ligne.quantite < 20) {
      ligne.quantite = ligne.quantite + 1;
    }
    if (action === "moins" && ligne.quantite > 1) {
      ligne.quantite = ligne.quantite - 1;
    }
    if (action === "supprimer") {
      panier = panier.filter(function (l) {
        return l.id !== id;
      });
    }

    sauvegarderPanier(panier);
    afficherPanier();
  });
}

function calculerLivraison() {
  const mode = document.getElementById("livraison-mode").value;
  if (mode === "magasin") {
    return 0;
  }
  return FRAIS_LIVRAISON;
}

function afficherRecap() {
  let html = "";
  for (const ligne of lirePanier()) {
    const p = trouverProduit(ligne.id);
    html = html + `<li><span>${ligne.quantite} × ${p.nom}</span><span>${p.prix * ligne.quantite} DT</span></li>`;
  }
  document.getElementById("recap-liste").innerHTML = html;

  const sousTotal = calculerSousTotal();
  const livraison = calculerLivraison();
  document.getElementById("r-sous-total").textContent = sousTotal + " DT";
  document.getElementById("r-livraison").textContent = livraison + " DT";
  document.getElementById("r-total").textContent = (sousTotal + livraison) + " DT";
}

function verifierFormulaire() {
  let toutEstBon = true;

  function controle(idChamp, estValide, message) {
    const zoneErreur = document.getElementById("erreur-" + idChamp);
    if (estValide) {
      zoneErreur.textContent = "";
    } else {
      zoneErreur.textContent = message;
      toutEstBon = false;
    }
  }

  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const adresse = document.getElementById("adresse").value.trim();
  const paiement = document.querySelector('input[name="paiement"]:checked');

  const modeleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const modeleTelephone = /^[0-9]{8}$/;

  controle("nom", nom.length >= 2, "Le nom doit contenir au moins 2 lettres.");
  controle("prenom", prenom.length >= 2, "Le prénom doit contenir au moins 2 lettres.");
  controle("email", modeleEmail.test(email), "Adresse e-mail invalide (exemple : adem@mail.com).");
  controle("telephone", modeleTelephone.test(telephone), "Le numéro doit contenir exactement 8 chiffres.");
  controle("adresse", adresse.length >= 8, "Écris une adresse complète (au moins 8 caractères).");
  controle("paiement", paiement !== null, "Choisis un mode de paiement.");

  return toutEstBon;
}

function validerCommande() {
  const prenom = document.getElementById("prenom").value.trim();
  const total = calculerSousTotal() + calculerLivraison();
  const numero = "SP-" + Math.floor(1000 + Math.random() * 9000);

  document.getElementById("conf-prenom").textContent = prenom;
  document.getElementById("conf-numero").textContent = numero;
  document.getElementById("conf-total").textContent = total + " DT";

  document.getElementById("zone-commande").hidden = true;
  document.getElementById("confirmation").hidden = false;
  sauvegarderPanier([]);
}

function pageCommande() {
  if (lirePanier().length === 0) {
    document.getElementById("zone-commande").hidden = true;
    document.getElementById("commande-vide").hidden = false;
    return;
  }

  afficherRecap();

  document.getElementById("livraison-mode").addEventListener("change", afficherRecap);

  document.getElementById("formulaire").addEventListener("submit", function (e) {
    e.preventDefault();
    if (verifierFormulaire()) {
      validerCommande();
    }
  });
}

afficherCompteur();

if (document.getElementById("liste-vedettes")) pageAccueil();
if (document.getElementById("catalogue")) pageCatalogue();
if (document.getElementById("fiche")) pageFiche();
if (document.getElementById("panier-liste")) pagePanier();
if (document.getElementById("formulaire")) pageCommande();
