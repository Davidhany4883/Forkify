//parent view 
import icons from 'url:../../img/icons.svg'
export default class View {
    _data;

    //data = model.state.recipe stored in _data 
    //we make this to pass the data from the modal to the view to be displayed 
    render(data) {
        if (!data || (Array.isArray(data) && data.length === 0))
            return this.renderError()

        this._data = data
        const markup = this._generateMarkup();
        this._clear();
        this._parentElement.insertAdjacentHTML('afterbegin', markup)
    }

    //see notes file 
    update(data) {

        if (!data || (Array.isArray(data) && data.length === 0))
            return this.renderError()

        this._data = data
        const newMarkup = this._generateMarkup();
        const newDOM = document.createRange().createContextualFragment(newMarkup);
        const newElement = Array.from(newDOM.querySelectorAll('*'))
        const oldElement = Array.from(this._parentElement.querySelectorAll('*'))
        newElement.forEach((newEl, i) => {
            const oldEl = oldElement[i]
            //to change content itself 
            if (!newEl.isEqualNode(oldEl) && newEl.firstChild?.nodeValue.trim() !== '') {
                //text content remove the old content with the new one BUT " delete the styling"
                oldEl.textContent = newEl.textContent;
            }
            //to change attributes as it remains 3 and 5 for the two buttons 
            if (!newEl.isEqualNode(oldEl)) {

                // console.log('--- Element index:', i, '---');

                // console.log('NEW ELEMENT ATTRIBUTES:');
                // Array.from(newEl.attributes).forEach(attr => {
                //     console.log(`  ${attr.name}: ${attr.value}`);
                // });

                // console.log('OLD ELEMENT ATTRIBUTES:');
                // Array.from(oldEl.attributes).forEach(attr => {
                //     console.log(`  ${attr.name}: ${attr.value}`);
                // });

                Array.from(newEl.attributes).forEach(attr => {
                    oldEl.setAttribute(attr.name, attr.value)
                })
            }

        })
    }

    renderSpinner() {
        const markup = `
           <div class="spinner">
              <svg>
                <use href="${icons}#icon-loader"></use>
              </svg>
            </div> ;
        `
        this._parentElement.innerHTML = " "
        this._parentElement.insertAdjacentHTML('afterbegin', markup)
    }

    renderError(message = this._errorMessage) {
        const markup = `
      <div class="error">
            <div>
              <svg>
                <use href="${icons}#icon-alert-triangle"></use>
              </svg>
            </div>
            <p>${message}</p>
          </div>
      `
        this._parentElement.innerHTML = " "
        this._parentElement.insertAdjacentHTML('afterbegin', markup)
    }


    renderSuccess(message = this._successMessage) {
        const markup = `
        <div class="message">
              <div>
                <svg>
                  <use href="${icons}#icon-smile"></use>
                </svg>
              </div>
              <p>${message}</p>
            </div>
        `
        this._parentElement.innerHTML = " "
        this._parentElement.insertAdjacentHTML('afterbegin', markup)
    }

    _clear() {
        this._parentElement.innerHTML = ""
    }

}