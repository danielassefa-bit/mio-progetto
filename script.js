// Questo file contiene il comportamento della pagina.
// Il messaggio si vede nella console del browser (F12 → Console).
console.log('La pagina è pronta.');

// Mostra il saluto quando si fa clic sul pulsante.
const pulsanteCiao = document.querySelector('#pulsante-ciao');
const messaggioCiao = document.querySelector('#messaggio-ciao');

pulsanteCiao.addEventListener('click', () => {
  messaggioCiao.hidden = false;
});
