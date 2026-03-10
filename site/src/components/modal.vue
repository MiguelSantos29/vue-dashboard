<script setup>
import { useToast } from "vue-toastification";
import { Icon } from "@iconify/vue";
import Botao from "./botao.vue";
import Divider from "../components/DividerOr.vue";

const props = defineProps({
    open: Boolean,
    opt1: String,
    opt2: String,
    graf: { type: Boolean, default: true },

});

const emit = defineEmits(["close", "export-image", "export-pdf"]);
const toast = useToast();

const handleExportImage = () => {
    emit("export-image");
    toast.success("Download do PDF efetuado");
    emit("close");
};

const handleExportPdf = () => {
    emit("export-pdf");
    toast.success("Download da imagem efetuado");
    emit("close");
};
const handleExportJSON = () => {
    emit("export-pdf");
    toast.success("Download do JSON efetuado");
    emit("close");
};
const handleExportCSV = () => {
    emit("export-pdf");
    toast.success("Download do CSV efetuado");
    emit("close");
};

const handleCancel = () => {
    emit("close");
    toast.info("Operação cancelada");
};


</script>

<template>
    <teleport to="body">
        <div v-if="open" class="overlay" @click.self="emit('close')">
            <div class="modal">
                <h3>Exportar Gráfico</h3>
                <Divider/>
                <div class="actions">
                    <template v-if="graf">
                        <Botao :valor="opt1" @click="handleExportImage" />
                        <Botao :valor="opt2" @click="handleExportPdf" />
                    </template>
                    <template v-else>
                        <Botao :valor="opt1" @click="handleExportJSON" />
                        <Botao :valor="opt2" @click="handleExportCSV" />
                    </template>
                </div>
                <h3 v-if="graf" class="share-title">Partilha agora nas tuas redes sociais!</h3>
                <div v-if="graf" class="share-icons" aria-label="Partilhar">
                    <Icon icon="mdi:facebook" class="share-icon" />
                    <Icon icon="mdi:instagram" class="share-icon" />
                    <Icon icon="mdi:whatsapp" class="share-icon" />
                    <Icon icon="mdi:twitter" class="share-icon" />
                </div>
                <Divider/>
                <div class=cancelar>
                    <Botao class="cancelar" valor="Cancelar" @click="handleCancel" />
                </div>
            </div>
        </div>
    </teleport>
</template>

<style scoped>

.actions{
    display:flex;
    gap:12px;
    margin:16px 0;
}

h3 {
    display: inline-block;
}

.share-title{
    display:block;
    margin: 12px 0 6px;
}

.overlay{
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

.modal{
    background: #fff;
    border-radius: 16px;
    padding: 20px 24px;
    min-width: 280px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    text-align: center;
}

:deep(.cancelar){
    justify-content: center;
    justify-items: center;
    align-items: center;
    align-content: center;
    border-radius: 30px;
    background-color: rgb(255, 0, 0);
}

.share-icons{
    display: flex;
    justify-content: center;
    gap: 25px;
    margin: 8px 0;
}

.share-icon{
    width: 50px;
    height: 50px;
    color: #4C45D8;
}
</style>
