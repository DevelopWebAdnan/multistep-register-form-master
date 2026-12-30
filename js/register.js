// console.log('register.js loaded');

document.getElementById('btn-register')
.addEventListener('click', function(event) {
    event.preventDefault();
    console.log('Clicked on the register button');

    const inputName = document.getElementById('input-name').value;
    // const name = inputName.value;
    const inputEmail = document.getElementById('input-email').value;

    console.log(inputName, inputEmail);
})

