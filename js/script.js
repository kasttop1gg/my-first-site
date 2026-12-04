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
  const track = slides[0].parentElement;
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

    track.append(...visibleSlides);
    const peek = slides[(current + positions.length) % slides.length].querySelector('img');
    track.style.setProperty('--slide-peek', slides.length > positions.length && peek ? `url("${peek.src}")` : 'none');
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

function initWorkPreview(dialog) {
  const title = dialog.querySelector('[data-work-dialog-title]');
  const author = dialog.querySelector('[data-work-dialog-author]');
  const date = dialog.querySelector('[data-work-dialog-date]');
  const description = dialog.querySelector('[data-work-dialog-description]');
  const image = dialog.querySelector('[data-work-dialog-image]');
  const views = dialog.querySelector('[data-work-views]');
  const like = dialog.querySelector('[data-work-like]');
  const likes = like.querySelector('[data-work-likes]');
  const galleryImages = new Map(
    Array.from(document.querySelectorAll('[data-gallery-card] [data-work-title]'), (button) => (
      [button.dataset.workTitle, button.querySelector('img')]
    )),
  );

  const projects = new Map([
    ['Городские плакаты', {
      date: '2025-05-05',
      description: 'Серия афиш о городе, в которой типографика повторяет ритм улиц и маршрутов.',
      views: 102,
      likes: 67,
    }],
    ['Северный свет', {
      date: '2025-05-07',
      description: 'Фирменный стиль культурного фестиваля на основе холодной палитры и световых градиентов.',
      views: 88,
      likes: 45,
    }],
    ['Музей цвета', {
      date: '2025-05-12',
      description: 'Графическая айдентика выставки о цвете и его восприятии в разных материалах.',
      views: 114,
      likes: 72,
    }],
    ['Буквы в городе', {
      date: '2025-05-13',
      description: 'Типографическое исследование городских вывесок с подборкой исторических и современных примеров.',
      views: 74,
      likes: 36,
    }],
    ['Карта кампуса', {
      date: '2025-05-15',
      description: 'Схема навигации по кампусу с системой пиктограмм и цветовым обозначением корпусов.',
      views: 90,
      likes: 49,
    }],
    ['Тихий час', {
      date: '2025-05-16',
      description: 'Оформление серии иллюстраций о коротких паузах и повседневных предметах.',
      views: 63,
      likes: 34,
    }],
    ['Витрина будущего', {
      date: '2025-05-20',
      description: 'Концепция выставочной витрины с модульной композицией и меняющимся освещением.',
      views: 106,
      likes: 58,
    }],
    ['Открытая мастерская', {
      date: '2025-05-22',
      description: 'Визуальная система для серии практикумов, от афиш и расписания до оформления рабочего пространства.',
      views: 81,
      likes: 42,
    }],
    ['Новые маршруты', {
      date: '2025-05-26',
      description: 'Серия складных карт для пеших прогулок по городу с иллюстрациями мест и ориентиров.',
      views: 56,
      likes: 27,
    }],
    ['Линии и ритм', {
      date: '2025-05-29',
      description: 'Графическая серия, в которой изменение масштаба и интервалов задаёт визуальный ритм.',
      views: 96,
      likes: 53,
    }],
    ['Маленькие формы', {
      date: '2025-06-02',
      description: 'Эксперименты с простыми объёмами и их компоновкой в предметных композициях.',
      views: 82,
      likes: 46,
    }],
    ['Звуки улиц', {
      date: '2025-06-04',
      description: 'Серия плакатов, которая передаёт структуру городских шумов через контраст, цвет и повтор.',
      views: 77,
      likes: 39,
    }],
  ]);
  const storageKey = 'practice-3-4:work-likes';
  const viewed = new Map();
  let liked = new Set();
  let projectTitle = '';
  let baseLikes = 0;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) liked = new Set(saved);
  } catch {
    // Likes still work for this visit when browser storage is unavailable.
  }

  function renderLike() {
    const pressed = liked.has(projectTitle);
    like.setAttribute('aria-pressed', String(pressed));
    likes.textContent = baseLikes + Number(pressed);
  }

  like.addEventListener('click', () => {
    if (liked.has(projectTitle)) liked.delete(projectTitle);
    else liked.add(projectTitle);

    renderLike();

    try {
      localStorage.setItem(storageKey, JSON.stringify([...liked]));
    } catch {
      // The pressed state is already reflected in the current page.
    }
  });

  return function prepareWork(button) {
    projectTitle = button.dataset.workTitle || 'Работа студента';
    const project = projects.get(projectTitle);
    const artwork = button.querySelector('img') || galleryImages.get(projectTitle);
    const viewCount = (viewed.get(projectTitle) ?? project?.views ?? 0) + 1;
    viewed.set(projectTitle, viewCount);
    baseLikes = project?.likes ?? 0;

    title.textContent = projectTitle;
    author.textContent = button.dataset.workAuthor || '';
    date.parentElement.hidden = !project?.date;
    if (project?.date) {
      date.dateTime = project.date;
      date.textContent = project.date.split('-').reverse().join('.');
    }
    description.textContent = project?.description || 'Учебный проект студента кафедры компьютерного дизайна.';
    views.textContent = viewCount;

    image.hidden = !artwork;
    if (artwork) {
      image.src = artwork.getAttribute('src');
      image.alt = artwork.alt;
    }

    renderLike();
  };
}

function initDialog(dialog, openers) {
  const prepareWork = dialog.hasAttribute('data-work-preview') ? initWorkPreview(dialog) : null;
  let opener = null;

  openers.forEach((button) => {
    if (button.dataset.dialogOpen !== dialog.id) return;

    button.addEventListener('click', () => {
      if (dialog.open) return;
      opener = button;
      prepareWork?.(button);
      dialog.showModal();
      if (prepareWork) dialog.scrollTop = 0;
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
  const filterToggle = gallery.querySelector('.gallery-menu__toggle');
  const filters = Array.from(gallery.querySelectorAll('[data-gallery-filter]'));
  const cards = Array.from(gallery.querySelectorAll('[data-gallery-card]'));
  if (!input || !cards.length) return;

  const resultsPanel = cards[0].closest('[role="tabpanel"]');
  const resultsTab = document.getElementById(resultsPanel?.getAttribute('aria-labelledby'));
  const initialLimit = cards.filter((card) => !card.hasAttribute('data-gallery-extra')).length || cards.length;

  const indexedCards = cards.map((card) => {
    const details = card.matches('[data-work-title]') ? card : card.querySelector('[data-work-title]');
    const title = details?.dataset.workTitle || '';
    const author = details?.dataset.workAuthor || '';
    const keywords = `${title} ${author}`.trim() || card.textContent;

    return {
      card,
      course: card.dataset.course,
      direction: card.dataset.direction,
      keywords: keywords.toLocaleLowerCase('ru'),
    };
  });

  let expanded = false;

  function isSelected(filter) {
    return filter.getAttribute('aria-pressed') === 'true';
  }

  function render() {
    const query = input.value.trim().toLocaleLowerCase('ru');
    const course = filters.find((filter) => filter.dataset.galleryFilter === 'course' && isSelected(filter))?.value;
    const direction = filters.find((filter) => filter.dataset.galleryFilter === 'direction' && isSelected(filter))?.value;
    const matches = indexedCards
      .filter((entry) => (!course || course === entry.course)
        && (!direction || direction === entry.direction)
        && entry.keywords.includes(query))
      .map(({ card }) => card);
    const visible = new Set(expanded ? matches : matches.slice(0, initialLimit));

    cards.forEach((card) => {
      card.hidden = !visible.has(card);
    });

    filterToggle?.classList.toggle('has-filters', Boolean(course || direction));
    if (more) more.hidden = matches.length === visible.size;
    if (empty) empty.hidden = visible.size > 0;

    return matches;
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

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selected = !isSelected(filter);

      filters.forEach((option) => {
        if (option.dataset.galleryFilter === filter.dataset.galleryFilter) {
          option.setAttribute('aria-pressed', String(option === filter && selected));
        }
      });

      render();
    });
  });

  more?.addEventListener('click', () => {
    expanded = true;
    const firstNewCard = render()[initialLimit];
    firstNewCard?.querySelector('button, a[href]')?.focus();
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
