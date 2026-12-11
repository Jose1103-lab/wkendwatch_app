import { movieCardTemplate, renderListWithTemplate } from "./utils.mjs";

export default class TitleList{
    constructor(data, parentElement ){
        this.data = data ;
        this.parentElement = parentElement;
    }

    async init(){
        try {
            const sources = await this.data.getTitle();
            this.renderList(sources);
        } catch (error) {
            this.parentElement.textContent = `Unable to load titles: ${error.message}`;
            console.error(error);
        }

    }

    renderList(list){
        renderListWithTemplate(
            movieCardTemplate, 
            this.parentElement,
            list,
            "afterbegin",
            true
        )
    }
    

}