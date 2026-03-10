<script setup>
const props = defineProps({
    valor: String,
    to: String,
    variant: { type: String, default: "solid" },
});
const emit = defineEmits(["click"]);

</script>

<template>
    <RouterLink v-if="to" :to="to" class="link">
        <div class="butao" :class="variant" role="button" @click="emit('click')">
            <p class="texto">{{ valor }}</p>
        </div>
    </RouterLink>
    <button v-else class="butao" :class="variant" type="button" @click="emit('click')">
        <span class="texto">{{ valor }}</span>
    </button>
</template>



<style scoped>

.butao {
    padding: 15px 30px;
    border-radius: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #7F56D9;
    border: none;
    cursor: pointer;
}

.texto{
    color: white;
    margin: 0;
}

.butao.outline{
    background-color: transparent;
    border: 2px solid #7F56D9;
}

.butao.outline .texto{
    color: #7F56D9;
}
</style>
