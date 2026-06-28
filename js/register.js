const password=document.querySelector("#password");

const bar=document.querySelector("#strengthBar");

password.addEventListener("keyup",()=>{

let value=password.value.length;

if(value<5){

bar.style.width="25%";

bar.style.background="red";

}

else if(value<8){

bar.style.width="60%";

bar.style.background="orange";

}

else{

bar.style.width="100%";

bar.style.background="green";

}

});

const form=document.querySelector("#registerForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const pass=document.querySelector("#password").value;

const confirm=document.querySelector("#confirmPassword").value;

if(pass!==confirm){

alert("Passwords do not match");

return;

}

alert("Registration Successful");

window.location="login.html";

});