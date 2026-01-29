"use strict";

const account1 = {
    name: 'Samyak Khobragade',
    id: 'sam',
    pin: 6969,
    images: [
        {src: "sam.images/IMG-20250921-WA0001.jpg", alt: ' 1'},
        {src: "sam.images/IMG-20250921-WA0009.jpg", alt: ' 2'},
        {src: "sam.images/IMG-20250921-WA0003.jpg", alt: ' 3'},
        {src: "sam.images/IMG-20250921-WA0004.jpg", alt: ' 4'},
        {src: "sam.images/IMG-20250921-WA0013.jpg", alt: ' 5'},
        {src: "sam.images/IMG-20250921-WA0006.jpg", alt: ' 6'},
        {src: "sam.images/IMG-20250921-WA0007.jpg", alt: ' 7'},
        {src: "sam.images/IMG-20250921-WA0008.jpg", alt: ' 8'},
        {src: "sam.images/IMG-20250921-WA0010.jpg", alt: ' 9'},
        {src: "sam.images/IMG-20250921-WA0011.jpg", alt: ' 10'},
        {src: "sam.images/IMG-20250921-WA0012.jpg", alt: ' 11'},
        {src: "sam.images/IMG-20250921-WA0005.jpg", alt: ' 12'},
        {src: "sam.images/IMG-20250921-WA0002.jpg", alt: ' 13'}
    ],
    avatar: "sam.jpg"
};

const account2 = {
    name: "Saloni Khobragade",
    id: 'sai',
    pin: 9423,
    images: [
      {src: "sai.images/1.jpg.jpg", alt: ' 1'},
      {src: "sai.images/2.jpg.jpg", alt: ' 2'},
      {src: "sai.images/3.jpg.jpg", alt: ' 3'},
      {src: "sai.images/4.jpg.jpg", alt: ' 4'}, 
      {src: "sai.images/5.jpg.jpg", alt: ' 5'},
      {src: "sai.images/6.jpg.jpg", alt: ' 6'},
      {src: "sai.images/7.jpg.jpg", alt: ' 7'},
      {src: "sai.images/8.jpg.jpg", alt: ' 8'},
      {src: "sai.images/9.jpg.jpg", alt: ' 9'},
      {src: "sai.images/10.jpg.jpg", alt: ' 10'},
      {src: "sai.images/11.jpg.jpg", alt: ' 11'},
      {src: "sai.images/12.jpg.jpg", alt: ' 12'},
      {src: "sai.images/13.jpg.jpg", alt: ' 13'},
    ],
    avatar: "sai.jpg"
};

const account3 = {
    name: "Shreyash Motghare",
    id: 'shrey',
    pin: 2222,
    images: [ 
        {src: "shrey.images/IMG-20250917-WA0001.jpg", alt: '1'},
        {src: "shrey.images/IMG-20250917-WA0006.jpg", alt: '2'},
        {src: "shrey.images/IMG-20250917-WA0003.jpg", alt: '3'},
        {src: "shrey.images/IMG-20250917-WA0004.jpg", alt: '4'},
        {src: "shrey.images/IMG-20250917-WA0005.jpg", alt: '5'},
        {src: "shrey.images/IMG-20250917-WA0002.jpg", alt: '6'},
        {src: "shrey.images/IMG-20250917-WA0007.jpg", alt: '7'},
        {src: "shrey.images/IMG-20250917-WA0008.jpg", alt: '8'},
        {src: "shrey.images/IMG-20250917-WA0009.jpg", alt: '9'},
        {src: "shrey.images/IMG-20250917-WA0010.jpg", alt: '10'},
        {src: "shrey.images/IMG-20250917-WA0011.jpg", alt: '11'},
        {src: "shrey.images/IMG-20250917-WA0012.jpg", alt: '12'},
        {src: "shrey.images/IMG-20250917-WA0013.jpg", alt: '13'},

        
    ],
    avatar: "shrey.jpg"
}

//  ELEMENTS AND VARIABLES
let userText = document.querySelector('.userText');
let userPin = document.querySelector('.userPin');

const form = document.querySelector('#loginForm');
const loginPage = document.querySelector('#loginContainer');
const mainPage = document.querySelector('#mainPage');
const mainContent = document.querySelector('.content')
const profile = document.getElementById('userAvatar');
const welcomeMsg = document.querySelector('.msg');
const gallery = document.querySelector('.gallery');
const lightbox = document.querySelector('.lightbox');
const lightboxContent = document.querySelector('.lightbox-content')
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.xbox');
const wbtn = document.querySelector('.w-btn');
const saved = document.querySelector('.saved');
const wPosts = document.querySelector('.wPosts'); 
let whosThere;
let likedImages;

const allAccounts = [account1,account2,account3];

///// sabse pehle: Retreiving storage data

function accountInfo(user) {
    return `likedImages_${user.id}` // user.id
};


// lOGIC FOR EVENTS AFTER FORM SUBMISSION
form.addEventListener('submit', (e)=> {

   e.preventDefault();
   const who = allAccounts.findIndex(acc=> acc.id === userText.value);
   whosThere = allAccounts[who];
   if (whosThere?.pin === +userPin.value){
   loginPage.style.display = 'none';
   mainPage.classList.remove('hidden');
   mainPage.style.display = "grid"

 likedImages = JSON.parse(localStorage.getItem(accountInfo(whosThere))) || [];

    renderImg(whosThere);   
  //  applyMasonryLayout();
   showLoggedInUser (whosThere);
 } else {
    userText.value = userPin.value = '';
    alert('Oops! no such account found')
 };

 if (!whosThere) return;
});


// Logic for change account user

const showLoggedInUser = function (user) {
    profile.innerHTML =  `<img src="${user.avatar}" alt="sam" class="avatar">` //`${user.id}` `
    welcomeMsg.innerText = `Yo! ${user.id}` //`${user.id}` ;
   }

//// Logic for rendering images in masonry layout
function renderImg(user) {
  gallery.innerHTML = "";
 user.images.forEach((img, i)=> 
    {gallery.insertAdjacentHTML ("beforeend", `<div class="item"><img class="pins" src="${img.src}" data-id= ${i+1} ></div> `); 

// Get the last inserted item
    const item = gallery.lastElementChild;
    const imageEl = item.querySelector('img');

    // Fix masonry layout after image loads
    resizeMasonryItem(item);
    imageEl.addEventListener('load', () => resizeMasonryItem(item));

}
);
}
 
function resizeMasonryItem(item) {
  const rowHeight = parseInt(window.getComputedStyle(gallery).getPropertyValue('grid-auto-rows'));
  const rowGap = parseInt(window.getComputedStyle(gallery).getPropertyValue('gap'));
  const img = item.querySelector('img');

  if (!img) return;

  const rowSpan = Math.ceil((img.offsetHeight + rowGap) / (rowHeight + rowGap));
  item.style.gridRowEnd = "span " + rowSpan;
}

function resizeAllMasonryItems() {
  const allItems = document.querySelectorAll('.gallery .item');
  allItems.forEach(item => resizeMasonryItem(item));
}

// Recalculate on resize
window.addEventListener('resize', resizeAllMasonryItems);

/// If you dont add eventlistener it gives error coz image is yet to get loaded

 gallery.addEventListener('click', (e)=> {
    if (e.target.tagName === "IMG"){
      lightbox.style.display = 'flex'

      lightboxImg.src = e.target.src;
      lightboxImg.dataset.id = e.target.dataset.id;
      wbtn.dataset.id = e.target.dataset.id;

      gallery.classList.add('blurred');

      // set button state based on storage
      if (likedImages.includes(wbtn.dataset.id)){
        wbtn.classList.add("active");
      } else {
        wbtn.classList.remove("active")
      }

      lightbox.addEventListener('click' , (e)=> {
      if (e.target === lightbox) {
        closeLightbox(); }
      })

     closeBtn.addEventListener('click' , (e)=> {
       closeLightbox();
      })
    } else return;
})

const closeLightbox = function( ) {
lightbox.style.display = 'none';
        gallery.classList.remove('blurred');
};

/// Like and Unlike button

wbtn.addEventListener('click', function() {
 
    const imageId = this.dataset.id;

    if (this.classList.contains('active')){
        // to unlike
        this.classList.remove('active');
        // filtering out- earlier ['2', '5'] now ['5'] only
        likedImages = likedImages.filter(id=> id !== imageId);

        const imgToRemove = wContent.querySelector(`img[data-id= '${imageId}']`);
        if (imgToRemove) imgToRemove.remove();
        // Look inside the container for the image that has the same data-id as the one we want to remove. If we find it, delete it from the page immediately.

    } else {
        // to like
        this.classList.add('active');
        likedImages.push(imageId);
    }
 
 localStorage.setItem(accountInfo(whosThere), JSON.stringify(likedImages))
}) // here we used normal function coz otherwise it won't take the value of this to be the desired element

const wContent = document.querySelector('.w-content')

wContent.addEventListener('click', (e) => {
  // check if the clicked element is an image
  if (e.target.tagName === 'IMG') {
    lightbox.style.display = 'flex'

      lightboxImg.src = e.target.src;
      lightboxImg.dataset.id = e.target.dataset.id;
      wbtn.dataset.id = e.target.dataset.id;

      gallery.classList.add('blurred');

      // set button state based on storage
      if (likedImages.includes(wbtn.dataset.id)){
        wbtn.classList.add("active");
      } else {
        wbtn.classList.remove("active")
      }

      lightbox.addEventListener('click' , (e)=> {
      if (e.target === lightbox) {
        closeLightbox(); }
      })

     closeBtn.addEventListener('click' , (e)=> {
       closeLightbox();
      })

  }
});
//// Saved images:
saved.addEventListener('click', ()=> {

  wContent.innerHTML = ""; // clear old content
  saved.classList.toggle("open");
   
  if (saved.classList.contains('open')){
    wPosts.style.display = "flex";
  } else wPosts.style.display = "none";

  if (likedImages.length === 0) {
    wContent.insertAdjacentText('beforeend', "💢 nothing yet")
  }

  const allImages = document.querySelectorAll('.pins');

  allImages.forEach(img=> {
  if (likedImages.includes(img.dataset.id)) {
    wContent.insertAdjacentHTML('beforeend', img.outerHTML);
  } 

  // using event delegation
 

})
  mainContent.addEventListener('click' , (e)=> {
      if (e.currentTarget.classList.contains("content") ) {
        wPosts.style.display = "none";
         }
      })
})

 
/// we can use whosThere variable to get which elements saved elements we are trying to locate.