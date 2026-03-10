<script setup>
import { ref, onMounted } from "vue";
import { getRandom, getMaxSemPre, getRandomCity, getMaxSemLi, getMax300 } from "../../api/funcoes";
import Alerta from "../../components/alertas.vue"

const loading = ref(true);
const error = ref(null);
const random1 = ref(0);
const random2 = ref(0);
const randomC1 = ref("cidade1");
const randomC2 = ref("cidade2");
const maxSemPre = ref([]);
const maxSemLi = ref([]);
const max300 = ref([]);
const t1 = ref("");
const t2 = ref("");
const t3 = ref("");
const t4 = ref("");
const t5 = ref("");




onMounted(async () => {
    try {
        maxSemPre.value = await getMaxSemPre();
        t1.value = `${maxSemPre.value[1]} imoveis sem preço definido`;
        maxSemLi.value = await getMaxSemLi();
        t2.value = `${maxSemLi.value[1]} imoveis sem licença`;
        max300.value = await getMax300();
        t3.value = `${max300.value[1]} imoveis com mais de 300 dias ocupados`;
        random1.value = getRandom(20,50);
        t4.value = `${random1.value} imoveis sem IMI pago`;
        random2.value = getRandom(0,10);
        t5.value = `${random2.value} anexos ilegais para AL`;
        randomC1.value = await getRandomCity();
        randomC2.value = await getRandomCity();

    } catch (err) {
    error.value = "Erro ao buscar total de listings";
    console.error(err);
    }
    finally {
        loading.value = false;
    }
});

import {
    ArrowRightIcon,
} from "lucide-vue-next";


</script>

<template>
    
    <div class="barraAlertas">
        <div class="tit">
        <span>Alertas</span>
    </div>
    <Alerta
        :valor="t1"
        cor="Vermelho"
        :loc="maxSemPre[0]"
        :icon="ArrowRightIcon"
        to="http://localhost:5173/dashboard/estatistica"
    />
    <Alerta
        :valor="t2"
        cor="Vermelho"
        :loc="maxSemLi[0]"
        :icon="ArrowRightIcon"
        to="http://localhost:5173/dashboard/estatistica"
    />
    <Alerta
        :valor="t3"
        cor="Amarelo"
        :loc="max300[0]"
        :icon="ArrowRightIcon"
        to="http://localhost:5173/dashboard/estatistica"
    />
    <Alerta
        :valor="t4"
        cor="Amarelo"
        :loc="randomC1"
        :icon="ArrowRightIcon"
        to="http://localhost:5173/dashboard/estatistica"
    />
    <Alerta
        :valor="t5"
        cor="Verde"
        :loc="randomC2"
        :icon="ArrowRightIcon"
        to="http://localhost:5173/dashboard/estatistica"
    />
    </div>
</template>

<style scoped>


.tit{
    font-size: 40px;
}

.barraAlertas{
    display: flex;
    flex-direction: column;
    background-color: #F4F7FE;
    gap: 10px;
    border-radius: 10px;
    padding: 25px;
    max-width: 50%;
}
</style>
