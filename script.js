const togglePasswordVisibility = (inputElement,toggleElement) => {
    if(inputElement.type === "password"){
        inputElement.type = "text" ;
        toggleElement.innerHtML = '<i class="far fa-eye"></i>'
    }
    else{
        inputElement.type = "password" ;
        toggleElement.innerHtML = '<i class="far fa-eye"></i>'
    }
}

const passwordInput = window.document.getElementById("Password");
const togglePassword = window.document.getElementById("togglePassword");
const passwordConfirm = window.document.getElementById("ConfirmPassword");
const togglePasswordConfirm = window.document.getElementById("togglePasswordConfirm");

togglePassword.addEventListener("click",()=>{
    togglePasswordVisibility(passwordInput,togglePassword);
});

togglePasswordConfirm.addEventListener("click",()=>{
    togglePasswordVisibility(passwordConfirm,togglePasswordConfirm);
});