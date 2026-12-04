'use strict';

function showDiagnostics() {
  const components = document.querySelectorAll('[data-js]');
  const status = document.querySelector('[data-js-status]');

  console.info(`Найдено интерактивных компонентов: ${components.length}.`);

  if (status) {
    status.textContent = `JavaScript подключён. Компонентов: ${components.length}.`;
    status.classList.add('status--ready');
  }
}

showDiagnostics();
