const registerForm =
document.getElementById("registerForm");

const loginForm =
document.getElementById("loginForm");

function toast(msg){

const t =
document.getElementById("toast");

t.innerText = msg;

t.classList.add("show");

setTimeout(()=>{
t.classList.remove("show");
},3000);

}

document.querySelectorAll(".toggle")
.forEach(icon=>{

icon.addEventListener("click",()=>{

const input =
icon.previousElementSibling;

if(input.type==="password"){

input.type="text";

icon.classList.replace(
"fa-eye",
"fa-eye-slash"
);

}else{

input.type="password";

icon.classList.replace(
"fa-eye-slash",
"fa-eye"
);

}

});

});

const password =
document.getElementById("password");

if(password){

password.addEventListener("input",()=>{

let value=password.value;

let strength=0;

if(value.length>5) strength+=25;
if(value.match(/[A-Z]/)) strength+=25;
if(value.match(/[0-9]/)) strength+=25;
if(value.match(/[^A-Za-z0-9]/))
strength+=25;

const bar =
document.getElementById("strengthBar");

bar.style.width =
strength+"%";

if(strength<=25)
bar.style.background="red";

else if(strength<=50)
bar.style.background="orange";

else if(strength<=75)
bar.style.background="gold";

else
bar.style.background="green";

});

}

if(registerForm){

registerForm.addEventListener("submit",
e=>{

e.preventDefault();

const fullname=
document.getElementById("fullname").value;

const username=
document.getElementById("username").value;

const email=
document.getElementById("email").value;

const mobile=
document.getElementById("mobile").value;

const password=
document.getElementById("password").value;

const confirm=
document.getElementById("confirmPassword").value;

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
!fullname ||
!username ||
!email ||
!mobile ||
!password ||
!confirm
){
toast("Fill all fields");
return;
}

if(!emailPattern.test(email)){
toast("Invalid Email");
return;
}

if(password !== confirm){
toast("Passwords do not match");
return;
}

const user={
fullname,
username,
email,
mobile,
password
};

localStorage.setItem(
"user",
JSON.stringify(user)
);

toast("Registration Successful");

setTimeout(()=>{
window.location=
"user-login.html";
},1500);

});

}

if(loginForm){

loginForm.addEventListener("submit",
e=>{

e.preventDefault();

const login =
document.getElementById("loginEmail").value;

const pass =
document.getElementById("loginPassword").value;

const user =
JSON.parse(
localStorage.getItem("user")
);

if(
user &&
(
login===user.email ||
login===user.username
) &&
pass===user.password
){

localStorage.setItem(
"loggedIn",
"true"
);

toast("Login Successful");

setTimeout(()=>{

window.location=
"user-dashboard.html";

},1000);

}else{

toast("Invalid Credentials");

}

});

}

const toggle =
document.querySelector(".theme-toggle");

if(toggle){

toggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

}