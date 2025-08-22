<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const auth = useAuthStore();
const router = useRouter();

async function login() {
  try {
    await auth.login(email.value, password.value);
    router.push("/dashboard");
  } catch {
    alert("Échec de connexion");
  }
}
</script>

<template>
  <div>
    <h2>Login</h2>
    <input v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Mot de passe" />
    <button @click="login">Se connecter</button>
  </div>
</template>
