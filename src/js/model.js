//getting data from the api and after that make an object that contains the data from this api 
//to be used in the controller with the function that render recipe with this data 
// بالبلدى كدة الداتا دى هديها للفانكشن الى جيه من الفيو عشان يتعملها عرض 

import * as config from './config.js'
import * as helpers from './helpers.js'

export const state = {
    recipe: {},
    search: {
        query: '',
        results: [],
        page: 1,
        resultsPerPage: config.NumbersOfRecipePerPage
    },
    bookmarks: []
}

export const loadRecipe = async function (id) {
    try {

        //funtion in helpers.js
        // const res = await fetch(`${config.API_URL}/${id}`)
        // const data = await res.json()
        // if (!res.ok) throw new Error(`${data.message} , ${res.status}`)
        const data = await helpers.getJSON(`${config.API_URL}/${id}?key=${config.key}`)
        
        let recipe = data.data.recipe
        state.recipe = {
            title: recipe.title,
            id: recipe.id,
            publisher: recipe.publisher,
            sourceUrl: recipe.source_url,
            image: recipe.image_url,
            servings: recipe.servings,
            cookingTime: recipe.cooking_time,
            ingredients: recipe.ingredients,
            ...(recipe.key && { key: recipe.key }), 
        }
        //here we need to link recipe to the bookmarks 
        //to make sure that when the recipe view in the first step is bookmarked or not
        if (state.bookmarks.some(bookmark => bookmark.id === id)) state.recipe.bookmarked = true
        else state.recipe.bookmarked = false
    }
    catch (err) {
        throw err
    }

}


//Getting data for searching 
export const loadSearchResult = async function (query) {
    try {
        state.search.query = query
        const data = await helpers.getJSON(`${config.API_URL}?search=${query}&key=${config.key}`)
        state.search.results = data.data.recipes.map(rec => {
            return {
                title: rec.title,
                id: rec.id,
                publisher: rec.publisher,
                image: rec.image_url,
                ...(rec.key && { key: rec.key }), 
            }
        })
       
        state.search.page = 1
    } catch (err) {

        throw err
    }

}

//to slice the results and get them according to number of page 
export const getSearchByPage = function (page = state.search.page) {
    state.search.page = page
    const start = (page - 1) * state.search.resultsPerPage // page=1 ===> start=0 , page=2 ===> start=10
    const end = page * state.search.resultsPerPage  //page=1 ===> end=10 , page=2 ===> end=20
    return state.search.results.slice(start, end)
}


//update servings 
export const updateServings = function (newServings) {
    state.recipe.ingredients.forEach(ing => { ing.quantity = ing.quantity * newServings / state.recipe.servings })
    state.recipe.servings = newServings
}




//the following need to add/remove bookmark and store/delete from localstorage 

const persistLocalStorage = function () {
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks))
}

export const addToBookmarks = function (recipe) {
    state.bookmarks.push(recipe)

    if (recipe.id === state.recipe.id) state.recipe.bookmarked = true
    persistLocalStorage()
}

export const deleteBookmark = function (id) {
    const index = state.bookmarks.findIndex(el => el.id === id)
    state.bookmarks.splice(index, 1)

    if (id === state.recipe.id) state.recipe.bookmarked = false
    persistLocalStorage()
}

const init = function () {
    const storage = localStorage.getItem('bookmarks')
    if (storage) state.bookmarks = JSON.parse(storage)
}
init()


//adding recipe to API
export const uploadRecipe = async function (newRecipeData) {
    try {
        //the problem here that the data getting from the view is not in the same way stored in the API 
        //so we will converted it 
        const ingredients = Object.entries(newRecipeData)
            .filter(ing => ing[0].startsWith('ingredient') && ing[1] !== "")
            .map(ing => {
                const ingArr = ing[1].split(',').map(el=>el.trim())
                
                if (ingArr.length !== 3) {
                    throw new Error("wrong ingredient format, please enter it in the right way 'quantity,unit,description'")
                }
                const [quantity, unit, description] = ingArr
                
                return { quantity: quantity ? +quantity : null, unit, description }
            })
            const createdRecipe={
                title:newRecipeData.title,
                source_url:newRecipeData.sourceUrl,
                image_url:newRecipeData.image,
                publisher:newRecipeData.publisher,
                cooking_time:+newRecipeData.cookingTime,
                servings:+newRecipeData.servings,
                ingredients,
                
            }
        const data= await helpers.SendJson(`${config.API_URL}?key=${config.key}`,createdRecipe)
        let recipe = data.data.recipe
        state.recipe = {
            title: recipe.title,
            id: recipe.id,
            publisher: recipe.publisher,
            sourceUrl: recipe.source_url,
            image: recipe.image_url,
            servings: recipe.servings,
            cookingTime: recipe.cooking_time,
            ingredients: recipe.ingredients,
            ...(recipe.key && { key: recipe.key }),
        }
        addToBookmarks(state.recipe)
    }
    catch (err) {
        throw err
    }
}