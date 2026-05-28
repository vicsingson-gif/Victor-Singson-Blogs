/* FEATURED CAROUSEL */

const slides = document.querySelector('.slides');

const slide = document.querySelectorAll('.slide');

const prevBtn = document.querySelector('.prev');

const nextBtn = document.querySelector('.next');

let index = 0;

function showSlide(){

  slides.style.transform =
  `translateX(-${index * 100}%)`;

}

/* NEXT */

nextBtn.addEventListener('click', () => {

  index++;

  if(index >= slide.length){
    index = 0;
  }

  showSlide();

});

/* PREVIOUS */

prevBtn.addEventListener('click', () => {

  index--;

  if(index < 0){
    index = slide.length - 1;
  }

  showSlide();

});

/* =========================
   BLOG CAROUSEL
========================= */

const blogSlides = document.querySelector('.blog-slides');

const blogSlide = document.querySelectorAll('.blog-slide');

const blogPrevBtn = document.querySelector('.blog-prev');

const blogNextBtn = document.querySelector('.blog-next');

let blogIndex = 0;

/* SHOW BLOG SLIDE */

function showBlogSlide(){

  blogSlides.style.transform =
  `translateX(-${blogIndex * 100}%)`;

}

/* NEXT BUTTON */

blogNextBtn.addEventListener('click', () => {

  blogIndex++;

  if(blogIndex >= blogSlide.length){
    blogIndex = 0;
  }

  showBlogSlide();

});

/* PREVIOUS BUTTON */

blogPrevBtn.addEventListener('click', () => {

  blogIndex--;

  if(blogIndex < 0){
    blogIndex = blogSlide.length - 1;
  }

  showBlogSlide();

});

/* AUTO SLIDE */

setInterval(() => {

  blogIndex++;

  if(blogIndex >= blogSlide.length){
    blogIndex = 0;
  }

  showBlogSlide();

}, 4000);

/* AUTO SLIDE */

setInterval(() => {

  index++;

  if(index >= slide.length){
    index = 0;
  }

  showSlide();

}, 5000);


/* TEXT BLOG CAROUSEL */

const textSlides = document.querySelector('.text-slides');

const textSlide = document.querySelectorAll('.text-slide');

const textPrev = document.querySelector('.text-prev');

const textNext = document.querySelector('.text-next');

let textIndex = 0;

function showTextSlide(){

  textSlides.style.transform =
  `translateX(-${textIndex * 100}%)`;

}

/* NEXT */

textNext.addEventListener('click', () => {

  textIndex++;

  if(textIndex >= textSlide.length){
    textIndex = 0;
  }

  showTextSlide();

});

/* PREVIOUS */

textPrev.addEventListener('click', () => {

  textIndex--;

  if(textIndex < 0){
    textIndex = textSlide.length - 1;
  }

  showTextSlide();

});

/* AUTO */

setInterval(() => {

  textIndex++;

  if(textIndex >= textSlide.length){
    textIndex = 0;
  }

  showTextSlide();

}, 7000);

