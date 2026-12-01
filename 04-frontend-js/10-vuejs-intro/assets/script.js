import { createApp } from './vue.esm.browser.js';


const myApp = {
    data() {
        return {
            nom: "Mike",
            age: 20,
            ageRetraite: 64,
            intervalle: 1
        }
    },

    computed: {
        ageCalcule() {
            return this.ageRetraite - this.age;
        },

        estMajeur() {
            return this.age >= 18;
        },

        plusDe30Ans() {
            return this.age > 30;
        }

    },

    methods: {
        vieillir() {
            this.age++;
        },

        rajeunir(event) {
            let toto = event.target.dataset.toto;
            console.log(toto);
            this.age -= toto;
        },
    }
    
}

createApp(myApp).mount('#monApp');
