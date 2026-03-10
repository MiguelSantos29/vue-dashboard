<template>
    <button class="social-btn" type="button">
        <img
            v-if="iconSrc"
            class="icon"
            :src="iconSrc"
            :alt="text"
        />
    <span class="text">{{ text }}</span>
    </button>
</template>

<script setup>
defineProps({
    text: { type: String, required: true },
    iconSrc: { type: String, default: "" },
});
</script>

<style scoped>
.social-btn{
    width:100%;
    height:44px;
    border-radius:6px;
    border:1px solid #ddd;
    background:#fff;
    display:flex;
    align-items:center;
    justify-content:center;
    gap:10px;
    cursor:pointer;
}

.icon{
    width:18px;
    height:18px;
    display:block;
}

.text{
    font-size:14px;
}
</style>
