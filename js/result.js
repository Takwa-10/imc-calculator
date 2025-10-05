const imc = parseFloat(localStorage.getItem("imc"));
const sexe = localStorage.getItem("sexe");

const res = document.getElementById("resultat");
const conseil = document.getElementById("conseil");

res.innerHTML = `Votre IMC (${sexe === "femme" ? "femme" : "homme"}) est : <strong>${imc}</strong>`;

if (imc < 18.5) {
  conseil.innerHTML = `
  🟦 <strong>IMC < 18,5 : Insuffisance pondérale (maigreur)</strong><br>
  💡 <strong>Conseils :</strong><br>
  - Consulte un professionnel de santé pour identifier la cause (métabolisme rapide, alimentation insuffisante, stress…).<br>
  - Augmente ton apport calorique progressivement avec des aliments nutritifs (avocats, noix, céréales complètes, huiles saines).<br>
  - Pratique des activités physiques douces pour stimuler l’appétit et développer ta masse musculaire.<br>
  - Évite les aliments vides (sodas, fast-foods) même si tu veux "prendre du poids".
  `;
} else if (imc < 25) {
  conseil.innerHTML = `
  🟩 <strong>IMC entre 18,5 et 24,9 : Corpulence normale (santé optimale)</strong><br>
  💡 <strong>Conseils :</strong><br>
  - Maintiens une alimentation équilibrée (fruits, légumes, protéines, bons lipides).<br>
  - Bouge régulièrement (30 min de marche ou sport/jour).<br>
  - Garde un bon rythme de sommeil et limite le stress.<br>
  - Continue les bons réflexes sans obsession du poids.
  `;
} else if (imc < 30) {
  conseil.innerHTML = `
  🟨 <strong>IMC entre 25 et 29,9 : Surpoids</strong><br>
  💡 <strong>Conseils :</strong><br>
  - Réduis les aliments riches en sucres ajoutés et en graisses saturées (snacks, boissons sucrées).<br>
  - Intègre des repas faits maison, riches en légumes et en protéines maigres.<br>
  - Augmente progressivement ton activité physique (cardio, renforcement musculaire).<br>
  - Fixe-toi des petits objectifs réalistes, sans culpabilité.
  `;
} else {
  conseil.innerHTML = `
  🟥 <strong>IMC ≥ 30 : Obésité</strong><br>
  💡 <strong>Conseils :</strong><br>
  - Consulte un professionnel de santé ou un nutritionniste pour un accompagnement personnalisé.<br>
  - Priorise les petits changements durables : boire plus d’eau, cuisiner plus souvent, réduire les portions.<br>
  - Intègre une activité physique adaptée (natation, marche, vélo…).<br>
  - Évite les régimes trop stricts qui peuvent te décourager, vise une amélioration progressive de ton hygiène de vie.
  `;

  function askToreturn() {
    if (confirm("Voulez-vous retourner pour calculer votre IMC ?")) {
      window.location.href = "index.html";
    }
  }

}