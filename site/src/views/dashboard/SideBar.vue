<template>
    <aside class="sidebar-wrap">
        <img
            src="../../assets/icons/insideairbnb-logo.svg"
            alt="mainLogo"
            class="mainLogo"
        />
        <nav class="sidebar">
            <RouterLink
                v-for="item in menuItems"
                :key="item.route"
                :to="item.route"
                class="item"
                active-class="active"
            >
                <component :is="item.icon" class="icon" />
                <span>{{ item.label }}</span>
            </RouterLink>
            <RouterLink
                to="/"
                class="item l"
            >
                <component :is="LogOut" class="icon" />
                <span>Log Out</span>
            </RouterLink>
        </nav>
    </aside>
</template>

<script setup>
import {
    LayoutDashboard,
    BarChart3,
    FileSearchCornerIcon,
    Map,
    AlertTriangle,
    Shield,
    Settings,
    LogOut,
} from "lucide-vue-next";

const menuItems = [
{
    label: "Dashboard",
    route: "/dashboard/overview",
    icon: LayoutDashboard,
},
{
    label: "Estatística",
    route: "/dashboard/estatistica",
    icon: BarChart3,
},
{
    label: "Consulta de dados",
    route: "/dashboard/consulta-dados",
    icon: FileSearchCornerIcon,
},
{
    label: "Mapa",
    route: "/dashboard/mapa",
    icon: Map,
},
{
    label: "Procura de anomalias",
    route: "/dashboard/anomalias",
    icon: AlertTriangle,
},
{
    label: "Perfil e Segurança",
    route: "/dashboard/perfil-seguranca",
    icon: Shield,
},
{
    label: "Definições",
    route: "/dashboard/definicoes",
    icon: Settings,
},
];
</script>


<style scoped>
.sidebar-wrap{
    display:flex;
    flex-direction:column;
    min-height:100%;
    background-color: #ffffff;
}

.sidebar{
    display:flex;
    flex-direction:column;
    flex:1;
    padding-bottom:80px;
}

.mainLogo{
    width: 300px;
    margin: 0px;
}

.item{
    display:flex;
    align-items:center;
    gap:15px;
    padding:20px 16px;
    border-radius:8px;
    text-decoration:none;
    color:#7a7a7a;
    font-size: 20px;
}

.item .icon{
    width:30px;
    height:30px;
}

.item.active{
    color:#4c45d8;
    font-weight:600;
    background: rgba(76, 69, 216, 0.08);
    position: relative;
}

.item.active::after{
    content:"";
    position:absolute;
    right:-6px;
    top:50%;
    transform:translateY(-50%);
    width:4px;
    height:28px;
    border-radius:4px;
    background:#4c45d8;
}

.item.l {
    position:fixed;
    left:16px;
    bottom:20px;
    z-index:1;
}

@media (max-width: 960px) {
    .mainLogo{
        width: 150px;
    }

    .item{
        font-size: 10px;
        padding: 10px 8px;
    }

    .item.l {
        left:8px;
        bottom:12px;
    }

    .item .icon{
        display: none;
    }
}

</style>
