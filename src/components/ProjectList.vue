<script setup lang="ts">
import { ref, onMounted } from "vue";
import API from "../api/api";
import { useRouter } from "vue-router";

const projects = ref<any[]>([]);
const router = useRouter();

async function fetchProjects() {
  const res = await API.get("/projects");
  projects.value = res.data;
}

function goToProject(id: number) {
  router.push(`/project/${id}`);
}

onMounted(fetchProjects);
</script>

<template>
  <div>
    <h2>Mes projets</h2>
    <ul>
      <li v-for="p in projects" :key="p.id" @click="goToProject(p.id)">
        {{ p.name }}
      </li>
    </ul>
  </div>
</template>
