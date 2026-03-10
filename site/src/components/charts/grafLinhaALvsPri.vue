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
    le1: String,
    le2: String,
});

const months = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

const selectedYear = ref(
    props.defaultYear || Object.keys(props.dataByYear)[0] || ""
);

const yearData = computed(() =>
    props.dataByYear[selectedYear.value] || { pri: [], al: [] }
);

const lineData = computed(() => ({
    labels: months,
    datasets: [
        {
            label: "PRI",
            data: (yearData.value.pri || months.map(() => 0)).map((v) => Number(v) || 0),
            borderColor: "#4C45D8",
            backgroundColor: "transparent",
            tension: 0.35,
            pointRadius: 3,
            pointHoverRadius: 4,
            borderWidth: 3,
        },
        {
            label: "AL",
            data: (yearData.value.al || months.map(() => 0)).map((v) => Number(v) || 0),
            borderColor: "#95F3B6",
            backgroundColor: "transparent",
            tension: 0.35,
            pointRadius: 3,
            pointHoverRadius: 4,
            borderWidth: 3,
        },
    ],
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
                <div class="segmented">
                    <button
                        v-for="year in Object.keys(props.dataByYear)"
                        :key="year"
                        :class="{ active: selectedYear === year }"
                        type="button"
                        @click="selectedYear = year"
                    >
                        {{ year }}
                    </button>
                </div>
            </div>
            <div class="chart"><Line :data="lineData" :options="lineOptions" /></div>
            <section class="barraInf">
                <section class="legenda">
                    <div class ="cor">
                        <div>Legenda:</div>
                        <span class ="corEstilo1">●</span>
                        <span> -> {{le1}}</span>
                    </div>
                    <div class ="cor">
                        <span class ="corEstilo2">●</span>
                        <span> -> {{ le2 }}</span>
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
    margin-top: 10px;
    gap: 16px;
}

.legenda{
    font-size: 20px;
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

.segmented {
    display: flex;
    gap: 6px;
    background: #F3F5F9;
    padding: 4px;
    border-radius: 999px;
}

.segmented button {
    border: none;
    background: transparent;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    color: #667085;
    cursor: pointer;
}

.segmented button.active {
    background: #fff;
    color: #1f2a44;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.chart {
    flex: 1;
    min-height: 0;
    margin-top: 16px;
}
</style>
