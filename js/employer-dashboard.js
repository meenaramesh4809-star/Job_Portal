/*==========================================
      CAREERVERSE EMPLOYER DASHBOARD
===========================================*/

// ================================
// Page Loading Animation
// ================================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ================================
// Sidebar Toggle
// ================================

const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}

// ================================
// Dark Mode
// ================================

const themeBtn = document.querySelector(".theme-btn");

if (localStorage.getItem("dashboardTheme") === "dark") {

    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

        localStorage.setItem("dashboardTheme", "dark");

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem("dashboardTheme", "light");

    }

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

    }, 2500);

}

// ================================
// Sidebar Menu
// ================================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

        showToast(item.innerText + " opened");

    });

});

// ================================
// New Job Button
// ================================

const newJob = document.querySelector(".new-job");

if (newJob) {

    newJob.addEventListener("click", () => {

        showToast("Opening Job Posting Form...");

    });

}

// ================================
// Edit Buttons
// ================================

document.querySelectorAll("table button").forEach(button => {

    button.addEventListener("click", () => {

        showToast("Opening Job Details...");

    });

});

// ================================
// Applicant Buttons
// ================================

document.querySelectorAll(".applicant button").forEach(button => {

    button.addEventListener("click", () => {

        showToast("Opening Applicant Profile...");

    });

});

// ================================
// Search
// ================================

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll("tbody tr").forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(value) ? "" : "none";

    });

});

// ================================
// Notification Button
// ================================

const notificationBtn = document.querySelectorAll(".icon-btn")[0];

notificationBtn.addEventListener("click", () => {

    showToast("No new notifications");

});

// ================================
// Messages Button
// ================================

const messageBtn = document.querySelectorAll(".icon-btn")[1];

messageBtn.addEventListener("click", () => {

    showToast("Opening Messages");

});

// ================================
// Scroll Animation
// ================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

document.querySelectorAll(".stat-card,.table-section,.applicants")
.forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(40px)";

    el.style.transition = ".7s";

    observer.observe(el);

});

// ================================
// Welcome Toast
// ================================

setTimeout(() => {

    showToast("Welcome back, Alex 👋");

}, 800);

// ================================
// Console
// ================================

console.log("Employer Dashboard Loaded Successfully");