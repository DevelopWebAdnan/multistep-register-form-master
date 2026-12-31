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

document.getElementById('btn-interested-topic')
.addEventListener('click', function(event) {
    event.preventDefault();
    console.log('clicked on the interested topic button');

    const topicSD = document.getElementById('topic-sd').innerText;
    const topicUX = document.getElementById('topic-ux').innerText;
    const topicGD = document.getElementById('topic-gd').innerText;

    // const inputTopic1 = document.getElementById('input-topic-1').value;
    // const inputTopic2 = document.getElementById('input-topic-2').value;
    // const inputTopic3 = document.getElementById('input-topic-3').value;

    console.log('topicSD:', topicSD, 'topicUX:', topicUX, 'topicGD:', topicGD);
    // console.log('inputTopic1:', inputTopic1, 'inputTopic2:', inputTopic2, 'inputTopic3:', inputTopic3);
})