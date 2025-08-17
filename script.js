
let mobNavIcon = document.querySelector('.mobNavIcon i');
let nav = document.querySelector('.nav'); 

if (mobNavIcon) {
    mobNavIcon.addEventListener("click", () => {
        if (mobNavIcon.classList.contains("fa-bars")) {
            mobNavIcon.classList.remove("fa-bars");
            mobNavIcon.classList.add("fa-xmark");
            nav.style.transform = "translateX(0)";
        } else {
            mobNavIcon.classList.remove("fa-xmark");
            mobNavIcon.classList.add("fa-bars");
            nav.style.transform = "translateX(-100%)";
        }
    });
}

const homebtn = document.getElementById("homebtn");
const aboutbtn = document.getElementById('aboutbtn');
const resumebtn = document.getElementById("resumebtn");
const portfoliobtn = document.getElementById('portfoliobtn');
const contactbtn = document.getElementById("contactbtn");

const aboutSection = document.getElementById('aboutSection');
const homeSection = document.getElementById('homeSection');
const resumeSection = document.getElementById('resumeSection');
const portfolioSection = document.getElementById("portfolioSection");
const contactSection = document.getElementById('contactSection');



homebtn.addEventListener('click', () =>{
    homeSection.scrollIntoView({ behavior: "smooth" });
});

aboutbtn.addEventListener('click' ,() =>{
    aboutSection.scrollIntoView({behavior:"smooth"});
})


resumebtn.addEventListener('click' ,() =>{
    resumeSection.scrollIntoView({behavior : "smooth"});
})

portfoliobtn.addEventListener('click', () =>{
    portfolioSection.scrollIntoView({behavior:"smooth"});
})

contactbtn.addEventListener("click",()=>{
    contactSection.scrollIntoView({behavior:"smooth"});
})

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); 
      }
    });
  },
  {
    root: null,
    rootMargin: "300px", 
    threshold: 0.2, 
  }
);

const animationElement = document.querySelectorAll(".animation");
animationElement.forEach((el) => observer.observe(el));