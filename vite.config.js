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
                titleView: resolve(__dirname, "src/pages/titleView.html"),
                favorite: resolve(__dirname, "src/pages/favorite.html"),
                login: resolve(__dirname, "src/pages/login.html"),
                registration: resolve(__dirname, "src/pages/registration.html"),
                searchView: resolve(__dirname, "src/pages/searchView.html")
            }
        },
    },

});