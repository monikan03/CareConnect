// CareConnect frontend interactions use plain JavaScript only.

document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    fillRememberedUser();
    setupUserLogin();
    setupAdminLogin();
    setupSimpleLinks();
    setupPasswordToggles();
    setupAdminModals();
    setupTableSearch();
    setupSettingsSave();
    animateCounters();
    drawAppointmentsChart();
    setCurrentYear();
});

function setupMobileMenu() {
    var button = document.getElementById("menuToggle");
    var nav = document.getElementById("siteNav");
    if (!button || !nav) return;

    button.addEventListener("click", function () {
        nav.classList.toggle("is-open");
        button.textContent = nav.classList.contains("is-open") ? "Close" : "Menu";
    });
}

function setupAdminModals() {
    document.querySelectorAll("[data-open-modal]").forEach(function (button) {
        button.addEventListener("click", function () {
            var modal = document.getElementById(button.getAttribute("data-open-modal"));
            if (modal) {
                modal.classList.add("is-visible");
            }
        });
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
        button.addEventListener("click", function () {
            var modal = button.closest(".modal");
            if (modal) {
                modal.classList.remove("is-visible");
            }
        });
    });

    document.querySelectorAll(".modal").forEach(function (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.classList.remove("is-visible");
            }
        });
    });

    document.querySelectorAll(".modal-card").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Saved successfully for this frontend demo.");
            form.closest(".modal").classList.remove("is-visible");
            form.reset();
        });
    });
}

function setupTableSearch() {
    document.querySelectorAll("[data-table-search]").forEach(function (input) {
        input.addEventListener("input", function () {
            var table = document.getElementById(input.getAttribute("data-table-search"));
            if (!table) return;

            var query = input.value.toLowerCase();
            table.querySelectorAll("tbody tr").forEach(function (row) {
                row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
            });
        });
    });
}

function setupSettingsSave() {
    var button = document.getElementById("saveSettings");
    if (!button) return;

    button.addEventListener("click", function () {
        alert("Settings saved for this frontend demo.");
    });
}

function toggleMobileMenu() {
    var navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        navLinks.classList.toggle("show-mobile");
    }
}

function scrollToSection(sectionId) {
    var section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function submitAppointment(event) {
    event.preventDefault();

    var fields = [
        { id: "name", error: "nameError", message: "Full name is required." },
        { id: "email", error: "emailError", message: "Valid email is required.", email: true },
        { id: "phone", error: "phoneError", message: "Phone number is required." },
        { id: "doctor", error: "doctorError", message: "Please select a doctor." },
        { id: "date", error: "dateError", message: "Please choose a date." },
        { id: "time", error: "timeError", message: "Please choose a time." }
    ];
    var valid = true;

    fields.forEach(function (field) {
        var input = document.getElementById(field.id);
        var error = document.getElementById(field.error);
        if (!input || !error) return;

        var value = input.value.trim();
        var hasError = !value || (field.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
        error.textContent = hasError ? field.message : "";
        valid = !hasError && valid;
    });

    if (!valid) return;

    var success = document.getElementById("successMessage");
    if (success) {
        success.style.display = "flex";
    }
    event.target.reset();
}

function setupUserLogin() {
    var form = document.getElementById("userLoginForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var email = document.getElementById("userEmail");
        var password = document.getElementById("userPassword");
        var remember = document.getElementById("rememberUser");
        var valid = true;

        valid = validateEmail(email, "Enter a valid email address.") && valid;
        valid = validatePassword(password, "Password must be at least 6 characters.") && valid;

        if (!valid) return;

        if (remember.checked) {
            localStorage.setItem("careconnectUserEmail", email.value.trim());
        } else {
            localStorage.removeItem("careconnectUserEmail");
        }

        localStorage.setItem("careconnectUserName", nameFromEmail(email.value));
        window.location.href = "index.html";
    });
}

function setupAdminLogin() {
    var form = document.getElementById("adminLoginForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var adminId = document.getElementById("adminId");
        var password = document.getElementById("adminPassword");
        var valid = true;

        valid = validateRequired(adminId, "Admin ID or email is required.") && valid;
        valid = validatePassword(password, "Password must be at least 6 characters.") && valid;

        if (!valid) return;

        var idValue = adminId.value.trim().toLowerCase();
        var passwordValue = password.value.trim();
        var demoLogin = (idValue === "admin@careconnect.com" || idValue === "ccadmin") && passwordValue === "admin123";

        if (!demoLogin) {
            setError(password, "Use demo credentials: admin@careconnect.com / admin123");
            return;
        }

        window.location.href = "admin-dashboard.html";
    });
}

function fillRememberedUser() {
    var emailInput = document.getElementById("userEmail");
    var remember = document.getElementById("rememberUser");
    var rememberedEmail = localStorage.getItem("careconnectUserEmail");

    if (emailInput && rememberedEmail) {
        emailInput.value = rememberedEmail;
        remember.checked = true;
    }

    var welcome = document.getElementById("welcomeUser");
    var userName = localStorage.getItem("careconnectUserName") || "Patient";
    if (welcome) {
        welcome.textContent = "Welcome back, " + userName;
    }
}

function setupSimpleLinks() {
    document.querySelectorAll("[data-action='forgot']").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Password reset instructions would be sent to your registered email.");
        });
    });

    document.querySelectorAll("[data-action='register']").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Registration page placeholder: connect this link to your signup page.");
        });
    });
}

function setupPasswordToggles() {
    document.querySelectorAll("input[type='password']").forEach(function (input) {
        var wrapper = document.createElement("div");
        var button = document.createElement("button");

        wrapper.className = "password-wrap";
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        button.type = "button";
        button.className = "password-toggle";
        button.textContent = "Show";
        wrapper.appendChild(button);

        button.addEventListener("click", function () {
            var showing = input.type === "text";
            input.type = showing ? "password" : "text";
            button.textContent = showing ? "Show" : "Hide";
        });
    });
}

function validateRequired(input, message) {
    if (!input.value.trim()) {
        setError(input, message);
        return false;
    }
    clearError(input);
    return true;
}

function validateEmail(input, message) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.value.trim())) {
        setError(input, message);
        return false;
    }
    clearError(input);
    return true;
}

function validatePassword(input, message) {
    if (input.value.trim().length < 6) {
        setError(input, message);
        return false;
    }
    clearError(input);
    return true;
}

function setError(input, message) {
    var field = input.closest(".field");
    var error = field.querySelector(".field-error");
    field.classList.add("has-error");
    error.textContent = message;
}

function clearError(input) {
    var field = input.closest(".field");
    var error = field.querySelector(".field-error");
    field.classList.remove("has-error");
    error.textContent = "";
}

function nameFromEmail(email) {
    var firstPart = email.split("@")[0] || "Patient";
    return firstPart
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, function (letter) {
            return letter.toUpperCase();
        });
}

function animateCounters() {
    document.querySelectorAll("[data-count]").forEach(function (counter) {
        var target = Number(counter.getAttribute("data-count"));
        var current = 0;
        var step = Math.max(1, Math.ceil(target / 60));

        var timer = setInterval(function () {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = current.toLocaleString();
        }, 18);
    });
}

function drawAppointmentsChart() {
    var canvas = document.getElementById("appointmentsChart");
    if (!canvas) return;

    var context = canvas.getContext("2d");
    var labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var values = [72, 88, 64, 110, 94, 58, 42];
    var width = canvas.width;
    var height = canvas.height;
    var padding = 36;
    var maxValue = Math.max.apply(null, values);
    var barWidth = (width - padding * 2) / values.length - 14;

    context.clearRect(0, 0, width, height);
    context.font = "14px Segoe UI";
    context.fillStyle = "#667085";

    values.forEach(function (value, index) {
        var x = padding + index * (barWidth + 14);
        var barHeight = (value / maxValue) * (height - padding * 2);
        var y = height - padding - barHeight;

        var gradient = context.createLinearGradient(0, y, 0, height - padding);
        gradient.addColorStop(0, "#2d9cff");
        gradient.addColorStop(1, "#1769d2");

        roundRect(context, x, y, barWidth, barHeight, 8, gradient);
        context.fillStyle = "#667085";
        context.fillText(labels[index], x + 8, height - 12);
        context.fillText(value, x + 6, y - 8);
    });
}

function setCurrentYear() {
    var year = document.getElementById("currentYear");
    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

function roundRect(context, x, y, width, height, radius, fillStyle) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + width - radius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + radius);
    context.lineTo(x + width, y + height);
    context.lineTo(x, y + height);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
    context.fillStyle = fillStyle;
    context.fill();
}
