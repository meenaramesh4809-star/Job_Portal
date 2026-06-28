/*==========================================
        CAREERVERSE JOB DETAILS
===========================================*/

// ================================
// Apply Modal
// ================================

const applyBtn = document.querySelector(".apply");
const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close");

if (applyBtn) {
    applyBtn.addEventListener("click", () => {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    });
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});

// ================================
// Save Job
// ================================

const saveBtn = document.querySelector(".save");

if (saveBtn) {

    saveBtn.addEventListener("click", () => {

        const icon = saveBtn.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        if(icon.classList.contains("fa-solid")){

            icon.style.color="red";

            showToast("Job saved successfully ❤️");

        }
        else{

            icon.style.color="";

            showToast("Job removed");

        }

    });

}

// ================================
// Submit Application
// ================================

const submitBtn = document.querySelector(".modal-box button");

if(submitBtn){

submitBtn.addEventListener("click",(e)=>{

e.preventDefault();

const inputs=document.querySelectorAll(".modal-box input");

let valid=true;

inputs.forEach(input=>{

if(input.type!="file" && input.value.trim()==""){

valid=false;

input.style.border="1px solid red";

}else{

input.style.border="1px solid #ddd";

}

});

const textarea=document.querySelector(".modal-box textarea");

if(textarea.value.trim()==""){

valid=false;

textarea.style.border="1px solid red";

}else{

textarea.style.border="1px solid #ddd";

}

if(valid){

modal.classList.remove("active");

document.body.style.overflow="auto";

showToast("Application Submitted Successfully 🎉");

}

});

}

// ================================
// Similar Jobs Click
// ================================

document.querySelectorAll(".mini-job").forEach(job=>{

job.addEventListener("click",()=>{

showToast("Opening Job...");

});

});

// ================================
// Recruiter Button
// ================================

const recruiterBtn=document.querySelector(".recruiter button");

if(recruiterBtn){

recruiterBtn.addEventListener("click",()=>{

showToast("Opening Chat...");

});

}

// ================================
// Share Job
// ================================

document.querySelectorAll(".quick p").forEach(item=>{

if(item.innerText.includes("Share")){

item.style.cursor="pointer";

item.onclick=()=>{

navigator.clipboard.writeText(window.location.href);

showToast("Job link copied!");

}

}

});

// ================================
// Scroll Animation
// ================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".card,.side-card").forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition="1s";

observer.observe(card);

});

// ================================
// Toast Notification
// ================================

const toast=document.createElement("div");

toast.className="toast";

document.body.appendChild(toast);

function showToast(message){

toast.innerHTML=message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2500);

}

// ================================
// Loading Effect
// ================================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

// ================================
// Smooth Scroll
// ================================

document.documentElement.style.scrollBehavior="smooth";