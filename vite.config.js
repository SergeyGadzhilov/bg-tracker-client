import { defineConfig } from "vite";
import { ViteEjsPlugin } from "vite-plugin-ejs";
import { ViteMinifyPlugin } from "vite-plugin-minify";

export default defineConfig({
  plugins: [ViteEjsPlugin(), ViteMinifyPlugin()],
});
