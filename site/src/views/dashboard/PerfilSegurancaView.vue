<script setup>
import { ref } from "vue";
import { useToast } from "vue-toastification";
import { Mail, KeyRound, User, UserRound } from "lucide-vue-next";
import TextField from "../../components/TextField.vue";
import DividerOr from "../../components/DividerOr.vue";
import Botao from "../../components/botao.vue";

const nomeProprio = ref("");
const apelido = ref("");
const email = ref("");
const password = ref("");
const confirmarPassword = ref("");
const toast = useToast();

const confirmarAlteracoes = () => {
    toast.success("Alterações guardadas");
};
</script>

<template>
    <section class="view">
        <div class="titulo">
            <h1>Editar Perfil</h1>
        </div>
        <div class="form">
            <div class="row">
                <TextField v-model="nomeProprio" placeholder="Nome proprio" :left-icon="User" />
                <TextField v-model="apelido" placeholder="Apelido" :left-icon="UserRound" />
            </div>
            <TextField v-model="email" placeholder="Email" type="email" :left-icon="Mail" />
            <DividerOr />
            <TextField v-model="password" placeholder="Password" type="password" :left-icon="KeyRound" />
            <TextField v-model="confirmarPassword" placeholder="Confirmar password" type="password" :left-icon="KeyRound" />
            <div class="actions">
                <Botao valor="Confirmar alterações" @click="confirmarAlteracoes" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.view{
    padding:24px;
    display:flex;
    flex-direction:column;
    align-items:center;
    background-color: #F4F7FE;
}

.form{
    margin-top:16px;
    display:grid;
    gap:12px;
    max-width:520px;
}

.titulo{
    text-align:center;
}

.titulo h1{
    margin:0;
}

.titulo p{
    margin:6px 0 0;
    color:#7a7a7a;
}

.row{
    display:grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap:12px;
}

.actions{
    margin-top:8px;
    display:flex;
    justify-content:center;
}
</style>
