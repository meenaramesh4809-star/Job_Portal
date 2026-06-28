/*==========================================
      CAREERVERSE - CANDIDATE PROFILE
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

    }, 2500);

}

// ================================
// Dark Mode
// ================================

const themeBtn = document.querySelector(".theme-btn");

if (localStorage.getItem("candidateTheme") === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML = "☀️";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("candidateTheme", "dark");

        themeBtn.innerHTML = "☀️";

    } else {

        localStorage.setItem("candidateTheme", "light");

        themeBtn.innerHTML = "🌙";

    }

});

// ================================
// Profile Image Preview
// ================================

const imageInput = document.getElementById("profileImage");

const imagePreview = document.getElementById("profilePreview");

imageInput.addEventListener("change", function () {

    if (this.files.length > 0) {

        const reader = new FileReader();

        reader.onload = function (e) {

            imagePreview.src = e.target.result;

        };

        reader.readAsDataURL(this.files[0]);

        showToast("Profile photo updated");

    }

});

// ================================
// Resume Upload
// ================================

const fileInputs = document.querySelectorAll("input[type='file']");

fileInputs.forEach(file => {

    file.addEventListener("change", () => {

        if (file.files.length > 0) {

            showToast(file.files[0].name + " selected");

        }

    });

});

// ================================
// Save Profile
// ================================

const saveBtn = document.querySelector(".save");

saveBtn.addEventListener("click", () => {

    const fields = document.querySelectorAll("input, textarea, select");

    const profile = {};

    fields.forEach((field, index) => {

        if (field.type !== "file") {

            profile[index] = field.value;

        }

    });

    localStorage.setItem("candidateProfile", JSON.stringify(profile));

    showToast("Profile saved successfully");

});

// ================================
// Load Saved Profile
// ================================

const savedProfile = JSON.parse(localStorage.getItem("candidateProfile"));

if (savedProfile) {

    const fields = document.querySelectorAll("input, textarea, select");

    fields.forEach((field, index) => {

        if (field.type !== "file" && savedProfile[index] !== undefined) {

            field.value = savedProfile[index];

        }

    });

}

// ================================
// Preview Button
// ================================

const previewBtn = document.querySelector(".preview");

previewBtn.addEventListener("click", () => {

    showToast("Profile Preview Coming Soon");

});

// ================================
// Update Profile
// ================================

const form = document.getElementById("profileForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let valid = true;

    const requiredFields = form.querySelectorAll("input[required]");

    requiredFields.forEach(field => {

        if (field.value.trim() === "") {

            valid = false;

            field.style.borderColor = "red";

        } else {

            field.style.borderColor = "#D1D5DB";

        }

    });

    if (!valid) {

        showToast("Please complete all required fields");

        return;

    }

    showToast("Profile Updated Successfully 🎉");

});

// ================================
// Character Counter
// ================================

document.querySelectorAll("textarea").forEach(area => {

    const counter = document.createElement("small");

    counter.style.display = "block";

    counter.style.marginTop = "8px";

    counter.style.color = "#6B7280";

    area.parentNode.appendChild(counter);

    function updateCounter() {

        counter.textContent = area.value.length + " characters";

    }

    updateCounter();

    area.addEventListener("input", updateCounter);

});

// ================================
// Auto Save Every 15 Seconds
// ================================

setInterval(() => {

    const fields = document.querySelectorAll("input, textarea, select");

    const autoSave = {};

    fields.forEach((field, index) => {

        if (field.type !== "file") {

            autoSave[index] = field.value;

        }

    });

    localStorage.setItem("candidateProfile", JSON.stringify(autoSave));

}, 15000);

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

document.querySelectorAll(".card").forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition = ".6s";

    observer.observe(card);

});

// ================================
// Welcome Message
// ================================

setTimeout(() => {

    showToast("Welcome to your profile 👋");

}, 800);

// ================================
// Console
// ================================

console.log("Candidate Profile Loaded Successfully");