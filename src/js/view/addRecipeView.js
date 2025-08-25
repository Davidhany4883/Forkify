//same arc. as in recipeView so we will make a parent class and inherit all the needed from it 
import view from './view.js'
import icons from 'url:../../img/icons.svg'

class AddRecipeView extends view {
    _parentElement = document.querySelector('.upload')
    _successMessage="the recipe is succesfully uploaded"
    _window = document.querySelector('.add-recipe-window')
    _overlay = document.querySelector('.overlay')
    _btnOpen = document.querySelector('.nav__btn--add-recipe')
    _btnClose = document.querySelector('.btn--close-modal')


    //constructor play the same role for init it run once we call the object for the class 
    // the main difference is that init needed to be called but the constructor not 
    constructor() {
        super()
        this._addHandlerShowWindow()
        this._addHandlerCloseWindow()
    }

    // init(){
    //     this._addHandlerShowWindow()
    // }
    toggleWindow() {
        this._window.classList.toggle('hidden');
        this._overlay.classList.toggle('hidden');
    }

    _addHandlerShowWindow() {
        this._btnOpen.addEventListener('click', () => {
            this.toggleWindow()
        })
    }

    _addHandlerCloseWindow() {
        this._btnClose.addEventListener('click', () => {
            this.toggleWindow()
        })
        this._overlay.addEventListener('click', () => {
            this.toggleWindow()
        })
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this._window.classList.contains('hidden')) {
                this.toggleWindow()
            }
        });
    }

    //function to get the data from the form 
    addHandlerUpload(handler) {
        this._parentElement.addEventListener('submit', function (e) {
            e.preventDefault()
            const dataArr = [...new FormData(this)]
            const dataObj = Object.fromEntries(dataArr)
            handler(dataObj)
        })
    }

    _generateMarkup() {

    }
}

export default new AddRecipeView()