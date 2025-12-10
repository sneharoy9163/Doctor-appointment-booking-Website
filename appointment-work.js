const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showNextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(showNextSlide, 4000); // Change slide 

function open1(){

  const appleImg = "C:\Users\mohit\OneDrive\Desktop\project\pro4\image\medicine details.png"; 
  document.getElementById("modalImg").src = appleImg;
  document.getElementById("modal").style.display = "flex";
}

// Form section
document.addEventListener("DOMContentLoaded", function () {
    // Doctor type from URL
    const params = new URLSearchParams(window.location.search);
    const doctorType = params.get("type");
    document.getElementById("doctorTypeField").value = doctorType || "Not Selected";

    const ageInput = document.getElementById("ageInput");
    const guardianField = document.getElementById("guardianField");
    const guardianInput = guardianField.querySelector("input");
    const submitBtn = document.getElementById("submitBtn");
    const formContainer = document.getElementById("formContainer");

    guardianField.style.display = "none"; // hide initially

    ageInput.addEventListener("input", () => {
        const age = parseInt(ageInput.value);
        if (!isNaN(age) && age <= 18) {
            guardianField.style.display = "block";
            guardianInput.setAttribute("required", "true");
        } else {
            guardianField.style.display = "none";
            guardianInput.removeAttribute("required");
        }
    });

    submitBtn.addEventListener("click", function (e) {
        e.preventDefault(); // stop form submission

        if (!formContainer.checkValidity()) {
            alert("Please fill all required fields.");
            return;
        }

        // Gather data
        const firstName = formContainer.querySelector('input:nth-of-type(1)').value;
        const middleName = formContainer.querySelector('input:nth-of-type(2)').value;
        const lastName = formContainer.querySelector('input:nth-of-type(3)').value;
        const fullName = [firstName, middleName, lastName].filter(Boolean).join(" ");

        const age = ageInput.value;
        const gender = formContainer.querySelector("#field_2 select").value;
        const phone = formContainer.querySelector("#field_3 input").value;
        const doctor = document.getElementById("doctorTypeField").value;
        const guardian = guardianInput.value || null;

        const tokenID = "T" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 90 + 10);

        const nextDay = new Date();
        nextDay.setDate(nextDay.getDate() + 1);
        const nextDayStr = nextDay.toLocaleDateString();

        // Save to localStorage
        const tokenData = { tokenID, fullName, age, gender, phone, doctor, guardian, date: nextDayStr };
        localStorage.setItem("tokenData", JSON.stringify(tokenData));

        // Redirect to token page
        window.location.href = "token.html";
    });
});