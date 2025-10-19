// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks){
  navToggle.addEventListener('click', ()=>{
    navLinks.classList.toggle('show');
  });
}

// Year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
