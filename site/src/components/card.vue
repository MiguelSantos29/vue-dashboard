<script setup>
const props = defineProps({
    titulo: { type: String, required: true },
    local: { type: String, required: true },
    preco: { type: [Number, String], required: true },
});
</script>

<template>
    <article class="card">
        <h3 class="titulo">{{ titulo }}</h3>
        <p class="local">{{ local }}</p>
        <p class="preco">{{ preco }} €</p>
    </article>
</template>

<style scoped>
.card{
    background:#fff;
    border-radius:16px;
    padding:16px 18px;
    box-shadow:0 6px 24px rgba(0,0,0,0.06);
}

.titulo{
    margin:0 0 6px;
    font-size:18px;
    font-weight:700;
}

.local{
    margin:0 0 10px;
    color:#6b6b6b;
    font-size:13px;
}

.preco{
    margin:0;
    font-weight:700;
    color:#7F56D9;
}
</style>
