const form = document.getElementById('signup_form')
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const age = document.getElementById('age');
const inputs = form.querySelectorAll('input');

const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;



function showError(input, message) {
    // Create error message element
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains('error')) {
        error = document.createElement('p');
        error.classList.add('error', 'text-red-500', 'text-sm');
        input.insertAdjacentElement('afterend', error);
    }
    error.textContent = message;

    // Add red border and ring to input
    input.classList.add('border-red-500', 'focus:ring-red-500');
}

function clearError(input) {
    const error = input.nextElementSibling;
    if (error) error.remove();

    input.classList.remove('border-red-500', 'focus:ring-red-500');
}




//function to check the input status

function validateInput() {
    let isValid = true;

    // Full Name validation
    if (!fullName.value.trim()) {
        showError(fullName, 'Full Name is required.');
        isValid = false;
    } else {
        clearError(fullName);
    }

    // Email validation
    if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email.');
        isValid = false;
    } else {
        clearError(email);
    }

    // Password validation (at least 6 characters)
    if (password.value.trim().length < 6) {
        showError(password, 'Password must be at least 6 characters.');
        isValid = false;
    } else {
        clearError(password);
    }

    // Confirm Password validation (should match password)
    if (confirmPassword.value.trim() !== password.value.trim()) {
        showError(confirmPassword, 'Passwords do not match.');
        isValid = false;
    } else {
        clearError(confirmPassword);
    }

    // Age validation (must be a number)
    if (isNaN(age.value.trim()) || age.value.trim() === '') {
        showError(age, 'Please enter a valid age.');
        isValid = false;
    } else {
        clearError(age);
    }

    return isValid;
}


form.addEventListener('submit', function(event){
    event.preventDefault();// submission default behaviour

    
    if(validateInput()){
        fullName.value = '';
        email.value = '';
        password.value = '';
        confirmPassword.value = '';
        age.value = '';
        alert("form submitted sucessfully");
    }else{
        alert("fix the errors");
    }


});
