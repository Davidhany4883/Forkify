import view from './view.js'
import icons from 'url:../../img/icons.svg'

class PaginationView extends view {

    _parentElement = document.querySelector('.pagination')

    addHandlerClick(handler){
        this._parentElement.addEventListener('click',(e)=>{
            const btn=e.target.closest('.btn--inline')
            if(!btn) return
            const gotoPage=+btn.dataset.goto
            handler(gotoPage)
        })
    }
    
    _generateMarkup() {

        //need to know number of pages through "number of products"/"products per page"
        const numberOfPages = Math.ceil(this._data.results.length / this._data.resultsPerPage)


        //1-at the first page and have another pages
        if (this._data.page === 1 && numberOfPages > 1) {
            return `
            <button data-goto="${this._data.page + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${this._data.page + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
            </button>`
        }

        //2-at the last page
        if (this._data.page === numberOfPages && numberOfPages > 1) {
            return `<button data-goto="${this._data.page - 1}" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${this._data.page - 1}</span>
            </button>`
        }

        //3-other page 
        if (this._data.page < numberOfPages) {
            return `
            <button data-goto="${this._data.page + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${this._data.page + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
            </button>
            <button data-goto="${this._data.page -1}" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${this._data.page - 1}</span>
            </button>`
        }

        //4-at the first page and have no another pages
        return ` `
    }
}

export default new PaginationView()