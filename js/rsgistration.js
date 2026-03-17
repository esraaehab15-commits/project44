
let firstname = document.querySelector("#firstname");
let lastname = document.querySelector("#lastname");
let email2 = document.querySelector("#email2");
let password2 = document.querySelector("#password2");
let confi = document.querySelector("#confi");
let phone = document.querySelector("#phone");
let register_btn = document.querySelector("#sign_up");


function showNotification(msg, isError = false) {
    let box = document.getElementById("notification-box");
    if (box) {
        box.innerHTML = msg;
        box.style.display = "block";
        box.style.backgroundColor = isError ? "#dc3545" : "#768064"; 
        setTimeout(() => { box.style.display = "none"; }, 2500);
    } else {
        alert(msg); 
    }
}


register_btn.addEventListener("click", function (e) {
    e.preventDefault();

   
    if (firstname.value === "" || lastname.value === "" || email2.value === "" || 
        password2.value === "" || confi.value === "" || phone.value === "") {
        showNotification("Please fill all fields!", true);
    } 
  
    else if (password2.value !== confi.value) {
        showNotification("Passwords do not match!", true);
    } 
    else {
        
        localStorage.setItem("username", firstname.value + " " + lastname.value);
        localStorage.setItem("email", email2.value);
        localStorage.setItem("password", password2.value);
        localStorage.setItem("phone", phone.value);

        showNotification("Account created successfully! Redirecting...");

        
        setTimeout(() => {
            window.location.href = "log in.html"; 
        }, 2000);
    }
});










