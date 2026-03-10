<template>
    <div class="card">
        <slot />
    </div>
</template>

<style scoped>
    .card{
    width: 520px;
    max-width: 100%;
    background: #fff;
    border-radius: 10px;
    padding: 40px 48px;
    box-shadow: 0 10px 30px rgba(0,0,0,.12);
    }
</style>
