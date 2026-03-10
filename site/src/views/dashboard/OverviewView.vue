<script setup>
import GrafBarras from "../../components/charts/grafBarras.vue"
import { ref, onMounted } from "vue";
import Card from "../../components/NumberCard.vue"
import {getRandom,fetchTotalListings,areasAL } from "../../api/funcoes";
import Ranking from "./ranking.vue"
import Botao from "@/components/botao.vue";
const loading = ref(true);
const error = ref(null);
const totalEntradas = ref(0);
let random1 = ref(0);
let random2 = ref(0);
let random3 = ref(0);
let utilizadoresON = ref(0);
let tempoMedio = ref(0);
const ranklist = ref([]);

import grafIcon from "../../assets/imgs/graf1.png"
import grafIcon2 from "../../assets/imgs/graf2.png"
import { grafBarrasData } from "../../assets/dataGrafs/grafData";

onMounted(async () => {
    try {
        totalEntradas.value = await fetchTotalListings();
        random1 = getRandom(20,100);
        random1 += "%";
        random2 = getRandom(20,40);
        random2 += "%";
        random3 = getRandom(1,30);
        random3 = "-" + random3 + "%";
        ranklist.value = await areasAL();
        utilizadoresON = getRandom(1,80);
        utilizadoresON += "/80"
        tempoMedio = getRandom(1,7);
        tempoMedio += " dias"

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
} from "lucide-vue-next";


</script>

<template>
    <div class="body">
        <div class="topRow">
            <div class="leftSise">
                <div class ="grid6">
                    <Card
                        titulo="Utilizadores Online"
                        :icon="ArrowDown"
                        :valor= utilizadoresON
                        :tendUP="false"
                    />
                    <Card
                        titulo="Total casas no Sistema"
                        :icon="ArrowDown"
                        :valor= totalEntradas
                        :tendUP="false"
                    />

                    <Card
                        titulo="Tempo médio de AL"
                        :valor= tempoMedio
                    />
                    <Card
                        titulo="% de moradias no mercado"
                        :valor= random1
                        :graf= grafIcon
                    />
                    <Card
                        titulo="Aumento do preço AL"
                        :valor= random2
                        :graf= grafIcon
                    />
                    <Card
                        titulo="Procura média por AL"
                        :valor= random3
                        :graf= grafIcon2
                    />
                </div>
                <div class ="botao">
                    <Botao
                    valor="Consultar estatistica"
                    to="estatistica"
                    />
                </div>
                <GrafBarras
                    :data-by-year="grafBarrasData.dataByYear"
                    title="Procura total de AL em um intervalo de tempo"
                    :default-year="grafBarrasData.defaultYear"
                    :default-mode="grafBarrasData.defaultMode"
                />
                <Botao
                    valor="Consultar Registos"
                    to="consulta-dados"
                    />
            </div>
            <Ranking
                    tit="Areas com mais AL (em %)"
                    :items="ranklist"
                    :max-items="9"
                />
        </div>
    </div>
</template>

<style scoped>

.botao {
    display: flex;
    flex-direction: row;
    justify-content: center;
    padding: 1rem;
}

.leftSise {
    display: flex;
    flex-direction: column;
    gap: 2rem;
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
