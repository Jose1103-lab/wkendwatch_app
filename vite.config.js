import { resolve } from "path";
import { defineConfig } from "vite";


export default defineConfig({
    root: "src/",

    build: {
        outDir: "../dist",
        rolldownOptions: {
            input:{
                main: resolve(__dirname, "src/index.html"),
                title: resolve(__dirname, "src/pages/title.html"),
                titleView: resolve(__dirname, "src/pages/titleView.html")
            }
        },
    },

});