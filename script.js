// Get the password input field (DOM element)
const passwordInput = document.getElementById("password");
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-="; 
const allChars = upperCase + lowerCase + numbers + symbols;

function createPassword() {
    // Use a different variable name to avoid shadowing
    let generatedPassword = "";
    
    // Guarantee one of each character type
    generatedPassword += upperCase[Math.floor(Math.random() * upperCase.length)];
    generatedPassword += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    generatedPassword += numbers[Math.floor(Math.random() * numbers.length)];
    generatedPassword += symbols[Math.floor(Math.random() * symbols.length)];

    // Fill the rest randomly
    while (generatedPassword.length < length) {
        generatedPassword += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Display in the input field (now it's clear: passwordInput is the DOM element)
    passwordInput.value = generatedPassword;
    
    return generatedPassword;
}