<template>
    <div class="screen">
        <AuthCard>
            <h1 class="title">InsideAirbnb</h1>
                <div class="stack">
                    <SocialButton
                        text="Login com Google"
                        :iconSrc="googleIcon"
                    />
                    <SocialButton
                        text="Login com Facebook"
                        :iconSrc="facebookIcon"
                    />
                </div>

    <DividerOr />

    <div class="stack">
        <TextField
            label="Email"
            v-model="email"
            placeholder="exemplo@gmail.com"
            :hasError="resE"
            :left-icon="Mail"
        >
        </TextField>

        <TextField
            label="Password"
            v-model="password"
            placeholder="••••••••"
            :type="showPassword ? 'text' : 'password'"
            :hasError="resP"
            @right-click="showPassword = !showPassword"
            :left-icon="Key"
            :right-icon="showPassword ? EyeOff : Eye"
        >
        </TextField>
    </div>

    <div class="row">
        <label class="remember">
            <input type="checkbox" v-model="remember" />
            <span>Lembrar-se</span>
        </label>

        <a class="link" href="#">Esqueceu-se Password?</a>
    </div>

    <BaseButton class="cta" text="Login" @click="testaLogin"/>

    <p class="footer">
        Ainda não tem conta?
        <RouterLink class="link" to="/registro">Registe-se</RouterLink>
    </p>
    </AuthCard>
</div>
</template>

<script setup>
import { ref } from "vue";
import AuthCard from "../components/AuthCard.vue";
import SocialButton from "../components/SocialButton.vue";
import DividerOr from "../components/DividerOr.vue";
import TextField from "../components/TextField.vue";
import BaseButton from "../components/BaseButton.vue";


import googleIcon from "../assets/icons/google.svg";
import facebookIcon from "../assets/icons/facebook.svg";

import { Mail, Eye, EyeOff, Key } from "lucide-vue-next";

const resE = ref(false);
const resP = ref(false);

import { useRouter } from "vue-router";

const router = useRouter();

function testaLogin() {
    resE.value = false;
    resP.value = false;


    const naoEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
    if (naoEmail) {
        resE.value = true
        alert("Email tem de ser do tipo exemplo@exemplo.com");
        return;
    }

    const emailErrado = email.value !== "admin@gmail.com";
    const passErrada = password.value !== "admin";

    if (!emailErrado && !passErrada && !naoEmail) {
        router.push("/dashboard/overview");
        return;
    }


    resE.value = emailErrado;
    resP.value = passErrada;

    if (emailErrado) {
        alert("Credenciais inválidas. Utilizador não encontrado");
    } else {
        alert("Credenciais inválidas. Palavra passe inválida");
    }
}


const email = ref("");
const password = ref("");
const remember = ref(false);
const showPassword = ref(false);
</script>

<style scoped>
.screen{
    min-height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:24px;
    background: linear-gradient(120deg, #95f3b6 0%, #7b86ff 100%);
}
.title{
    font-size:32px;
    font-weight:800;
    color:#4c45d8;
    margin: 0 0 24px;
    text-decoration: underline;
}
.stack{ display:grid; gap:12px; margin-bottom:16px; }
.row{
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin: 12px 0 16px;
}
.remember{ display:flex; gap:8px; align-items:center; font-size:12px; color:#444; }
.link{ font-size:12px; color:#4c45d8; text-decoration:none; }
.link:hover{ text-decoration:underline; }
.cta{ margin-top: 8px; }
.footer{ margin-top: 18px; text-align:center; font-size:12px; color:#333; }
</style>
