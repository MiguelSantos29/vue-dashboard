<script setup>
import { ref } from "vue";
import {Search} from "lucide-vue-next";
const queroProcurar = ref("");
import TextField from "../../components/TextField.vue";
</script>

<template>
    <div class="dashboard-header">
        <div class="tit">
            <span class="preT">Ola José,</span>
            <span class="posT">Bem vindo alo à InsideAirBnB</span>
        </div>
        <div class="barraProcura">
            <TextField
                label="procura"
                v-model="queroProcurar"
                placeholder="Procurar"
                :left-icon="Search"
                >
                <template #left>
                    <Search class="icon" />
                </template>
            </TextField>
        </div>
    </div>
</template>

<style scoped>
.dashboard-header{
    background-color: #F4F7FE;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    padding: 0 30px;
}
.tit{
    font-size: 30px;
    display: flex;
    flex-direction: column;
    margin: 0;
}
.tit .posT{
    font-size: 50px;
    color: #4c45d8;
}

.barraProcura {
    display: flex;
    width: 400px;
    padding-right: 60px;
}
.barraProcura :deep(.input-wrapper){
    width: 100%;
}

.barraProcura :deep(.input){
    width: 100%;
}

@media (max-width: 1400px) and (min-width: 1201px), (max-height: 900px) and (min-height: 701px) {
    .tit{
        font-size: 15px;
    }

    .tit .posT{
        font-size: 25px;
    }

    .barraProcura{
        width: 250px;
    }
}
</style>
