import { headerFooterLoader } from './utils.mjs'
import TitleService from './titleServices.mjs'
import TitleView from './view.mjs'

headerFooterLoader()

const detailsElement = document.querySelector("#title-details")
const titleView = new TitleView(new TitleService(), detailsElement)
titleView.init()
