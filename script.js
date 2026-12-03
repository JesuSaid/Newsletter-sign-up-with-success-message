const form = document.querySelector('.subscription__form')
const input = document.getElementById('address')
const error = document.getElementById('email-error')
form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (input.validity.valueMissing === true) {
        error.removeAttribute('hidden')
        input.setAttribute("aria-invalid", "true")
        error.textContent = 'Email address is required'
    } else if (input.validity.typeMismatch) {
        error.removeAttribute('hidden')
        input.setAttribute("aria-invalid", "true")
        error.textContent = 'Valid email required'
    } else {
        error.setAttribute('hidden', '')
        input.setAttribute("aria-invalid", "false")
    }
})