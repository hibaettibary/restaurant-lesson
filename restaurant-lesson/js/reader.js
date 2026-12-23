/* The reader shell: navigation, sidebar, menu, teacher cue and fullscreen. */
(() => {
  const $ = id => document.getElementById(id);
  const reader = $('reader');
  const stage = $('stage');
  const total = LESSON.slides.length;
  const pad = n => String(n).padStart(2, '0');
  const sidebar = $('sidebar');
  const narrow = window.matchMedia('(max-width: 960px)');
  let current = -1;

  /* The cover and the closing slide have their own design. */
  const isThemed = slide => !['cover', 'reflection'].includes(slide.type);

  /* Every slide is built once, so answers stay when you move between slides. */
  const slides = LESSON.slides.map((slide, i) => {
    const node = el('section', {
      class: ['slide', `slide-${slide.type}`, isThemed(slide) && `themed tone-${i + 1}`]
        .filter(Boolean)
        .join(' '),
      hidden: '',
      tabindex: '-1',
      'aria-label': `Slide ${i + 1} of ${total}: ${slide.title}`
    });
    RENDERERS[slide.type](slide, node);
    stage.append(node);
    return node;
  });

  const links = LESSON.slides.map((slide, i) => {
    const link = el(
      'button',
      {
        type: 'button',
        onclick: () => {
          go(i);
          if (narrow.matches) toggleSidebar(false);
        }
      },
      el('span', { class: 'num' }, pad(i + 1)),
      el('span', {}, el('small', {}, `Slide ${i + 1}`), slide.nav ?? slide.title)
    );
    $('slide-list').append(el('li', {}, link));
    return link;
  });

  function go(index) {
    const next = Math.max(0, Math.min(total - 1, index));
    if (next === current) return;
    Speech.stop();
    if (current >= 0) {
      slides[current].hidden = true;
      slides[current].querySelectorAll('.video').forEach(v => v.stop());
      links[current].removeAttribute('aria-current');
    }
    current = next;
    slides[current].hidden = false;
    document.querySelector('.extras').hidden = current !== 0;
    reader.classList.toggle('final', LESSON.slides[current].type === 'reflection');
    $('scroller').scrollTop = 0;
    links[current].setAttribute('aria-current', 'true');
    /* Scroll only the list, never the whole page. */
    const list = $('slide-list');
    list.scrollTop = links[current].offsetTop - list.offsetTop - list.clientHeight / 2;
    $('counter').textContent = `${pad(current + 1)} / ${pad(total)}`;
    $('prev').disabled = current === 0;
    $('next').disabled = current === total - 1;
    $('cue-text').textContent = LESSON.slides[current].cue;
    history.replaceState(null, '', `#slide-${current + 1}`);
  }

  /* The sidebar is a column on wide screens and a drawer on narrow ones. */
  function toggleSidebar(open) {
    sidebar.classList.toggle('closed', !open);
    if (open) links[current].focus({ preventScroll: true });
  }
  const sidebarOpen = () => !sidebar.classList.contains('closed');
  function toggleCue(open) {
    $('cue-panel').hidden = !open;
    $('cue-toggle').setAttribute('aria-expanded', String(open));
  }
  function toggleMenu(open) {
    $('menu').hidden = !open;
    $('menu-toggle').setAttribute('aria-expanded', String(open));
  }
  const resetSidebar = () => sidebar.classList.toggle('closed', narrow.matches);
  resetSidebar();
  narrow.addEventListener('change', resetSidebar);

  /* Fullscreen, with a CSS fallback for browsers without the API (e.g. iPhone). */
  function toggleFullscreen() {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (reader.classList.contains('focus')) return setFocus(false);
    if (!reader.requestFullscreen) return setFocus(true);
    reader.requestFullscreen().catch(() => setFocus(true));
  }
  function setFocus(on) {
    reader.classList.toggle('focus', on);
    syncFullscreenLabel();
  }
  function syncFullscreenLabel() {
    const on = Boolean(document.fullscreenElement) || reader.classList.contains('focus');
    $('fullscreen').textContent = on ? 'Exit full screen' : 'Full screen';
  }

  $('prev').addEventListener('click', () => go(current - 1));
  $('next').addEventListener('click', () => go(current + 1));
  stage.addEventListener('start', () => go(current + 1));
  $('menu-toggle').addEventListener('click', () => toggleMenu($('menu').hidden));
  $('menu').addEventListener('click', () => toggleMenu(false));
  document.addEventListener('click', e => {
    if (!e.target.closest('.top-actions')) toggleMenu(false);
  });
  $('nav-toggle').addEventListener('click', () => toggleSidebar(!sidebarOpen()));
  $('side-close').addEventListener('click', () => toggleSidebar(false));
  $('cue-toggle').addEventListener('click', () => toggleCue($('cue-panel').hidden));
  $('more').addEventListener('click', () => {
    const body = $('summary-body');
    body.hidden = !body.hidden;
    $('more').setAttribute('aria-expanded', String(!body.hidden));
    $('more').textContent = body.hidden ? 'Show more ⌄' : 'Show less ⌃';
  });
  $('fullscreen').addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', syncFullscreenLabel);

  $('prompt-enter').addEventListener('click', () => {
    $('prompt').hidden = true;
    toggleFullscreen();
  });
  $('prompt-stay').addEventListener('click', () => {
    $('prompt').hidden = true;
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      toggleMenu(false);
      toggleCue(false);
      if (narrow.matches) toggleSidebar(false);
      setFocus(false);
      return;
    }
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(current + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(current - 1);
  });

  /* Swipe on touch screens. */
  let start = null;
  stage.addEventListener(
    'touchstart',
    e => {
      start = e.target.closest('input, textarea') ? null : e.touches[0];
    },
    { passive: true }
  );
  stage.addEventListener(
    'touchend',
    e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) go(current + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );

  const fromHash = () => go((Number(location.hash.replace('#slide-', '')) || 1) - 1);
  window.addEventListener('hashchange', fromHash);
  setTimeout(() => {
    $('prompt').hidden = Boolean(document.fullscreenElement);
  }, 4000);
  fromHash();
})();
