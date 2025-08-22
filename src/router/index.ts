import { createRouter, createWebHistory } from "vue-router";
import Home from "../Pages/Home.vue";
import Dashboard from "../Pages/Dashboard.vue";
import Project from "../Pages/Project.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/dashboard", component: Dashboard },
  { path: "/project/:id", component: Project, props: true },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
