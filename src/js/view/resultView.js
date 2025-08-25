//same arc. as in recipeView so we will make a parent class and inherit all the needed from it 
import view from './view.js'
import icons from 'url:../../img/icons.svg'

class ResultView extends view {

    _parentElement = document.querySelector('.results')
    _errorMessage=`we couldn't find the recipe you enter, please try again`
    _successMessage=""
    _generateMarkup() {
        return this._data.map(this._generateMarkupPreview).join('')}

    _generateMarkupPreview(results) {
        return `<li class="preview">
            <a class="preview__link " href="#${results.id}">
              <figure class="preview__fig">
                <img src="${results.image}" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">${results.title}</h4>
                <p class="preview__publisher">${results.publisher}</p>
                <div class="preview__user-generated ${results.key ? '':'hidden'}">
                    <svg>
                      <use href="${icons}#icon-user"></use>
                    </svg>
                </div>
              </div>
            </a>
        </li>
    `}
    }


export default new ResultView()