<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useUserStore } from "../stores/user";
import { buyCorn, getInfoCustomer } from "../services/store.service";
import { toast } from "vue3-toastify";
import dayjs from "dayjs"
import localeEs from 'dayjs/locale/es';
import { useRouter } from "vue-router";

const userStore = useUserStore();
const dataCustomer = ref(null)
const router = useRouter()

dayjs.locale(localeEs);

const fetch = ()=> getInfoCustomer(userStore.$state.idClient).then((response)=>{
        dataCustomer.value = response.data.info
    }).catch((error)=>{
        toast(`Error al obtener información del cliente`, {
            "theme": "light",
            "type": "error",
            "dangerouslyHTMLString": true
        }); 
    });

function fetchBuyCorn() {
    buyCorn(userStore.$state.idClient).then(async(response)=>{
            await fetch();
            toast(`Compra realizada exitosamente.`, {
                    "theme": "light",
                    "type": "success",
                    "dangerouslyHTMLString": true
                }); 

        }).catch((error)=>{
            toast(`Error. ${error.response.data.error}`, {
                    "theme": "light",
                    "type": "error",
                    "dangerouslyHTMLString": true
                }); 
    });
}

function logout() {
    userStore.logout();
    router.replace({ name: 'Login' });
}

onMounted(()=>{
    fetch();
})

</script>


<template>
  <div class="w-full h-full text-black flex flex-col items-center justify-center">
    <div class="bg-[#F5D98CFF] h-72 rounded-lg p-4 bg-opacity-75 w-fit mx-auto ">
        <h1 class="mb-4">Bienvenido: {{userStore.$state.name}}</h1>
        <img :src="userStore.$state.pic" alt="user-pic" class="rounded-lg mx-auto w-22 h-22">
        <p class="font-medium my-2">Compras realizadas: <span class="font-normal">{{dataCustomer?.cornPurchased}}</span></p>
        <p class="font-medium">Última compra:  <span class="font-normal">{{ dataCustomer?.lastRequest === 0 ? '--' : dayjs(new Date(dataCustomer?.lastRequest)).format('DD MMM YYYY hh:mm:ss')}}</span></p>
        <button type="button" @click="fetchBuyCorn" class="w-auto py-2 px-3 text-white my-4 rounded-lg bg-[#046414FF]">Comprar</button>
    </div>
    <button type="button" @click="logout" class="w-auto py-2 px-3 text-white my-4 rounded-lg bg-red-600 mt-10 border border-red-900">Cerrar sesión</button>
  </div>
</template>

<style>

</style>