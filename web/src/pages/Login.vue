<script setup lang="ts">
import { Eye, EyeClosed } from 'lucide-vue-next';
import { ref } from 'vue';
import { authSchema } from '../models/auth';
import { Auth } from '../services/atuh.service';
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { useUserStore } from '../stores/user';

const showPassword = ref(false)

const userName = ref('');
const password = ref('');
const refError = ref<{
    username?: string[];
    password?: string[];
}>({});
const isLoading = ref(false);

const userStore = useUserStore();

const handleSubmit = () => {
    if(isLoading.value) return;
    isLoading.value = true;
    refError.value = {};

    const result = authSchema.safeParse({username: userName.value, password: password.value});

    if (!result.success) {
        refError.value = result.error.flatten().fieldErrors

        console.log(`🚀 ~ handleSubmit ~ refErrors:`, refError.value)
        isLoading.value = false;
        return;
    }

    Auth(result.data).then((response) => {

        console.log(`🚀 ~ handleSubmit ~ response:`, response)
        
        userStore.login(response.data.account.name, response.data.account.idClient, response.data.account.pic);
        toast(`Exito. Credenciales correctas.`, {
            "theme": "light",
            "type": "success",
            "dangerouslyHTMLString": true
        }); 

        console.log(userStore.name)
    }).catch((error) => {
        toast(`Error. ${error.response.data.message}`, {
            "theme": "light",
            "type": "error",
            "dangerouslyHTMLString": true
        }); 
    });


    isLoading.value = false;
}

</script>

<template>
  <div class="w-full h-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JhbmphfGVufDB8fDB8fHww')] bg-cover">
    <div class="w-[340px] bg-[#F5D98CFF] rounded-lg flex-col items-center justify-start text-left p-4">
      <h1 class="text-2xl font-bold text-nowrap text-center text-gray-800">Iniciar sesión</h1>

      <form class="mt-4" @submit.prevent="handleSubmit">
        <label for="user" class="text-black font-medium">
            Usuario:
        </label>
        <input type="text" v-model="userName" id="user" class="w-full p-1 rounded-md border border-black bg-white text-black"/>
        <p class="text-red-700" v-if="refError.username">{{ refError.username[0] }}</p>
        <label for="password" class="text-black font-medium mt-4 block">
            Contraseña:
        </label>
        <div class="w-full flex items-center justify-between border border-black bg-white rounded-md pr-1 focus-within:outline focus-within:outline-1 focus-within:outline-black focus-within:outline-offset-0">
            <input v-model="password" :type="showPassword ? 'text' : 'password'" id="password" class="bg-white rounded-md p-1 w-full  focus:outline-none focus:ring-0 text-black"/>
            <button class="m-0 p-0" type="button" @click="showPassword = !showPassword">
                <div>
                    <Eye v-if="!showPassword" class="text-black"/>
                    <EyeClosed v-else class="text-black"/>
                </div>
            </button>
        </div>
        <p class="text-red-700" v-if="refError.password">{{ refError.password[0] }}</p>

        <button id="button-login" type="submit" class="w-full text-white py-1.5 mt-8 rounded-lg bg-[#046414FF]">
            Entrar
        </button>
      </form>

    </div>
  </div>
</template>
