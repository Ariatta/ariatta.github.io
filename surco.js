/* Marco fino de metal verde oscuro alrededor de la página. Solo en pantallas grandes: en el teléfono encierra el texto. */
window.SURCO = (() => {
  const CONTORNO = true;   // false = se va el borde del sitio
  const pagina = document.getElementById('pagina'), svg = document.getElementById('surco');
  const trazar = () => {
    const { width: W, height: H } = pagina.getBoundingClientRect(), m = 22;
    svg.style.height = H + 'px';
    svg.innerHTML = CONTORNO && W >= 1000 ? `<rect class="borde" x="${m}.5" y=".5" width="${W - 2 * m - 1}" height="${H - m}" rx="14"/>` : '';
  };
  new ResizeObserver(trazar).observe(pagina);
  return { trazar };
})();
