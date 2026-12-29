//Get the navigation elements

const menuToggle=document.getElementById("menu-toggle");
const navLinks=document.getElementById("nav-links")

//listen for clicks

menuToggle.addEventListener("click",function(){
    navLinks.classList.toggle("active");
})