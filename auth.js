const users = [
    {
        username: "admin",
        password: "admin123",
        role: "admin"
    },
    {
        username: "librarian",
        password: "lib123",
        role: "librarian"
    },
    {
        username: "student",
        password: "stu123",
        role: "student"
    },
    {
        username: "faculty",
        password: "fac123",
        role: "faculty"
    },
    {
        username: "assistant",
        password: "asst123",
        role: "assistant"
    }
];

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    let user = users.find(function(u) {
        return u.username === username &&
               u.password === password &&
               u.role === role;
    });

    if (user) {
        sessionStorage.setItem("loggedInUser", user.username);
        sessionStorage.setItem("userRole", user.role);

        window.location.href = "dashboard.html";
    } 
    else {
        document.getElementById("message").textContent =
            "Invalid username, password or role!";
    }
});