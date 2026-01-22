// Mobile Menu

const hamburger = document.querySelector(".navbar__mobile-menu-toggle");
const mobileNav = document.querySelector(".navbar__mobile-menu-items");
hamburger.addEventListener("click", function () {
  mobileNav.classList.toggle("show");
});

// Navigation background on scroll

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 0) {
    navbar.classList.add("navbar--scroll");
  } else {
    navbar.classList.remove("navbar--scroll");
  }
});

// Video Modal

const modal = document.getElementById("videoModal");
const videoButton = document.querySelector(".preview__video-button");
const closeButton = document.querySelector(".modal__close-button");
const videoPlayer = document.getElementById("videoPlayer");

// Open Modal When Clicked

videoButton.addEventListener("click", function () {
    //Show Modal
    modal.style.display = "block";  
});


// Replace the source attribute with the video URL
videoPlayer.src = "https://youtu.be/srvUrASNj0s?si=e8uQce5WjzDQpQIs";

// Close Modal on close button click

closeButton.addEventListener("click", function () {
    modal.style.display = "none"; 
    videoPlayer.src = "";
});


// Close Modal on outter click

window.addEventListener("click", function (event) {
    if (event.target == modal ) {
        modal.style.display = "none";
        videoPlayer.src = "";
    }
});