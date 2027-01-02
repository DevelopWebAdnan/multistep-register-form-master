// console.log('showStep.js file added');

let currentStep = 1;

const navBtnPrev = document.querySelector('#nav-btn-prev');
const navBtnNext = document.querySelector('#nav-btn-next');
const navBtnSubmit = document.querySelector('#nav-btn-submit');

// let isActiveBtn = navBtnPrev;

navBtnPrev.addEventListener('click', function () {
  // console.log('navBtnPrev clicked, current step:', currentStep);
  prevStep();
})

function showStep(step) {
  // console.log('Inside showStep(step). The current step is:', step, typeof(step));
  
  // Hide all the steps from the UI
  document.getElementById('step-1').classList.add('hidden');
  document.getElementById('step-2').classList.add('hidden');
  document.getElementById('step-3').classList.add('hidden');

  // Display current step in the UI
  document.getElementById(`step-${step}`).classList.remove('hidden');

  // Nav button style change
  if(step === 1) {
    navBtnPrev.style.color='#5425AF';
    navBtnNext.style.color='#394150';
    navBtnSubmit.style.color='#394150';
  }
  else if(step === 2) {
    navBtnNext.style.color='#5425AF';
    navBtnPrev.style.color='#394150';
    navBtnSubmit.style.color='#394150';
  }
  else {
    navBtnSubmit.style.color='#5425AF';
    navBtnPrev.style.color='#394150';
    navBtnNext.style.color='#394150';
  }
}

navBtnNext.addEventListener('click', function () {
  // console.log('navBtnNext clicked, current step:', currentStep);
  nextStep();
})

function nextStep() {
  // Handle next step function

  // if (currentStep < 3) {
  //   currentStep += 1;
    currentStep = 2;
    showStep(currentStep);

    document.getElementById('step-count').innerText = currentStep;

    // console.log('Inside nextStep(){if(){}}. currentStep:', currentStep, typeof(currentStep));
  // }
  // else {
  //   console.log('currentStep is already 3');
  // }
}

function prevStep() {
  // Handle previous step function
  // if (currentStep > 1) {
  // currentStep -= 1;
  currentStep = 1;
  // console.log('Inside prevStep(){if(){}}. currentStep is:', currentStep);
    showStep(currentStep);
    document.getElementById('step-count').innerText = currentStep;
    navBtnPrev.style.color='#5425AF'
  // }
  // else {
  //   console.log('currentStep is already 1');
  // }
}
navBtnSubmit.addEventListener('click', function () {
    // console.log('navBtnSubmit clicked, current step:', currentStep);
    currentStep = 3;
    showStep(currentStep);
    document.getElementById('step-count').innerText = currentStep;
})

// document
  // .getElementById("multiStepForm")
  navBtnSubmit
  .addEventListener("submit", function (event) {
    event.preventDefault();
    alert("🎉 Success");
  });

showStep(currentStep);
