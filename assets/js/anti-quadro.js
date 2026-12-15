// Proteção contra clickjacking na área de gestão: a página começa escondida (classe anti-quadro)
// e só aparece quando não está dentro de um iframe de outro site. Fica em arquivo próprio porque
// a CSP não permite script inline, e o GitHub Pages não envia o cabeçalho frame-ancestors.
(function () {
  if (window.top === window.self) {
    document.documentElement.classList.remove('anti-quadro');
  } else {
    try { window.top.location.replace(window.self.location.href); } catch (e) { /* fica escondida */ }
  }
})();
