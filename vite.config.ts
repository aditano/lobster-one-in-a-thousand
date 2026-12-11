import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/lobster-one-in-a-thousand/",
  plugins: [react()],
});
