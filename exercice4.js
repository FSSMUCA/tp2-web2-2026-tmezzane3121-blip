let paires = [
    [0, ""],
    [0, "0"],
    [0, false],
    ["", false],
    [null, undefined],
    [null, false],
    [NaN, NaN],
    [1, "1"],
    [" \t\n ", 0]
];

let compteur = 0;

for (let i = 0; i < paires.length; i++) {
    let a = paires[i][0];
    let b = paires[i][1];

    let egalSimple = (a == b);
    let egalStrict = (a === b);

    let affichageA = String(a);
    let affichageB = String(b);

    if (a === "") affichageA = '""';
    if (b === "") affichageB = '""';

    console.log(
        affichageA + " == " + affichageB + "         -> " + egalSimple +
        "    |   " +
        affichageA + " === " + affichageB + "         -> " + egalStrict
    );

    if (egalSimple === true && egalStrict === false) {
        compteur++;
    }
}

console.log("---");
console.log(compteur + " paire(s) où == et === donnent des résultats différents");