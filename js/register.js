const form = document.querySelector("form");

const firstNameOutput = document.querySelector("#s-firstName");
const lastNameOutput = document.querySelector("#s-lastName");
const emailOutput = document.querySelector("#s-email");
const phoneOutput = document.querySelector("#s-phone");
const dateOutput = document.querySelector("#s-date");
const locationOutput = document.querySelector("#s-location");
const typeOutput = document.querySelector("#s-type");
const messageOutput = document.querySelector("#s-message");
const termsOutput = document.querySelector("#s-terms");

function textOrDash(value) {
  return value && value.trim() !== "" ? value.trim() : "—";
}

function cancelPopup(event) {
  event.preventDefault();
  form.classList.add("was-submitted");

  const firstInvalid = form.querySelector(":user-invalid") || form.querySelector(":invalid");
  if (firstInvalid) firstInvalid.focus();
}

function handleSubmit(event) {
  event.preventDefault();
  form.classList.add("was-submitted");

  if (!form.checkValidity()) {
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const formData = new FormData(form);
  const firstName = formData.get("firstName");
  const lastName = formData.get("lastName");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const date = formData.get("date");
  const location = formData.get("location");
  const type = formData.get("type");
  const message = formData.get("message");
  const terms = formData.get("terms");

  firstNameOutput.textContent = textOrDash(firstName);
  lastNameOutput.textContent = textOrDash(lastName);
  emailOutput.textContent = textOrDash(email);
  phoneOutput.textContent = textOrDash(phone);
  dateOutput.textContent = textOrDash(date);
  locationOutput.textContent = textOrDash(location);
  typeOutput.textContent = textOrDash(type);
  messageOutput.textContent = textOrDash(message);
  termsOutput.textContent = terms ? "Ja" : "Nej";

  form.reset();
  form.classList.remove("was-submitted");
}

form.addEventListener("input", () => {
  form.classList.remove("was-submitted");
});

form.addEventListener("invalid", cancelPopup, true);
form.addEventListener("submit", handleSubmit);
