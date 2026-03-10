<script setup>
import { ref } from 'vue';
const titulo = ref("Gerador de frases")
</script>

<template>
    <header>
            <h1>{{titulo}}</h1>
    </header>
</template>

<style scoped>
header {
    color:#CCD6D9;
    margin-bottom:25px;
}
</style>