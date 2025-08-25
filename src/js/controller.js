//importing data
import icons from 'url:../img/icons.svg'
import 'core-js/stable'
import 'regenerator-runtime/runtime'
import * as model from './model.js'
import recipeView from './view/recipeView.js'
import  searchview from './view/searchView.js'
import resultview from './view/resultView.js'
import paginationview from './view/paginationView.js'
import bookmarkview from './view/bookmarkView.js'
import addrecipeview from './view/addRecipeView.js'

// if(module.hot){
// module.hot.accept() //accept update without reload 
// }

const element =document.querySelector('.search')

const showRecipe = async function () {
    try {
        //getting hash to change recipe 
        const id = window.location.hash.slice(1)
        if (!id) return //عشان لو مفيش اى دى ميجبش ايرور

        // bookmarkview.update(model.state.bookmarks)

        //1-render spinner
        recipeView.renderSpinner()
        
        //2-render data from model 
        await model.loadRecipe(id)
        
        //3-Rendering recipe data in recipeView= maodel.state.recipe 
        recipeView.render(model.state.recipe)
        
    }
    catch (err) {
        recipeView.renderError()
        throw err
    }
}


const controlSearchReasult = async function () {
    try {
        resultview.renderSpinner()
        
        const query=searchview.getQuery()
        if(!query) {
        resultview.renderError('Please enter a search term.');
        return}
        
        
        await model.loadSearchResult(query)
        // resultview.render(model.state.search.results) it will render only recipe for the page only 
        resultview.render(model.getSearchByPage())
        
        paginationview.render(model.state.search)
    } catch (err) {
        resultview.renderError()
        throw err
    }
}


const controlPagination=function(gotoPage){
    resultview.render(model.getSearchByPage(gotoPage))
    
    paginationview.render(model.state.search)
}


const controlServings=function(newServings){
    
    //update state based on servings 
    model.updateServings(newServings)
    
    //render recipe 
    // recipeView.render(model.state.recipe)
    recipeView.update(model.state.recipe)
    

}


const controlAddBookmark=function(){
    //add/remove recipe to bookmark
    if(!model.state.recipe.bookmarked) model.addToBookmarks(model.state.recipe)
    else model.deleteBookmark(model.state.recipe.id)
    
    //update view for recipe after adding bookmark
    recipeView.update(model.state.recipe)
    
    
    //render view for this bookmarks 
    bookmarkview.render(model.state.bookmarks)
}


const controlBookmarks=function(){
    bookmarkview.render(model.state.bookmarks)
}

const controlUploadRecipe=async function(newRecipeData){
    try{
        //render spinner
        addrecipeview.renderSpinner()
        //upload recipe
        await model.uploadRecipe(newRecipeData)
        //render it 
        recipeView.render(model.state.recipe)
        
        //render succes message 
        addrecipeview.renderSuccess()
        
        //render bookmarks 
        bookmarkview.render(model.state.bookmarks)
        
        //to change url after adding recipe 
        window.history.pushState(null,"",`#${model.state.recipe.id}`)
        
        //close form 
        setTimeout(function(){
            addrecipeview.toggleWindow()
        },2500)
    }
    catch (err){
        addrecipeview.renderError(err.message)
    }
}
//this part related to view so we will you sub-pub design pattern 
// ['hashchange','load'].forEach(ev=>window.addEventListener(ev,showRecipe))
// window.addEventListener('hashchange',showRecipe)
// window.addEventListener('load',showRecipe)

//this part will remove to the search view 
// element.addEventListener('submit',function(e){
// e.preventDefault()
// controlSearchReasult()
// })

const init = function () {
    // put in the first to make sure that recipe appear in the bookmarks at the begining of the website 
    bookmarkview.addHandlerBookmarks(controlBookmarks)
    recipeView.addHendlerRender(showRecipe)
    recipeView.addHendlerUpdateServings(controlServings)
    recipeView.addBookmarkHandler(controlAddBookmark)
    searchview.addHandlerSearch(controlSearchReasult)
    paginationview.addHandlerClick(controlPagination)
    addrecipeview.addHandlerUpload(controlUploadRecipe)
}
init()

