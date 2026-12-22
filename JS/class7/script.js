myForm = document.getElementById('myForm');

myForm.addEventListener('submit', function(event){
    event.preventDefault();
    userName = document.getElementById('fName').value
    age = document.getElementById('lName').value
    email = document.getElementById('email').value
    result = document.getElementById('result') 
    result.innerHTML = `Name: ${userName}, Age: ${age}, Email: ${email}`;  
})