/* =============================================================
   ACHADOS DA CATII — sistema "pessoas entrando no grupo"
   Contador + notificações discretas (comportamento do sistema
   anterior, porém com variação mais natural e menos frequente).
   Animações ficam no CSS (transform/opacity) e respeitam
   prefers-reduced-motion. O contador pausa quando a aba fica
   oculta, para não consumir recursos à toa.
   ============================================================= */
(function () {
  'use strict';

  var counterEl = document.getElementById('liveCount');
  var toastContainer = document.getElementById('toastContainer');
  if (!counterEl || !toastContainer) return;

  var names = [
    'Ana Clara', 'Beatriz', 'Camila', 'Daniela', 'Eduarda',
    'Fernanda', 'Gabriela', 'Heloísa', 'Isabela', 'Júlia',
    'Larissa', 'Letícia', 'Luiza', 'Manuela', 'Marina',
    'Natália', 'Rafaela', 'Sofia', 'Valentina', 'Vitória',
    'Alice', 'Eloá', 'Lara', 'Cecília', 'Lorena',
    'Giovanna', 'Maria Clara', 'Bianca', 'Isis', 'Maitê'
  ];

  var verbs = [
    'entrou no grupo',
    'acabou de entrar',
    'entrou agora',
    'entrou na comunidade'
  ];

  /* valor inicial crível: entre 75 e 95 pessoas hoje (faixa solicitada: 75–125) */
  var count = Math.floor(Math.random() * 21) + 75;
  counterEl.textContent = count.toLocaleString('pt-BR');

  var isVisible = true;
  var timer = null;

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* intervalo entre notificações: 18s a 34s (discreto, não artificial) */
  function getInterval() {
    return Math.floor(Math.random() * 16000) + 18000;
  }

  function increment() {
    /* na maioria das vezes +1; às vezes rajada de +2/+3 para parecer natural.
       Trava em 125: o número nunca ultrapassa a faixa solicitada (75–125). */
    var r = Math.random();
    var step = r < 0.12 ? 3 : (r < 0.35 ? 2 : 1);
    count = Math.min(125, count + step);
    counterEl.textContent = count.toLocaleString('pt-BR');
  }

  function createToast() {
    if (!isVisible) return;
    var name = getRandomItem(names);
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML =
      '<span class="toast-avatar">' + name.charAt(0) + '</span>' +
      '<span class="toast-text"><strong>' + name + '</strong> ' +
      getRandomItem(verbs) + '</span>';
    toastContainer.appendChild(toast);
    increment();

    setTimeout(function () {
      if (!toast.parentNode) return;
      toast.classList.add('exit');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 500);
    }, 4200);
  }

  function scheduleNext() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      createToast();
      scheduleNext();
    }, getInterval());
  }

  document.addEventListener('visibilitychange', function () {
    isVisible = !document.hidden;
    if (isVisible) {
      /* aba voltou: reagenda a próxima notificação */
      if (!timer) scheduleNext();
    } else if (timer) {
      /* aba oculta: pausa de verdade os timers */
      clearTimeout(timer);
      timer = null;
    }
  });

  /* primeira notificação entre 4s e 10s após carregar */
  var initialDelay = Math.floor(Math.random() * 6000) + 4000;
  timer = setTimeout(function () {
    createToast();
    scheduleNext();
  }, initialDelay);
})();
