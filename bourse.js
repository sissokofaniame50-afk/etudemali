const verifier = document.getElementById("verifier");

verifier.addEventListener("click", function () {
    const moyenneInput = document.getElementById("moyenne");
    const moyenne = Number(moyenneInput.value);
    const scolarite = Number(document.getElementById("scolarite").value);

    if (moyenneInput.value.trim() === "" || !Number.isFinite(moyenne) || moyenne < 0 || moyenne > 20) {
        document.getElementById("n").textContent = "";
        document.getElementById("result").textContent =
            "Veuillez entrer une moyenne valide comprise entre 0 et 20.";
        moyenneInput.focus();
        return;
    }

    let points = 0;
    if (moyenne >= 10.51 && moyenne <= 11.5) {
        points += 2;
    } else if (moyenne > 11.5 && moyenne <= 13.5) {
        points += 3;
    } else if (moyenne > 13.5) {
        points += 5;
    }
    if (scolarite === 3) {
        points += 5;
    } else if (scolarite === 4) {
        points += 3;
    }
    if (document.getElementById("sexe").value === "F") {
        points += 1;
    }
    if (document.getElementById("handicap").checked) {
        points += 2;
    }
    if (document.getElementById("orphelin").checked) {
        points += 2;
    }
    if (document.getElementById("scientifique").checked) {
        points += 2;
    }

    let resultText;
    if (points >= 7) {
        resultText = "Ce calcul indique que vous pourriez avoir droit à une bourse entière.";
    } else if (points === 6) {
        resultText = "Ce calcul indique que vous pourriez avoir droit à une demi-bourse.";
    } else {
        resultText = "Ce calcul n'indique pas un droit à la bourse.";
    }

    document.getElementById("n").textContent = "Vous avez " + points + " points.";
    document.getElementById("result").textContent =
        resultText + " Cette estimation n'est pas une décision officielle.";
});