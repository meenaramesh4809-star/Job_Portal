/*=========================================
        CAREERVERSE JOBS
            PART 3A
==========================================*/

// ============================
// Page Load Animation
// ============================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ============================
// Toast Notification
// ============================

const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ============================
// Save / Unsave Job
// ============================

const saveButtons = document.querySelectorAll(".save");

saveButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        if(icon.classList.contains("fa-solid")){

            icon.style.color="red";

            showToast("Job Saved ❤️");

        }else{

            icon.style.color="";

            showToast("Job Removed");

        }

    });

});

// ============================
// Apply Button
// ============================

const applyButtons=document.querySelectorAll(".apply");

applyButtons.forEach(button=>{

button.addEventListener("click",()=>{

showToast("Opening Application...");

setTimeout(()=>{

window.location.href="job-details.html";

},800);

});

});

// ============================
// Search Jobs
// ============================

const searchInput=document.querySelector(".search-box input");

const cards=document.querySelectorAll(".job-card");

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

cards.forEach(card=>{

const text=card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="flex";

}else{

card.style.display="none";

}

});

});

// ============================
// Experience Dropdown
// ============================

const experience=document.querySelector(".search-box select");

experience.addEventListener("change",()=>{

showToast("Experience Filter Applied");

});

// ============================
// Job Type Filters
// ============================

const checkboxes=document.querySelectorAll(".filter-box input[type='checkbox']");

checkboxes.forEach(box=>{

box.addEventListener("change",()=>{

showToast("Filters Updated");

});

});

// ============================
// Salary Slider
// ============================

const salary=document.querySelector("input[type='range']");

const salaryText=salary.nextElementSibling;

salary.addEventListener("input",()=>{

salaryText.innerHTML=`₹3 LPA - ₹${salary.value} LPA`;

});

// Default Value

salary.value=30;
salary.dispatchEvent(new Event("input"));
/*=========================================
        CAREERVERSE JOBS
            PART 3B
==========================================*/

// ============================
// Sorting
// ============================

const sortSelect = document.querySelector(".top-row select");

if (sortSelect) {

    sortSelect.addEventListener("change", () => {

        showToast("Sorted by " + sortSelect.value);

    });

}

// ============================
// Pagination
// ============================

const pageButtons = document.querySelectorAll(".pagination button");

pageButtons.forEach(button => {

    button.addEventListener("click", () => {

        pageButtons.forEach(btn => btn.classList.remove("active"));

        if (!button.querySelector("i")) {

            button.classList.add("active");

        }

        showToast("Loading page...");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

// ============================
// Scroll Reveal Animation
// ============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = ".6s";

    observer.observe(card);

});

// ============================
// Dark Mode
// ============================

const darkToggle = document.createElement("button");

darkToggle.innerHTML = "🌙";

darkToggle.className = "dark-toggle";

document.body.appendChild(darkToggle);

darkToggle.style.cssText = `
position:fixed;
bottom:30px;
left:30px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#4F46E5;
color:white;
font-size:22px;
cursor:pointer;
box-shadow:0 10px 20px rgba(0,0,0,.2);
z-index:999;
`;

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");
    darkToggle.innerHTML = "☀️";

}

darkToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    darkToggle.innerHTML = dark ? "☀️" : "🌙";

    localStorage.setItem("theme", dark ? "dark" : "light");

});

// ============================
// Save Jobs Count
// ============================

const badge = document.createElement("div");

badge.className = "saved-count";

document.body.appendChild(badge);

badge.style.cssText = `
position:fixed;
top:100px;
right:20px;
background:#4F46E5;
color:white;
padding:10px 18px;
border-radius:30px;
font-size:14px;
font-weight:600;
z-index:999;
box-shadow:0 8px 20px rgba(0,0,0,.15);
`;

function updateSavedCount() {

    const count = document.querySelectorAll(".save i.fa-solid").length;

    badge.innerHTML = `❤️ Saved Jobs: ${count}`;

}

updateSavedCount();

saveButtons.forEach(button => {

    button.addEventListener("click", updateSavedCount);

});

// ============================
// Keyboard Shortcut
// Ctrl + /
// ============================

document.addEventListener("keydown", (e) => {

    if (e.ctrlKey && e.key === "/") {

        document.querySelector(".search-box input").focus();

        showToast("Search Activated");

    }

});

// ============================
// Welcome Message
// ============================

setTimeout(() => {

    showToast("Welcome to CareerVerse 🚀");

}, 1000);

// ============================
// Job Card Click
// ============================

cards.forEach(card => {

    card.addEventListener("dblclick", () => {

        window.location.href = "job-details.html";

    });

});

// ============================
// End
// ============================

console.log("CareerVerse Jobs Loaded Successfully");