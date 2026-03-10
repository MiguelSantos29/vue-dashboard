<script setup>
const props = defineProps({
    titulo: { type: String, required: true },
    selecionado: { type: Boolean, default: false },
});
</script>

<template>
    <button class="botao" :class="{ ativo: selecionado }" type="button">
        {{ titulo }}
    </button>
</template>

<style scoped>
.botao{
    border:1px solid #666;
    color:#666;
    background:#f4f4f4;
    border-radius:999px;
    padding:8px 16px;
    font-size:20px;
    font-weight:600;
    cursor:pointer;
}

.botao.ativo{
    background:#7F56D9;
    color:#fff;
    border-color:#7F56D9;
}
</style>
