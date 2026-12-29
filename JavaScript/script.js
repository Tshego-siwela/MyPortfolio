//Get the navigation elements

const menuToggle=document.getElementById("menu-toggle");
const navLinks=document.getElementById("nav-links")
const navItems=document.querySelectorAll(".nav-links a");

//get current year
const currentYear=new Date().getFullYear();

//listen for clicks

menuToggle.addEventListener("click",function(){
    navLinks.classList.toggle("active");
})

//close menu 
navItems.forEach(function(link){
    link.addEventListener("click",function(){
        navLinks.classList.remove("active");
    });
});

//display the year in the footer
document.getElementById("current-year").textContent=currentYear;


