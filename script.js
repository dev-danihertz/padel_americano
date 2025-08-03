console.log("O arquivo script.js foi carregado!");


// Usuário e senha cadastrados (apenas para fins de aprendizado!)
const registeredUser = "admin";
const registeredPass = "1234";

// Seleciona o formulário
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === registeredUser && password === registeredPass) {
    message.textContent = "User and password validated successfully.";
  } else {
    message.textContent = "Invalid user or password.";
  }
});
