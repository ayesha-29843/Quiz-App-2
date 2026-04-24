
var logregBox = document.querySelector('.logreg-box');
var loginLink = document.querySelector('.login-link');
var registerLink = document.querySelector('.register-link');

registerLink.addEventListener('click', () => {
    logregBox.classList.add('active');
});

loginLink.addEventListener('click', () => {
    logregBox.classList.remove('active');
});

document.getElementById("signupBtn").addEventListener("click", function(e) {
    e.preventDefault();

    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(user => user.email === email);

    if (exists) {
        alert("Account already exists!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Now login");
    logregBox.classList.remove('active');
});

document.getElementById("loginBtn").addEventListener("click", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
        user => user.email === email && user.password === password
    );

    if (validUser) {
        alert("Login successful ✅");

        localStorage.setItem("currentUser", JSON.stringify(validUser));

        window.open("quiz.html", "_blank");

    } else {
        alert("❌ NO Account Found.... ");
    }
});