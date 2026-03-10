<template>
    <button class="btn" type="button">{{ text }}</button>
</template>

<script setup>
    defineProps({ text: { type: String, required: true } });
</script>

<style scoped>
    .btn{
        width:100%;
        height:44px;
        border:none;
        border-radius:6px;
        background:#4c45d8;
        color:#fff;
        font-weight:600;
        cursor:pointer;
    }

    .btn:hover{ filter: brightness(0.95); }
</style>
