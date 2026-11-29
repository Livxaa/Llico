function iniciarTelaAbertura() {
  const abertura = document.getElementById("tela-abertura");
  if (!abertura) return;

  const prefereMenosMovimento =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tempoEspera = prefereMenosMovimento ? 500 : 2400;
  const tempoTransicao = prefereMenosMovimento ? 0 : 650;

  setTimeout(() => {
    abertura.classList.add("desaparecendo");
    setTimeout(() => {
      abertura.classList.add("oculta");
    }, tempoTransicao);
  }, tempoEspera);
}
