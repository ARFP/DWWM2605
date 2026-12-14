/* Football APP Starter Kit */ 


fetch('')
.then(response => { return response.json() })
.then(data => { console.log(data) })



async function obtenirJson() {
    return await fetch('')
        .then(data => {
            return data.json();
        })
        .then( json => {})
        .catch(error => {
            console.error(error);
        });
}

/**
 * Récupère les données JSON
 * @param {String} cheminVersLeJson Chemin vers le fichier JSON à récupérer
 * @returns {Object[]} Le JSON converti en tableau JS  
 */
async function obtenirJson2(cheminVersLeJson) {

    try {
        let reponse = await fetch(cheminVersLeJson);
        if(!reponse.ok) {
            throw new Error('Erreur récupération JSON: ' + reponse.statusText);
        }
        let json = await reponse.json();

        return json;
    }
    catch (error) {
        console.error(error);
    }
}

/** @var {Array} resultat contient les données brutes du tournoi */
let resultat = await obtenirJson2('./tournoi/football.json');
console.log(resultat);

/*
let monTableau = [];
for(let i = 0; i < resultat.length; i++) {
    let uneRencontre = resultat[i];
    // ICI
}

for(let uneRencontre of resultat) {
 // OU Là
}


resultat.forEach((uneRencontre) => {
    // c'est pareil que là
    let [score1Equipe1, score1Equipe2] = uneRencontre.score[0].split('-');
    let [score2Equipe1, score2Equipe2] = uneRencontre.score[1].split('-');
    
    monTableau.push( {
        equipe1: uneRencontre.team1,
        equipe2: uneRencontre.team2,
        matchAller : {
            score1: score1Equipe1,
            score2: score1Equipe2
        },
        matchRetour: {
            score1: score2Equipe2,
            score2: score2Equipe1
        }
    });
});*/

/**
 * Pour chaque élément du tableau "resultat", crée un objet contenant les données formatées
 */
let monTableau = resultat.map((uneRencontre) => {

    let [score1Equipe1, score1Equipe2] = uneRencontre.score[0].split('-');
    let [score2Equipe1, score2Equipe2] = uneRencontre.score[1].split('-');
    
    return {
        equipe1: uneRencontre.team1,
        equipe2: uneRencontre.team2,
        matchAller : {
            score1: score1Equipe1,
            score2: score1Equipe2
        },
        matchRetour: {
            score1: score2Equipe1,
            score2: score2Equipe2
    }
}
});

console.log(monTableau);

const sectionMatchs = document.getElementById('stats__matchs');

monTableau.forEach((uneRencontre) => {
    
    const article = `<article class="stats__match">
                        <h3>${uneRencontre.equipe1} ${uneRencontre.equipe2}</h3>
                        <section>
                            <h4>Match aller</h4>
                            <span>${uneRencontre.equipe1} <data value="1">${uneRencontre.matchAller.score1}</data></span>
                            <span class="stats__match__winner">${uneRencontre.equipe2} <data value="2">${uneRencontre.matchAller.score2}</data></span>
                        </section>
                        <section>
                            <h4>Match retour</h4>
                            <span>${uneRencontre.equipe2} <data value="1">${uneRencontre.matchRetour.score2}</data></span>
                            <span class="stats__match__winner">${uneRencontre.equipe1} <data value="4">${uneRencontre.matchRetour.score1}</data></span>
                        </section>
                    </article>`;


    sectionMatchs.innerHTML += article;
})