// =========================
// MOBILE NAVBAR TOGGLE
// =========================

const navToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}


// =========================
// SMOOTH SCROLL
// =========================

const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("click", function(e) {

    const target = this.getAttribute("href");

    if (target.startsWith("#")) {
      e.preventDefault();

      const section = document.querySelector(target);

      section.scrollIntoView({
        behavior: "smooth"
      });
    }

  });
});


// =========================
// SCROLL ANIMATION
// =========================

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });

},{
  threshold:0.2
});


const hiddenElements = document.querySelectorAll(".card, .feature, .dominate-text, .hero-text");

hiddenElements.forEach(el => observer.observe(el));


// =========================
// BUTTON CLICK EFFECT
// =========================

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

  btn.addEventListener("click", () => {

    btn.style.transform = "scale(0.95)";

    setTimeout(()=>{
      btn.style.transform = "scale(1)";
    },100);

  });

});