// FORM SUBMIT HANDLER
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault(); 

    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.getElementById("password").value.trim();

    // email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        alert("Please enter a valid email ");
        return;
    }

    if(password.length < 4){
        alert("Password must be at least 4 characters ");
        return;
    }

    // get existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check duplicate account
    const exists = users.find(u => u.username === email);
    if(exists){
        alert("Account already exists  Please login");
        return;
    }

    // save new user
    users.push({ username: email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully ");
    window.location.href = "login.html";
});

// PASSWORD TOGGLE
function togglePassword(){
    const input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}
