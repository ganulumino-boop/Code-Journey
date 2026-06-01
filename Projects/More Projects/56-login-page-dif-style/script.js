clearBtn = document.getElementById("clear-btn");
passsword = document.getElementById("pass");
username = document.getElementById("user");

clearBtn.addEventListener("click", () => {
  passsword.value = "";
  username.value = "";
});
