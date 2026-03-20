let registerBtn = document.getElementById("registerBtn")
let username = document.getElementById("username")
let password = document.getElementById("password")
let email = document.getElementById("email")


registerBtn.addEventListener("click", function(e){
    e.preventDefault()
if (username.value ==="" || password.value ==="" || email.value ===""){
    alert("please fill date")
} else{
    localStorage.setItem("username", username.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("password", password.value);
    setTimeout(() => {
        window.location = "login.html"
    }, 100);
}

})

