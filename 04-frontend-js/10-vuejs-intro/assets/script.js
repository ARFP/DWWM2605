import { createApp } from './vue.esm.browser.js';


const myApp = {
    data() {
        return {
            message: "Bonjour",
            toto: "Toto"
        }
    },

    mounted() {
        setTimeout(() => {
            this.toto = "Mike";
        }, 5000);
    }
}

createApp(myApp).mount('#monApp')