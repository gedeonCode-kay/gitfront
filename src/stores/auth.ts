import { defineStore } from "pinia";
import API from "../api/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || "",
  }),
  actions: {
    async login(email: string, password: string) {
      const res = await API.post("/auth/login", { email, password });
      this.token = res.data.token;
      localStorage.setItem("token", this.token);
    },
    async register(username: string, email: string, password: string) {
      await API.post("/auth/register", { username, email, password });
    },
    logout() {
      this.token = "";
      localStorage.removeItem("token");
    },
  },
});
