// console.log('register.js loaded');
// let currentStep = 1;

// const navBtnPrev = document.querySelector('#nav-btn-prev');
// const navBtnNext = document.querySelector('#nav-btn-next');
// const navBtnSubmit = document.querySelector('#nav-btn-submit');

// let isActiveBtn = navBtnPrev;

// navBtnPrev.addEventListener('click', function () {
//   console.log('navBtnPrev clicked, current step:', currentStep);
//   prevStep();
// })

document.getElementById('btn-register')
.addEventListener('click', function(event) {
    event.preventDefault();
    console.log('Clicked on the register button');

    const inputName = document.getElementById('input-name').value;
    // const name = inputName.value;
    const inputEmail = document.getElementById('input-email').value;

    console.log(inputName, inputEmail);
})

// function showStep(step) {
//   console.log('Inside showStep(step). The current step is:', step, typeof(step));
  
//   // Hide all the steps from the UI
//   document.getElementById('step-1').classList.add('hidden');
//   document.getElementById('step-2').classList.add('hidden');
//   document.getElementById('step-3').classList.add('hidden');

//   // Display current step in the UI
//   document.getElementById(`step-${step}`).classList.remove('hidden');
// }

// navBtnNext.addEventListener('click', function () {
//   console.log('navBtnNext clicked, current step:', currentStep);
//   nextStep();
// })

// function nextStep() {
//   // Handle next step function

// //   if (currentStep < 3) {
//     // currentStep += 1;
//     currentStep = 2;
//     showStep(currentStep);

//     document.getElementById('step-count').innerText = currentStep;

//     console.log('Inside nextStep(){if(){}}. currentStep:', currentStep, typeof(currentStep));
// //   }
// //   else {
// //     console.log('currentStep is already 3');
// //   }
// }

// function prevStep() {
//   // Handle previous step function
// //   if (currentStep > 1) {
// //   currentStep -= 1;
//   currentStep = 1;
//   console.log('Inside prevStep(){if(){}}. currentStep is:', currentStep);
//     showStep(currentStep);
//     document.getElementById('step-count').innerText = currentStep;
// //   }
// //   else {
// //     console.log('currentStep is already 1');
// //   }
// }

// navBtnSubmit.addEventListener('click', function () {
//     console.log('navBtnSubmit clicked, current step:', currentStep);
//     currentStep = 3;
//     showStep(currentStep);    
// })

// // document
//   // .getElementById("multiStepForm")
//   navBtnSubmit
//   .addEventListener("submit", function (event) {
//     event.preventDefault();
//     alert("🎉 Success");
//   });

// showStep(currentStep);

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