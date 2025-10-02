window.onload = function (e) {
    var txtEmail = document.getElementById("txtEmail");

    txtEmail.focus();

    var form = document.getElementById("frmLogin");

    form.onsubmit = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        var senha = document.getElementById("txtSenha").value;

        if (email == "" || senha == "") {

            var spnErro = document.getElementById("spnErro");

            spnErro.innerText = "Os campos acima são obrigatórios.";

            spnErro.style.display = "block";

            setTimeout(function () {
                spnErro.style.display = "none";
            }, 5000);
        }
        else {

            fazerLogin(email, senha);
        }
    };

    function fazerLogin(email, senha) {

        var data = JSON.stringify({
  "email": email,
  "senha": senha
});

var xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener("readystatechange", function() {
  if(this.readyState === 4) {
    
      var loginResult = JSON.parse(this.responseText);

      if (loginResult.sucesso) {

          localStorage.setItem("usuarioGuid", loginResult.usuarioGuid);

          window.location.href = "home.html";
      }
      else {
          exibirMensagemErro(loginResult.mensagem);
      }
  }
});

xhr.open("POST", "https://localhost:44336/api/usuario/login");
xhr.setRequestHeader("Content-Type", "application/json");

xhr.send(data);
    }
}