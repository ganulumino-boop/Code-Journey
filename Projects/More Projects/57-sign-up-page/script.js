clearBtn = document.getElementById("clear-btn");
passsword = document.getElementById("pass");
username = document.getElementById("user");
fullname = document.getElementById("full-name");

clearBtn.addEventListener("click", () => {
  passsword.value = "";
  username.value = "";
  fullname.value = "";
});
