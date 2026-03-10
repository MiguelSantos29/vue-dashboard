<script setup>
import { computed, ref } from "vue";
import { Line } from "vue-chartjs";

import ExportModal from "../modal.vue";
import Botao from "../botao.vue";


const open = ref(false);

const props = defineProps({
    dataByYear: { type: Object, required: true },
    title: { type: String, default: "" },
    defaultYear: { type: String, default: "" },
    defaultYears: { type: Array, default: () => [] },
});

const months = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const colorsByYear = {
    "2023": "#4C45D8",
    "2024": "#95F3B6",
    "2025": "#F2C94C",
};


const selectedYears = ref(
    props.defaultYears.length
        ? props.defaultYears
        : props.defaultYear
            ? [props.defaultYear]
            : Object.keys(props.dataByYear).slice(0, 1)
);

const datasets = computed(() =>
    selectedYears.value.map((year, index) => ({
        label: year,
        data: (props.dataByYear[year]?.mes || months.map(() => 0)).map((v) => Number(v) || 0),
        borderColor: colorsByYear[year] || colorsByYear[Object.keys(colorsByYear)[index % Object.keys(colorsByYear).length]],
        backgroundColor: "transparent",
        tension: 0.35,
        pointRadius: 3,
        pointHoverRadius: 4,
        borderWidth: 3,
    }))
);

const lineData = computed(() => ({
    labels: months,
    datasets: datasets.value,
}));

const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: { enabled: true },
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: { color: "#7B7B7B", font: { size: 12, weight: "600" } },
        },
        y: {
            grid: { color: "#F0F2F6" },
            ticks: { color: "#9AA1AB", stepSize: 100 },
            border: { display: false },
        },
    },
};
</script>

<template>
    <div class="wrap">
        <div class="card">
            <div class="head">
                <h3 class="title">{{ title }}</h3>
                <div class="controls">
                    <label
                        v-for="year in Object.keys(props.dataByYear)"
                        :key="year"
                        class="check"
                    >
                        <input
                            v-model="selectedYears"
                            type="checkbox"
                            :value="year"
                        />
                        <span>{{ year }}</span>
                    </label>
                </div>
            </div>
            <div class="chart"><Line :data="lineData" :options="lineOptions" /></div>
            <section class="barraInf">
                <section class="legenda">
                    <div class ="cor">
                        <div>Legenda:</div>
                        <span class ="corEstilo1">●</span>
                        <span> -> Ano de 2023</span>
                    </div>
                    <div class ="cor">
                        <span class ="corEstilo2">●</span>
                        <span> -> Ano de 2024</span>
                    </div>
                    <div class ="cor">
                        <span class ="corEstilo3">●</span>
                        <span> -> Ano de 2025</span>
                    </div>
                </section>
                <Botao valor="Exportar" @click="open = true" />
                <ExportModal
                    :open="open"
                    opt1="Exportar Grafico como imagem"
                    opt2="Exportar Grafico como  PDF"
                    @close="open = false"
                />
            </section>
        </div>
    </div>
</template>


<style scoped>
.barraInf{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 10px;
}

.legenda{
    font-size: 20px;
}

.corEstilo3 {
    color: #F2C94C;
}

.corEstilo2 {
    color: #95F3B6;
}

.corEstilo1 {
    color: #4C45D8;
}

.card {
    background: #fff;
    border-radius: 18px;
    padding: 20px 24px;
    box-shadow: 0 6px 24px rgba(0,0,0,0.06);
    display: flex;
    flex-direction: column;
    height: 100%;
}

.head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
}

.title {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: #3a3a3a;
    max-width: 520px;
    flex: 1;
}

.controls {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.check {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #667085;
    background: #F3F5F9;
    padding: 6px 10px;
    border-radius: 999px;
}

.check input {
    accent-color: #4C45D8;
}

.chart {
    flex: 1;
    min-height: 0;
    margin-top: 16px;
}
</style>
