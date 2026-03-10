<script setup>
import { computed, ref, watch } from "vue";
import {
    Calendar,
    Home,
    Star,
    MapPin,
    ChevronDown,
    Euro,
    AlertTriangle,
} from "lucide-vue-next";
import { fetchListingsByCities, filtroN, get300, getPriceNull, getLicensasNull } from "../../api/funcoes";
import Card from "../../components/card.vue";
import Botao from "../../components/botao.vue";
import ExportModal from "../../components/modal.vue";

const filtros = ref({
    anomalias: "Todos",
    rangePreco: "Todos",
    tipoCasa: "Tipo",
    qualidade: "Qualidade",
    locais: [],
    dataInicio: "",
    dataFim: "",
});

const options = {
    anomalias: ["Todos", "+300 dias ocupados", "Preço nulo", "Sem licença"],
    rangePreco: ["Todos", "0-60", "61-100", "101-120", "121-200", "+200"],
    tipoCasa: ["Tipo", "Apartamento", "Moradia"],
    qualidade: ["Qualidade", "Alta", "Média", "Baixa"],
};

const listings = ref([]);
const open = ref(false);

const localInput = ref("");
const localList = computed(() => filtros.value.locais);

const adicionarLooc = () => {
    const value = localInput.value.trim();
    if (!value) return;
    if (!filtros.value.locais.includes(value)) {
        filtros.value.locais.push(value);
    }
    localInput.value = "";
};

const formatarData = (value) => {
    if (!value) return "";
    const [y, m, d] = value.split("-");
    return `${d}.${m}.${y}`;
};

const activeSelecionados = computed(() => {
    const selecionados = [];
    if (filtros.value.dataInicio || filtros.value.dataFim) {
        const start = formatarData(filtros.value.dataInicio) || "...";
        const end = formatarData(filtros.value.dataFim) || "...";
        selecionados.push({ id: "date", label: `${start}-${end}`, type: "date" });
    }
    if (filtros.value.anomalias !== "Todos") {
        selecionados.push({
            id: `anomalias-${filtros.value.anomalias}`,
            label: filtros.value.anomalias,
            type: "anomalias",
        });
    }
    if (filtros.value.rangePreco !== "Todos") {
        selecionados.push({ id: `price-${filtros.value.rangePreco}`, label: filtros.value.rangePreco, type: "rangePreco" });
    }
    if (filtros.value.tipoCasa !== "Tipo") {
        selecionados.push({ id: `house-${filtros.value.tipoCasa}`, label: filtros.value.tipoCasa, type: "tipoCasa" });
    }
    if (filtros.value.qualidade !== "Qualidade") {
        selecionados.push({ id: `qualidade-${filtros.value.qualidade}`, label: filtros.value.qualidade, type: "qualidade" });
    }
    localList.value.forEach((loc) => {
        selecionados.push({ id: `loc-${loc}`, label: loc, type: "locais", value: loc });
    });
    return selecionados;
});

const clearFilters = () => {
    filtros.value.anomalias = "Todos";
    filtros.value.rangePreco = "Todos";
    filtros.value.tipoCasa = "Tipo";
    filtros.value.qualidade = "Qualidade";
    filtros.value.locais = [];
    filtros.value.dataInicio = "";
    filtros.value.dataFim = "";
};

const removeChip = (chip) => {
    if (chip.type === "date") {
        filtros.value.dataInicio = "";
        filtros.value.dataFim = "";
    }
    if (chip.type === "anomalias") filtros.value.anomalias = "Todos";
    if (chip.type === "rangePreco") filtros.value.rangePreco = "Todos";
    if (chip.type === "tipoCasa") filtros.value.tipoCasa = "Tipo";
    if (chip.type === "qualidade") filtros.value.qualidade = "Qualidade";
    if (chip.type === "locais") {
        const next = localList.value.filter((loc) => loc !== chip.value);
        filtros.value.locais = next;
    }
};

watch(
    () => localList.value,
    async (cities) => {
        listings.value = await fetchListingsByCities(cities);
    },
    { immediate: true }
);

const filteredListings = computed(() => {
    let result = listings.value;

    // 1) cidades
    if (filtros.value.locais.length) {
        result = result.filter((item) =>
            item.neighbourhood_group &&
            filtros.value.locais.some((loc) =>
                item.neighbourhood_group.toLowerCase().includes(loc.toLowerCase())
            )
        );
    }

    // 2) preço
    if (filtros.value.rangePreco !== "Todos") {
        result = result.filter((item) => {
            const price = item.price;
            if (price == null) return false;
            switch (filtros.value.rangePreco) {
                case "0-60": return price >= 0 && price <= 60;
                case "61-100": return price >= 61 && price <= 100;
                case "101-120": return price >= 101 && price <= 120;
                case "121-200": return price >= 121 && price <= 200;
                case "+200": return price > 200;
                default: return true;
            }
        });
    }

    // 3) anomalias
    if (filtros.value.anomalias !== "Todos") {
        switch (filtros.value.anomalias) {
            case "+300 dias ocupados":
                result = get300(result);
                break;
            case "Preço nulo":
                result = getPriceNull(result);
                break;
            case "Sem licença":
                result = getLicensasNull(result);
                break;
            default:
                break;
        }
    }

    // 4) qualidade (visual)
    if (filtros.value.qualidade !== "Qualidade") {
        result = filtroN(result);
    }

    // 5) tipo (visual)
    if (filtros.value.tipoCasa !== "Tipo") {
        result = filtroN(result);
    }

    // datas (mantém no fim)
    if (filtros.value.dataInicio || filtros.value.dataFim) {
        result = result.filter((item) => {
            if (!item.last_review) return false;
            const itemDate = new Date(item.last_review);
            if (filtros.value.dataInicio) {
                const start = new Date(filtros.value.dataInicio);
                if (itemDate < start) return false;
            }
            if (filtros.value.dataFim) {
                const end = new Date(filtros.value.dataFim);
                if (itemDate > end) return false;
            }
            return true;
        });
    }

    return result;
});

const page = ref(1);
const itemsPerPage = 15;
const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredListings.value.length / itemsPerPage))
);

const pagedListings = computed(() => {
    const start = (page.value - 1) * itemsPerPage;
    return filteredListings.value.slice(start, start + itemsPerPage);
});

const goPrev = () => {
    if (page.value > 1) page.value -= 1;
};

const goNext = () => {
    if (page.value < totalPages.value) page.value += 1;
};

watch(
    () => filteredListings.value.length,
    () => {
        if (page.value > totalPages.value) page.value = totalPages.value;
    }
);
</script>

<template>
    <section class="view">
        <div class="filters">
            <div class="filtro">
                <AlertTriangle class="icon" />
                <select v-model="filtros.anomalias">
                    <option v-for="opt in options.anomalias" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <ChevronDown class="chev" />
            </div>
            <div class="filtro">
                <Euro class="icon" />
                <select v-model="filtros.rangePreco">
                    <option v-for="opt in options.rangePreco" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <ChevronDown class="chev" />
            </div>
            <div class="filtro date">
                <Calendar class="icon" />
                <input v-model="filtros.dataInicio" type="date" />
                <span class="sep">–</span>
                <input v-model="filtros.dataFim" type="date" />
            </div>
            <div class="filtro">
                <Home class="icon" />
                <select v-model="filtros.tipoCasa">
                    <option v-for="opt in options.tipoCasa" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <ChevronDown class="chev" />
            </div>
            <div class="filtro">
                <Star class="icon" />
                <select v-model="filtros.qualidade">
                    <option v-for="opt in options.qualidade" :key="opt" :value="opt">{{ opt }}</option>
                </select>
                <ChevronDown class="chev" />
            </div>
            <div class="filtro search">
                <MapPin class="icon" />
                <input
                    v-model="localInput"
                    type="text"
                    placeholder="Localização"
                    @keydown.enter.prevent="adicionarLooc"
                />
            </div>
        </div>

        <div v-if="activeSelecionados.length" class="active-filters">
            <div class="chip" v-for="chip in activeSelecionados" :key="chip.id">
                <span>{{ chip.label }}</span>
                <button type="button" class="chip-close" @click="removeChip(chip)">×</button>
            </div>
            <button type="button" class="clear-btn" @click="clearFilters">Limpar filtros</button>
        </div>

        <div class="resultados">
            <Card
                v-for="item in pagedListings"
                :key="item.id"
                :titulo="item.name"
                :local="item.neighbourhood_group || '—'"
                :preco="item.price ?? '—'"
            />
        </div>

        <div class="pagination">
            <button type="button" class="page-btn" @click="goPrev" :disabled="page === 1">
                Anterior
            </button>
            <span class="page-info">{{ page }} / {{ totalPages }}</span>
            <button type="button" class="page-btn" @click="goNext" :disabled="page === totalPages">
                Seguinte
            </button>
        </div>

        <div class="exportarWrap">
            <Botao valor="Exportar" @click="open = true" />
        </div>
        <ExportModal
            :open="open"
            opt1="Exportar como JSON"
            opt2="Exportar como CSV"
            :graf=false
            @close="open = false"
        />
    </section>
</template>

<style scoped>
.view{
    padding:24px;
    background-color: #F4F7FE;
}

.filters{
    display:flex;
    flex-wrap:wrap;
    gap:12px;
    padding:12px;
    border-radius:16px;
    background:#F4F7FE;
}

.filtro{
    display:flex;
    align-items:center;
    gap:10px;
    padding:10px 14px;
    border:2px solid #7F56D9;
    border-radius:999px;
    background:#F4F7FE;
    position:relative;
}

.filtro select,
.filtro input{
    border:none;
    background:transparent;
    font-size:14px;
    outline:none;
    color:#1f1f1f;
}

.filtro select{
    appearance:none;
    padding-right:14px;
    flex:1;
    cursor:pointer;
    position:relative;
    z-index:1;
}

.filtro.search{
    flex:1;
    min-width:220px;
}

.filtro.date{
    gap:8px;
}

.filtro.date input{
    min-width:120px;
}

.sep{
    color:#7a7a7a;
    font-weight:700;
}

.icon{
    width:18px;
    height:18px;
    color:#4c45d8;
    pointer-events:none;
}

.chev{
    width:16px;
    height:16px;
    color:#4c45d8;
    pointer-events:none;
}

.resultados{
    margin-top:16px;
    display:grid;
    gap:12px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.pagination{
    margin-top:16px;
    display:flex;
    align-items:center;
    justify-content:center;
    gap:12px;
}

.page-btn{
    border:none;
    background:#7F56D9;
    color:#fff;
    padding:8px 14px;
    border-radius:999px;
    font-weight:700;
    cursor:pointer;
}

.page-btn:disabled{
    opacity:.5;
    cursor:not-allowed;
}

.page-info{
    font-weight:700;
}

.exportarWrap{
    margin-top:16px;
    display:flex;
    justify-content:center;
}

.active-filters{
    margin-top:12px;
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    gap:10px;
}

.chip{
    display:flex;
    align-items:center;
    gap:10px;
    padding:8px 14px;
    border-radius:999px;
    border:2px solid #7F56D9;
    background:#F4F7FE;
    font-weight:600;
}

.chip-close{
    border:none;
    background:transparent;
    cursor:pointer;
    font-size:18px;
    line-height:1;
    color:#6a5acd;
}

.clear-btn{
    margin-left:auto;
    border:none;
    background:#7F56D9;
    color:#fff;
    padding:8px 16px;
    border-radius:999px;
    font-weight:700;
    cursor:pointer;
}

</style>
