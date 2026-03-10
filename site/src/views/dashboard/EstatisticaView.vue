<script setup>
import { grafLinhas,grafLinhaALvsPri } from "../../assets/dataGrafs/grafData";
import GrafLinha from "../../components/charts/grafLinha.vue"
import { ref, onMounted, computed, watch } from "vue";
import { getRandom, areasAL, getCidades,getCitySats,getCityRanges } from "../../api/funcoes";
import botaoBasico from "@/components/botaoBasico.vue";
import TextField from "../../components/TextField.vue";
import GrafLinhaALvsPri from "../../components/charts/grafLinhaALvsPri.vue";

import { Chart as ChartJS, ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale, Title } from 'chart.js'
import { Pie } from 'vue-chartjs'
import { Bar } from 'vue-chartjs'
import ExportModal from "@/components/modal.vue";
import Botao from "@/components/botao.vue";
import GrafDuplos from "../../components/charts/grafDuplos.vue"

ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale, Title);

const loading = ref(true);
const error = ref(null);
const todasCidades = ref([]);
let random1 = ref(0);
let random2 = ref(0);
let random3 = ref(0);
let utilizadoresON = ref(0);
let tempoMedio = ref(0);
const ranklist = ref([]);
const selecionadas = ref([]);
const tarteValores = ref([0, 0, 0]);
const barrasValores = ref([]);
const open = ref(false);
const cidades2 = computed(() => (
    selecionadas.value.length === 2 ? selecionadas.value : []
));


onMounted(async () => {
    try {
        todasCidades.value = await getCidades();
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

const cidadesFiltradas = computed(() => {
    if (!queroProcurar.value) return todasCidades.value;

    return todasCidades.value.filter(cidade =>
        cidade.toLowerCase().startsWith(queroProcurar.value.toLowerCase())
);
});

function toggleCidade(nome) {
    const idx = selecionadas.value.indexOf(nome);
    if (idx === -1) {
        if (selecionadas.value.length >= 2) {
            alert("Apenas é possivel selecionar 2 cidades ao mesmo tempo");
            return;
        }
        selecionadas.value.push(nome);
    } else {
        selecionadas.value.splice(idx, 1);
    }
}

import {
    Search,
    Mic,
} from "lucide-vue-next";

const queroProcurar = ref("");

const title1 = computed(() =>
    selecionadas.value.length
        ? `Procura total de AL em ${selecionadas.value.join(" & ")}`
        : ""
);

const anomaliasgraf = computed(() => ({
    labels: ['casas regularizadas', 'casas sem licença', 'casas sem preço'],
    datasets: [
    {
        backgroundColor: ['#7F56D9', '#95F3B6', '#F2C94C'],
        data: tarteValores.value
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
            label: 'Total de imoveis no intervalo de preços',
            backgroundColor: '#7F56D9',
            data: barrasValores.value
        }
    ]
}));


const options = {
    responsive: true,
    maintainAspectRatio: false
}

watch(
    () => selecionadas.value[0],
    async (cidade) => {
        if (!cidade) {
            tarteValores.value = [0, 0, 0];
            return;
        }
        tarteValores.value = await getCitySats(cidade);
    },
    { immediate: true }
);

watch(
    () => selecionadas.value[0],
    async (cidade) => {
        if (!cidade) {
            barrasValores.value = [0, 0, 0];
            return;
        }
        barrasValores.value = await getCityRanges(cidade);
    },
    { immediate: true }
);



</script>

<template>
    <div class = "body">
        <section class="barraProcura">
            <TextField
                    label="procura"
                    v-model="queroProcurar"
                    placeholder="Procurar"
                    :left-icon="Search"
                    :right-icon="Mic"
                    />
        </section>
        <section class ="listaBotao">
            <botaoBasico
                v-for="cidade in cidadesFiltradas"
                :key="cidade"
                :titulo="cidade"
                :selecionado="selecionadas.includes(cidade)"
                @click="toggleCidade(cidade)"
            />
        </section>
    </div>
    
<section v-if="selecionadas.length === 1">
<div class = "body">
    <section class="graficos1">
        <GrafLinha
            :data-by-year="grafLinhas.dataByYear"
            :title="title1"
            :default-year="grafLinhas.defaultYear"
        />

        <GrafLinhaALvsPri
            :data-by-year="grafLinhaALvsPri.dataByYear"
            title="Alojamento local vs Casas privadas no mercado"
            :default-year="grafLinhaALvsPri.defaultYear"
            le1="Alojamento Local"
            le2="Casas Privadas"
        />
    <div class="pieWrap">
        <div class="chartWrap">
            <Pie :data="anomaliasgraf" :options="options" />
        </div>
        <div class="exportarWrap">
            <Botao valor="Exportar" @click="open = true" />
        </div>
    </div>
    <div class="barWrap">
        <div class="chartWrap">
            <Bar :data="priceRanges" :options="options" />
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
</div>
</section>


<section v-else-if="selecionadas.length === 2">
<div class = "body">
    <GrafDuplos
    :cid1="selecionadas[0]"
    :cid2="selecionadas[1]"
    />
</div>
</section>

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

.barWrap{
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
.barWrap :deep(canvas){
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
