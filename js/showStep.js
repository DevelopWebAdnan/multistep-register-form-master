// console.log('showStep.js file added');

let currentStep = 1;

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
  console.log('Inside showStep(step). The current step is:', step);

  // Hide all the steps from the UI
  document.getElementById('step-1').classList.add('hidden');
  document.getElementById('step-2').classList.add('hidden');
  document.getElementById('step-3').classList.add('hidden');

  // Display current step in the UI
  document.getElementById(`step-${step}`).classList.remove('hidden');
}

function nextStep() {
  // Handle next step function
  currentStep += 1;
  console.log('Inside nextStep(). currentStep after increment is:', currentStep);
  if (currentStep > 0 && currentStep < 4) {
    showStep(currentStep);
  }
  else {
    console.log('currentStep is either <= 0 or greater than 3');
  }
}

function prevStep() {
  // Handle previous step function
  //   navBtnPrev.addEventListener('click', function() {
  //     console.log('navBtnPrev clicked');
  // })
  currentStep -= 1;
  console.log('Inside prevStep(). currentStep after decrement is:', currentStep);
  if (currentStep > 0 && currentStep < 4) {
    showStep(currentStep);
  }
  else {
    console.log('currentStep is neither greater than 0 nor smaller than 4');
  }
}

// document
//   .getElementById("multiStepForm")
//   .addEventListener("submit", function (event) {
//     event.preventDefault();
//     alert("🎉 Success");
//   });

showStep(currentStep);
