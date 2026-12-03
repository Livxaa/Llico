let meuGraficoEmocoes = null;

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

function renderizarGraficoEmocoes(estado) {
  const canvas = document.getElementById("graficoEmocoes");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Contabilizar a frequência de cada emoção no estado
  const contagem = {
    Feliz: 0,
    Calmo: 0,
    Bravo: 0,
    Triste: 0,
    Ansioso: 0
  };

  estado.historico.forEach((item) => {
    if (contagem[item.emocao] !== undefined) {
      contagem[item.emocao]++;
    }
  });

  // Destruir gráfico anterior para evitar sobreposição ao atualizar
  if (meuGraficoEmocoes) {
    meuGraficoEmocoes.destroy();
  }

  // Criar o novo gráfico com Chart.js
  meuGraficoEmocoes = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Feliz", "Calmo", "Bravo", "Triste", "Ansioso"],
      datasets: [{
        label: "Frequência das Emoções",
        data: [
          contagem.Feliz,
          contagem.Calmo,
          contagem.Bravo,
          contagem.Triste,
          contagem.Ansioso
        ],
        backgroundColor: [
          "rgba(74, 222, 128, 0.7)",  // Verde (Feliz)
          "rgba(96, 165, 250, 0.7)",  // Azul (Calmo)
          "rgba(248, 113, 113, 0.7)", // Vermelho (Bravo)
          "rgba(129, 140, 248, 0.7)", // Índigo (Triste)
          "rgba(251, 191, 36, 0.7)"   // Amarelo (Ansioso)
        ],
        borderColor: [
          "rgb(74, 222, 128)",
          "rgb(96, 165, 250)",
          "rgb(248, 113, 113)",
          "rgb(129, 140, 248)",
          "rgb(251, 191, 36)"
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

function configurarTelaPais(estado) {
  const btnLimpar = document.getElementById("btn-limpar-historico");
  renderizarDicasPais();
  renderizarHistoricoPais(estado);
  renderizarGraficoEmocoes(estado);

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      estado.historico = [];
      salvarEstado(estado);
      renderizarHistoricoPais(estado);
      renderizarGraficoEmocoes(estado);
    });
  }
}