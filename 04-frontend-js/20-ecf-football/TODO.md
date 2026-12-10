
1. Lire le JSON et comprendre les données qu'il contient (DONE)
2. Importer le JSON dans main.js (DONE)
3. Préparer les données pour l'UI (DONE)
4. Créer les objets nécessaires (DONE)
5. Injecter les données dans l'ui


```js
// Représenter un match
Match = {
        equipe1: '',
        equipe2: '',
        scoreEquipe1: 0,
        scoreEquipe2: 0
}
```

```js
// Représenter une rencontre (match aller + match retour)
{
        equipe1: '',
        equipe2: '',
        matchAller : Match
        matchRetour: Match
}
```

```js
{
        equipe1: '',
        equipe2: '',
        matchAller : {
            equipe1: '',
            equipe2: '',
            scoreEquipe1: 0,
            scoreEquipe2: 0
        },
        matchRetour: {
            equipe1: '',
            equipe2: '',
            scoreEquipe1: 0,
            scoreEquipe2: 0
        }
}
```