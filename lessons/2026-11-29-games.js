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
      <div class="case-object"><img src="art/${card.art}.webp" width="502" height="333" alt=""><b lang="en">${card.object}</b></div>
      <div class="case-content"><h3 tabindex="-1">Открытка ${current + 1} из ${cards.length}</h3>
      <p lang="en">${card.clue}</p><details><summary>Подсказка</summary><p>${card.hint}</p></details>
      <div class="answer-row" lang="en">${card.options.map((country, index) => `<button type="button" class="answer" data-country="${index}">${country}</button>`).join('')}</div>
      <p class="quiz-feedback" role="status"></p><button type="button" class="button small" data-next hidden>${current + 1 === cards.length ? 'Закрыть дело' : 'Следующая улика'}</button></div></div>`;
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
        feedback.lang = 'ru';
        feedback.textContent = correct ? card.reveal : 'Этот адрес не подошёл. Сверься с уликой или открой подсказку.';
        if (correct) {
          options.forEach(button => button.setAttribute('aria-disabled', 'true'));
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
    ['Выбери перевод', root => choiceQuiz(root, translate, 'ru')],
    ['Верно или нет', root => choiceQuiz(root, check, 'ru')],
    ['Соедини пары', root => pairGame(root, words)],
    ['Поймай луч', root => spotlightGame(root, translate)]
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
      <p class="quiz-feedback" role="status"></p><button type="button" class="button small" hidden data-next>${index + 1 === rounds.length ? 'Сыграть ещё' : 'Следующие пары'}</button>`;
    if (focus) root.querySelector('h3').focus();
    let selected = null;
    let matched = 0;
    const tokens = [...root.querySelectorAll('[data-word]')];
    const feedback = root.querySelector('[role="status"]');
    const next = root.querySelector('[data-next]');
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
        next.hidden = matched !== deck.length;
        (tokens.find(token => !token.disabled) || next).focus({preventScroll:true});
      };
    });
    next.onclick = () => { index = (index + 1) % rounds.length; show(true); };
  }
  show(false);
}

function spotlightGame(root, questions) {
  let deck = [];
  let index = 0;
  let hits = 0;
  function newRound() {
    if (!deck.length) {
      deck = [...questions];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }
    const round = deck.splice(0, 10);
    index = 0;
    hits = 0;
    function show(focus) {
      root.className = 'festival-quiz spotlight-game';
      if (index === round.length) {
        root.innerHTML = `<h3 tabindex="-1">Попадания с первого раза · ${hits} из ${round.length}</h3><button type="button" class="button small">Следующий раунд</button>`;
        root.querySelector('h3').focus();
        root.querySelector('button').onclick = () => { newRound(); root.querySelector('h3').focus(); };
        return;
      }
      const [word, options, key, explanation] = round[index];
      root.innerHTML = `<p class="quiz-count">Мишень ${index + 1} из ${round.length} · попаданий ${hits}</p>
        <h3 tabindex="-1" lang="en">${word}</h3>
        <p>Щёлкни по прожектору с верным переводом.</p>
        <div class="spotlight-stage">${options.map((meaning, i) => `<button type="button" class="ray" data-ray="${i}">${meaning}</button>`).join('')}</div>
        <p class="quiz-feedback" role="status"></p>
        <button type="button" class="button small" hidden data-next>${index + 1 === round.length ? 'Итог' : 'Следующая мишень'}</button>`;
      if (focus) root.querySelector('h3').focus({preventScroll:true});
      const rays = [...root.querySelectorAll('.ray')];
      const feedback = root.querySelector('[role="status"]');
      const next = root.querySelector('[data-next]');
      let missed = false;
      rays.forEach((ray, i) => {
        ray.onclick = () => {
          if (!next.hidden || ray.getAttribute('aria-disabled') === 'true') return;
          const correct = i === key;
          ray.setAttribute('aria-disabled', 'true');
          ray.dataset.result = correct ? 'good' : 'bad';
          feedback.dataset.result = correct ? 'good' : 'bad';
          if (correct) {
            if (!missed) hits++;
            feedback.textContent = 'Попадание! ' + explanation;
            next.hidden = false;
          } else {
            missed = true;
            feedback.textContent = 'Мимо! Попробуй другой прожектор.';
          }
        };
      });
      next.onclick = () => { index++; show(true); };
    }
    show(false);
  }
  root.innerHTML = '<div class="festival-quiz"><h3>Поймай луч</h3><p>За раунд будет до десяти слов. За верный ответ с первой попытки получаешь попадание.</p><button type="button" class="button small">Включить прожекторы</button></div>';
  root.querySelector('button').onclick = () => { newRound(); root.querySelector('h3').focus(); };
}
