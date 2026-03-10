<script setup>
import { ref } from 'vue'
const ano = ref(2000)
</script>

<template>
    <footer>
            Created by <span>Professor Pickle</span> &copy; {{ano}}
    </footer>
</template>

<style scoped>
footer {
    position:fixed;
    margin: 0 auto;
    bottom:0;
    text-align:center;
    color:#CCD6D9;
    padding-bottom:20px;
}

footer span{
    font-family: cursive;
}


</style>
