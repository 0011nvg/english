export function mountPostcards(root, cards) {
  let current = 0;
  function show(focus) {
    if (current === cards.length) {
      root.innerHTML = '<div class="postcard-finish"><h3 tabindex="-1">Четыре открытки нашли адресатов!</h3><p lang="en">Your next postcard has a very special address. You’ll make it yourself at the end of the lesson.</p><button type="button" class="button secondary small">Расследовать заново</button></div>';
      root.querySelector('h3').focus();
      root.querySelector('button').onclick = () => { current = 0; show(true); };
      return;
    }
    const card = cards[current];
    root.innerHTML = `<div class="case-file">
      <div class="case-object"><img class="${card.photo ? 'case-photo' : ''}" src="art/${card.art}.webp" width="502" height="333" alt="${card.photoAlt ?? ''}"><b lang="en">${card.object}</b></div>
      <div class="case-content"><h3 tabindex="-1">Открытка ${current + 1} из ${cards.length}</h3>
      <p lang="en">${card.clue}</p><details><summary>Подсказка</summary><p>${card.hint}</p></details>
      <div class="answer-row" lang="en">${card.options.map((country, index) => `<button type="button" class="answer" data-country="${index}">${country}</button>`).join('')}</div>
      <p class="quiz-feedback" role="status"></p>
      <article class="case-answer" hidden><p lang="en">${card.story}</p>
        <a href="${card.article}" target="_blank" rel="noopener">${card.source}</a>
        ${card.photo ? `<p class="small photo-credit">Фото · <a href="${card.photo}" target="_blank" rel="noopener">${card.credit}</a>${card.license ? ` · <a href="${card.license}" target="_blank" rel="noopener">CC BY-SA 2.0</a>` : ''}</p>` : ''}
      </article>
      <button type="button" class="button small" data-next hidden>${current + 1 === cards.length ? 'Закрыть дело' : 'Следующая улика'}</button></div></div>`;
    if (focus) root.querySelector('h3').focus();
    const options = [...root.querySelectorAll('[data-country]')];
    const feedback = root.querySelector('[role="status"]');
    const next = root.querySelector('[data-next]');
    options.forEach((option, index) => {
      option.onclick = () => {
        if (!next.hidden || option.getAttribute('aria-disabled') === 'true') return;
        const correct = index === card.key;
        option.classList.add(correct ? 'correct' : 'incorrect');
        option.setAttribute('aria-disabled', 'true');
        feedback.dataset.result = correct ? 'good' : 'bad';
        feedback.lang = correct ? 'en' : 'ru';
        feedback.textContent = correct ? card.reveal : 'Этот адрес не подошёл. Сверься с уликой или открой подсказку.';
        if (correct) {
          options.forEach(button => button.setAttribute('aria-disabled', 'true'));
          root.querySelector('.case-answer').hidden = false;
          next.hidden = false;
        }
      };
    });
    next.onclick = () => { current++; show(true); };
  }
  show(false);
}

const distractor = (words, index, offset) => words[(index + offset) % words.length][1];

export function mountWordGames(menu, board, words, choiceQuiz) {
  const translate = words.map(([word, meaning], i) => {
    const key = (i * 7 + Math.floor(i / 3)) % 3;
    const options = [distractor(words, i, 9), distractor(words, i, 28)];
    options.splice(key, 0, meaning);
    return [word, options, key, word + ' — ' + meaning];
  });
  const check = words.map(([word, meaning], i) => {
    const correct = i % 4 === 0 || i % 4 === 3;
    return [
      word + ' — ' + (correct ? meaning : distractor(words, i, 16)),
      ['Верно', 'Неверно'], correct ? 0 : 1, word + ' — ' + meaning
    ];
  });
  const games = [
    ['Выбери перевод', root => choiceQuiz(root, translate, 'ru', true)],
    ['Верно или нет', root => choiceQuiz(root, check, 'ru', true)],
    ['Соедини пары', root => pairGame(root, words)],
    ['Гастроли: поймай фонарик', root => lanternGame(root, translate)]
  ];
  menu.innerHTML = games.map(([label]) => `<button type="button" class="scene-tab">${label}</button>`).join('');
  const buttons = [...menu.children];
  games.forEach(([, mount], index) => {
    const panel = document.createElement('div');
    board.append(panel);
    mount(panel);
    buttons[index].onclick = () => {
      [...board.children].forEach((child, i) => { child.hidden = i !== index; });
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    };
  });
  buttons[0].click();
}

function pairGame(root, words) {
  const rounds = Array.from({length:Math.ceil(words.length / 4)}, (_, round) => words.slice(round * 4, round * 4 + 4));
  let index = 0;
  function show(focus) {
    const deck = rounds[index];
    const order = [2,0,3,1].filter(i => i < deck.length);
    root.className = 'festival-quiz';
    root.innerHTML = `<h3 tabindex="-1">Найди пары · ${index + 1} из ${rounds.length}</h3>
      <p>Нажми на английское слово, затем выбери перевод.</p>
      <div class="pairs-game"><div lang="en">${deck.map(([word], i) => `<button type="button" class="answer" data-word="${i}" aria-pressed="false">${word}</button>`).join('')}</div>
      <div>${order.map(i => `<button type="button" class="answer" data-meaning="${i}">${deck[i][1]}</button>`).join('')}</div></div>
      <p class="quiz-feedback" role="status"></p>`;
    if (focus) root.querySelector('h3').focus();
    let selected = null;
    let matched = 0;
    const tokens = [...root.querySelectorAll('[data-word]')];
    const feedback = root.querySelector('[role="status"]');
    tokens.forEach((token, i) => {
      token.onclick = () => {
        selected = i;
        tokens.forEach(button => button.setAttribute('aria-pressed', String(button === token)));
      };
    });
    [...root.querySelectorAll('[data-meaning]')].forEach(button => {
      button.onclick = () => {
        if (selected === null) {
          feedback.textContent = 'Сначала выбери слово слева.';
          return;
        }
        if (Number(button.dataset.meaning) !== selected) {
          feedback.dataset.result = 'bad';
          feedback.textContent = 'Пока не пара. Попробуй другой перевод.';
          return;
        }
        for (const item of [tokens[selected], button]) {
          item.disabled = true;
          item.classList.add('correct');
          item.setAttribute('aria-pressed', 'false');
        }
        selected = null;
        matched++;
        feedback.dataset.result = 'good';
        feedback.textContent = 'Найдено пар: ' + matched + ' из ' + deck.length;
        if (matched === deck.length) {
          window.setTimeout(() => {
            const visible = root.getClientRects().length > 0;
            index++;
            if (index < rounds.length) {
              show(visible);
              return;
            }
            root.innerHTML = `<h3 tabindex="-1">Все ${words.length} пар найдены!</h3><button type="button" class="button small">Сыграть ещё</button>`;
            if (visible) root.querySelector('h3').focus({preventScroll:true});
            root.querySelector('button').onclick = () => { index = 0; show(true); };
          }, 850);
        } else {
          tokens.find(token => !token.disabled).focus({preventScroll:true});
        }
      };
    });
  }
  show(false);
}

function lanternGame(root, questions) {
  let deck = [];
  let round = [];
  let index = 0;
  let score = 0;
  let lives = 3;
  let still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function newRound() {
    if (!deck.length) {
      deck = [...questions];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }
    round = deck.splice(0, 8);
    index = score = 0;
    lives = 3;
    show(true);
  }

  function show(focus) {
    root.className = 'festival-quiz lantern-game';
    if (!lives || index === round.length) {
      root.innerHTML = `<h3 tabindex="-1">${lives ? 'Финал гастролей' : 'Фонарики погасли'}</h3><p>Поймано: ${score} из ${round.length}.</p>
        <button type="button" class="button small">Новый раунд</button>`;
      root.querySelector('button').onclick = newRound;
      if (focus) root.querySelector('h3').focus({preventScroll:true});
      return;
    }

    const [word, options, key, explanation] = round[index];
    root.innerHTML = `<div class="lantern-hud"><span>Раунд ${index + 1} из ${round.length}</span>
      <span>Поймано: <b data-score>${score}</b></span><span>Жизни: <b data-lives>${lives}</b></span></div>
      <h3 tabindex="-1" lang="en">${word}</h3>
      <button type="button" class="button secondary small motion-toggle" aria-pressed="${still}">Остановить движение</button>
      <div class="lantern-field ${still ? 'is-still' : ''}">${options.map((answer, i) => `<div class="lantern-lane">
        <button type="button" class="lantern" data-lantern="${i}">${answer}</button></div>`).join('')}</div>
      <p class="quiz-feedback" role="status"></p><button type="button" class="button small round-next" hidden>Дальше</button>`;
    if (focus) root.querySelector('h3').focus({preventScroll:true});
    const field = root.querySelector('.lantern-field');
    const toggle = root.querySelector('.motion-toggle');
    toggle.onclick = () => {
      still = !still;
      field.classList.toggle('is-still', still);
      toggle.setAttribute('aria-pressed', String(still));
    };
    const next = root.querySelector('.round-next');
    const feedback = root.querySelector('[role="status"]');
    const targets = [...root.querySelectorAll('.lantern')];
    const advance = () => { index++; show(root.getClientRects().length > 0); };
    targets.forEach((target, i) => {
      target.onclick = () => {
        if (target.getAttribute('aria-disabled') === 'true') return;
        const correct = i === key;
        if (correct) score++;
        else lives--;
        root.querySelector('[data-score]').textContent = score;
        root.querySelector('[data-lives]').textContent = lives;
        field.classList.add('finished');
        targets.forEach(button => button.setAttribute('aria-disabled', 'true'));
        targets[key].dataset.result = 'good';
        if (!correct) target.dataset.result = 'bad';
        feedback.dataset.result = correct ? 'good' : 'bad';
        feedback.textContent = (correct ? 'Поймал! ' : 'Минус жизнь. ') + explanation;
        if (correct) {
          window.setTimeout(advance, 750);
        } else {
          next.textContent = !lives || index + 1 === round.length ? 'Итог' : 'Дальше';
          next.hidden = false;
          next.focus({preventScroll:true});
        }
      };
    });
    next.onclick = advance;
  }

  root.innerHTML = '<div class="festival-quiz"><h3>Гастроли: поймай фонарик</h3><p>По сцене движутся фонарики. Поймай тот, на котором верный перевод. У тебя три жизни и до восьми слов за игру.</p><button type="button" class="button small">Поднять занавес</button></div>';
  root.querySelector('button').onclick = newRound;
}
