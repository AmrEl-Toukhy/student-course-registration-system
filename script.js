const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const registrationsList = document.getElementById("registrationsList");

function getRegistrations() {
  return JSON.parse(localStorage.getItem("registrations")) || [];
}

function saveRegistrations(registrations) {
  localStorage.setItem("registrations", JSON.stringify(registrations));
}

function loadRegistrations() {
  const registrations = getRegistrations();
  registrationsList.innerHTML = "";

  if (registrations.length === 0) {
    registrationsList.innerHTML = "<p>No registrations yet.</p>";
    return;
  }

  registrations.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "registration-item";
    div.innerHTML = `
      <strong>${item.fullName}</strong><br>
      Student ID: ${item.studentId}<br>
      Email: ${item.email}<br>
      Course: ${item.course}<br>
      Level: ${item.level}<br>
      Mode: ${item.studyMode}
    `;
    registrationsList.appendChild(div);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const interests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
    .map(input => input.value);

  const data = {
    fullName: document.getElementById("fullName").value,
    studentId: document.getElementById("studentId").value,
    email: document.getElementById("email").value,
    course: document.getElementById("course").value,
    level: document.querySelector('input[name="level"]:checked')?.value,
    studyMode: document.querySelector('input[name="studyMode"]:checked')?.value,
    interests,
    notes: document.getElementById("notes").value,
    createdAt: new Date().toLocaleString()
  };

  const registrations = getRegistrations();
  registrations.push(data);
  saveRegistrations(registrations);

  message.textContent = "Registration submitted successfully!";
  message.className = "success";
  form.reset();
  loadRegistrations();
});

loadRegistrations();
