<script setup>
import { graficoVS } from "../../assets/dataGrafs/grafData";
import { ref, onMounted, computed, watch } from "vue";
import { getStarGraf, areasAL,getCityRanges } from "../../api/funcoes";
import GrafLinhaALvsPri from "../../components/charts/grafLinhaALvsPri.vue";

import { Chart as ChartJS, ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale, Title, RadialLinearScale, PointElement, LineElement, Filler } from 'chart.js'
import { Bar } from 'vue-chartjs'
import ExportModal from "@/components/modal.vue";
import Botao from "@/components/botao.vue";
import { Radar } from 'vue-chartjs'

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    Title
);


const props = defineProps({
    cid1: String,
    cid2: String,
});

const titulograf1 = computed(() => `Procura total de AL em ${props.cid1} vs ${props.cid2}`);
const loading = ref(true);
const error = ref(null);
const ranklist = ref([]);
const barrasValores = ref([[], []]);
const open = ref(false);
const star1 = ref([]);
const star2 = ref([]);

onMounted(async () => {
    try {
        ranklist.value = await areasAL();

    } catch (err) {
    error.value = "Erro ao buscar total de listings";
    console.error(err);
    }
    finally {
        loading.value = false;
    }
});


const options = {
    responsive: true,
    maintainAspectRatio: false
}


watch(
    () => [props.cid1, props.cid2],
    async ([cid1, cid2]) => {
        if (!cid1 || !cid2) {
            barrasValores.value = [[], []];
            return;
        }
        barrasValores.value = [
            await getCityRanges(cid1),
            await getCityRanges(cid2)
        ];
    },
    { immediate: true }
);

watch(
    () => [props.cid1, props.cid2],
    async ([cid1, cid2]) => {
        if (!cid1 || !cid2) {
            star1.value = [];
            star2.value = [];
            return;
        }
        star1.value = await getStarGraf(cid1);
        star2.value = await getStarGraf(cid2);
    },
    { immediate: true }
);


const grafEstrelas = computed(() => ({
    labels: [
        'Total de imoveis',
        'Imoveis sem preço',
        'Imoveis sem licença',
        'Imoveis com +300 dias ocupação',
        'Imoveis com 30 dias ou menos ocupação',
        'rand 1',
        'rand 2'
    ],
    datasets: [
        {
        label: props.cid1,
        backgroundColor: 'rgba(127,86,217,0.25)',
        borderColor: 'rgba(179,181,198,1)',
        pointBackgroundColor: 'rgba(179,181,198,1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(179,181,198,1)',
        fill: true,
        data: star1.value
        },
        {
        label: props.cid2,
        backgroundColor: 'rgba(149,243,182,0.25)',
        borderColor: 'rgba(255,99,132,1)',
        pointBackgroundColor: 'rgba(255,99,132,1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(255,99,132,1)',
        fill: true,
        data: star2.value
        }
    ]
}));

const priceRanges = computed(() => ({
    labels: [
        '0-60',
        '61-100',
        '101-120',
        '121-200',
        '+200'
    ],
    datasets: [
        {
            label: props.cid1,
            backgroundColor: '#95F3B6',
            data: barrasValores.value[0]
        },
        {
            label: props.cid2,
            backgroundColor: '#4C45D8',
            data: barrasValores.value[1]
        }

    ]
})); 



</script>

<template>
<div class = "body">
    <section class="graficos1">

        <GrafLinhaALvsPri
            :data-by-year="graficoVS.dataByYear"
            :title="titulograf1"
            :default-year="graficoVS.defaultYear"
            :le1="cid1"
            :le2="cid2"
        />
    <div class="starWrap">
        <div class="chartWrap">
            <Radar :data="grafEstrelas" :options="options" />
        </div>
        <div class="exportarWrap">
            <Botao valor="Exportar" @click="open = true" />
        </div>
    </div>
    <ExportModal
        :open="open"
        opt1="Exportar Grafico como imagem"
        opt2="Exportar Grafico como  PDF"
        @close="open = false"
    />
    </section>
    <div class="barWrap">
        <div class="chartWrap">
            <Bar :data="priceRanges" :options="options" />
        </div>
        <div class="exportarWrap">
            <Botao valor="Exportar" @click="open = true" />
        </div>
    </div>
</div>
</template>

<style scoped>

.graficos1 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 25px 25px;
    margin-right: 30px;
    gap: 5rem;
}

.pieWrap{
    height: 500px;
    width: 100%;
    margin: 0;
    background-color: white;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    border-radius:18px;
}

.starWrap{
    height: 500px;
    width: 100%;
    margin: 0;
    background-color: white;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    border-radius:18px;
}

.chartWrap{
    flex: 1;
    min-height: 0;
}

.pieWrap :deep(canvas),
.starWrap :deep(canvas){
    flex: 1;
}

.graficos1 :deep(.card){
    width: 100%;
    height: 400px;
}

.exportarWrap{
    display: flex;
    justify-content: center;
    margin-top: 12px;
}

.body{
    background-color: #F4F7FE;
}

.listaBotao{
    display: flex;
    gap: 1rem;
    margin-left: 1rem;
    margin-top: 1rem;

}


.barraProcura {
    max-width: 50%;
    margin-left: 1rem;
}

</style>
