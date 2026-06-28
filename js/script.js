/*====================================
    CAREERVERSE JAVASCRIPT
=====================================*/

document.addEventListener("DOMContentLoaded", ()=>{

    // Mobile Menu
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if(menuBtn){

        menuBtn.addEventListener("click",()=>{

            navLinks.classList.toggle("show");

        });

    }

    /*====================================
            Sticky Navbar
    =====================================*/

const navbar=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("sticky");

}
else{

navbar.classList.remove("sticky");

}

});

/*====================================
      Counter Animation
=====================================*/

const counters=document.querySelectorAll(".hero-stats h2");

let started=false;

window.addEventListener("scroll",()=>{

const stats=document.querySelector(".hero-stats");

if(!stats) return;

const trigger=stats.offsetTop-500;

if(window.scrollY>trigger && !started){

started=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let count=0;

const speed=Math.ceil(target/120);

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=count+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

}

update();

});

}

});

/*====================================
        Scroll To Top
=====================================*/

const topBtn=document.createElement("button");

topBtn.innerHTML="<i class='fa-solid fa-arrow-up'></i>";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*====================================
      Dark Mode
=====================================*/

const darkBtn=document.querySelector(".dark-mode");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

darkBtn.innerHTML="<i class='fa-solid fa-sun'></i>";

}else{

darkBtn.innerHTML="<i class='fa-solid fa-moon'></i>";

}

});

}

/*====================================
      Search Validation
=====================================*/

const searchBtn=document.querySelector(".search-box button");

if(searchBtn){

searchBtn.addEventListener("click",()=>{

const inputs=document.querySelectorAll(".search-box input");

if(inputs[0].value===""){

alert("Please enter job title");

return;

}

alert("Searching jobs...");

});

}

/*====================================
      Fade Animation
=====================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show-item");

}

});

});

const hidden=document.querySelectorAll(".hidden-item");

hidden.forEach(el=>{

observer.observe(el);

});
/*=========================
    SAVE JOB
=========================*/

const saveButtons=document.querySelectorAll(".save-job");

saveButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        const icon=btn.querySelector("i");

        icon.classList.toggle("fa-regular");

        icon.classList.toggle("fa-solid");

        icon.style.color="red";

    });

});

});
