<template>
  <h1 class="text-2xl font-semibold mb-4">Login</h1>

  <form @submit.prevent="onLogin">
    <!-- Email -->
    <div class="mb-4">
      <label for="email" class="block text-gray-600">Correo</label>
      <input
        v-model="myForm.email"
        ref="emailInputRef"
        type="text"
        id="email"
        name="email"
        class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
        autocomplete="off"
      />
    </div>

    <!-- Password + Eye -->
    <div class="mb-4">
      <label for="password" class="block text-gray-600">Contraseña</label>

      <div class="relative">
        <input
          v-model="myForm.password"
          ref="passwordInputRef"
          :type="showPassword ? 'text' : 'password'"
          id="password"
          name="password"
          class="w-full border border-gray-300 rounded-md py-2 pl-3 pr-11 focus:outline-none focus:border-blue-500"
          autocomplete="off"
        />

        <button
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          @click="togglePassword"
          :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
          :title="showPassword ? 'Ocultar' : 'Mostrar'"
        >
          <!-- Icono simple (sin librerías) -->
          <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
            <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z"/>
            <path d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
            <path d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l2.1 2.1C2.58 7.39 2 9 2 9s3 7 10 7c1.8 0 3.36-.34 4.68-.85l2.79 2.79a.75.75 0 1 0 1.06-1.06L3.53 2.47ZM12 15.5c-4.7 0-7.35-4.3-8.35-6 .4-.72 1.25-2.03 2.64-3.16l2.07 2.07A4.99 4.99 0 0 0 12 17c.72 0 1.4-.15 2.02-.42l-1.14-1.14c-.28.04-.57.06-.88.06Zm9.35-3.2c-.46.84-1.54 2.46-3.42 3.71l-2.12-2.12A5 5 0 0 0 9.1 7.2L7.03 5.13C8.4 4.4 10.06 4 12 4c7 0 10 7 10 7s-.27.63-.65 1.3Z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Remember Me -->
    <div class="mb-4 flex items-center">
      <input
        v-model="myForm.rememberMe"
        type="checkbox"
        id="remember"
        name="remember"
        class="text-blue-500"
      />
      <label for="remember" class="text-gray-600 ml-2">Recordar usuario</label>
    </div>

    <!-- Forgot -->
    <div class="mb-6 text-blue-500">
      <RouterLink :to="{ name: 'forgot-password' }" class="hover:underline">
        ¿Olvidaste la contraseña?
      </RouterLink>
    </div>

    <!-- Login Button -->
    <button
      type="submit"
      class="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
    >
      Ingresar
    </button>
  </form>

  <!-- Register -->
  <div class="mt-6 text-blue-500 text-center">
    <RouterLink :to="{ name: 'register' }" class="hover:underline">Crear cuenta aquí</RouterLink>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watchEffect } from 'vue';
import { useAuthStore } from '../stores/auth.store';
import { useToast } from 'vue-toastification';

const authStore = useAuthStore();
const toast = useToast();

const emailInputRef = ref<HTMLInputElement | null>(null);
const passwordInputRef = ref<HTMLInputElement | null>(null);

const showPassword = ref(false);

const myForm = reactive({
  email: '',
  password: '',
  rememberMe: false,
});

const togglePassword = () => {
  showPassword.value = !showPassword.value;
  // opcional: mantener foco en el input
  passwordInputRef.value?.focus();
};

const onLogin = async () => {
  if (myForm.email === '') {
    return emailInputRef.value?.focus();
  }

  if (myForm.password.length < 6) {
    return passwordInputRef.value?.focus();
  }

  if (myForm.rememberMe) {
    localStorage.setItem('email', myForm.email);
  } else {
    localStorage.removeItem('email');
  }

  const ok = await authStore.login(myForm.email, myForm.password);

  if (ok) return;

  toast.error('Usuario/Contraseña no son correctos');
};

watchEffect(() => {
  const email = localStorage.getItem('email');
  if (email) {
    myForm.email = email;
    myForm.rememberMe = true;
  }
});
</script>
