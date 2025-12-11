// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change icon
    themeBtn.textContent = 
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Smooth Scroll Button
function scrollToAbout() {
    document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
}

// Say Hello Interaction
const helloBtn = document.getElementById("helloBtn");
const msg = document.getElementById("message");
const nameInput = document.getElementById("nameInput");

helloBtn.addEventListener("click", () => {
    if (nameInput.value.trim() === "") {
        msg.textContent = "Please enter your name 💕";
    } else {
        msg.textContent = "Hi " + nameInput.value + "! Thanks for visiting my portfolio 💖";
    }
});
