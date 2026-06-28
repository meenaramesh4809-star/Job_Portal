/*==========================================
      CAREERVERSE POST NEW JOB
===========================================*/

// ================================
// Page Loading
// ================================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ================================
// Toast Notification
// ================================

const toast = document.createElement("div");

toast.className = "toast";

document.body.appendChild(toast);

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    },2500);

}

// ================================
// Dark Mode
// ================================

const themeBtn=document.querySelector(".theme-btn");

if(localStorage.getItem("postTheme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML="☀️";

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("postTheme","dark");

        themeBtn.innerHTML="☀️";

    }else{

        localStorage.setItem("postTheme","light");

        themeBtn.innerHTML="🌙";

    }

});

// ================================
// File Upload
// ================================

const fileInput=document.querySelector("input[type='file']");

if(fileInput){

fileInput.addEventListener("change",()=>{

    if(fileInput.files.length){

        showToast("Logo Selected: "+fileInput.files[0].name);

    }

});

}

// ================================
// Save Draft
// ================================

const draftBtn=document.querySelector(".draft");

draftBtn.addEventListener("click",()=>{

const fields=document.querySelectorAll("input,textarea,select");

const draft={};

fields.forEach((field,index)=>{

draft[index]=field.value;

});

localStorage.setItem("jobDraft",JSON.stringify(draft));

showToast("Draft Saved Successfully");

});

// ================================
// Load Draft
// ================================

const draft=JSON.parse(localStorage.getItem("jobDraft"));

if(draft){

const fields=document.querySelectorAll("input,textarea,select");

fields.forEach((field,index)=>{

if(draft[index]!==undefined){

field.value=draft[index];

}

});

}

// ================================
// Preview
// ================================

const previewBtn=document.querySelector(".preview");

previewBtn.addEventListener("click",()=>{

showToast("Preview Feature Coming Soon");

});

// ================================
// Publish
// ================================

const form=document.getElementById("jobForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const required=form.querySelectorAll("input[required]");

let valid=true;

required.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.borderColor="red";

}else{

input.style.borderColor="#ddd";

}

});

if(!valid){

showToast("Please fill all required fields");

return;

}

showToast("Job Published Successfully 🎉");

localStorage.removeItem("jobDraft");

form.reset();

});

// ================================
// Deadline Validation
// ================================

const dateInput=document.querySelector("input[type='date']");

if(dateInput){

dateInput.min=new Date().toISOString().split("T")[0];

}

// ================================
// Auto Save
// ================================

setInterval(()=>{

const fields=document.querySelectorAll("input,textarea,select");

const auto={};

fields.forEach((field,index)=>{

auto[index]=field.value;

});

localStorage.setItem("jobDraft",JSON.stringify(auto));

},10000);

// ================================
// Card Animation
// ================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".card").forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(30px)";

card.style.transition=".6s";

observer.observe(card);

});

// ================================
// Welcome Message
// ================================

setTimeout(()=>{

showToast("Welcome Recruiter 👋");

},800);

// ================================
// Character Counter
// ================================

document.querySelectorAll("textarea").forEach(area=>{

const counter=document.createElement("small");

counter.style.display="block";

counter.style.marginTop="8px";

counter.style.color="#6B7280";

area.parentNode.appendChild(counter);

function update(){

counter.textContent=area.value.length+" characters";

}

update();

area.addEventListener("input",update);

});

// ================================
// Console
// ================================

console.log("CareerVerse Post Job Loaded Successfully");