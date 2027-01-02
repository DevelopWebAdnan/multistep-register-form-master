// let isActiveBtn = navBtnPrev;
let lastClicked = null;

const navLists = document.getElementsByClassName('nav-list');
// console.log('navLists:', navLists);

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
            singleNavList.style.backgroundColor='transparent';
            singleNavList.style.padding='0';
        }
    })
}