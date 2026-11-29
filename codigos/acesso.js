function configurarAcesso(estado, aoAutenticar) {
  const abaLogin = document.getElementById("aba-login");
  const abaCadastro = document.getElementById("aba-cadastro");
  const formLogin = document.getElementById("form-login");
  const formCadastro = document.getElementById("form-cadastro");
  const msgAcesso = document.getElementById("mensagem-acesso");

  function mostrarMensagem(texto, erro = false) {
    if (!msgAcesso) return;
    msgAcesso.textContent = texto;
    msgAcesso.classList.toggle("erro", erro);
  }

  function alternarAba(modo) {
    const ehLogin = modo === "login";
    abaLogin.classList.toggle("ativa", ehLogin);
    abaCadastro.classList.toggle("ativa", !ehLogin);
    formLogin.classList.toggle("ativa", ehLogin);
    formCadastro.classList.toggle("ativa", !ehLogin);
    mostrarMensagem("");
  }

  abaLogin.addEventListener("click", () => alternarAba("login"));
  abaCadastro.addEventListener("click", () => alternarAba("cadastro"));

  formLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const identificador = document.getElementById("login-usuario").value.trim();
    const senha = document.getElementById("login-senha").value;

    if (!identificador || !senha) {
      mostrarMensagem("Preencha o usuário/e-mail e a senha.", true);
      return;
    }

    if (estado.conta.email && identificador !== estado.conta.email && identificador !== estado.conta.responsavel) {
      mostrarMensagem("Conta não encontrada. Você pode cadastrar uma nova na aba Cadastrar.", true);
      return;
    }

    if (estado.conta.senha && senha !== estado.conta.senha) {
      mostrarMensagem("Senha incorreta. Tente novamente.", true);
      return;
    }

    if (!estado.conta.email) {
      estado.conta.email = identificador;
      estado.conta.senha = senha;
    }

    estado.usuarioLogado = true;
    salvarEstado(estado);
    mostrarMensagem("");
    aoAutenticar();
  });

  formCadastro.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const responsavel = document.getElementById("cad-responsavel").value.trim();
    const crianca = document.getElementById("cad-crianca").value.trim();
    const email = document.getElementById("cad-email").value.trim();
    const senha = document.getElementById("cad-senha").value;

    if (!responsavel || !crianca || !email || senha.length < 4) {
      mostrarMensagem("Preencha todos os campos (senha com pelo menos 4 caracteres).", true);
      return;
    }

    estado.conta = { responsavel, crianca, email, senha };
    estado.usuarioLogado = true;
    salvarEstado(estado);
    mostrarMensagem("");
    aoAutenticar();
  });
}
