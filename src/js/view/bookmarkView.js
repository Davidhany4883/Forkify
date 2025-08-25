//same arc. as in recipeView so we will make a parent class and inherit all the needed from it 
import view from './view.js'
import icons from 'url:../../img/icons.svg'

class BookmarkView extends view {

    _parentElement = document.querySelector('.bookmarks__list')
    _errorMessage=`we couldn't find the recipe you enter, please try again`
    _successMessage=""
    
    addHandlerBookmarks(handler){
        window.addEventListener('load',handler)
    }
    _generateMarkup() {
        return this._data.map(this._generateMarkupPreview).join('')}

    _generateMarkupPreview(bookmark) {
        return `<li class="preview">
            <a class="preview__link " href="#${bookmark.id}">
              <figure class="preview__fig">
                <img src="${bookmark.image}" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">${bookmark.title}</h4>
                <p class="preview__publisher">${bookmark.publisher}</p>
                 <div class="preview__user-generated ${bookmark.key ? '':'hidden'}">
                    <svg>
                      <use href="${icons}#icon-user"></use>
                    </svg>
                </div>
              </div>
            </a>
        </li>
    `}
    }


export default new BookmarkView()