let nombres = [
    0,
    NaN,
    Infinity,
    -Infinity,
    42,
    3.14,
    Number.MAX_SAFE_INTEGER + 1,
    -0
];

for (let i = 0; i < nombres.length; i++) {
    let valeur = nombres[i];
    let affichage = String(valeur);
    let resultat = "";

    if (Number.isNaN(valeur)) {
        resultat = "INVALIDE";
    } 
    else if (valeur === Infinity || valeur === -Infinity) {
        resultat = "INFINI";
    } 
    else if (valeur === 0 && 1 / valeur === -Infinity) {
        resultat = "ZERO NEGATIF";
        affichage = "0";
    } 
    else if (Number.isInteger(valeur)) {
        if (Number.isSafeInteger(valeur)) {
            resultat = "ENTIER SUR";
        } else {
            resultat = "ENTIER HORS LIMITES";
        }
    } 
    else {
        resultat = "DECIMAL";
    }

    console.log(affichage + " -> " + resultat);
}