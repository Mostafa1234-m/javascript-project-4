let loginBtn = document.getElementById("loginBtn")
let username = document.getElementById("username")
let password = document.getElementById("password")
let getloginUser = localStorage.getItem("username")
let getloginPass = localStorage.getItem("password")


loginBtn.addEventListener("click", function(e){
    e.preventDefault()
if(username.value === "" || password.value ===""){
    alert("please fill in date")
 } else {
    if ( getloginUser && getloginUser.trim() === username.value && getloginPass && getloginPass.trim() === password.value ){
        setTimeout(() => {
        window.location ="index.html"
    }, 100)
} else {
    alert("username or password is wrong")
}
} 
})
