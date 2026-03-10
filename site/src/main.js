import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/main.css";
import "./plugins/chart";
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";
import { getCidades } from "./api/funcoes";


createApp(App)
    .use(Toast)
    .use(router)
    .mount("#app");

window.getCidades = getCidades;
