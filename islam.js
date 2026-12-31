const form = document.getElementById("login");
const password = document.getElementById("password");
const gate = document.getElementById("gate");
const memory = document.getElementById("memory");
const error = document.getElementById("error");

const demoPassword = "1234";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (password.value === demoPassword) {
    gate.hidden = true;
    memory.hidden = false;
    password.value = "";
    error.textContent = "";
  } else {
    error.textContent = "كلمة المرور غير صحيحة، جرّب تاني.";
    password.select();
  }
});