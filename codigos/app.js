document.addEventListener("DOMContentLoaded", () => {
  iniciarTelaAbertura();

  const estado = carregarEstado();

  const telas = {
    acesso: document.getElementById("tela-acesso"),
    perfil: document.getElementById("tela-perfil"),
    crianca: document.getElementById("tela-crianca"),
    pais: document.getElementById("tela-pais")
  };

  function irParaTela(nomeTela) {
    Object.values(telas).forEach((tela) => {
      if (tela) tela.classList.remove("ativa");
    });
    if (telas[nomeTela]) {
      telas[nomeTela].classList.add("ativa");
    }
    atualizarTextosPerfis();
  }

  function atualizarTextosPerfis() {
    const nomeCrianca = estado.conta.crianca || "sua criança";
    const nomeResponsavel = estado.conta.responsavel || "Família";

    const saudacaoPerfil = document.getElementById("saudacao-perfil");
    const nomeCriancaTopo = document.getElementById("nome-crianca-topo");
    const nomeCriancaPais = document.getElementById("nome-crianca-pais");

    if (saudacaoPerfil) saudacaoPerfil.textContent = `Olá, ${nomeResponsavel}!`;
    if (nomeCriancaTopo) nomeCriancaTopo.textContent = `Oi, ${nomeCrianca}! Como você está hoje?`;
    if (nomeCriancaPais) nomeCriancaPais.textContent = nomeCrianca;
  }

  configurarAcesso(estado, () => {
    irParaTela("perfil");
  });

  // Atualiza o histórico e o gráfico quando a criança guarda uma emoção
  configurarTelaCrianca(estado, () => {
    renderizarHistoricoPais(estado);
    renderizarGraficoEmocoes(estado);
  });

  configurarTelaPais(estado);

  document.getElementById("escolher-crianca").addEventListener("click", () => {
    irParaTela("crianca");
  });

  // Atualiza o histórico e o gráfico ao entrar no Espaço dos Pais
  document.getElementById("escolher-pais").addEventListener("click", () => {
    renderizarHistoricoPais(estado);
    renderizarGraficoEmocoes(estado);
    irParaTela("pais");
  });

  document.querySelectorAll('[data-acao="trocar-perfil"]').forEach((btn) => {
    btn.addEventListener("click", () => irParaTela("perfil"));
  });

  document.querySelectorAll('[data-acao="sair"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      estado.usuarioLogado = false;
      salvarEstado(estado);
      irParaTela("acesso");
    });
  });

  atualizarTextosPerfis();
  if (estado.usuarioLogado) {
    irParaTela("perfil");
  } else {
    irParaTela("acesso");
  }
});