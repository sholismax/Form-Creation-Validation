const form = document.getElementById('registration-form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const feedbackDiv = document.getElementsByName('form-feedback')
const isValid = document.getElementById('error')



form.addEventListener('submit', (e) => {
    let messages = []
    if (username.value === '' || username.value == null) {
        message.push('username is required')
    }

    if (password.value.length <= 6){
        messages.push('Password must be longer than 6 characters')
    }

    if (username.value.length < 3){
        messages.push('username is too short')
    }

    if (messages.length > 0) {
        e.preventDefault()
       isValid.innerText = messages.join(', ')
    }
    
})

