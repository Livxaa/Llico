function iniciarTelaAbertura() {
  const abertura = document.getElementById("tela-abertura");
  if (!abertura) return;

  const prefereMenosMovimento =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tempoEspera = prefereMenosMovimento ? 400 : 1500;
  const tempoTransicao = prefereMenosMovimento ? 0 : 500;

  setTimeout(() => {
    abertura.classList.add("desaparecendo");
    setTimeout(() => {
      abertura.classList.add("oculta");
    }, tempoTransicao);
  }, tempoEspera);
}
