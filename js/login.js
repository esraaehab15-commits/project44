
let eemail = document.querySelector("#firstname"); 
let password = document.querySelector("#password");
let loginBtn = document.querySelector("#sign_in");


let getUser = localStorage.getItem("username");
let getEmail = localStorage.getItem("email");
let getPassword = localStorage.getItem("password");


function showNotification(msg, isError = false) {
    let box = document.getElementById("notification-box");
    if (box) {
        box.innerHTML = msg;
        box.style.display = "block";
        box.style.backgroundColor = isError ? "#dc3545" : "#768064";
        setTimeout(() => { box.style.display = "none"; }, 2000);
    } else {
        alert(msg);
    }
}


loginBtn.addEventListener("click", function (e) {
    e.preventDefault();

    
    if (eemail.value === "" || password.value === "") {
        showNotification("Please fill all data!", true);
    } else {
      
        if (
            (eemail.value.trim() === getUser || eemail.value.trim() === getEmail) && 
            password.value === getPassword
        ) {
            showNotification("Login Successful! Welcome back.");
            
            setTimeout(() => {
                window.location = "index.html";
            }, 1500);
        } else {
            showNotification("Username or Password is wrong", true);
        }
    }
});