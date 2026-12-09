const baseUrl = import.meta.env.BASE_URL

async function getTemplate(path) {
    const res = await fetch(path);
    const template = await res.text();
    // console.log(template)
    return template;
}

function templateLoader(
    template,
    parentElement,
    data,
    callback) {
    parentElement.innerHTML = template;

    if (callback) {
        callback(data);
    }
}

async function headerFooterLoader() {
    const hTemplate = await getTemplate(`${baseUrl}partials/header.html`)
    const hParentElement = document.querySelector("#d-header");
    templateLoader(hTemplate, hParentElement)

    const registrationButton = hParentElement.querySelector("#registration")
    registrationButton?.addEventListener("click", () => {
        window.location.href = `${baseUrl}pages/login.html`
    })
    
    const fTemplate = await getTemplate(`${baseUrl}partials/footer.html`)
    const fParentElement = document.querySelector("#d-footer");
    templateLoader(fTemplate, fParentElement)
    
}

export{
    headerFooterLoader
}