/*==================================================
      CAREERVERSE ADMIN DASHBOARD
                PART 3A
==================================================*/

// ===============================
// Page Load Animation
// ===============================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ===============================
// Toast Notification
// ===============================

const toast = document.createElement("div");

toast.className = "toast";

document.body.appendChild(toast);

function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    },2500);

}

// ===============================
// Dark Mode
// ===============================

const themeBtn = document.querySelector(".theme-btn");

if(localStorage.getItem("adminTheme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML="☀️";

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("adminTheme","dark");

        themeBtn.innerHTML="☀️";

        showToast("Dark Mode Enabled");

    }

    else{

        localStorage.setItem("adminTheme","light");

        themeBtn.innerHTML="🌙";

        showToast("Light Mode Enabled");

    }

});

// ===============================
// Animated Statistics Counter
// ===============================

const counters=document.querySelectorAll(".stat-card h3");

counters.forEach(counter=>{

    const text=counter.innerText;

    const number=parseInt(text.replace(/[^0-9]/g,""));

    if(isNaN(number)) return;

    const prefix=text.includes("₹")?"₹":"";
    const suffix=text.includes("L")?"L":"";

    let current=0;

    const increment=Math.ceil(number/120);

    const update=()=>{

        current+=increment;

        if(current>number){

            current=number;

        }

        counter.innerText=prefix+current.toLocaleString()+suffix;

        if(current<number){

            requestAnimationFrame(update);

        }

    };

    update();

});

// ===============================
// Card Hover Effect
// ===============================

document.querySelectorAll(".stat-card,.mini-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-6px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});

// ===============================
// Sidebar Menu Active State
// ===============================

const menuItems=document.querySelectorAll(".sidebar ul li");

menuItems.forEach(item=>{

    item.addEventListener("click",()=>{

        menuItems.forEach(i=>i.classList.remove("active"));

        item.classList.add("active");

    });

});

// ===============================
// Button Actions
// ===============================

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",()=>{

        const text=button.innerText.trim();

        if(text!==""){

            showToast(text+" clicked");

        }

    });

});

// ===============================
// Welcome Message
// ===============================

setTimeout(()=>{

    showToast("Welcome Administrator 👋");

},1000);

// ===============================
// Console
// ===============================

console.log("CareerVerse Admin Dashboard Loaded");
/*==================================================
      CAREERVERSE ADMIN DASHBOARD
                PART 3B
==================================================*/

// ===============================
// Monthly Growth Chart
// ===============================

const growthCanvas = document.getElementById("growthChart");

if (growthCanvas) {

    new Chart(growthCanvas, {

        type: "bar",

        data: {

            labels: ["Jan","Feb","Mar","Apr","May","Jun"],

            datasets: [{

                label: "New Users",

                data: [120,190,150,230,280,340],

                backgroundColor: "#4F46E5"

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                }

            }

        }

    });

}

// ===============================
// User Distribution Chart
// ===============================

const userCanvas = document.getElementById("userChart");

if (userCanvas) {

    new Chart(userCanvas, {

        type: "doughnut",

        data: {

            labels: [

                "Candidates",

                "Recruiters",

                "Admins"

            ],

            datasets: [{

                data: [78,20,2],

                backgroundColor: [

                    "#4F46E5",

                    "#06B6D4",

                    "#22C55E"

                ]

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}

// ===============================
// User Search Filter
// ===============================

const searchInput = document.querySelector(".table-header input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll("tbody tr");

        rows.forEach(row => {

            row.style.display = row.innerText.toLowerCase().includes(value)

                ? ""

                : "none";

        });

    });

}

// ===============================
// Scroll Animation
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(

    ".stat-card,.analytics-card,.table-card,.mini-card,.activity-card"

).forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition = ".6s";

    observer.observe(card);

});

// ===============================
// Responsive Sidebar
// ===============================

function checkSidebar() {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    if (window.innerWidth < 992) {

        sidebar.classList.add("compact");

    } else {

        sidebar.classList.remove("compact");

    }

}

window.addEventListener("resize", checkSidebar);

checkSidebar();

// ===============================
// Live Date & Time
// ===============================

const dateBox = document.createElement("div");

dateBox.style.fontSize = "14px";

dateBox.style.color = "#6B7280";

const topbar = document.querySelector(".topbar");

if (topbar) {

    topbar.appendChild(dateBox);

}

function updateClock() {

    const now = new Date();

    dateBox.textContent = now.toLocaleString();

}

updateClock();

setInterval(updateClock, 1000);

// ===============================
// Refresh Statistics (Demo)
// ===============================

setInterval(() => {

    console.log("Dashboard data refreshed");

}, 30000);

// ===============================
// Keyboard Shortcut
// Press D to Toggle Dark Mode
// ===============================

document.addEventListener("keydown", e => {

    if (e.key.toLowerCase() === "d") {

        themeBtn.click();

    }

});

// ===============================
// Finish
// ===============================

showToast("Admin Dashboard Ready 🚀");

console.log("CareerVerse Admin Dashboard Initialized");