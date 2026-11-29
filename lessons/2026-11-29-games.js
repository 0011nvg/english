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
      <p lang="en">${card.clue}</p><details><summary>Подсказка</summary><p lang="en">${card.hint}</p></details>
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
        feedback.lang = correct ? 'en' : 'ru';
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

export function mountWordGames(menu, board, words, questions, choiceQuiz) {
  const games = [
    ['Слово по улике', root => choiceQuiz(root, questions)],
    ['Найди пары', root => pairGame(root, words)],
    ['Собери слово', root => spellingGame(root, words)]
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
  const rounds = [[0,4,6,11], [1,2,5,10], [12,15,16,22]];
  let index = 0;
  function show(focus) {
    const deck = rounds[index].map(i => words[i]);
    const order = [2,0,3,1];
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

function spellingGame(root, words) {
  const deck = [words[0], words[4], words[9], words[17], words[26]];
  let index = 0;
  function show(focus) {
    const [word, meaning] = deck[index];
    const letters = [...word].filter((_, i) => i % 2).concat([...word].filter((_, i) => i % 2 === 0));
    root.className = 'festival-quiz';
    root.innerHTML = `<h3 tabindex="-1">Собери слово · ${index + 1} из ${deck.length}</h3>
      <p>Нажимай на буквы по порядку. Слово означает «${meaning}».</p>
      <output class="spelling-output" lang="en" aria-label="Собранное слово"></output>
      <div class="answer-row">${letters.map(letter => `<button lang="en" type="button" class="answer">${letter}</button>`).join('')}</div>
      <p class="quiz-feedback" role="status"></p><button type="button" class="button secondary small" data-reset>Очистить</button>
      <button type="button" class="button small" data-next hidden>${index + 1 === deck.length ? 'Сыграть ещё' : 'Дальше'}</button>`;
    if (focus) root.querySelector('h3').focus();
    const buttons = [...root.querySelectorAll('.answer')];
    const output = root.querySelector('output');
    const feedback = root.querySelector('[role="status"]');
    const next = root.querySelector('[data-next]');
    buttons.forEach(button => {
      button.onclick = () => {
        output.textContent += button.textContent;
        button.disabled = true;
        const remaining = buttons.find(item => !item.disabled);
        if (remaining) { remaining.focus({preventScroll:true}); return; }
        const correct = output.textContent === word;
        feedback.dataset.result = correct ? 'good' : 'bad';
        feedback.textContent = correct ? 'Слово собрано!' : 'Буквы те же, но порядок другой. Попробуй снова.';
        next.hidden = !correct;
        (correct ? next : root.querySelector('[data-reset]')).focus({preventScroll:true});
      };
    });
    root.querySelector('[data-reset]').onclick = () => show(true);
    next.onclick = () => { index = (index + 1) % deck.length; show(true); };
  }
  show(false);
}
