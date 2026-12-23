/* One renderer per slide type. Each receives (slide, container). */

/* Small DOM helper. Text is always set as text nodes, never as HTML. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else if (value !== false && value != null) node.setAttribute(key, value);
  }
  node.append(...children.flat().filter(c => c != null && c !== false));
  return node;
}

const shuffle = list => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((v, i) => v === list[i])) out.push(out.shift());
  return out;
};

/* ---------- Audio (browser text-to-speech) ---------- */
const Speech = {
  supported: 'speechSynthesis' in window,
  stop() {
    if (this.supported) speechSynthesis.cancel();
  },
  /* parts: [{ text, role, node }] */
  play(parts) {
    if (!this.supported) return;
    this.stop();
    parts.forEach(({ text, role, node }) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.9;
      u.pitch = role === 'Waiter' ? 0.8 : 1.15;
      if (node) {
        u.onstart = () => node.classList.add('speaking');
        u.onend = u.onerror = () => node.classList.remove('speaking');
      }
      speechSynthesis.speak(u);
    });
  }
};

const speakButton = (text, label = `Listen: ${text}`) =>
  el(
    'button',
    { class: 'icon-btn', 'aria-label': label, title: 'Listen', onclick: () => Speech.play([{ text }]) },
    '🔊'
  );

const button = (label, onclick, variant = '') =>
  el('button', { class: `btn ${variant}`, type: 'button', onclick }, label);

function heading(slide) {
  return el(
    'header',
    { class: 'slide-head' },
    slide.kicker && el('p', { class: 'kicker' }, slide.kicker),
    el('h2', {}, slide.title),
    slide.instruction && el('p', { class: 'instruction' }, slide.instruction)
  );
}

/* ---------- Sorter: used by both "match" and "sort" slides ----------
 * Tap a card then tap a box, or drag it with a mouse.                  */
function sorter(root, slide, groups, capacityOne) {
  let selected = null;
  const feedback = el('p', { class: 'feedback', role: 'status' });
  const bank = el('div', { class: 'bank', 'aria-label': 'Cards to place' });

  const select = card => {
    selected?.classList.remove('selected');
    selected = card === selected ? null : card;
    selected?.classList.add('selected');
  };

  const move = (card, zone) => {
    if (zone !== bank && capacityOne) {
      const current = zone.querySelector('.card');
      if (current && current !== card) bank.append(current);
    }
    card.classList.remove('right', 'wrong');
    zone.append(card);
    feedback.textContent = '';
    if (selected === card) select(card);
  };

  const makeZone = node => {
    node.addEventListener('click', () => selected && move(selected, node));
    node.addEventListener('dragover', e => e.preventDefault());
    node.addEventListener('drop', e => {
      e.preventDefault();
      const card = root.querySelector('.card.dragging');
      if (card) move(card, node);
    });
    return node;
  };

  const cards = groups.flatMap(([, items], group) =>
    items.map(text => {
      const card = el('button', { class: 'card', type: 'button', draggable: 'true' }, text);
      card.dataset.group = group;
      card.addEventListener('click', e => {
        e.stopPropagation();
        /* Tapping a placed card while holding another one drops it in that box. */
        if (selected && selected !== card && card.parentElement !== bank) move(selected, card.parentElement);
        else select(card);
      });
      card.addEventListener('dragstart', e => {
        card.classList.add('dragging');
        e.dataTransfer.setData('text/plain', text);
      });
      card.addEventListener('dragend', () => card.classList.remove('dragging'));
      return card;
    })
  );

  const zones = groups.map(([label]) => {
    const zone = makeZone(el('div', { class: 'zone', tabindex: '0', role: 'group', 'aria-label': label }));
    zone.addEventListener('keydown', e => {
      if (e.target === zone && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        zone.click();
      }
    });
    return zone;
  });

  const check = () => {
    let right = 0;
    cards.forEach(card => {
      const zone = zones.indexOf(card.parentElement);
      const ok = zone === Number(card.dataset.group);
      card.classList.toggle('right', ok);
      card.classList.toggle('wrong', zone >= 0 && !ok);
      if (ok) right++;
    });
    feedback.textContent = `${right} / ${cards.length} correct`;
  };
  const reset = () => {
    cards.forEach(c => c.classList.remove('right', 'wrong'));
    bank.append(...shuffle(cards));
    feedback.textContent = '';
    if (selected) select(selected);
  };
  const solve = () => {
    cards.forEach(c => move(c, zones[c.dataset.group]));
    check();
  };

  makeZone(bank);
  reset();
  root.append(
    heading(slide),
    bank,
    el(
      'div',
      { class: capacityOne ? 'targets pairs' : 'targets groups' },
      zones.map((zone, i) => el('div', { class: 'target' }, el('h3', {}, groups[i][0]), zone))
    ),
    el(
      'div',
      { class: 'actions' },
      button('Check', check, 'primary'),
      button('Show answers', solve),
      button('Reset', reset),
      feedback
    )
  );
}

/* ---------- Quiz: multiple choice, true/false and gap fill ---------- */
function quiz(questions) {
  const feedback = el('p', { class: 'feedback', role: 'status' });
  const items = questions.map((question, n) => {
    let chosen = null;
    let input = null;
    const note = el('p', { class: 'note' });
    const body = question.text
      ? (input = el('input', { class: 'gap', type: 'text', autocomplete: 'off', 'aria-label': question.q }))
      : el(
          'div',
          { class: 'options' },
          question.options.map((option, i) =>
            el(
              'button',
              {
                class: 'option',
                type: 'button',
                'aria-pressed': 'false',
                onclick: e => {
                  chosen = i;
                  node.classList.remove('right', 'wrong');
                  body
                    .querySelectorAll('.option')
                    .forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                }
              },
              option
            )
          )
        );
    const node = el('li', { class: 'question' }, el('p', {}, question.q), body, note);
    const answerText = question.text ?? question.options[question.answer];
    const isRight = () =>
      question.text
        ? input.value.trim().toLowerCase().replace(/[.!]$/, '') === question.text
        : chosen === question.answer;
    return {
      node,
      check() {
        const ok = isRight();
        node.classList.toggle('right', ok);
        node.classList.toggle('wrong', !ok);
        note.textContent = ok ? 'Correct' : 'Try again';
        return ok;
      },
      show() {
        note.textContent = `Answer: ${answerText}`;
      },
      reset() {
        chosen = null;
        if (input) input.value = '';
        node.classList.remove('right', 'wrong');
        node.querySelectorAll('.option').forEach(b => b.setAttribute('aria-pressed', 'false'));
        note.textContent = '';
      }
    };
  });
  const check = () => {
    feedback.textContent = `${items.filter(i => i.check()).length} / ${items.length} correct`;
  };
  return el(
    'div',
    {},
    el(
      'ol',
      { class: 'quiz' },
      items.map(i => i.node)
    ),
    el(
      'div',
      { class: 'actions' },
      button('Check', check, 'primary'),
      button('Show answers', () => items.forEach(i => i.show())),
      button('Reset', () => {
        items.forEach(i => i.reset());
        feedback.textContent = '';
      }),
      feedback
    )
  );
}

const youtubeUrl = ({ id, title }) =>
  id
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`;

/* ---------- Video: loads the YouTube player only after a click ---------- */
function video({ id, title, poster, vertical }) {
  const box = el('div', { class: `video${vertical ? ' vertical' : ''}` });
  const facade = () => {
    const picture = [
      el('img', { src: poster, alt: title }),
      el('span', { class: 'play', 'aria-hidden': 'true' }, '▶')
    ];
    box.replaceChildren(
      id
        ? el(
            'button',
            {
              type: 'button',
              'aria-label': `Play video: ${title}`,
              onclick: () =>
                box.replaceChildren(
                  el('iframe', {
                    src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
                    title,
                    allow: 'autoplay; encrypted-media; picture-in-picture',
                    allowfullscreen: ''
                  })
                )
            },
            picture
          )
        : el(
            'a',
            {
              href: youtubeUrl({ id, title }),
              target: '_blank',
              rel: 'noopener',
              'aria-label': `Find video on YouTube: ${title}`
            },
            picture
          )
    );
  };
  box.stop = () => box.querySelector('iframe') && facade();
  facade();
  return box;
}

/* ---------- Dialogue list ---------- */
function script(lines) {
  const parts = [];
  const list = el(
    'ul',
    { class: 'script' },
    lines.map(([role, text]) => {
      const node = el(
        'li',
        { class: role.toLowerCase() },
        el('span', {}, el('strong', {}, `${role}: `), el('span', { class: 'line' }, text)),
        speakButton(text)
      );
      parts.push({ role, text, node });
      return node;
    })
  );
  return { list, parts };
}

const audioControls = parts =>
  Speech.supported
    ? [
        button('▶ Play conversation', () => Speech.play(parts), 'primary'),
        button('■ Stop', () => {
          Speech.stop();
          parts.forEach(p => p.node?.classList.remove('speaking'));
        })
      ]
    : [el('p', {}, 'Audio is not available in this browser.')];

/* ---------- Slide renderers ---------- */
const RENDERERS = {
  cover(slide, root) {
    const { title } = LESSON.videos.complaint;
    root.append(
      el(
        'div',
        { class: 'cover-head' },
        el('span', { class: 'badge' }, LESSON.number),
        el('h2', {}, slide.title)
      ),
      el('img', {
        class: 'blob',
        src: 'assets/cover.jpg',
        alt: 'A waitress apologizing to a customer in a restaurant'
      }),
      el(
        'div',
        { class: 'cover-actions' },
        el(
          'button',
          {
            class: 'cta',
            type: 'button',
            onclick: () => root.dispatchEvent(new CustomEvent('start', { bubbles: true }))
          },
          'Start Session  →'
        ),
        el(
          'a',
          {
            class: 'youtube',
            href: youtubeUrl(LESSON.videos.complaint),
            target: '_blank',
            rel: 'noopener',
            title
          },
          el('span', { 'aria-hidden': 'true' }, '▶'),
          'Watch on YouTube'
        )
      )
    );
  },

  objectives(slide, root) {
    root.append(
      el('h2', { class: 'display' }, slide.title),
      el(
        'div',
        { class: 'objectives' },
        el('p', {}, slide.lead),
        el(
          'ul',
          {},
          slide.items.map(item => el('li', {}, item))
        )
      )
    );
  },

  match(slide, root) {
    sorter(
      root,
      slide,
      slide.pairs.map(([left, right]) => [right, [left]]),
      true
    );
  },

  sort(slide, root) {
    sorter(root, slide, slide.groups, false);
  },

  discussion(slide, root) {
    root.append(
      heading(slide),
      el(
        'ol',
        { class: 'discussion' },
        slide.questions.map(question =>
          el(
            'li',
            {},
            el(
              'button',
              {
                type: 'button',
                'aria-pressed': 'false',
                onclick: e =>
                  e.currentTarget.setAttribute(
                    'aria-pressed',
                    String(e.currentTarget.getAttribute('aria-pressed') !== 'true')
                  )
              },
              question
            )
          )
        )
      )
    );
  },

  dialogue(slide, root) {
    const { list, parts } = script(slide.lines);
    const toggles = slide.rolePlay
      ? ['Customer', 'Waiter'].map(role =>
          el(
            'button',
            {
              class: 'btn',
              type: 'button',
              'aria-pressed': 'false',
              onclick: e =>
                e.currentTarget.setAttribute(
                  'aria-pressed',
                  String(list.classList.toggle(`hide-${role.toLowerCase()}`))
                )
            },
            `Hide ${role}`
          )
        )
      : [];
    root.append(
      heading(slide),
      el(
        'div',
        { class: 'split' },
        el('div', {}, el('div', { class: 'actions' }, audioControls(parts), toggles), list),
        video(LESSON.videos[slide.video])
      )
    );
  },

  vocabulary(slide, root) {
    root.append(
      heading(slide),
      el(
        'table',
        { class: 'vocab' },
        el('thead', {}, el('tr', {}, el('th', {}, 'Word / Phrase'), el('th', {}, 'Meaning'))),
        el(
          'tbody',
          {},
          slide.words.map(([word, meaning]) =>
            el('tr', {}, el('th', { scope: 'row' }, speakButton(word), word), el('td', {}, meaning))
          )
        )
      )
    );
  },

  quiz(slide, root) {
    root.append(heading(slide), quiz(slide.questions));
  },

  listening(slide, root) {
    const { list, parts } = script(slide.lines);
    list.hidden = true;
    const toggle = button('Show transcript', () => {
      list.hidden = !list.hidden;
      toggle.textContent = list.hidden ? 'Show transcript' : 'Hide transcript';
    });
    root.append(
      heading(slide),
      el(
        'div',
        { class: 'split even' },
        el('div', {}, el('div', { class: 'actions' }, audioControls(parts), toggle), list),
        quiz(slide.questions)
      )
    );
  },

  language(slide, root) {
    root.append(
      heading(slide),
      el(
        'div',
        { class: 'split even' },
        el(
          'a',
          { href: slide.image, target: '_blank', rel: 'noopener', class: 'poster', title: 'Open full size' },
          el('img', {
            src: slide.image,
            alt: 'Poster: apologizing, accepting and refusing an apology, with example scenarios. The expressions are listed beside it.'
          })
        ),
        el(
          'div',
          {},
          slide.groups.map(([title, phrases]) =>
            el(
              'section',
              { class: 'phrases' },
              el('h3', {}, title),
              el(
                'ul',
                {},
                phrases.map(p => el('li', {}, speakButton(p), p))
              )
            )
          )
        )
      )
    );
  },

  unjumble(slide, root) {
    let index = 0;
    const solved = new Set();
    const counter = el('p', { class: 'kicker' });
    const answer = el('div', { class: 'answer-line', 'aria-label': 'Your sentence' });
    const bank = el('div', { class: 'bank' });
    const feedback = el('p', { class: 'feedback', role: 'status' });

    const load = () => {
      const words = slide.sentences[index].split(' ');
      counter.textContent = `Sentence ${index + 1} of ${slide.sentences.length} · Solved ${solved.size}`;
      feedback.textContent = '';
      answer.className = 'answer-line';
      answer.replaceChildren();
      bank.replaceChildren(
        ...shuffle(words).map(word => {
          const tile = button(
            word,
            () => {
              (tile.parentElement === bank ? answer : bank).append(tile);
              answer.className = 'answer-line';
              feedback.textContent = '';
              if (!bank.children.length) check();
            },
            'tile'
          );
          return tile;
        })
      );
    };
    const check = () => {
      const ok = [...answer.children].map(t => t.textContent).join(' ') === slide.sentences[index];
      answer.className = `answer-line ${ok ? 'right' : 'wrong'}`;
      if (ok) solved.add(index);
      counter.textContent = `Sentence ${index + 1} of ${slide.sentences.length} · Solved ${solved.size}`;
      feedback.textContent = ok ? 'Correct!' : 'Not yet. Tap a word to move it back.';
    };
    const go = step => {
      index = (index + step + slide.sentences.length) % slide.sentences.length;
      load();
    };

    load();
    root.append(
      heading(slide),
      counter,
      answer,
      bank,
      el(
        'div',
        { class: 'actions' },
        button('← Back', () => go(-1)),
        button('Next sentence →', () => go(1), 'primary'),
        button('Reset', load),
        button('Listen', () => Speech.play([{ text: slide.sentences[index] }])),
        feedback
      )
    );
  },

  writing(slide, root) {
    const count = el('p', { class: 'feedback', role: 'status' });
    const area = el('textarea', {
      rows: '9',
      placeholder: 'Dear Manager,',
      'aria-label': 'Your complaint email'
    });
    const update = () => {
      const n = area.value.trim().split(/\s+/).filter(Boolean).length;
      count.textContent = `${n} words (aim for ${slide.min}–${slide.max})`;
      count.classList.toggle('good', n >= slide.min && n <= slide.max);
    };
    area.addEventListener('input', update);
    update();
    root.append(
      heading(slide),
      el('p', {}, slide.task),
      el(
        'div',
        { class: 'split even' },
        el(
          'div',
          {},
          el('h3', {}, 'Include'),
          el(
            'ul',
            { class: 'checklist' },
            slide.include.map(i => el('li', {}, el('label', {}, el('input', { type: 'checkbox' }), ` ${i}`)))
          ),
          el('h3', {}, 'Useful expressions'),
          el(
            'div',
            { class: 'chips' },
            slide.expressions.map(text =>
              button(
                text,
                () => {
                  area.value += `${area.value && !/\s$/.test(area.value) ? ' ' : ''}${text.replace('…', ' ')}`;
                  area.focus();
                  update();
                },
                'tile'
              )
            )
          )
        ),
        el('div', {}, area, count)
      )
    );
  },

  reflection(slide, root) {
    root.append(
      el('p', { class: 'done' }, el('span', { 'aria-hidden': 'true' }, '✓'), 'Lesson Complete'),
      el('h2', {}, slide.title),
      el('p', { class: 'ask' }, slide.question),
      el(
        'div',
        { class: 'final-photo' },
        el('img', { src: 'assets/cover.jpg', alt: 'A waitress talking with a customer in a restaurant' })
      ),
      el(
        'a',
        { class: 'next-lesson', href: slide.nextUrl, target: '_blank', rel: 'noopener' },
        'Next lesson',
        el('span', { 'aria-hidden': 'true' }, '›')
      )
    );
  }
};
