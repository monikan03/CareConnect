// Loader

window.addEventListener("load", function () {

    document.getElementById("loader").style.display = "none";

});

// Sidebar Toggle

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

// Clock

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString();

    document.getElementById("date").innerHTML =
        now.toDateString();
}

setInterval(updateClock, 1000);

updateClock();

// Modal

const modal = document.getElementById("appointmentModal");

function openModal() {

    modal.style.display = "flex";
}

function closeModal() {

    modal.style.display = "none";
}

// Form Validation

document.getElementById("appointmentForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("dateInput").value;
    const department = document.getElementById("department").value;

    if (
        name === "" ||
        email === "" ||
        date === "" ||
        department === ""
    ) {

        alert("Please fill all fields");

    } else {

        alert("Appointment Booked Successfully!");

        modal.style.display = "none";

        document.getElementById("appointmentForm").reset();
    }
});