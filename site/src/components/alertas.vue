<script setup>
import { computed } from "vue";

const props = defineProps({
    valor: [Number, String],
    loc: String,
    cor: String,
    icon: [Object, Function],
    to: String,
});

const mainClass = computed(() => `card${props.cor || ""}`);
</script>
localizacao
<template>
    <div :class="mainClass">
        <div class="valor-linha">
            <p class="valor">{{ valor }}</p>
            <p class="localizacao">{{ loc }}</p>
        </div>
        <a v-if="icon && to" :href="to" class="icon-link" aria-label="Abrir">
            <component :is="icon" class="icon" />
        </a>
        <component
            v-else-if="icon"
            :is="icon"
            class="icon"
        />
    </div>
</template>



<style scoped>
    
.cardVerde {
    display: flex;
    justify-content: space-between;
    padding: 30px;
    border-radius: 20px;
    align-items: center;
    max-height: 80px;
    background-color: rgba(78, 161, 78, 0.838);
}

.cardVermelho {
    display: flex;
    justify-content: space-between;
    padding: 30px;
    border-radius: 20px;
    align-items: center;
    max-height: 80px;
    background-color: rgba(203, 53, 53, 0.855);
}

.cardAmarelo {
    display: flex;
    justify-content: space-between;
    padding: 30px;
    border-radius: 20px;
    align-items: center;
    max-height: 80px;;
    background-color: rgba(244, 244, 27, 0.864);
}

.valor-linha {
    display: flex;
    flex-direction: column;
}

.localizacao {
    font-size: 20px;
    font-weight: bold;
}

.valor {
    font-size: 25px;
    font-weight: bold;
}

.icon {
    width: 50px;
    height: 50px;
    align-items: center;
    color: black;
}

.icon-link{
    display:flex;
    align-items:center;
    justify-content:center;
}
</style>
