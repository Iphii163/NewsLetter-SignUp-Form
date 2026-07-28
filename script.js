const form = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const errorText = document.getElementById("errorText");

const card = document.getElementById("card");
const formSide = document.getElementById("formSide");
const successSide = document.getElementById("successSide");
const submittedEmail = document.getElementById("submittedEmail");
const dismissBtn = document.getElementById("dismissBtn");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailValue = emailInput.value.trim();
  const isValid = emailPattern.test(emailValue);

  if (isValid) {
    showSuccess(emailValue);
  } else {
    showError();
  }
});

emailInput.addEventListener("input", function () {
  emailInput.classList.remove("input-error");
  errorText.style.display = "none";
});

function showError() {
  emailInput.classList.add("input-error");
  errorText.style.display = "block";
}


function showSuccess(email) {
  submittedEmail.textContent = email;

  formSide.hidden = true;
  successSide.hidden = false;
  card.classList.add("card-narrow");
}

dismissBtn.addEventListener("click", function () {
  form.reset();
  emailInput.classList.remove("input-error");
  errorText.style.display = "none";

  successSide.hidden = true;
  formSide.hidden = false;
  card.classList.remove("card-narrow");
});
