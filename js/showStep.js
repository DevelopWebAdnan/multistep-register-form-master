// console.log('showStep.js file added');

let currentStep = 1;

// let stepCount = document.getElementById('step-count').innerText;
// stepCounter === currentStep;
// console.log('stepCount:', stepCount, typeof(stepCount));
// let stepCountNumber = Number(stepCount);

const navBtnPrev = document.querySelector('#nav-btn-prev');
const navBtnNext = document.querySelector('#nav-btn-next');
const navBtnSubmit = document.querySelector('#nav-btn-submit');

navBtnPrev.addEventListener('click', function () {
  console.log('navBtnPrev clicked, current step:', currentStep);
  prevStep();
})
navBtnNext.addEventListener('click', function () {
  console.log('navBtnNext clicked, current step:', currentStep);
  nextStep();
})

function showStep(step) {
  console.log('Inside showStep(step). The current step is:', step, typeof(step));
  // currentStep === step;

//   let stepCounter = document.getElementById('step-counter').innerText;
// console.log('stepCounter:', stepCounter, typeof(stepCounter));
// stepCounterNumber = Number(stepCounter);
//   stepCounter.innerText == step;

  // Hide all the steps from the UI
  document.getElementById('step-1').classList.add('hidden');
  document.getElementById('step-2').classList.add('hidden');
  document.getElementById('step-3').classList.add('hidden');

  // Display current step in the UI
  document.getElementById(`step-${step}`).classList.remove('hidden');

}

function nextStep() {
  // Handle next step function

  if (currentStep < 3) {
    currentStep += 1;
    showStep(currentStep);

    document.getElementById('step-count').innerText = currentStep;

    console.log('Inside nextStep(){if(){}}. After increment, currentStep:', currentStep, typeof(currentStep));
  }
  else {
    console.log('currentStep is already 3');
  }
}

function prevStep() {
  // Handle previous step function
  if (currentStep > 1) {
  currentStep -= 1;
  console.log('Inside prevStep(){if(){}}. currentStep after decrement is:', currentStep);
    showStep(currentStep);
    document.getElementById('step-count').innerText = currentStep;
  }
  else {
    console.log('currentStep is already 1');
  }
}

// document
//   .getElementById("multiStepForm")
//   .addEventListener("submit", function (event) {
//     event.preventDefault();
//     alert("🎉 Success");
//   });

showStep(currentStep);
