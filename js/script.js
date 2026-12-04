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

function initMenu(menu) {
  const toggle = menu.querySelector('[data-menu-toggle]');
  const panel = menu.querySelector('[data-menu-panel]');
  if (!toggle || !panel) return;

  function setOpen(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  setOpen(false);

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));

  panel.addEventListener('click', (event) => {
    if (event.target.closest('a[href]')) setOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (menu.classList.contains('is-open') && !menu.contains(event.target) && !event.target.closest('dialog')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open') && !document.querySelector('dialog[open]')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initTabs(container) {
  const tabs = Array.from(container.querySelectorAll('[data-tab]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const vertical = container.querySelector('[role="tablist"]')?.getAttribute('aria-orientation') === 'vertical';
  if (!tabs.length || panels.some((panel) => !panel || !container.contains(panel))) return;

  const externalLinks = Array.from(document.querySelectorAll('[data-tab-target]'))
    .map((link) => ({ link, index: tabs.findIndex((tab) => tab.id === link.dataset.tabTarget) }))
    .filter(({ index }) => index !== -1);

  function select(index, focus = false) {
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });

    externalLinks.forEach(({ link, index: linkIndex }) => {
      if (linkIndex === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    if (focus) tabs[index].focus();
  }

  const selected = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
  select(Math.max(0, selected));

  externalLinks.forEach(({ link, index }) => {
    link.addEventListener('click', () => select(index));
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;

      switch (event.key) {
        case vertical ? 'ArrowUp' : 'ArrowLeft':
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case vertical ? 'ArrowDown' : 'ArrowRight':
          nextIndex = (index + 1) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      select(nextIndex, true);
    });
  });
}

function initAccordion(container) {
  const toggles = Array.from(container.querySelectorAll('[data-accordion-toggle]'));
  const panels = toggles.map((toggle) => document.getElementById(toggle.getAttribute('aria-controls')));
  if (!toggles.length || panels.some((panel) => !panel || !container.contains(panel))) return;

  function openPanel(index) {
    toggles.forEach((toggle, toggleIndex) => {
      const open = toggleIndex === index;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.classList.toggle('is-open', open);
      panels[toggleIndex].classList.toggle('is-open', open);
      panels[toggleIndex].hidden = !open;
    });
  }

  openPanel(toggles.findIndex((toggle) => toggle.getAttribute('aria-expanded') === 'true'));

  toggles.forEach((toggle, index) => {
    toggle.addEventListener('click', () => {
      openPanel(toggle.getAttribute('aria-expanded') === 'true' ? -1 : index);
    });
  });
}

function initSlider(slider) {
  const slides = Array.from(slider.querySelectorAll('[data-slide]'));
  const previous = slider.querySelector('[data-slide-prev]');
  const next = slider.querySelector('[data-slide-next]');
  const count = slider.querySelector('[data-slide-count]');
  if (!slides.length || !previous || !next || !count) return;

  const positions = ['current', 'next', 'following'];
  let current = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));

  function render() {
    const visibleSlides = positions.slice(0, slides.length).map((_, offset) => (
      slides[(current + offset) % slides.length]
    ));

    slides.forEach((slide, index) => {
      const position = positions[visibleSlides.indexOf(slide)] || '';
      slide.dataset.position = position;
      slide.hidden = !position;
      slide.classList.toggle('is-active', index === current);

      if (index === current) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
    });

    slides[current].parentElement.append(...visibleSlides);
    count.textContent = `${current + 1} / ${slides.length}`;
  }

  function move(direction) {
    current = (current + direction + slides.length) % slides.length;
    render();
  }

  previous.disabled = slides.length < 2;
  next.disabled = slides.length < 2;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  render();
}

function initDialog(dialog, openers) {
  const workTitle = dialog.querySelector('[data-work-dialog-title]');
  const workAuthor = dialog.querySelector('[data-work-dialog-author]');
  const workImage = dialog.querySelector('[data-work-dialog-image]');
  let opener = null;

  openers.forEach((button) => {
    if (button.dataset.dialogOpen !== dialog.id) return;

    button.addEventListener('click', () => {
      if (dialog.open) return;
      opener = button;

      if (workTitle) workTitle.textContent = button.dataset.workTitle || '';
      if (workAuthor) workAuthor.textContent = button.dataset.workAuthor || '';
      if (workImage) {
        const image = button.querySelector('img');
        if (image) {
          workImage.src = image.currentSrc || image.src;
          workImage.alt = image.alt;
        }
        workImage.hidden = !image;
      }

      dialog.showModal();
    });
  });

  dialog.querySelectorAll('[data-dialog-close]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    opener?.focus();
    opener = null;
  });
}

function initCookies(banner) {
  const accept = banner.querySelector('[data-cookies-accept]');
  if (!accept) return;

  const consentKey = 'practice-3-4:cookie-consent';
  let accepted = false;

  try {
    accepted = localStorage.getItem(consentKey) === 'accepted';
  } catch {
    // The banner can still be dismissed when browser storage is unavailable.
  }

  banner.hidden = accepted;

  accept.addEventListener('click', () => {
    try {
      localStorage.setItem(consentKey, 'accepted');
    } catch {
      // Dismiss the banner for this visit even without persistent storage.
    }

    banner.hidden = true;
  });
}

function initForm(form) {
  const fields = Array.from(form.querySelectorAll('input[required], input[type="email"], textarea[required]'));
  const messages = Array.from(form.querySelectorAll('[data-form-error]'));
  const status = form.querySelector('[data-form-status]');
  if (!status || !fields.length) return;

  function showFieldError(field, message) {
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');

    const output = messages.find((element) => element.dataset.formError === field.id);
    if (output) {
      output.textContent = message;
      output.hidden = !message;
    }
  }

  function showStatus(message, state) {
    status.textContent = message;
    status.classList.toggle('is-error', state === 'error');
    status.classList.toggle('is-success', state === 'success');
  }

  function validate(field) {
    if (field.type === 'checkbox') {
      return field.required && !field.checked ? 'Подтвердите согласие на обработку данных.' : '';
    }

    const value = field.value.trim();
    if (field.type !== 'password') field.value = value;

    if (field.required && !value) {
      const label = field.labels?.[0]?.textContent.trim();
      return label ? `Заполните поле «${label}».` : 'Заполните обязательное поле.';
    }

    if (field.type === 'email' && value) {
      const hasEmailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!hasEmailFormat || field.validity.typeMismatch) return 'Введите корректный адрес электронной почты.';
    }

    if (field.minLength > 0 && value.length < field.minLength && value) {
      return `Введите не менее ${field.minLength} символов.`;
    }

    return '';
  }

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      showFieldError(field, '');
      showStatus('', '');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = [];
    fields.forEach((field) => {
      const message = validate(field);
      showFieldError(field, message);
      if (message) errors.push({ field, message });
    });

    if (errors.length) {
      showStatus(errors.map(({ message }) => message).join(' '), 'error');
      errors[0].field.focus();
      return;
    }

    form.reset();
    showStatus('Данные формы успешно проверены.', 'success');
  });
}

function initGallery(gallery) {
  const search = gallery.querySelector('[data-gallery-search]');
  const input = search?.querySelector('input[type="search"]');
  const more = gallery.querySelector('[data-gallery-more]');
  const empty = gallery.querySelector('[data-gallery-empty]');
  const cards = Array.from(gallery.querySelectorAll('[data-gallery-card]'));
  const firstExtra = cards.find((card) => card.hasAttribute('data-gallery-extra'));
  if (!input || !cards.length) return;

  const resultsPanel = cards[0].closest('[role="tabpanel"]');
  const resultsTab = document.getElementById(resultsPanel?.getAttribute('aria-labelledby'));

  const indexedCards = cards.map((card) => {
    const details = card.matches('[data-work-title]') ? card : card.querySelector('[data-work-title]');
    const title = details?.dataset.workTitle || '';
    const author = details?.dataset.workAuthor || '';
    const keywords = `${title} ${author}`.trim() || card.textContent;

    return {
      card,
      extra: card.hasAttribute('data-gallery-extra'),
      keywords: keywords.toLocaleLowerCase('ru'),
    };
  });

  let expanded = false;

  function render() {
    const query = input.value.trim().toLocaleLowerCase('ru');
    let visible = 0;

    indexedCards.forEach(({ card, extra, keywords }) => {
      card.hidden = query ? !keywords.includes(query) : extra && !expanded;
      if (!card.hidden) visible += 1;
    });

    if (more) more.hidden = expanded || Boolean(query) || !firstExtra;
    if (empty) empty.hidden = visible > 0;
  }

  function showResults() {
    if (resultsPanel?.hidden) resultsTab?.click();
    render();
  }

  input.addEventListener('input', showResults);
  search.addEventListener('submit', (event) => {
    event.preventDefault();
    showResults();
  });
  more?.addEventListener('click', () => {
    expanded = true;
    render();
    const focusTarget = firstExtra?.matches('button, a[href]') ? firstExtra : firstExtra?.querySelector('button, a[href]');
    focusTarget?.focus();
  });

  render();
}

showDiagnostics();

document.querySelectorAll('[data-js="menu"]').forEach(initMenu);
document.querySelectorAll('[data-js="tabs"]').forEach(initTabs);
document.querySelectorAll('[data-js="accordion"]').forEach(initAccordion);
document.querySelectorAll('[data-js="slider"]').forEach(initSlider);
document.querySelectorAll('[data-js="cookies"]').forEach(initCookies);
document.querySelectorAll('[data-js="form"]').forEach(initForm);
document.querySelectorAll('[data-gallery]').forEach(initGallery);

const dialogOpeners = document.querySelectorAll('[data-dialog-open]');
document.querySelectorAll('dialog[data-js="modal"]').forEach((dialog) => {
  initDialog(dialog, dialogOpeners);
});
