<script setup>
import { ref } from "vue";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";
import { Mail, KeyRound, User, UserRound } from "lucide-vue-next";
import TextField from "../components/TextField.vue";
import DividerOr from "../components/DividerOr.vue";
import Botao from "../components/botao.vue";
import AuthCard from "../components/AuthCard.vue";

const nomeProprio = ref("");
const apelido = ref("");
const email = ref("");
const password = ref("");
const confirmarPassword = ref("");
const toast = useToast();
const router = useRouter();

const confirmarAlteracoes = () => {
    toast.success("Conta criada com sucesso");
    router.push("/");
};

const cancelar = () => {
    router.push("/");
};
</script>

<template>
    <div class="screen">
        <AuthCard>
            <div class="titulo">
                <h1>Registo</h1>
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
                    <Botao valor="Criar conta" @click="confirmarAlteracoes" />
                    <Botao valor="Cancelar" variant="outline" @click="cancelar" />
                </div>
            </div>
        </AuthCard>
    </div>
</template>

<style scoped>
.screen{
    min-height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:24px;
    background: linear-gradient(120deg, #95f3b6 0%, #7b86ff 100%);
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
    font-size:28px;
    color:#4c45d8;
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
    gap:20px;
}
</style>
