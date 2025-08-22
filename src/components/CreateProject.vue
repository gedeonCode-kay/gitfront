<script setup lang="ts">
import { ref } from "vue";
import API from "../api/api";

const name = ref("");
const visibility = ref("private");

async function createProject() {
  await API.post("/projects/create", { name: name.value, visibility: visibility.value });
  alert("Projet créé !");
}
</script>

<template>
  <div>
    <h2>Créer un projet</h2>
    <input v-model="name" placeholder="Nom du projet" />
    <select v-model="visibility">
      <option value="private">Privé</option>
      <option value="public">Public</option>
    </select>
    <button @click="createProject">Créer</button>
  </div>
</template>
