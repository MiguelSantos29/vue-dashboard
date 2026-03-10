<script setup>
import { ref, onMounted } from "vue";
import Card from "../../components/NumberCard.vue"
import { fetchTotalListings,anomalias,zonaCritica,getRandom,anomaliasPorCidade } from "../../api/funcoes";
import AlertaBar from "./alertaBar.vue"
import Ranking from "./ranking.vue"
import Botao from "@/components/botao.vue";

const loading = ref(true);
const error = ref(null);
const totalEntradas = ref(0);
const anomaliasT = ref(0);
const cidadeCritica = ref("not");
const random1 = ref(0);
const random2 = ref(0);
const random3 = ref(0);
const ranklist = ref([]);
import grafIcon from "../../assets/imgs/graf1.png"


onMounted(async () => {
    try {
        totalEntradas.value = await fetchTotalListings();
        anomaliasT.value = await anomalias();
        cidadeCritica.value = await zonaCritica();
        random1.value = getRandom(20,100);
        random1.value += "%";
        random2.value = getRandom(0,1000);
        random3.value = getRandom(0,1000);
        ranklist.value = await anomaliasPorCidade();

    } catch (err) {
    error.value = "Erro ao buscar total de listings";
    console.error(err);
    }
    finally {
        loading.value = false;
    }
});

import {
    ArrowDown,
    ArrowUp,
    ArrowRightIcon,
} from "lucide-vue-next";


</script>

<template>
    <div class="body">
        <div class="topRow">
            <div class="leftSise">
                <div class ="grid6">
                    <Card
                        titulo="Total entradas no Sistema"
                        :icon="ArrowDown"
                        :valor= totalEntradas
                        :tendUP="false"
                    />
                    <Card
                        titulo="Propiedas com anomalias"
                        :icon="ArrowUp"
                        :valor= anomaliasT
                        :tendUP="true"
                    />

                    <Card
                        titulo="Zona mais crítica"
                        :valor= cidadeCritica
                    />
                    <Card
                        titulo="Tendendicas de anomalias"
                        :valor= random1
                        :graf= grafIcon
                    />
                    <Card
                        titulo="Impacto estimado"
                        :valor= random2
                    />
                    <Card
                        titulo="Regularizações concluidas"
                        :valor= random3
                    />
                </div>
                <div class ="botao">
                    <Botao
                    valor="Consultar todos os dados"
                    to="/dashboard/consulta-dados"
                    />
                    <Botao
                    valor="Consultar mapa"
                    to="/dashboard/mapa"
                    />
                </div>
                <Ranking
                    tit="Areas com mais anomalias"
                    :items="ranklist"
                    :max-items="5"
                />
            </div>
            <AlertaBar/>
        </div>
    </div>
</template>

<style scoped>

.botao {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 1rem;
}

.leftSise {
    display: flex;
    flex-direction: column;
    padding: 2rem;
}


.body{
    background-color: #F4F7FE;
}

.grid6 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 25px;
    gap: 10px;
    border-radius: 10px;
}

.topRow{
    display: flex;
    flex-direction: row;
    gap: 20px;
    align-items: start;
}

@media (max-width: 1000px){
.topRow{
    grid-template-columns: 1fr;
}
}

</style>
