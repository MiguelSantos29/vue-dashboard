<script setup>
import { computed, ref } from "vue";
import { Bar } from "vue-chartjs";

const props = defineProps({
    dataByYear: { type: Object, required: true },
    title: { type: String, default: "" },
    defaultYear: { type: String, default: "" },
    defaultMode: { type: String, default: "mes" },
});

const viewMode = ref(props.defaultMode || "mes");
const selectedYear = ref(
    props.defaultYear || Object.keys(props.dataByYear)[0] || ""
);

const labels = computed(() =>
    viewMode.value === "mes"
        ? ["JAN", "FEV", "MAR", "ABR", "MAIO", "JUN", "JUL", "AGOSTO", "SET", "OUT", "NOV", "DEZ"]
        : ["SEG", "TER", "QUA", "QUI", "SEX", "SAB", "DOM"]
);

const series = computed(() => {
    const yearData =
        props.dataByYear[selectedYear.value] ||
        props.dataByYear[Object.keys(props.dataByYear)[0]] ||
        { mes: [], semana: [] };
    const values = viewMode.value === "mes" ? yearData.mes : yearData.semana;
    return values.map((v) => Number(v) || 0);
});

const barData = computed(() => ({
    labels: labels.value,
    datasets: [
        {
            label: "real",
            data: series.value,
            backgroundColor: "#7F56D9",
            borderRadius: 999,
            barThickness: 16,
            barPercentage: 1,
            categoryPercentage: 0.7,
        },
    ],
}));

const barOptions = {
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
                    <div class="segmented">
                        <button
                            :class="{ active: viewMode === 'mes' }"
                            type="button"
                            @click="viewMode = 'mes'"
                        >
                            Mes
                        </button>
                        <button
                            :class="{ active: viewMode === 'semana' }"
                            type="button"
                            @click="viewMode = 'semana'"
                        >
                            Semana
                        </button>
                    </div>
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
            </div>
            <div class="chart"><Bar :data="barData" :options="barOptions" /></div>
        </div>
    </div>
</template>

<style scoped>
.wrap{
    width:100%;
}
.card{
    background:#fff;
    border-radius:18px;
    padding:20px 24px;
    box-shadow:0 6px 24px rgba(0,0,0,0.06);
}

.head{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    gap:16px;
}

.title{
    margin:0;
    font-size:20px;
    font-weight:700;
    color:#3a3a3a;
    max-width:520px;
    flex:1;
}

.controls{
    display:flex;
    align-items:center;
    gap:12px;
    flex-wrap:wrap;
}

.segmented{
    display:flex;
    gap:6px;
    background:#F3F5F9;
    padding:4px;
    border-radius:999px;
}

.segmented button{
    border:none;
    background:transparent;
    padding:6px 12px;
    border-radius:999px;
    font-size:12px;
    font-weight:700;
    color:#667085;
    cursor:pointer; }
.segmented button.active{
    background:#fff;
    color:#1f2a44;
    box-shadow:0 2px 8px rgba(0,0,0,0.08);
}

.chart{
    height: 280px;
    margin-top:16px;
}

</style>
