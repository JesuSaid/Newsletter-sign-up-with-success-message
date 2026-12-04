const form = document.querySelector('.subscription__form')
const input = document.getElementById('address')
const error = document.getElementById('email-error')
let sendEmail = false
form.addEventListener('submit', (event) => {
    event.preventDefault()
    sendEmail = true
    validateEmail()
})

form.addEventListener('input', (event) => {
    if (sendEmail) {
        validateEmail()
    }
} )

function validateEmail () {
    if (input.validity.valueMissing === true) {
        emailEmpty()
    } else if (input.validity.typeMismatch) {
        emailInvalid()
    } else {
        emailCorrect()
    }
}

function emailEmpty() {
    error.removeAttribute('hidden')
    input.setAttribute("aria-invalid", "true")
    error.textContent = 'Email address is required'
}

function emailInvalid () {
    error.removeAttribute('hidden')
    input.setAttribute("aria-invalid", "true")
    error.textContent = 'Valid email required'
}

function emailCorrect () {
    error.setAttribute('hidden', '')
    input.setAttribute("aria-invalid", "false")    
}

