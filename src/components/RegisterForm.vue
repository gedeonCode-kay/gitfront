<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";

const username = ref("");
const email = ref("");
const password = ref("");
const auth = useAuthStore();

async function register() {
  try {
    await auth.register(username.value, email.value, password.value);
    alert("Inscription réussie, connectez-vous !");
  } catch {
    alert("Échec d'inscription");
  }
}
</script>

<template>
  <div>
    <h2>Register</h2>
    <input v-model="username" placeholder="Nom d'utilisateur" />
    <input v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Mot de passe" />
    <button @click="register">S'inscrire</button>
  </div>
</template>
