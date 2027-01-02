// let isActiveBtn = navBtnPrev;
let lastClicked = null;

const navLists = document.getElementsByClassName('nav-list');
    // navLists.style.borderRadius='50%';

// console.log('navLists:', navLists);
    // navLists[0].style.backgroundColor='#845EEE4D';
    // navLists[0].style.padding='4px';

for(let singleNavList of navLists) {
    singleNavList
    .addEventListener('click', function () {
        if(lastClicked == null) {
            singleNavList.style.backgroundColor='#845EEE4D';
            // singleNavList.style.color='#5425AF';
            singleNavList.style.borderRadius='50%';
            singleNavList.style.padding='4px';
            lastClicked = singleNavList;
        }
        else {
            lastClicked.style.backgroundColor='transparent';
            lastClicked.style.padding='0';

            singleNavList.style.backgroundColor='#845EEE4D'
            singleNavList.style.borderRadius='50%';
            singleNavList.style.padding='4px';
            lastClicked = singleNavList;
        }
    })
}