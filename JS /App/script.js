const loginForm = document.getElementById("loginForm");
const h2 = document.getElementById("h2");
const fname = document.getElementById("fName");
const lname = document.getElementById("lName");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let fullName = fname.value.trim() + " " + lname.value.trim();
  h2.textContent = fullName;
});
