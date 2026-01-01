<template>
  <div class="max-w-md mx-auto">
    <h1 class="text-2xl font-semibold mb-2">Recuperar contraseña</h1>
    <p class="text-gray-600 mb-6">
      Ingresa tu correo y te enviaremos un enlace o código de recuperación.
    </p>

    <form @submit.prevent="onSubmit">
      <div class="mb-4">
        <label for="email" class="block text-gray-600">Correo</label>
        <input
          v-model="email"
          ref="emailRef"
          type="email"
          id="email"
          class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
          autocomplete="off"
        />
      </div>

      <button
        type="submit"
        class="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
        :disabled="isLoading"
      >
        {{ isLoading ? 'Enviando...' : 'Enviar recuperación' }}
      </button>

      <div class="mt-4 text-center text-blue-500">
        <RouterLink :to="{ name: 'login' }" class="hover:underline">Volver al login</RouterLink>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useToast } from 'vue-toastification';
import { useAuthStore } from '../stores/auth.store';

const toast = useToast();
const authStore = useAuthStore();

const email = ref('');
const emailRef = ref<HTMLInputElement | null>(null);
const isLoading = ref(false);

const onSubmit = async () => {
  if (!email.value.trim()) {
    emailRef.value?.focus();
    return;
  }

  isLoading.value = true;
  try {
    // Ideal: implementas esto en tu authStore
    const resp = await authStore.forgotPassword(email.value.trim());

    if (resp.ok) toast.success(resp.message);
    else toast.error(resp.message);

    toast.error('No se pudo procesar la solicitud.');
  } catch (e) {
    toast.error('Ocurrió un error enviando la recuperación.');
  } finally {
    isLoading.value = false;
  }
};
</script>
