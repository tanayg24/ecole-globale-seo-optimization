const menuButton=document.querySelector(".menu-btn");
const nav=document.querySelector(".nav");
if(menuButton){
  menuButton.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
  }));
}
function submitForm(event){
  event.preventDefault();
  const status=document.querySelector("#form-status");
  status.textContent="Thank you. Your enquiry has been captured for this demo.";
  event.target.reset();
  return false;
}
