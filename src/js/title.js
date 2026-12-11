import TitleService from './titleServices.mjs'
import TitleList from './MovieAggregator.mjs'
import { headerFooterLoader } from './utils.mjs' 

headerFooterLoader()

const data = new TitleService()
const parentElement = document.querySelector("#title-list");


const billboard = new TitleList(data,parentElement)
billboard.init()