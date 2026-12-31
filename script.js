document.addEventListener("DOMContentLoaded",function(){
 const button=document.querySelector(".menu-toggle");
 const nav=document.querySelector(".nav-links");
 if(button&&nav){
  const closeMenu=function(){nav.classList.remove("open");button.setAttribute("aria-expanded","false");button.textContent="☰";};
  button.addEventListener("click",function(){
   const opened=nav.classList.toggle("open");
   button.setAttribute("aria-expanded",String(opened));
   button.textContent=opened?"×":"☰";
  });
  nav.querySelectorAll("a").forEach(function(link){link.addEventListener("click",closeMenu);});
  document.addEventListener("click",function(event){if(nav.classList.contains("open")&&!nav.contains(event.target)&&!button.contains(event.target))closeMenu();});
  document.addEventListener("keydown",function(event){if(event.key==="Escape")closeMenu();});
  window.addEventListener("resize",function(){if(window.innerWidth>650)closeMenu();});
 }
 const year=document.getElementById("year");
 if(year)year.textContent=new Date().getFullYear();
});