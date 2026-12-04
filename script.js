const form = document.querySelector('.subscription__form')
const input = document.getElementById('address')
const error = document.getElementById('email-error')
let sendEmail = false
const subscription = document.querySelector('.subscription')
const gratitude = document.querySelector('.gratitude')
const gratitudeEmail = gratitude.querySelector('.gratitude__email')
const gratitudeTitle = gratitude.querySelector('.gratitude__title')

form.addEventListener('submit', (event) => {
    event.preventDefault()
    sendEmail = true
    const statusEmail = validateEmail()
    if (statusEmail) {
        gratitudeEmail.textContent = input.value
        gratitude.removeAttribute('hidden')
        subscription.setAttribute('hidden', '')
        gratitudeTitle.focus()
    }
})

form.addEventListener('input', (event) => {
    if (sendEmail) {
        validateEmail()
    }
} )

function validateEmail () {
    if (input.validity.valueMissing === true) {
        emailEmpty()
        return false
    } else if (input.validity.typeMismatch) {
        emailInvalid()
        return false
    } else {
        emailCorrect()
        return true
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
