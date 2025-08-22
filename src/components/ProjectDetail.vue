<script setup lang="ts">
import { ref, onMounted } from "vue";
import API from "../api/api";
import { useRoute } from "vue-router";

const route = useRoute();
const commits = ref<string[]>([]);
const branches = ref<string[]>([]);

async function fetchDetails() {
  const id = route.params.id;
  const resBranches = await API.get(`/git/${id}/branches`);
  branches.value = resBranches.data;

  const resCommits = await API.get(`/git/${id}/commits`);
  commits.value = resCommits.data;
}

onMounted(fetchDetails);
</script>

<template>
  <div>
    <h2>Détails du projet</h2>
    <h3>Branches</h3>
    <ul>
      <li v-for="b in branches" :key="b">{{ b }}</li>
    </ul>

    <h3>Commits</h3>
    <ul>
      <li v-for="c in commits" :key="c">{{ c }}</li>
    </ul>
  </div>
</template>
