<script setup>
import { computed } from "vue";
import { getRandom } from "../../api/funcoes";
import Divider from "../../components/DividerOr.vue";

const props = defineProps({
    tit: String,
    items: { type: Array, default: () => [] },
    maxItems: { type: Number, default: 5 },
});

const rankingLimitado = computed(() => props.items.slice(0, props.maxItems));
const isUp = (index) => index === 0 || getRandom(1,50) % 2 === 0;
</script>

<template>
    <section class="ranking">
        <div class="list">
            <span class="tit">{{tit}}</span>
            <div v-for="(item, index) in rankingLimitado" :key="item[0]" class="row">
                <div class="left">
                    <div class="city">{{ item[0] }}</div>
                    <div class="value">{{ item[1] }}</div>
                </div>
                <div class="right">
                    <span class="rank">{{ index + 1 }}</span>
                    <span class="trend" :class="isUp(index) ? 'up' : 'down'" />
                </div>
            </div>
        </div>
        <Divider/>
        <span class="textoFinal">Ver lista completa ></span>
    </section>
</template>

<style scoped>
.tit {
    font-size: 30px;
}

.textoFinal{
    display: flex;
    justify-content: center;
    font-size: 25px;
    color: #7F56D9;
}

.ranking{
    background:#fff;
    border-radius:16px;
    padding:24px 32px;
    box-shadow:0 6px 24px rgba(0,0,0,0.06);
}

.list{
    display:grid;
    gap:28px;
}

.row{
    display:flex;
    align-items:center;
    justify-content:space-between;
}

.left{
    display:flex;
    flex-direction:column;
    gap:6px;
}

.city{
    font-size:28px;
    font-weight:700;
    color:#111;
    text-transform:capitalize;
}

.value{
    font-size:22px;
    color:#7a7a7a;
}

.right{
    display:flex;
    align-items:center;
    gap:16px;
}

.rank{
    font-size:24px;
    font-weight:700;
    color:#111;
}

.trend{
    width:0;
    height:0;
    border-left:10px solid transparent;
    border-right:10px solid transparent;
}

.trend.up{
    border-bottom:16px solid #24c268;
}

.trend.down{
    border-top:16px solid #f24a3c;
}

</style>
