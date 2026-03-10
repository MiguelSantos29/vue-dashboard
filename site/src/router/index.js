import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegistroView from "../views/RegistroView.vue";
import DashboardLayout from "../views/dashboard/DashboardLayout.vue";
import OverviewView from "../views/dashboard/OverviewView.vue";
import EstatisticaView from "../views/dashboard/EstatisticaView.vue";
import ConsultaDadosView from "../views/dashboard/ConsultaDadosView.vue";
import MapaView from "../views/dashboard/MapaView.vue";
import AnomaliasView from "../views/dashboard/AnomaliasView.vue";
import PerfilSegurancaView from "../views/dashboard/PerfilSegurancaView.vue";
import DefinicoesView from "../views/dashboard/DefinicoesView.vue";

const routes = [
    {
        path: "/",
        name: "login",
        component: LoginView,
    },
    {
        path: "/registro",
        name: "registro",
        component: RegistroView,
    },
    {
        path: "/dashboard",
        component: DashboardLayout,
        children: [
            { path: "", redirect: "/dashboard/overview" },
            { path: "overview", name: "dashboard-overview", component: OverviewView },
            { path: "estatistica", name: "dashboard-estatistica", component: EstatisticaView },
            { path: "consulta-dados", name: "dashboard-consulta-dados", component: ConsultaDadosView },
            { path: "mapa", name: "dashboard-mapa", component: MapaView },
            { path: "anomalias", name: "dashboard-anomalias", component: AnomaliasView },
            { path: "perfil-seguranca", name: "dashboard-perfil-seguranca", component: PerfilSegurancaView },
            { path: "definicoes", name: "dashboard-definicoes", component: DefinicoesView },
        ],
    },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});
