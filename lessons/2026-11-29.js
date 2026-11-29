import {world, words, scenes, corrections, adjectives, pairs, clips, posterChecks, evidence} from './2026-11-29-data.js?v=4';
import {mountPostcards, mountWordGames} from './2026-11-29-games.js?v=3';
import {drawLandscape, landscapes} from './2026-11-29-card.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);

function choiceQuiz(root, questions, choiceLanguage = 'en') {
  root.className = 'festival-quiz';
  let index = 0;
  let firstTry = 0;
  let attempted = false;

  function showRound(moveFocus = false) {
    const [prompt, options, correct, explanation] = questions[index];
    const count = questions.length > 1 ? `<p class="quiz-count">Вопрос ${index + 1} из ${questions.length}</p>` : '';
    root.innerHTML = `${count}<h3 tabindex="-1" lang="en">${escape(prompt)}</h3>
      <div class="answer-row" lang="${choiceLanguage}">${options.map((answer, option) => `<button type="button" class="answer" data-option="${option}">${escape(answer)}</button>`).join('')}</div>
      <p class="quiz-feedback" lang="${choiceLanguage}" role="status"></p>
      <div class="quiz-bottom"><button type="button" class="button secondary small quiz-next" hidden>${index + 1 === questions.length ? 'Итог' : 'Дальше'}</button></div>`;
    if (moveFocus) $('h3', root).focus({preventScroll:true});
    const buttons = $$('.answer', root);
    const feedback = $('.quiz-feedback', root);
    const next = $('.quiz-next', root);

    buttons.forEach((button, option) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-disabled') === 'true') return;
        const right = option === correct;
        if (right && !attempted) firstTry++;
        attempted = true;
        buttons.forEach(item => item.classList.remove('incorrect'));
        button.classList.add(right ? 'correct' : 'incorrect');
        feedback.dataset.result = right ? 'good' : 'bad';
        feedback.textContent = right ? explanation : choiceLanguage === 'ru' ? 'Попробуй ещё раз.' : 'Try again.';
        if (right) {
          buttons.forEach(item => item.setAttribute('aria-disabled', 'true'));
          if (questions.length > 1) next.hidden = false;
        }
      });
    });
    next.addEventListener('click', () => {
      index++;
      attempted = false;
      if (index < questions.length) {
        showRound(true);
        return;
      }
      root.innerHTML = `<h3 tabindex="-1">Верно с первой попытки · ${firstTry} из ${questions.length}</h3><button type="button" class="button secondary small">Пройти ещё раз</button>`;
      $('h3', root).focus({preventScroll:true});
      $('button', root).addEventListener('click', () => {
        index = 0;
        firstTry = 0;
        showRound(true);
      });
    });
  }
  showRound();
}

mountPostcards($('#world-quiz'), world);
mountWordGames($('#vocab-games'), $('#vocab-board'), words, choiceQuiz);
choiceQuiz($('#poster-quiz'), posterChecks);
const showChoices = $$('[data-show]');
const reasons = [
  ['I like stories with magic', 'I want to see the Mouse King', 'I like stories with toy soldiers'],
  ['I want to see the mask', 'I like stories about brave heroes', 'I want to see the dancers with fans'],
  ['I like drums', 'I want to see the high jumps', 'I like fast music']
];
const reasonPanel = $('#show-reasons');
showChoices.forEach((button, index) => button.addEventListener('click', () => {
  showChoices.forEach(show => show.setAttribute('aria-pressed', String(show === button)));
  const start = 'I’d choose ' + button.dataset.show + ' because ';
  $('#opening-line').textContent = start + '…';
  reasonPanel.hidden = false;
  const row = $('.answer-row', reasonPanel);
  row.innerHTML = reasons[index].map(reason => `<button type="button" class="answer" aria-pressed="false">${escape(reason)}</button>`).join('');
  const options = $$('button', row);
  options.forEach(option => option.onclick = () => {
    options.forEach(item => item.setAttribute('aria-pressed', String(item === option)));
    $('#opening-line').textContent = start + option.textContent + '.';
  });
}));
$('#word-count').textContent = words.length + ' слов и выражений';
$('#word-deck').innerHTML = words.map(([en, ru, example]) => `<details>
  <summary lang="en">${escape(en)}</summary><p>${escape(ru)}</p>${example ? `<p lang="en">${escape(example)}</p>` : ''}
</details>`).join('');
const glossaryCards = $$('#word-deck details');
$('#word-search').addEventListener('input', event => {
  const search = event.target.value.trim().toLowerCase();
  glossaryCards.forEach(card => { card.hidden = !card.textContent.toLowerCase().includes(search); });
  $('#word-empty').hidden = glossaryCards.some(card => !card.hidden);
});

const reading = $('#reading-scenes');
reading.innerHTML = `<div class="scene-tabs" role="group" aria-label="Сцены текста">${scenes.map((scene, index) =>
  `<button type="button" class="scene-tab" data-scene="${index}" aria-controls="scene-${index}">${index + 1} · <span lang="en">${escape(scene.title)}</span></button>`).join('')}</div>
  ${scenes.map(({title, text, clue, art, support}, index) => {
    let termIndex = 0;
    const copy = escape(text).replace(/\[([^|\]]+)\|([^\]]+)\]/g, (_, word, translation) => {
      const id = `term-${index}-${termIndex++}`;
      return `<button type="button" class="term" aria-expanded="false" aria-controls="${id}">${word}</button><span class="term-definition" id="${id}" lang="ru" hidden> ${translation}</span>`;
    });
    return `<article class="reading-block" id="scene-${index}" ${index ? 'hidden' : ''}>
      <div class="scene-spread">
        <div><h3 lang="en">${escape(title)}</h3><p class="scene-copy" lang="en">${copy}</p>
        <details class="festival-details"><summary>Подсказка по сюжету</summary><p>${escape(support)}</p></details></div>
        <img src="art/${art}.webp" width="502" height="333" alt="" loading="lazy">
      </div>
      <p class="scene-clue">${escape(clue)}</p><div class="scene-quiz"></div>
      ${index === 1 ? '<details class="festival-details meme-box"><summary lang="en">Bonus · The Mouse King’s group chat</summary><p>Мышиный король пишет своему войску. Узнай, что он перепутал.</p><div id="meme-quiz"></div></details>' : ''}<button type="button" class="button secondary small next-scene">Следующая сцена</button>
    </article>`;
  }).join('')}`;
const sceneTabs = $$('.scene-tab', reading);
const sceneBlocks = $$('.reading-block', reading);
function selectScene(index) {
  sceneTabs.forEach((tab, i) => tab.setAttribute('aria-current', String(i === index)));
  sceneBlocks.forEach((block, i) => { block.hidden = i !== index; });
}
sceneTabs.forEach((tab, index) => tab.addEventListener('click', () => selectScene(index)));
selectScene(0);
$$('.term', reading).forEach(button => button.addEventListener('click', () => {
  const definition = document.getElementById(button.getAttribute('aria-controls'));
  definition.hidden = !definition.hidden;
  button.setAttribute('aria-expanded', String(!definition.hidden));
}));
sceneBlocks.forEach((block, index) => {
  choiceQuiz($('.scene-quiz', block), [scenes[index].check, evidence[index]]);
  const next = $('.next-scene', block);
  next.hidden = index + 1 === scenes.length;
  next.onclick = () => {
    selectScene(index + 1);
    sceneTabs[index + 1].focus();
  };
});

choiceQuiz($('#meme-quiz'), [[
  'Mouse King: “My army is ready! I have fifty giant umbrellas!” What should his assistant text back?',
  ['“Your Majesty, those are mice.”','“Please read the programme.”','“The dance starts at eight.”'],
  0,
  'Your Majesty, the umbrellas can wait. In the story, the Mouse King has an army of giant mice.'
]]);

const storyOrder = [
  'Clara gets a wooden nutcracker.',
  'The Mouse King attacks.',
  'The nutcracker comes alive and protects Clara.',
  'The prince takes Clara to the Land of Snow.',
  'Clara is back at home with her toy.'
];
const orderRoot = $('#story-order');
orderRoot.innerHTML = `<p>Нажимай на события в том порядке, в каком они произошли.</p>
  <div lang="en">${[3, 1, 4, 0, 2].map(index => `<button type="button" class="order-piece" data-step="${index}">${storyOrder[index]}</button>`).join('')}</div>
  <ol lang="en"></ol><p class="field-feedback" role="status"></p><button type="button" class="button secondary small order-reset">Начать заново</button>`;
let nextStep = 0;
const ordered = $('ol', orderRoot);
const orderFeedback = $('.field-feedback', orderRoot);
const pieces = $$('.order-piece', orderRoot);
pieces.forEach(button => button.addEventListener('click', () => {
  if (Number(button.dataset.step) !== nextStep) {
    orderFeedback.textContent = 'Это случилось позже. Что было перед этим?';
    return;
  }
  ordered.insertAdjacentHTML('beforeend', `<li>${button.textContent}</li>`);
  nextStep++;
  button.disabled = true;
  const nextButton = pieces.find(piece => !piece.disabled) || $('.order-reset', orderRoot);
  nextButton.focus({preventScroll:true});
  orderFeedback.textContent = nextStep === pieces.length ? 'Готово! Перескажи сцены по этой цепочке.' : 'Верно. Что случилось дальше?';
}));
$('.order-reset', orderRoot).addEventListener('click', () => {
  nextStep = 0;
  ordered.replaceChildren();
  orderFeedback.textContent = '';
  pieces.forEach(button => { button.disabled = false; });
  pieces[0].focus({preventScroll:true});
});

const fixRoot = $('#text-corrections');
fixRoot.innerHTML = '<ol class="fix-list"></ol>';
const fixList = $('.fix-list', fixRoot);
corrections.forEach(([sentence, target, options, correct], index) => {
  const start = sentence.indexOf(target);
  const before = sentence.slice(0, start).trim();
  const after = sentence.slice(start + target.length);
  const tokens = [...before.split(/\s+/).filter(Boolean), target, ...after.trim().split(/\s+/).filter(Boolean)];
  const buttons = tokens.map((word, i) => {
    const finalPunctuation = i === tokens.length - 2 && tokens.at(-1) === '.';
    if (word === '.') return '.';
    return `<button type="button" class="wrong-word" data-token="${i}">${escape(word)}</button>${finalPunctuation ? '' : ' '}`;
  }).join('');
  fixList.insertAdjacentHTML('beforeend', `<li>
    <span class="fix-tokens" lang="en">${buttons}</span>
    <label class="sr-only" for="fix-${index}">Подбери замену к заданию ${index + 1}</label>
    <select lang="en" id="fix-${index}" hidden><option value="">Choose a word</option>
      ${options.map((option, choice) => `<option value="${choice}">${escape(option)}</option>`).join('')}
    </select>
    <p class="field-feedback small" role="status"></p>
  </li>`);
  const row = fixList.lastElementChild;
  const replacement = $('select', row);
  const feedback = $('.field-feedback', row);
  const targetIndex = before ? before.split(/\s+/).length : 0;
  $$('.wrong-word', row).forEach(button => button.addEventListener('click', () => {
    if (Number(button.dataset.token) !== targetIndex) {
      feedback.textContent = 'Эта часть верна. Попробуй выбрать другую.';
      return;
    }
    replacement.hidden = false;
    replacement.focus();
    feedback.textContent = 'Ты нашёл ошибку. Выбери замену.';
  }));
  replacement.addEventListener('change', () => {
    if (replacement.value === '') return;
    if (Number(replacement.value) !== correct) {
      feedback.textContent = 'Сверься с текстом и попробуй ещё раз.';
      return;
    }
    $('.fix-tokens', row).textContent = sentence.replace(target, options[correct]);
    replacement.hidden = true;
    $('.fix-tokens', row).tabIndex = -1;
    $('.fix-tokens', row).focus({preventScroll:true});
    feedback.textContent = 'Верно!';
  });
});

function matchWords(root, rows) {
  root.innerHTML = `<div class="match-grid">${rows.map(([word, options]) => `<label lang="en"><span>${escape(word)}</span>
    <select><option value="">Choose</option>${options.map((option, index) => `<option value="${index}">${escape(option)}</option>`).join('')}</select>
    <span class="field-feedback small" lang="ru"></span></label>`).join('')}</div>
    <button type="button" class="button secondary small">Проверить</button> <button type="button" class="button secondary small match-reset">Сбросить</button>
    <p class="field-feedback" role="status"></p>`;
  const fields = $$('select', root);
  const result = $('p[role="status"]', root);
  fields.forEach(field => field.addEventListener('change', () => {
    delete field.dataset.result;
    field.nextElementSibling.textContent = '';
    result.textContent = '';
  }));
  $('button', root).addEventListener('click', () => {
    let count = 0;
    fields.forEach((field, index) => {
      const answered = field.value !== '';
      const correct = answered && Number(field.value) === rows[index][2];
      if (correct) count++;
      field.dataset.result = correct ? 'good' : 'bad';
      field.nextElementSibling.textContent = correct ? 'Верно' : answered ? 'Попробуй ещё' : 'Выбери слово';
    });
    result.textContent = `Верно ${count} из ${rows.length}.`;
  });
  $('.match-reset', root).addEventListener('click', () => {
    fields.forEach(field => {
      field.value = '';
      field.dispatchEvent(new Event('change'));
    });
    fields[0].focus({preventScroll:true});
  });
}

matchWords($('#country-adjectives'), adjectives);
matchWords($('#matching-pairs'), pairs);

const audioRoot = $('#audio-clips');
audioRoot.innerHTML = clips.map((clip, index) => `<article class="listening-block">
  <h3 lang="en">${escape(clip.title)}</h3>
  <p>${index === 0 ? 'Учебное объявление. У представлений в этой записи своё расписание.' : 'Историческая справка. Поймай год, город и имя композитора.'}</p>
  <audio controls preload="metadata" src="../assets/audio/${clip.file}" aria-label="${escape(clip.title)}">
    <a href="../assets/audio/${clip.file}">Открыть MP3</a>
  </audio>
  <div class="speed-row" role="group" aria-label="Скорость записи">
    <button type="button" class="speed" data-speed=".8" aria-pressed="false">0.8×</button>
    <button type="button" class="speed" data-speed="1" aria-pressed="true">1×</button>
  </div>
  <div class="audio-quiz"></div>
  <details class="festival-details"><summary>Текст записи</summary><p lang="en">${escape(clip.transcript)}</p></details>
</article>`).join('');
const players = $$('audio', audioRoot);
$$('.listening-block', audioRoot).forEach((block, index) => {
  choiceQuiz($('.audio-quiz', block), clips[index].questions);
  const audio = players[index];
  const speeds = $$('.speed', block);
  audio.addEventListener('play', () => players.filter(player => player !== audio).forEach(player => player.pause()));
  audio.addEventListener('ratechange', () => speeds.forEach(button => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.speed) === audio.playbackRate));
  }));
  speeds.forEach(button => button.addEventListener('click', () => { audio.playbackRate = Number(button.dataset.speed); }));
});

const form = $('#card-form');
const message = $('#card-message');
const name = $('#card-name');
const canvas = $('#card-canvas');
const ctx = canvas.getContext('2d');
const cardFeedback = $('#card-feedback');

function wrapText(text, maxWidth) {
  return text.split(/\n/).flatMap(paragraph => {
    if (!paragraph.trim()) return [''];
    const lines = [];
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width <= maxWidth) {
        line = next;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const char of word) {
        if (line && ctx.measureText(line + char).width > maxWidth) {
          lines.push(line);
          line = '';
        }
        line += char;
      }
    }
    return [...lines, line];
  });
}

function drawCard() {
  const style = $('#card-style').value;
  const { accent, ink, paper } = landscapes[style];
  drawLandscape(ctx, style, $('#card-motif').value);
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.roundRect(134, 404, 932, 340, 17);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 49px Georgia, serif';
  ctx.fillText('Happy Mother’s Day', 600, 465, 845);
  ctx.fillRect(555, 501, 90, 2);
  ctx.fillStyle = ink;
  const text = [...cardLines(), $('#card-ending').value].join('\n');
  ctx.font = '35px Georgia, serif';
  let lines = wrapText(text, 810);
  if (lines.length > 4) {
    ctx.font = '32px Georgia, serif';
    lines = wrapText(text.replace(/\n{2,}/g, '\n'), 810);
  }
  const lineHeight = Math.min(40, 142 / lines.length);
  if (lineHeight < 34) ctx.font = `${Math.max(6, Math.floor(lineHeight * .86))}px Georgia, serif`;
  lines.forEach((line, index) => ctx.fillText(line, 600, 539 + index * lineHeight, 810));
  if (name.value.trim()) {
    ctx.fillStyle = accent;
    ctx.font = 'italic 32px Georgia, serif';
    ctx.fillText(name.value.trim(), 600, 710, 810);
  }
}

function cardLines() {
  return [...$$('[data-card-line]', form).map(select => select.value), message.value.trim()].filter(Boolean);
}
form.addEventListener('input', () => { cardFeedback.textContent = ''; drawCard(); });
form.addEventListener('change', () => { cardFeedback.textContent = ''; drawCard(); });
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!cardLines().length) {
    cardFeedback.textContent = 'Выбери фразу или напиши своё поздравление.';
    message.focus();
    return;
  }
  drawCard();
  canvas.toBlob(blob => {
    if (!blob) {
      cardFeedback.textContent = 'Не удалось сохранить открытку. Попробуй ещё раз.';
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mothers-Day-card.png';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    cardFeedback.textContent = 'Открытка готова.';
  }, 'image/png');
});
drawCard();

const route = $$('.festival-route a');
const stages = route.map(link => document.querySelector(link.hash));
const controls = $('#lesson-controls');
let activeStage = -1;

function showStage() {
  const nextStage = route.findIndex(link => link.hash === window.location.hash);
  const index = nextStage < 0 ? 0 : nextStage;
  stages.forEach((stage, i) => { stage.hidden = i !== index; });
  route.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  if (activeStage !== index) players.forEach(player => player.pause());
  activeStage = index;
  controls.innerHTML = `<a class="button secondary" href="${index === 0 ? '#work' : route[index - 1].hash}">${index === 0 ? 'К началу' : 'Назад'}</a>
    <span>Этап ${index + 1} из ${stages.length}</span>
    <a class="button" href="${index === stages.length - 1 ? '../#5/learn' : route[index + 1].hash}">${index === stages.length - 1 ? 'К Unit 5' : route[index + 1].textContent}</a>`;
  if (nextStage >= 0) {
    const heading = $('h2', stages[index]);
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    stages[index].scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', showStage);
showStage();
