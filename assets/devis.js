/* ============================================================
   ELECTRO-AUTO 31 — Devis dynamique (estimation en direct)
   ------------------------------------------------------------
   POUR SAID : tout ce que tu peux ajuster est dans l'objet
   CONFIG ci-dessous, en haut du fichier.
   - Les prix reprennent EXACTEMENT la grille affichée sur
     serrurie.html et diagnostic.html. Si tu changes un prix
     sur le site, change-le aussi ici (et inversement).
   - prix: null  =>  « Sur devis » affiché au client.
   - Déplacement : aucun tarif n'était affiché sur le site,
     donc par défaut le déplacement est « à confirmer » et
     n'est PAS ajouté au total (on n'invente pas un tarif).
     Quand tu auras fixé ta règle, remplis kmInclus et
     prixParKm (ex. kmInclus: 15, prixParKm: 1) et le
     calculateur l'appliquera automatiquement.
   ============================================================ */

'use strict';

var CONFIG = {
  /* [À AJUSTER PAR SAID] Règle de déplacement.
     Laisser null = déplacement « à confirmer », hors total. */
  deplacement: {
    kmInclus: null,   /* ex. 15  -> 15 premiers km inclus        */
    prixParKm: null   /* ex. 1   -> 1 € par km au-delà (aller)   */
  },

  /* Numéro WhatsApp : placeholder laissé tel quel, Said le
     remplacera lui-même (même remplacement global que le
     reste du site : 33600000000 -> son numéro). */
  whatsapp: '33600000000',
  email: 'contact@electro-auto31.fr',

  /* Grille des doubles de clé, par famille de marques.
     Source : tableaux de serrurie.html (prix inchangés). */
  familles: [
    { id: 'renault-dacia', nom: 'Renault / Dacia', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Renault Dacia avant 2010', prix: 80 },
      { libelle: 'Renault Dacia avant 2015', prix: 90 },
      { libelle: 'Renault Dacia avant 2020', prix: 120 },
      { libelle: 'Renault Dacia à partir de 2020', prix: 200 }
    ]},
    { id: 'peugeot-citroen', nom: 'Peugeot / Citroën', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Peugeot Citroën avant 2010', prix: 80 },
      { libelle: 'Peugeot Citroën après 2010', prix: 90 },
      { libelle: 'Peugeot Citroën après 2015', prix: 120 },
      { libelle: 'Peugeot Citroën main libre', prix: 200 }
    ]},
    { id: 'vw-audi-seat', nom: 'VW / Audi / Seat', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'VW Audi Seat avant 2009', prix: 80 },
      { libelle: 'VW Audi Seat avant 2015', prix: 90 },
      { libelle: 'VW Audi Seat MQB', prix: 120 },
      { libelle: 'VW Audi Seat main libre', prix: 200 }
    ]},
    { id: 'kia-hyundai', nom: 'Kia / Hyundai', perteTotale: 200, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Kia Hyundai avant 2010', prix: 80 },
      { libelle: 'Kia Hyundai avant 2015', prix: 90 },
      { libelle: 'Kia Hyundai main libre', prix: 120 }
    ]},
    { id: 'mercedes', nom: 'Mercedes', perteTotale: null, variantes: [
      { libelle: 'Mercedes avant 2010', prix: 90 },
      { libelle: 'Mercedes à partir de 2010', prix: 110 }
    ]},
    { id: 'ford', nom: 'Ford', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Ford avant 2010', prix: 80 },
      { libelle: 'Ford à partir de 2010', prix: 90 },
      { libelle: 'Ford à partir de 2015', prix: 110 },
      { libelle: 'Ford main libre', prix: 130 }
    ]},
    { id: 'toyota', nom: 'Toyota', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Toyota avant 2010', prix: 80 },
      { libelle: 'Toyota à partir de 2010', prix: 90 },
      { libelle: 'Toyota main libre', prix: 150 }
    ]},
    { id: 'alfa-fiat', nom: 'Alfa Romeo / Fiat', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Alfa Fiat avant 2010', prix: 80 },
      { libelle: 'Alfa Fiat à partir de 2010', prix: 90 },
      { libelle: 'Alfa Fiat à partir de 2016', prix: 110 },
      { libelle: 'Alfa / Fiat main libre', prix: 130 }
    ]},
    { id: 'opel-chevrolet', nom: 'Opel / Chevrolet', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'Opel Chevrolet avant 2010', prix: 80 },
      { libelle: 'Opel Chevrolet à partir de 2010', prix: 90 },
      { libelle: 'Opel Chevrolet à partir de 2016', prix: 110 },
      { libelle: 'Opel Chevrolet main libre', prix: 130 }
    ]},
    { id: 'bmw-mini', nom: 'BMW / Mini', perteTotale: null, variantes: [
      { libelle: 'Clé simple sans télécommande', prix: 50 },
      { libelle: 'BMW EWS 3 / 4', prix: 80 },
      { libelle: 'BMW CAS 2 / 3', prix: 90 },
      { libelle: 'BMW CAS ISTAP', prix: 110 },
      { libelle: 'BMW / Mini CAS 4 ou FEM', prix: 200 }
    ]},
    { id: 'autre-marque', nom: 'Autre marque', perteTotale: null, variantes: [
      { libelle: 'Autre marque — à préciser dans le message', prix: null }
    ]}
  ],

  /* Diagnostic : source diagnostic.html (prix inchangés). */
  diagnostics: [
    { libelle: 'Diagnostic général', prix: 40 },
    { libelle: 'Tests avancés et vérification des composants', prix: 40 },
    { libelle: 'Réinitialisations & entretiens courants', prix: 50 },
    { libelle: 'Gestion moteur / carburant / émissions', prix: 50 },
    { libelle: 'Gestion batterie & électronique de puissance', prix: 50 },
    { libelle: 'Pneumatiques & sécurité', prix: 50 },
    { libelle: 'Autre service diagnostic', prix: null }
  ]
};

/* ------------------------------------------------------------
   Logique pure (testable hors navigateur)
   ------------------------------------------------------------ */

function trouverFamille(id) {
  for (var i = 0; i < CONFIG.familles.length; i++) {
    if (CONFIG.familles[i].id === id) return CONFIG.familles[i];
  }
  return CONFIG.familles[0];
}

/* Calcule l'estimation.
   entree = { situation, familleId, varianteIndex,
              diagnosticIndex, distanceKm }
   Retourne { libellePrestation, prixPrestation (null = sur
   devis), prixDeplacement (null = à confirmer),
   total (null = sur devis), surDevis } */
function calculerEstimation(entree, config) {
  config = config || CONFIG;
  var famille = null, i;
  for (i = 0; i < config.familles.length; i++) {
    if (config.familles[i].id === entree.familleId) famille = config.familles[i];
  }
  if (!famille) famille = config.familles[0];

  var libelle = '', prix = null;

  if (entree.situation === 'double') {
    var v = famille.variantes[entree.varianteIndex] || famille.variantes[0];
    libelle = 'Double de clé — ' + v.libelle;
    prix = v.prix;
  } else if (entree.situation === 'perte-totale') {
    libelle = 'Perte totale des clés — ' + famille.nom;
    prix = famille.perteTotale; /* null = « Sur demande » sur le site */
  } else if (entree.situation === 'ouverture') {
    libelle = 'Ouverture de véhicule (clés enfermées) — ' + famille.nom;
    prix = null; /* aucun tarif d'ouverture affiché sur le site */
  } else if (entree.situation === 'diagnostic') {
    var d = config.diagnostics[entree.diagnosticIndex] || config.diagnostics[0];
    libelle = d.libelle;
    prix = d.prix;
  } else {
    libelle = 'Autre demande — ' + famille.nom;
    prix = null;
  }

  /* Déplacement : seulement si Said a rempli sa règle. */
  var prixDeplacement = null;
  var regle = config.deplacement;
  if (regle && typeof regle.kmInclus === 'number' && typeof regle.prixParKm === 'number') {
    var kmFactures = Math.max(0, (entree.distanceKm || 0) - regle.kmInclus);
    prixDeplacement = Math.round(kmFactures * regle.prixParKm);
  }

  var surDevis = (prix === null);
  var total = surDevis ? null : prix + (prixDeplacement || 0);

  return {
    libellePrestation: libelle,
    prixPrestation: prix,
    prixDeplacement: prixDeplacement,
    total: total,
    surDevis: surDevis
  };
}

function formaterPrix(montant) {
  return montant.toLocaleString('fr-FR') + ' €';
}

/* Texte récapitulatif envoyé par WhatsApp / e-mail. */
function construireRecapitulatif(donnees, estimation) {
  var lignes = [
    'Bonjour ELECTRO-AUTO 31, je souhaite un devis.',
    '',
    'Nom : ' + donnees.nom,
    'Téléphone : ' + donnees.telephone,
    'Véhicule : ' + donnees.vehicule,
    'Situation : ' + donnees.situationLibelle,
    'Prestation : ' + estimation.libellePrestation,
    'Distance estimée : ' + donnees.distanceKm + ' km'
  ];
  if (estimation.surDevis) {
    lignes.push('Estimation du site : sur devis (à confirmer).');
  } else {
    lignes.push('Estimation du site : ' + formaterPrix(estimation.total) +
      (estimation.prixDeplacement === null
        ? ' (hors déplacement, à confirmer)'
        : ' (déplacement inclus : ' + formaterPrix(estimation.prixDeplacement) + ')'));
  }
  if (donnees.message) lignes.push('', 'Précisions : ' + donnees.message);
  lignes.push('', 'Merci de me confirmer le prix définitif avant intervention.');
  return lignes.join('\n');
}

/* ------------------------------------------------------------
   Interface (navigateur uniquement)
   ------------------------------------------------------------ */

function initialiserDevis() {
  var racine = document.getElementById('devis-dynamique');
  if (!racine) return;

  var el = function (id) { return document.getElementById(id); };
  var situation = el('ea-situation');
  var famille = el('ea-famille');
  var variante = el('ea-variante');
  var champVariante = el('ea-champ-variante');
  var distance = el('ea-distance');
  var distanceValeur = el('ea-distance-valeur');
  var lignePrestation = el('ea-ligne-prestation');
  var prixPrestation = el('ea-prix-prestation');
  var prixDeplacement = el('ea-prix-deplacement');
  var total = el('ea-total');
  var note = el('ea-note');
  var erreur = el('ea-erreur');

  /* Remplir la liste des familles depuis CONFIG. */
  CONFIG.familles.forEach(function (f) {
    var o = document.createElement('option');
    o.value = f.id; o.textContent = f.nom;
    famille.appendChild(o);
  });

  function remplirVariantes() {
    variante.innerHTML = '';
    if (situation.value === 'diagnostic') {
      CONFIG.diagnostics.forEach(function (d, i) {
        var o = document.createElement('option');
        o.value = i;
        o.textContent = d.libelle + (d.prix === null ? ' — sur devis' : ' — ' + formaterPrix(d.prix));
        variante.appendChild(o);
      });
    } else {
      trouverFamille(famille.value).variantes.forEach(function (v, i) {
        var o = document.createElement('option');
        o.value = i;
        o.textContent = v.libelle + (v.prix === null ? ' — sur devis' : ' — ' + formaterPrix(v.prix));
        variante.appendChild(o);
      });
    }
    /* La variante n'a de sens que pour un double ou un diagnostic. */
    champVariante.style.display =
      (situation.value === 'double' || situation.value === 'diagnostic') ? '' : 'none';
    el('ea-variante-label').textContent =
      situation.value === 'diagnostic' ? 'Type de diagnostic' : 'Type de clé / année du véhicule';
  }

  function lireEntree() {
    return {
      situation: situation.value,
      familleId: famille.value,
      varianteIndex: parseInt(variante.value || '0', 10),
      diagnosticIndex: parseInt(variante.value || '0', 10),
      distanceKm: parseInt(distance.value || '0', 10)
    };
  }

  function mettreAJour(animer) {
    var estimation = calculerEstimation(lireEntree());
    distanceValeur.textContent = distance.value + ' km';
    distance.style.setProperty('--ea-range', (distance.value / distance.max * 100) + '%');
    lignePrestation.textContent = estimation.libellePrestation;
    prixPrestation.textContent = estimation.surDevis ? 'Sur devis' : formaterPrix(estimation.prixPrestation);
    prixDeplacement.textContent = estimation.prixDeplacement === null
      ? 'À confirmer (' + distance.value + ' km)'
      : (estimation.prixDeplacement === 0 ? 'Inclus' : formaterPrix(estimation.prixDeplacement));

    if (estimation.surDevis) {
      total.textContent = 'Sur devis';
      total.classList.add('ea-sur-devis');
      note.textContent = 'Sur devis — décrivez votre situation ci-contre, le prix définitif vous sera confirmé avant intervention. Estimation indicative, sans engagement.';
    } else {
      total.textContent = formaterPrix(estimation.total);
      total.classList.remove('ea-sur-devis');
      note.textContent = estimation.prixDeplacement === null
        ? 'Estimation indicative hors déplacement : le coût de déplacement et le prix définitif vous seront confirmés avant intervention.'
        : 'Estimation indicative, déplacement inclus selon la distance indiquée. Prix définitif confirmé avant intervention.';
    }
    if (animer) {
      total.classList.remove('ea-pulse');
      void total.offsetWidth; /* relance l'animation */
      total.classList.add('ea-pulse');
    }
    return estimation;
  }

  function valider() {
    var champs = [
      { id: 'ea-nom', message: 'votre nom' },
      { id: 'ea-telephone', message: 'votre téléphone' },
      { id: 'ea-vehicule', message: 'votre véhicule (marque, modèle, année)' }
    ];
    var manquants = [];
    champs.forEach(function (c) {
      var champ = el(c.id);
      var vide = !champ.value.trim();
      champ.closest('.ea-field').classList.toggle('ea-invalid', vide);
      if (vide) manquants.push(c.message);
    });
    var tel = el('ea-telephone').value.replace(/[\s.\-()]/g, '');
    if (tel && !/^(\+33|0033|0)[1-9]\d{8}$/.test(tel)) {
      el('ea-telephone').closest('.ea-field').classList.add('ea-invalid');
      manquants.push('un numéro de téléphone valide');
    }
    if (manquants.length) {
      erreur.textContent = 'Il manque : ' + manquants.join(', ') + '. Complétez ces champs pour envoyer votre demande.';
      erreur.classList.add('ea-visible');
      erreur.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    erreur.classList.remove('ea-visible');
    return true;
  }

  function donneesClient() {
    return {
      nom: el('ea-nom').value.trim(),
      telephone: el('ea-telephone').value.trim(),
      vehicule: el('ea-vehicule').value.trim(),
      situationLibelle: situation.options[situation.selectedIndex].textContent,
      distanceKm: distance.value,
      message: el('ea-message').value.trim()
    };
  }

  el('ea-envoyer-whatsapp').addEventListener('click', function () {
    if (!valider()) return;
    var texte = construireRecapitulatif(donneesClient(), calculerEstimation(lireEntree()));
    window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(texte), '_blank', 'noopener');
  });

  el('ea-envoyer-email').addEventListener('click', function () {
    if (!valider()) return;
    var texte = construireRecapitulatif(donneesClient(), calculerEstimation(lireEntree()));
    window.location.href = 'mailto:' + CONFIG.email +
      '?subject=' + encodeURIComponent('Demande de devis — ELECTRO-AUTO 31') +
      '&body=' + encodeURIComponent(texte);
  });

  situation.addEventListener('change', function () { remplirVariantes(); mettreAJour(true); });
  famille.addEventListener('change', function () { remplirVariantes(); mettreAJour(true); });
  variante.addEventListener('change', function () { mettreAJour(true); });
  distance.addEventListener('input', function () { mettreAJour(false); });
  ['ea-nom', 'ea-telephone', 'ea-vehicule'].forEach(function (id) {
    el(id).addEventListener('input', function () {
      el(id).closest('.ea-field').classList.remove('ea-invalid');
    });
  });

  remplirVariantes();
  mettreAJour(false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiserDevis);
  } else {
    initialiserDevis();
  }
}

/* Export pour les tests Node (sans effet dans le navigateur). */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CONFIG: CONFIG,
    calculerEstimation: calculerEstimation,
    construireRecapitulatif: construireRecapitulatif,
    formaterPrix: formaterPrix
  };
}
