const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const response = await fetch("http://localhost:5678/api/users/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: email,
        password: password
    })
});
if (!response.ok) {
    alert("Erreur dans l'identifiant ou le mot de passe");
    return;
}
const result = await response.json();
console.log(result);
localStorage.setItem("token", result.token);
window.location.href = "index.html";



});

