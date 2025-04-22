document.getElementById("formIMC").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const taille = parseFloat(document.getElementById("taille").value) / 100;
    const poids = parseFloat(document.getElementById("poids").value);
    const imc = (poids / (taille * taille)).toFixed(1);
    const sexe = document.getElementById("sexe").value;
  
    localStorage.setItem("imc", imc);
    localStorage.setItem("sexe", sexe);
  
    if (confirm("Voulez-vous une recommandation personnalisée ?")) {
      window.location.href = "result.html";
    }
  });