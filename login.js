// LOGIN SUBMIT
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
        u => u.username === email && u.password === password
    );

    if(!validUser){
        alert("Invalid email or password ");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    window.location.href = "index.html";
});

// PASSWORD TOGGLE
function togglePassword(){
    const input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}
