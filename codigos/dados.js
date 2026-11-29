const CHAVE_DADOS = "lilico_dados_v1";

const BRINCADEIRAS_POR_EMOCAO = {
  Feliz: [
    {
      emoji: "🎉",
      titulo: "Dança da Vitória",
      descricao: "Escolha sua música favorita e faça 3 passos bem divertidos para comemorar o que deixou você feliz hoje."
    },
    {
      emoji: "🎨",
      titulo: "Cartão de Gratidão",
      descricao: "Desenhe algo legal que aconteceu hoje ou conte para alguém uma coisa boa que você viveu."
    }
  ],
  Calmo: [
    {
      emoji: "🧩",
      titulo: "Caça aos Detalhes",
      descricao: "Olhe ao redor e encontre 3 coisas azuis e 2 coisas macias sem correr."
    },
    {
      emoji: "📖",
      titulo: "Cantinho do Sossego",
      descricao: "Escolha um livro ou desenho tranquilo e passe alguns minutinhos curtindo a calma."
    }
  ],
  Bravo: [
    {
      emoji: "🎈",
      titulo: "Sopro do Balão Gigante",
      descricao: "Puxe o ar pelo nariz contando até 3 e solte devagar pela boca como se enchesse um balão."
    },
    {
      emoji: "🧸",
      titulo: "Abraço Forte na Almofada",
      descricao: "Aperte bem firme uma almofada ou travesseiro por alguns segundos para soltar a tensão."
    }
  ],
  Triste: [
    {
      emoji: "🤗",
      titulo: "Pedido de Colo ou Abraço",
      descricao: "Vá até alguém de confiança e diga: 'Hoje eu estou um pouco triste, posso ganhar um abraço?'."
    },
    {
      emoji: "🖍️",
      titulo: "Desenho do Que Está no Coração",
      descricao: "Use as cores que você quiser para mostrar como está por dentro, sem precisar explicar tudo em palavras."
    }
  ],
  Ansioso: [
    {
      emoji: "🐢",
      titulo: "Modo Tartaruga",
      descricao: "Encolha os ombros devagar, respire fundo e ande bem devagar como uma tartaruga tranquila."
    },
    {
      emoji: "🖐️",
      titulo: "Jogo dos 5 Sentidos",
      descricao: "Diga em voz alta 2 coisas que você vê, 2 que você ouve e 1 que você pode tocar agora."
    }
  ],
  Surpreso: [
    {
      emoji: "🕵️",
      titulo: "Pequeno Detetive",
      descricao: "Conte o que mais chamou sua atenção nessa novidade e o que você acha que vai acontecer depois."
    },
    {
      emoji: "🎭",
      titulo: "Careta da Novidade",
      descricao: "Faça uma expressão bem engraçada de surpresa e invente uma história curta sobre o que você descobriu."
    }
  ]
};

const DICAS_PAIS = [
  {
    titulo: "Validar antes de corrigir",
    texto: "Quando a criança sentir raiva, tristeza ou medo, acolher a emoção sem julgamento ajuda o cérebro a sair do alerta antes de conversar sobre limites.",
    linkTexto: "Ler guia de educação positiva (UNICEF)",
    url: "https://www.unicef.org/parenting/"
  },
  {
    titulo: "Nomear emoções no dia a dia",
    texto: "Ajudar a criança a dar nome ao que sente ('parece que você ficou frustrado porque a torre caiu') amplia o vocabulário emocional e reduz explosões.",
    linkTexto: "Explorar orientações sobre desenvolvimento infantil (Zero to Three)",
    url: "https://www.zerotothree.org/"
  },
  {
    titulo: "Rotinas de acolhimento e calma",
    texto: "Pequenos rituais de respiração, pausa ou leitura em família criam previsibilidade e segurança emocional.",
    linkTexto: "Ver conteúdos educativos (Nova Escola)",
    url: "https://novaescola.org.br/"
  }
];

function obterEstadoPadrao() {
  return {
    usuarioLogado: false,
    conta: {
      responsavel: "Responsável",
      crianca: "Pequeno(a)",
      email: "",
      senha: ""
    },
    historico: []
  };
}

function carregarEstado() {
  try {
    const bruto = localStorage.getItem(CHAVE_DADOS);
    if (!bruto) return obterEstadoPadrao();
    const parseado = JSON.parse(bruto);
    return {
      ...obterEstadoPadrao(),
      ...parseado,
      conta: {
        ...obterEstadoPadrao().conta,
        ...(parseado.conta || {})
      },
      historico: Array.isArray(parseado.historico) ? parseado.historico : []
    };
  } catch (erro) {
    return obterEstadoPadrao();
  }
}

function salvarEstado(estado) {
  try {
    localStorage.setItem(CHAVE_DADOS, JSON.stringify(estado));
  } catch (erro) {
    console.warn("Não foi possível salvar no armazenamento local:", erro);
  }
}
