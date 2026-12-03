Tfunction configurarTelaCrianca(estado, aoAtualizarHistorico) {
  const botoesEmocao = document.querySelectorAll(".btn-emocao");
  const emojiBrincadeira = document.getElementById("brincadeira-emoji");
  const tituloBrincadeira = document.getElementById("brincadeira-titulo");
  const descBrincadeira = document.getElementById("brincadeira-descricao");
  const btnOutra = document.getElementById("btn-outra-brincadeira");
  const btnSalvar = document.getElementById("btn-salvar-emocao");
  const avisoSalvo = document.getElementById("aviso-salvo");

  const emojisPadraoPorEmocao = {
    Feliz: "🎉",
    Calmo: "🌿",
    Bravo: "🎈",
    Triste: "🧸",
    Ansioso: "🌬️"
  };

  let emocaoAtual = null;
  let emojiAtual = null;
  let indiceIdeia = 0;

  function exibirBrincadeira() {
    if (!emocaoAtual) return;
    const lista = BRINCADEIRAS_POR_EMOCAO[emocaoAtual] || [];
    if (!lista.length) return;

    const ideia = lista[indiceIdeia % lista.length];
    emojiBrincadeira.textContent =
      ideia.emoji || emojisPadraoPorEmocao[emocaoAtual] || "🎈";
    tituloBrincadeira.textContent = ideia.titulo;
    descBrincadeira.textContent = ideia.descricao;
    btnOutra.disabled = lista.length <= 1;
    btnSalvar.disabled = false;
  }

  botoesEmocao.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesEmocao.forEach((b) => b.classList.remove("selecionada"));
      botao.classList.add("selecionada");

      emocaoAtual = botao.dataset.emocao;
      emojiAtual = botao.dataset.emoji;
      indiceIdeia = 0;
      avisoSalvo.textContent = "";
      exibirBrincadeira();
    });
  });

  btnOutra.addEventListener("click", () => {
    if (!emocaoAtual) return;
    indiceIdeia += 1;
    avisoSalvo.textContent = "";
    exibirBrincadeira();
  });

  btnSalvar.addEventListener("click", () => {
    if (!emocaoAtual) return;

    const agora = new Date();
    const registro = {
      emocao: emocaoAtual,
      emoji: emojiAtual || "🐾",
      brincadeira: tituloBrincadeira.textContent,
      dataHora: agora.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    estado.historico.unshift(registro);
    salvarEstado(estado);
    avisoSalvo.textContent = `Pronto! Guardamos que você se sentiu ${emocaoAtual}.`;
    if (typeof aoAtualizarHistorico === "function") {
      aoAtualizarHistorico();
    }
  });
}
