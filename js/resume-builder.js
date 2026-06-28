/*=========================================
      CAREERVERSE RESUME BUILDER
==========================================*/

// =======================
// Page Loading
// =======================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// =======================
// Toast
// =======================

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

// =======================
// Dark Mode
// =======================

const themeBtn = document.querySelector(".theme-btn");

if(localStorage.getItem("resumeTheme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML="☀️";

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("resumeTheme","dark");

        themeBtn.innerHTML="☀️";

    }else{

        localStorage.setItem("resumeTheme","light");

        themeBtn.innerHTML="🌙";

    }

});

// =======================
// Live Preview
// =======================

function updatePreview(){

document.getElementById("previewName").textContent =
document.getElementById("name").value || "Your Name";

document.getElementById("previewDesignation").textContent =
document.getElementById("designation").value || "Professional Title";

document.getElementById("previewEmail").textContent =
document.getElementById("email").value || "Email";

document.getElementById("previewPhone").textContent =
document.getElementById("phone").value || "Phone";

document.getElementById("previewLocation").textContent =
document.getElementById("location").value || "Location";

document.getElementById("previewSummary").textContent =
document.getElementById("summary").value;

document.getElementById("previewEducation").textContent =
document.getElementById("education").value;

document.getElementById("previewExperience").textContent =
document.getElementById("experience").value;

document.getElementById("previewSkills").textContent =
document.getElementById("skills").value;

document.getElementById("previewProjects").textContent =
document.getElementById("projects").value;

document.getElementById("previewCertifications").textContent =
document.getElementById("certifications").value;

document.getElementById("previewLanguages").textContent =
document.getElementById("languages").value;

}

document.querySelectorAll("input,textarea").forEach(field=>{

field.addEventListener("input",updatePreview);

});

// =======================
// Profile Image
// =======================

const photo=document.getElementById("photo");

photo.addEventListener("change",function(){

if(this.files.length){

const reader=new FileReader();

reader.onload=function(e){

document.getElementById("previewImage").src=e.target.result;

};

reader.readAsDataURL(this.files[0]);

showToast("Photo Updated");

}

});

// =======================
// Save Resume
// =======================

const saveBtn=document.querySelector(".save");

saveBtn.addEventListener("click",()=>{

const data={};

document.querySelectorAll("input,textarea").forEach(field=>{

if(field.type!=="file"){

data[field.id]=field.value;

}

});

localStorage.setItem("resumeData",JSON.stringify(data));

showToast("Resume Saved");

});

// =======================
// Load Resume
// =======================

const saved=JSON.parse(localStorage.getItem("resumeData"));

if(saved){

document.querySelectorAll("input,textarea").forEach(field=>{

if(field.type!=="file"){

field.value=saved[field.id] || "";

}

});

updatePreview();

}

// =======================
// Auto Save
// =======================

setInterval(()=>{

const auto={};

document.querySelectorAll("input,textarea").forEach(field=>{

if(field.type!=="file"){

auto[field.id]=field.value;

}

});

localStorage.setItem("resumeData",JSON.stringify(auto));

},15000);

// =======================
// Preview Button
// =======================

document.querySelector(".preview").addEventListener("click",()=>{

updatePreview();

showToast("Resume Preview Updated");

});

// =======================
// Download PDF
// =======================

document.querySelector(".download").addEventListener("click",()=>{

showToast("Preparing Resume...");

setTimeout(()=>{

window.print();

},800);

});

// =======================
// Character Counter
// =======================

document.querySelectorAll("textarea").forEach(area=>{

const counter=document.createElement("small");

counter.style.display="block";

counter.style.marginTop="8px";

counter.style.color="#6B7280";

area.parentNode.appendChild(counter);

function updateCounter(){

counter.textContent=area.value.length+" characters";

}

updateCounter();

area.addEventListener("input",updateCounter);

});

// =======================
// Scroll Animation
// =======================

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

// =======================
// Welcome
// =======================

setTimeout(()=>{

showToast("Welcome to Resume Builder 👋");

},1000);

// =======================
// Console
// =======================

console.log("CareerVerse Resume Builder Loaded Successfully");