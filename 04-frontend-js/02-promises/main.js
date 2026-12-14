/**
 * Vérifie la majorité d'un âge donné
 * Majorité = 18 ans
 * @param {Number} age 
 * @return {Boolean} Vrai si majeur, faux si mineur
 */
function isMajor(age) {
    return age >= 18;
}

let monAge = 8;

//console.log(isMajor(monAge) ? "Vous êtes majeur" : "Accès interdit");

async function isMajor2(age) {
    return new Promise((resolve, reject) => {
        if(age >= 18) {
            resolve(true);
        } else {
            reject('Vous devez être majeur');
        }
    });
}

try {
    let toto = await isMajor2(monAge);
    console.log(toto);
} catch(error) {
    console.warn(error);
}

await isMajor2(monAge)
    .then(toto => { 
        console.log (toto)
    })
    .catch(error => {
        console.error(error)
});


console.log('hey, salut');