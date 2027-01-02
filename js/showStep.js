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
  // Process-1
  // let lastClicked = null;

  // // Target the parent node
  // const navList = document.getElementById('nav-list');
  // // navLists.style.borderRadius='50%';

  // console.log('navList:', navList);
  // navList[0].style.backgroundColor='#845EEE4D';
  // navLists[0].style.padding='4px';

  // // Next, target its children nodes
  // const navButtons = navList.getElementsByTagName('button');
  // for (let singleNavButton of navButtons) {
  //   singleNavButton
  //     .addEventListener('click', function () {
  //       console.log(lastClicked);
  //       if (lastClicked == null) {
  //         singleNavButton.style.backgroundColor = '#845EEE4D';
  //         // singleNavList.style.color='#5425AF';
  //         singleNavButton.style.borderRadius = '50%';
  //         singleNavButton.style.padding = '4px';
  //         // update lastClicked: it is the current list
  //         lastClicked = singleNavButton;
  //       }
  //       else {
  //         // reset the styles of the last clicked list
  //         lastClicked.style.backgroundColor = 'transparent';
  //         lastClicked.style.padding = '0';
  //         // apply the styles to the current list
  //         singleNavButton.style.backgroundColor = '#845EEE4D'
  //         singleNavButton.style.borderRadius = '50%';
  //         singleNavButton.style.padding = '4px';
  //         // update lastClicked
  //         lastClicked = singleNavButton;
  //       }
  //     })
  // }

  // Process-2
  if (step === 1) {
    navBtnSubmit.style.backgroundColor = 'transparent';
    navBtnNext.style.backgroundColor = 'transparent';
    navBtnSubmit.style.padding = '0';
    navBtnNext.style.padding = '0';
    navBtnPrev.style.color = '#5425AF';
    navBtnPrev.style.backgroundColor = '#845EEE4D';
    navBtnPrev.style.borderRadius = '50%';
    navBtnPrev.style.padding = '4px';
    navBtnNext.style.color = '#394150';
    navBtnSubmit.style.color = '#394150';
  }
  else if (step === 2) {
    navBtnPrev.style.backgroundColor = 'transparent';
    navBtnSubmit.style.backgroundColor = 'transparent';
    // navBtnPrev.style.borderRadius = '50%';
    navBtnPrev.style.padding = '0';
    navBtnSubmit.style.padding = '0';
    navBtnNext.style.color = '#5425AF';
    navBtnNext.style.backgroundColor = '#845EEE4D';
    navBtnNext.style.borderRadius = '50%';
    navBtnNext.style.padding = '4px';
    navBtnPrev.style.color = '#394150';
    navBtnSubmit.style.color = '#394150';
  }
  else {
    navBtnNext.style.backgroundColor = 'transparent';
    navBtnPrev.style.backgroundColor = 'transparent';
    navBtnNext.style.padding = '0';
    navBtnPrev.style.padding = '0';
    navBtnSubmit.style.color = '#5425AF';
    navBtnSubmit.style.backgroundColor = '#845EEE4D';
    navBtnSubmit.style.borderRadius = '50%';
    navBtnSubmit.style.padding = '4px';
    navBtnPrev.style.color = '#394150';
    navBtnNext.style.color = '#394150';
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
  navBtnPrev.style.color = '#5425AF'
  // }
  // else {
  //   console.log('currentStep is already 1');
  // }
}
navBtnSubmit.addEventListener('click', function () {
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
