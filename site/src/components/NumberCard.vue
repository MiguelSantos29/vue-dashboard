<script setup>
const props = defineProps({
    titulo: String,
    valor: [Number, String],
    tendUP: Boolean,
    icon: [Object, Function],
    graf: [Object, Function, String]
});
</script>

<template>
    <div class="card">
        <h3>{{ titulo }}</h3>
        <div class="valor-linha">
            <p class="numero">{{ valor }}</p>
            <component
                v-if="icon"
                :is="icon"
                class="icon"
                :class="{ up: tendUP, down: !tendUP }"
                />
        </div>
    <component
        v-if="graf && typeof graf !== 'string'"
        :is="graf"
        class="graf"
        />

    <img
        v-else-if="typeof graf === 'string'"
        :src="graf"
        class="graf"
        alt="grafico"
    />
    </div>
</template>



<style scoped>
.card {
    padding: 1px;
    border-radius: 20px;
    text-align: center;
    background-color: white;
}

.valor-linha {
    display: flex;
    align-items: center;
    gap: 5px;
    text-align: center;
    justify-content: center;
}

.numero {
    font-size: 28px;
    font-weight: bold;
}

.icon {
    width: 25px;
    height: 25px;
    align-items: center;
}

.icon.up {
    color: green;
}

.icon.down {
    color: red;
}

.graf {
    width: 100%;
    max-height: 50px;
}
</style>
