import { headerFooterLoader } from './utils.mjs'

headerFooterLoader()

const titlesView = document.querySelector("#billboard").addEventListener('click', () => {
    document.location.href = "../pages/title.html"
});

