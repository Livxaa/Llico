function renderizarDicasPais() {
  const container = document.getElementById("lista-dicas");
  if (!container) return;

  container.innerHTML = "";
  DICAS_PAIS.forEach((dica) => {
    const cartao = document.createElement("article");
    cartao.className = "cartao-dica";

    const titulo = document.createElement("h4");
    titulo.textContent = dica.titulo;

    const texto = document.createElement("p");
    texto.textContent = dica.texto;

    const link = document.createElement("a");
    link.href = dica.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = dica.linkTexto;

    cartao.appendChild(titulo);
    cartao.appendChild(texto);
    cartao.appendChild(link);
    container.appendChild(cartao);
  });
}

function renderizarHistoricoPais(estado) {
  const lista = document.getElementById("lista-historico");
  if (!lista) return;

  lista.innerHTML = "";

  if (!estado.historico.length) {
    const vazio = document.createElement("li");
    vazio.className = "historico-vazio";
    vazio.textContent = "Ainda não há registros de emoções. Quando a criança fizer um check-in, aparecerá aqui.";
    lista.appendChild(vazio);
    return;
  }

  estado.historico.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-historico";

    const esquerda = document.createElement("div");
    const titulo = document.createElement("strong");
    titulo.textContent = `${item.emoji} ${item.emocao}`;

    const detalhe = document.createElement("small");
    detalhe.textContent = item.brincadeira ? `Atividade: ${item.brincadeira}` : "Check-in emocional";

    esquerda.appendChild(titulo);
    esquerda.appendChild(detalhe);

    const hora = document.createElement("small");
    hora.textContent = item.dataHora;

    li.appendChild(esquerda);
    li.appendChild(hora);
    lista.appendChild(li);
  });
}

function configurarTelaPais(estado) {
  const btnLimpar = document.getElementById("btn-limpar-historico");
  renderizarDicasPais();
  renderizarHistoricoPais(estado);

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      estado.historico = [];
      salvarEstado(estado);
      renderizarHistoricoPais(estado);
    });
  }
}
