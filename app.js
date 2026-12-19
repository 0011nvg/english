import {renderPluralSorter} from './plural-sorter.js?v=1';
import {renderGrammarLesson} from './grammar-lesson.js?v=lesson12';
import {renderVerbArena} from './verb-arena.js?v=lesson12';
import {renderGrammarArcade} from './grammar-arcade.js?v=sort30';
import {renderTudorCase} from './tudor-case.js';
import {workshops} from './data/grammar-workshop.js';
import {sections,units} from './data/units.js?v=3';
import {vocabulary,grammar,readings,practice,speaking,gameModes,teacherGuide,processSteps,coilSteps} from './data/unit4.js?v=4';
import {readingBasics,readingTerms,readingTranslations,playTranslations,stageRoles,audioSupport,speakingSupport,speakingExtras,unitGoals,readingMissions,coilStepsRu,processStepsRu,audioTitlesRu} from './data/unit4-support.js?v=4';
import {tracks,listeningQuestions} from './data/audio.js';
import {playDialogue} from './data/dialogues.js';
import {speakingWheel,vaseMissionKey} from './data/vase-mission.js';
import {renderVaseMission,vaseMissionEntry} from './vase-mission.js';
import {$,$$,escape,shuffle,state,progress,save,mastered,toast,speech,quizBank,renderQuestion,audioMarkup,bindAudio,cleanupMedia,updateSide,unit4Progress,teacherTranslation,questionTranslation,resetUnit4Progress,storageAvailable} from './core.js?v=5';
import {renderGame,stopGame,vocabularyModes} from './games.js?v=5';
import {historyGames} from './data/history.js?v=4';
import {historyCards,renderKnightWarmup,renderHistoryGame,historyResultList} from './history.js?v=5';
import {bindTeacherMode} from './teacher.js';
import {courseBanks,renderCourseUnit} from './course.js?v=5';
import {renderWheel,secretMarkup,renderReflection} from './lesson-tools.js?v=5';
const content=$('#content');let releaseRecording=()=>{};
const link=(section,text,cls='button')=>`<a class="${cls}" href="#4/${section}">${text}</a>`;
const figure=(name,alt,cls='reading-visual')=>`<img class="${cls}" src="assets/images/${name}.webp" alt="${escape(alt)}" loading="lazy">`;
function heading(title,description){return `<h1 lang="en">${title}</h1><p class="page-intro muted">${description}</p>`}
const accents = ['yellow','pink','blue','lilac'];
const unitSelect = $('#unit-select');
const courseBar = $('.course-bar');
const stageNav = $('#nav');
const lessonSections = sections.slice(1);
const readingSelection = {story:0,part:0,gloss:true};
const speakingSelection = {index:0,independent:false};

function sectionLink(unit,section,label,className='button secondary'){
 return `<a class="${className}" href="#${unit.id}/${section}">${escape(label)}</a>`;
}
function setHub(active,unit){
 $$('[data-hub]').forEach(a=>{
  if(a.dataset.hub==='lesson')a.href=`#${unit.id}/learn`;
  const selected=a.dataset.hub===active;
  a.classList.toggle('active',selected);
  if(selected)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
}
function unitProgress(unit){
 if(unit.id===4)return unit4Progress();
 const items=Object.values(courseBanks(unit)).flat();
 return {done:items.filter(q=>progress.answers[q.id]?.mastered).length,total:items.length};
}
function christmasJuniorEntry(){
 return `<section class="lesson-route" aria-labelledby="junior-title">
 <div class="section-head"><h2 id="junior-title" lang="en">Christmas · Junior Adventures</h2><a href="christmas/" class="button secondary small">Все уроки</a></div>
 <div class="home-tiles">
 <a class="home-tile" href="christmas/junior.html?route=first"><span class="section-label">PRE-A1 · 60 МИН</span><b lang="en">Keks’s First Christmas</b><span>Первые шаги: буквы, звуки, картинки и первые фразы.</span><span lang="en">Start adventure →</span></a>
 <a class="home-tile" href="christmas/junior.html?route=grade3"><span class="section-label">3 КЛАСС · 60 МИН</span><b lang="en">The Missing Christmas Gift</b><span>Детективная история, аудирование, диалог и открытка.</span><span lang="en">Start adventure →</span></a>
 </div></section>`;
}

function courseView(unit){
 const {done,total}=unitProgress(units[0]);
 const errors=vocabulary.filter(w=>progress.answers[w.id]?.lastCorrect===false).length;
 content.innerHTML=`<section class="hero course-home">
   <div><span class="section-label">Английский для 4 класса</span>
   <h1 lang="en">English <span class="hl-blue">World 4</span></h1>
   <p class="lead">Начинаем с Unit 4 «Crafts». Узнай, как делают горшки, ткань и свечи, и расскажи об этом по-английски.</p>
   <div class="row"><a class="button" href="lessons/2026-11-29.html">Урок 29.11 · A Dance Festival</a>${vaseMissionEntry()}${sectionLink(units[0],'learn','Открыть Unit 4')}</div></div>
   <figure class="hero-art"><img src="assets/keks.webp" width="720" height="630" alt="Кекс с картой"></figure>
 </section>
 <div class="home-tiles">
   <a class="home-tile" href="#4/progress"><span class="section-label">Прогресс</span><b>${done} из ${total}</b><span>Слов и заданий освоено</span><progress max="${total}" value="${done}" aria-label="Прогресс Unit 4"></progress></a>
   <a class="home-tile" href="#4/vocabulary"><span class="section-label">Словарь</span><b>33 слова</b><span>Карточки и тренировка</span></a>
   <a class="home-tile" href="#4/games"><span class="section-label">Игры</span><b lang="en">History Challenge</b><span>Детектив, замок и ярмарка</span></a>
   <a class="home-tile" href="#4/progress"><span class="section-label">Повторение</span><b>${errors?`Слова с ошибками: ${errors}`:'Разбор ошибок'}</b><span>Открой задания для повторения</span></a>
 </div>
 ${christmasJuniorEntry()}
 <div class="section-head"><h2>Карта курса</h2></div>
 <ol class="course-map">${units.map(u=>{
  const score=unitProgress(u);
  return `<li><a class="course-unit ${u.id===unit.id?'current':''}" href="#${u.id}/learn">
   <span class="unit-badge">${u.id}</span><span><b lang="en">Unit ${u.id} · ${escape(u.title)}</b><small>${u.id===4?'Ремёсла · Pupil’s Book, стр. 48–55':'Краткий урок'}</small></span>
   <span class="route-score">${Math.round(score.done/score.total*100)}%</span></a></li>`;
 }).join('')}</ol>`;
}

function lessonRoute(unit){
 return `<section class="lesson-route">
  <div class="section-head"><h2>Как устроен урок</h2></div>
  <p class="muted">Иди по порядку или открой нужный этап. Маршрут можно пройти за несколько занятий.</p>
  <ol class="lesson-steps">${lessonSections.map(([id,icon,label,description],i)=>`<li>
   <a class="card route-step ${accents[i%accents.length]}" href="#${unit.id}/${id}">
    <span class="step-icon" aria-hidden="true">${icon}</span>
    <span><strong lang="en">${label}</strong><small>${description}</small></span>
   </a></li>`).join('')}</ol>
 </section>`;
}

function render(){
 stopGame();cleanupMedia();releaseRecording();releaseRecording=()=>{};
 const match=location.hash.match(/^#(\d+)\/([a-z]+)(?:\/([a-z-]+)(\?review)?)?$/);
 const map=location.hash==='#course';
 const requestedUnit=match?Number(match[1]):4;
 const unit=units.find(u=>u.id===(map?state.unit:requestedUnit))??units[0];
 const oldWarmup=unit.id===4&&match?.[2]==='games'&&match[3]==='queen';
 const oldWorkshop=unit.id===4&&match?.[2]==='games'&&match[3]==='royal-workshop';
 const requestedSection=unit.id===requestedUnit?match?.[2]:null;
 const mission=unit.id===4&&requestedSection==='mission';
 state.unit=unit.id;
 state.section=mission?'mission':oldWarmup?'warmup':sections.find(s=>s[0]===requestedSection)?.[0]??'learn';
 if(oldWarmup||oldWorkshop||(match&&requestedUnit!==unit.id))history.replaceState(null,'',`#${unit.id}/${state.section}`);
 setHub(map?'course':'lesson',unit);
 courseBar.hidden=map||mission;
 $('.lesson-meter').hidden=state.unit===4&&state.section==='learn'&&!state.teacher;
 if(map){courseView(unit);return}
 if(mission){renderVaseMission(content);return}

 const index=sections.findIndex(s=>s[0]===state.section);
 const section=sections[index];
 unitSelect.value=unit.id;
 stageNav.innerHTML=sections.map(([id,icon,label,description],i)=>`<a href="#${unit.id}/${id}" title="${description}" class="stage-${accents[i%accents.length]}${id===state.section?' active':''}" ${id===state.section?'aria-current="step"':''}><span class="nav-icon" aria-hidden="true">${icon}</span><span lang="en">${label}</span></a>`).join('');
 content.innerHTML=`${state.section==='learn'?'':`<p class="crumb"><a href="#${unit.id}/learn">Unit ${unit.id} · ${escape(unit.title)}</a> / <span lang="en">${section[2]}</span></p>`}${state.teacher&&unit.id===4&&teacherGuide[state.section]?`<details class="teacher-box teacher-guide"><summary>Подсказки к уроку для учителя</summary>${teacherGuide[state.section].map(t=>`<p>${escape(t)}</p>`).join('')}</details>`:''}<div id="view"></div>`;
 const view=$('#view');
 if(unit.id!==4)renderCourseUnit(view,unit,state.section);
 else {
  const views={learn:learnView,warmup:renderKnightWarmup,vocabulary:vocabularyView,grammar:grammarView,reading:readingView,listening:listeningView,speaking:speakingView,games:gamesView,practice:practiceView,challenge:challengeView,progress:progressView,reflection:root=>renderReflection(root,unit,['I can name three craft materials.','I can say what happened using when.','I can explain how to make a pot.'],['Я могу назвать три материала для поделок.','Я могу рассказать, что случилось, используя when.','Я могу объяснить, как сделать горшок.'])};
  const game=state.section==='games'&&historyGames.find(g=>g.id===match?.[3]);
  if(game)renderHistoryGame(view,game,Boolean(match[4]));
  else views[state.section](view);
 }
 if(unit.id===5&&state.section==='learn')view.insertAdjacentHTML('afterbegin','<div class="row"><a class="button" href="lessons/2026-11-29.html">Урок 29.11 · A Dance Festival</a></div>');
 if(state.section==='learn'){content.insertAdjacentHTML('beforeend',lessonRoute(unit));if(unit.id===4)content.insertAdjacentHTML('beforeend',christmasJuniorEntry());}
 else content.insertAdjacentHTML('beforeend',`<nav class="lesson-footer" aria-label="Переход между этапами">
  ${sectionLink(unit,sections[index-1][0],sections[index-1][2])}
  ${sections[index+1]?sectionLink(unit,sections[index+1][0],sections[index+1][2],'button'):'<a class="button" href="#course">Карта курса</a>'}
 </nav>`);
 updateSide(unitProgress(unit));
 const active=$('#nav .active');
 if(active){
  const {left,right}=active.getBoundingClientRect();
  const rail=stageNav.getBoundingClientRect();
  if(left<rail.left||right>rail.right)stageNav.scrollLeft+=left-rail.left-8;
 }
}

function learnView(root){
 root.innerHTML=`<section class="lesson-hero">
   <div><span class="section-label">Unit 4 · Pupil’s Book, стр. 48–55</span>
     <h1 lang="en">Crafts</h1>
     <div class="unit-goals" lang="en"><h2>By the end of this unit, I can…</h2>
      <ul>${unitGoals.map(([en])=>`<li>${escape(en)}</li>`).join('')}</ul></div>
     ${teacherTranslation('Перевод целей для учителя',unitGoals.map(([,ru])=>ru))}
     <div class="row">${vaseMissionEntry()}<a class="button secondary" href="#4/warmup">Открыть разминку</a></div>
   </div>${figure('hero-pots','Керамические изделия в мастерской','lesson-cover')}
 </section>
 ${state.teacher?'<aside class="teacher-box"><b>Пример занятия на 36 минут</b><p>24 минуты на лексику, грамматику, чтение или аудирование и практику по учебнику. 12 минут на разминку, историческую игру и рефлексию.</p></aside>':''}`;
}
function vocabularyView(root){
 root.innerHTML=heading('Vocabulary','Выучи слова о ремёслах и потренируйся в четырёх играх.')+`
  <div class="lexi-modes" role="group" aria-label="Словарные игры">${vocabularyModes.map(([id,title,description,icon],i)=>`<button class="card mode-card ${accents[i % accents.length]}" type="button" data-vocab-game="${id}" aria-pressed="false">
   <span class="mode-icon" aria-hidden="true">${icon}</span><strong>${title}</strong><small>${description}</small>
  </button>`).join('')}</div>
  <div class="tabs vocab-tabs" role="group" aria-label="Просмотр слов">
   <button class="tab show-flash" type="button">Карточки</button>
   <button class="tab show-all" type="button">Весь словарь</button>
   <button class="tab repeat-wrong" type="button">Повторить ошибки</button>
  </div>
  <div class="vocab-main"></div>
  <details class="card word-support"><summary>Ещё шесть слов для чтения</summary><ul>
   ${readingBasics.map(([en,ru,ipa])=>`<li><span><b lang="en">${en}</b> <span class="ipa">/${ipa}/</span> — ${ru}</span><button class="button secondary small" type="button" data-say="${en}" aria-label="Послушать слово ${en}">♫</button></li>`).join('')}
  </ul></details>`;
 $$('[data-say]',root).forEach(button=>button.onclick=()=>speech(button.dataset.say));
 let index=0,flipped=false;
 const area=$('.vocab-main',root);
 const controls=$$('.vocab-tabs button,.mode-card',root);
 const mark=button=>controls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
 const flash=()=>{
  const w=vocabulary[index];
  area.innerHTML=`<button class="word-card" type="button"><span class="word-icon">${w.icon}</span>
   <strong lang="${flipped?'ru':'en'}">${escape(flipped?w.ru:w.en)}</strong>
   <span class="ipa">/${w.ipa}/</span>
   <span lang="${flipped?'en':'ru'}">${escape(flipped?w.example:'Нажми и узнай перевод')}</span></button>
   <div class="word-controls"><button class="button secondary prev-word">Предыдущая</button><span class="small">${index+1} / ${vocabulary.length}</span><button class="button secondary next-word">Следующая</button><button class="button say-word">♫ Послушать</button></div>
   ${teacherTranslation('Перевод примера',[w.exampleRu])}`;
  $('.word-card',area).onclick=()=>{flipped=!flipped;flash();$('.word-card',area).focus()};
  const change=(step,selector)=>{
   index=(index+step+vocabulary.length)%vocabulary.length;
   flipped=false;
   flash();
   $(selector,area).focus();
  };
  $('.prev-word',area).onclick=()=>change(-1,'.prev-word');
  $('.next-word',area).onclick=()=>change(1,'.next-word');
  $('.say-word',area).onclick=()=>speech(w.en);
 };
 const openFlash=()=>{stopGame();mark($('.show-flash',root));flash()};
 $('.show-flash',root).onclick=openFlash;
 $('.show-all',root).onclick=event=>{
  stopGame();
  mark(event.currentTarget);
  area.innerHTML=`<div class="word-list">${vocabulary.map((w,i)=>`<article class="word-item">
    <button type="button" class="word-list-open" data-index="${i}"><b lang="en">${w.icon} ${escape(w.en)}</b> <span class="ipa">/${w.ipa}/</span><span>${escape(w.ru)}</span></button>
    ${teacherTranslation('Перевод примера',[w.example+' → '+w.exampleRu])}
  </article>`).join('')}</div>`;
  $$('[data-index]',area).forEach(button=>button.onclick=()=>{index=Number(button.dataset.index);flipped=false;openFlash();$('.word-card',area).focus()});
 };
 $('.repeat-wrong',root).onclick=event=>{
  mark(event.currentTarget);
  renderGame(area,'missing',openFlash,{reviewOnly:true,backLabel:'К карточкам'});
 };
 $$('[data-vocab-game]',root).forEach(button=>button.onclick=()=>{
  mark(button);
  renderGame(area,button.dataset.vocabGame,openFlash,{vocabularyMode:true,backLabel:'К карточкам'});
 });
 openFlash();
}
function grammarView(root){
 const blocks=[
  {questions:grammar.slice(0,10),short:'When + Past Simple',source:'Pupil’s Book, стр. 52 · Grammar Practice Book, стр. 17',title:'When: одно событие, затем другое',html:'<p><b>When</b> значит «когда». В этом юните связываем два события в прошлом: произошло одно — затем другое.</p><div class="phonics"><b>When</b> the rain <mark>stopped</mark>, the children <mark>went</mark> outside.</div><p>Когда дождь закончился, дети вышли на улицу. В обеих частях — <b>Past Simple</b>. После части с When в начале предложения ставим запятую.</p><p class="small">Нужные формы: go → went · see → saw · buy → bought · run → ran · fall → fell.</p>'},
  {questions:grammar.slice(10,20),short:'Something / Anything',source:'Pupil’s Book, стр. 53 · Grammar Practice Book, стр. 18',title:'Что-то, что-нибудь, ничего, всё',html:'<div class="table-wrap"><table><thead><tr><th>Слово</th><th>Когда нужно</th><th>Пример</th></tr></thead><tbody><tr><td>something</td><td>что-то есть</td><td>There is something in the box.</td></tr><tr><td>anything</td><td>вопрос или отрицание</td><td>Is there anything? I can’t see anything.</td></tr><tr><td>nothing</td><td>ничего нет</td><td>There is nothing in the box.</td></tr><tr><td>everything</td><td>всё</td><td>Everything is on the desk.</td></tr></tbody></table></div><p>Не делаем двойное отрицание: <b>I can’t see anything.</b> Или: <b>I can see nothing.</b></p>'},
  {questions:grammar.slice(20,26),short:'Knife → knives',source:'Grammar Practice Book, стр. 19',title:'Knife → knives',html:'<p>У этих слов во множественном числе <b>-f / -fe</b> меняется на <b>-ves</b>. Это группа слов, а не правило для всех слов на -f.</p><div class="phonics">knife → <mark>knives</mark> · leaf → <mark>leaves</mark></div><p>shelf → shelves · wolf → wolves · thief → thieves · half → halves</p>'}
 ];
 const secrets=[
  'После when попробуй подставить «когда». Скажи два коротких события: the king opened the door, the cat ran away. Теперь свяжи их: When the king opened the door, the cat ran away.',
  'Представь коробку. Видишь там что-то — something. Спрашиваешь, есть ли что-нибудь, — anything. Пусто — nothing. Всё на месте — everything.',
  'Обведи в каждой паре то, что меняется: kni(fe) → kni(ves), lea(f) → lea(ves). Прочитай пары вслух и послушай, как /f/ меняется на /v/.'
 ];
 blocks.unshift(...workshops);
 secrets.unshift(...workshops.map(topic=>topic.secret));
 root.innerHTML=heading('Grammar','Тренируй времена, неправильные глаголы и исключения множественного числа: расследование, игры и задания из реальной жизни.')+`
  <section class="card lilac tudor-case" tabindex="-1" aria-label="Историческое расследование"></section>
  <div class="tabs grammar-jumps" role="group" aria-label="Темы грамматики">${blocks.map((block,i)=>`<button type="button" class="tab" data-block="${i}">${block.short} · ${block.questions.length}</button>`).join('')}</div>
  <div class="card lilac grammar-mini"><h2>Sentence Hacker · Собери фразу</h2><div class="grammar-knight"></div></div>
  ${blocks.map((block,i)=>`<section class="grammar-block" id="grammar-topic-${i}" tabindex="-1">
   <div class="card ${accents[i % accents.length]}"><h2>${block.title}</h2>${block.html}<p class="source">${block.source}</p>
   ${block.short==='Something / Anything'?teacherTranslation('Перевод примеров',['В коробке что-то есть.','Там что-нибудь есть? Я ничего не вижу.','В коробке ничего нет.','Всё на столе.']):''}
   ${block.short==='Knife → knives'?teacherTranslation('Перевод слов',['knife — нож, leaf — лист, shelf — полка, wolf — волк, thief — вор, half — половина.']):''}</div>
   ${secretMarkup(secrets[i])}
   <ol class="grammar-exercises">${block.questions.map(q=>`<li><div class="question-stage" data-grammar-question="${q.id}"></div></li>`).join('')}</ol>
  </section>`).join('')}`;
 renderTudorCase(root.querySelector('.tudor-case'));
 const arcade=document.createElement('section');arcade.className='grammar-arcade';root.querySelector('.grammar-mini').insertAdjacentElement('afterend',arcade);renderGrammarArcade(arcade);
 const arena=document.createElement('section');arena.className='verb-arena';arcade.insertAdjacentElement('afterend',arena);renderVerbArena(arena);
 const pluralStation=document.createElement('section');pluralStation.className='plural-station';arena.insertAdjacentElement('afterend',pluralStation);renderPluralSorter(pluralStation);
 const lesson=document.createElement('section');lesson.className='grammar-lesson-activities';root.append(lesson);renderGrammarLesson(lesson);
 $$('[data-block]',root).forEach(button=>button.onclick=()=>{
  const block=$('#grammar-topic-'+button.dataset.block,root);
  block.focus({preventScroll:true});
  block.scrollIntoView({block:'start'});
 });
 const museum=$('#grammar-topic-2 .card',root);
 museum.insertAdjacentHTML('beforeend','<h3>Найди пары</h3><p>Выбери слово слева и его множественное число справа.</p><div class="row pair-columns"></div><p role="status" class="pair-status"></p><button class="button secondary replay-pairs">Новый раунд</button>');
 const pairs=[['child','children'],['mouse','mice'],['goose','geese'],['person','people'],['foot','feet'],['tooth','teeth'],['woman','women'],['man','men']];
 function startPairs(){
  const area=$('.pair-columns',museum), status=$('.pair-status',museum);
  area.replaceChildren();status.textContent='';
  const round=shuffle(pairs).slice(0,4);
  let selected=null, score=0;
  for(const side of [0,1]){
   const column=document.createElement('div');area.append(column);
   for(const pair of shuffle([...round])){
    const button=document.createElement('button');button.className='option';button.textContent=pair[side];column.append(button);
    button.onclick=()=>{
     if(side===0){selected={pair,button};status.textContent=pair[0]+' → ?';return}
     if(!selected){status.textContent='Сначала выбери слово слева.';return}
     if(selected.pair!==pair){status.textContent='Попробуй другую пару для '+selected.pair[0]+'.';return}
     button.disabled=selected.button.disabled=true;selected=null;score++;
     status.textContent=score===4?'Все четыре пары найдены!':'Верно! '+pair.join(' → ')+'.';
    };
   }
  }
 }
 $('.replay-pairs',museum).onclick=startPairs;startPairs();
 const hacker=[
  {tokens:['I usually','play football','after school.'],answer:'I usually play football after school.',tense:'Present Simple',why:'Usually — привычка.'},
  {tokens:['Yesterday','we watched','a funny video.'],answer:'Yesterday we watched a funny video.',tense:'Past Simple',why:'Yesterday — завершённое действие.'},
  {tokens:['My friend','bought','a new game last week.'],answer:'My friend bought a new game last week.',tense:'Past Simple',why:'Bought — неправильная форма buy.'},
  {tokens:['The museum','opens','at nine every day.'],answer:'The museum opens at nine every day.',tense:'Present Simple',why:'Every day — расписание.'},
  {tokens:['The explorers','found','an old map.'],answer:'The explorers found an old map.',tense:'Past Simple',why:'Found — неправильная форма find.'}
 ];
 let hackerIndex=0;
 function nextHacker(){const h=hacker[hackerIndex];const area=$('.grammar-knight',root);area.innerHTML='<p class="source">MISSION '+(hackerIndex+1)+' / '+hacker.length+'</p><p>Собери предложение, затем определи грамматическое время.</p><div class="hacker-question"></div><div class="hacker-tense" hidden><p>Какое время использовано?</p><div class="row"><button type="button" class="button secondary" data-tense="Present Simple">Present Simple</button><button type="button" class="button secondary" data-tense="Past Simple">Past Simple</button></div><p class="hacker-feedback" role="status"></p></div>';
 renderQuestion(area.querySelector('.hacker-question'),{id:'hacker-'+hackerIndex,type:'order',prompt:'Восстанови порядок слов.',tokens:h.tokens,answer:h.answer,explain:'Отлично! Теперь определи время.'},{label:'Sentence Hacker',record:false,onAnswer:correct=>{if(correct)area.querySelector('.hacker-tense').hidden=false}});
 area.querySelectorAll('[data-tense]').forEach(b=>b.onclick=()=>{const ok=b.dataset.tense===h.tense;area.querySelector('.hacker-feedback').textContent=ok?'Верно! '+h.why:'Попробуй ещё: обрати внимание на форму глагола и обстоятельство времени.';if(ok){area.querySelectorAll('[data-tense]').forEach(x=>x.disabled=true);const next=document.createElement('button');next.type='button';next.className='button';next.textContent=hackerIndex===hacker.length-1?'Повторить миссии':'Следующая миссия →';next.onclick=()=>{hackerIndex=(hackerIndex+1)%hacker.length;nextHacker()};area.append(next)}});
 }
 nextHacker();
 grammar.forEach(q=>renderQuestion($(`[data-grammar-question="${q.id}"]`,root),q,{label:'Grammar'}));
}

function readingView(root){
 root.innerHTML=heading('Reading','Прочитай фрагмент и найди в нём улику. Нажми на сложное слово, чтобы увидеть перевод и транскрипцию.')+`
  <div class="tabs" role="group" aria-label="Тексты">${readings.map((r,i)=>`<button class="tab" type="button" data-story="${i}">${r.title}</button>`).join('')}</div><div class="reading-main"></div>`;
 const area=$('.reading-main',root);
 const glossary=new Map([...vocabulary.map(w=>[w.en,[w.ru,w.ipa]]),...readingTerms.map(([en,ru,ipa])=>[en,[ru,ipa]])]);
 const termPattern=new RegExp('\\b('+[...glossary.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
 const checks=new Map();
 const missions=new Map();
 const draw=()=>{
  const {story,part,gloss}=readingSelection;
  const r=readings[story];
  const fragment=r.text[part];
  const image=r.id==='cloth'&&part===1?'baskets':r.image;
  const [prompt,options,evidence,promptRu,optionsRu,evidenceRu]=readingMissions[r.id][part];
  const missionKey=`${r.id}-${part}`;
  let clueOpen=false;
  $$('[data-story]',root).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===story)));
  area.innerHTML=`<div class="reading-layout">
   <div>${figure(image,r.title)}<p class="source">${r.source}${r.id==='story'?'':' · Цифровая адаптация текста'}</p>
     <button class="button secondary small toggle-gloss" type="button" aria-pressed="${gloss}">Словарные подсказки</button></div>
   <div class="card"><span class="section-label">Часть ${part+1} из ${r.text.length}</span><p class="story-text" lang="en"></p>
    <div class="translation" role="status" hidden></div>
    ${teacherTranslation('Перевод фрагмента для учителя',[readingTranslations[r.id][part]])}
    <section class="reading-mission"><h2>Найди улику</h2><div class="reading-mission-question"></div>
      <button class="button secondary small toggle-clue" type="button" aria-pressed="false">Подсветить подсказку в тексте</button>
      <p class="sr-only clue-status" role="status"></p>
    </section>
    <div class="question-controls reading-pager"><button class="button secondary prev-part" ${part===0?'disabled':''}>Предыдущий фрагмент</button>
    <button class="button next-part" ${part===r.text.length-1?'disabled':''}>Следующий фрагмент</button></div>
   </div></div>
   <details class="card reading-extra"><summary>Дополнительная проверка · ${r.questions.length} заданий${r.id==='pots'?' и порядок действий':''}</summary><div class="reading-check"></div></details>`;
  const extra=$('.reading-extra',area);
  extra.open=checks.get(r.id)?.open??false;
  extra.ontoggle=()=>{const data=checks.get(r.id);if(data)data.open=extra.open};
  const storyText=$('.story-text',area);
  const clue=$('.toggle-clue',area);
  const drawText=()=>{
   const markWords=value=>{
    const encoded=escape(value);
    return gloss?encoded.replace(termPattern,m=>`<button class="gloss-word" type="button" data-term="${m.toLowerCase()}">${m}</button>`):encoded;
   };
   const start=fragment.indexOf(evidence);
   storyText.innerHTML=clueOpen&&start>=0
    ?markWords(fragment.slice(0,start))+`<mark class="reading-evidence">${markWords(evidence)}</mark>`+markWords(fragment.slice(start+evidence.length))
    :markWords(fragment);
   $$('.gloss-word',area).forEach(button=>button.onclick=()=>{
    const [ru,ipa]=glossary.get(button.dataset.term);
    const translation=$('.translation',area);
    translation.textContent=`${button.textContent} /${ipa}/ — ${ru}`;
    translation.hidden=false;
   });
  };
  const setClue=value=>{
   clueOpen=value;
   clue.setAttribute('aria-pressed',String(value));
   clue.textContent=value?'Снять подсветку':'Подсветить подсказку в тексте';
   $('.clue-status',area).textContent=value?evidence:'';
   drawText();
  };
  clue.onclick=()=>setClue(!clueOpen);
  $('.toggle-gloss',area).onclick=()=>{
   readingSelection.gloss=!gloss;
   draw();
   $('.toggle-gloss',area).focus();
  };
  const move=delta=>{
   readingSelection.part+=delta;
   draw();
   (delta<0?$('.prev-part:enabled',area)??$('.next-part',area):$('.next-part:enabled',area)??$('.prev-part',area)).focus();
  };
  $('.prev-part',area).onclick=()=>move(-1);
  $('.next-part',area).onclick=()=>move(1);
  const mission=$('.reading-mission-question',area);
  // Keep the checked answer when a pupil opens another fragment or toggles the glossary.
  if(missions.has(missionKey)){
   mission.append(missions.get(missionKey));
   setClue(true);
  }else{
   const question=document.createElement('div');
   mission.append(question);
   renderQuestion(question,{
    id:missionKey,type:'choice',prompt,options:shuffle(options),answer:options[0],
    explain:'Теперь посмотри на выделенную фразу в тексте.',retryHint:'Перечитай выделенную фразу в тексте и попробуй ещё раз.',teacherRu:[promptRu,optionsRu,`Улика: ${evidenceRu}`]
   },{label:'Reading',record:false,onAnswer(correct){
    setClue(true);
    if(correct)missions.set(missionKey,question);
   }});
   drawText();
  }
  if(!checks.has(r.id)){
   const check=document.createElement('div');
   const bank=document.createElement('div');
   check.append(bank);
   quizBank(bank,r.questions,{title:'Reading'});
   if(r.id==='pots'){
    check.insertAdjacentHTML('beforeend','<div class="section-head"><h2>Что за чем?</h2></div><div class="question-stage process-quiz"></div>');
    renderQuestion($('.process-quiz',check),{
     id:'extra-reading-process',type:'order',prompt:'Поставь этапы изготовления горшка по порядку.',tokens:processSteps,
     answer:processSteps.join(' · '),joiner:' · ',explain:'Сначала подготовь глину, затем форму. После сушки — роспись.',
     teacherRu:processSteps.map((step,i)=>`${step} — ${processStepsRu[i]}`)
    },{label:'Reading'});
   }
   checks.set(r.id,{element:check,open:false});
  }
  $('.reading-check',area).append(checks.get(r.id).element);
 };
 $$('[data-story]',root).forEach(button=>button.onclick=()=>{readingSelection.story=Number(button.dataset.story);readingSelection.part=0;draw()});
 draw();
}

function listeningTranslation(track){
 const support=audioSupport[track.file];
 const title=`${track.title} — ${audioTitlesRu[track.file]}`;
 if(support)return teacherTranslation(support.label+' для учителя',[title,...support.lines]);
 return teacherTranslation('Перевод сценки для учителя',[title,...playDialogue.map(([role],i)=>`${stageRoles[role]}: ${playTranslations[i]}`)]);
}

const listeningTracks=tracks.filter(track=>track.questions.length);
function listeningGroups(track){
 const list=ids=>`<ol class="listen-questions">${ids.map(id=>`<li><div class="question-stage" data-listening-question="${id}"></div></li>`).join('')}</ol>`;
 if(track.file!=='u4_42.mp3')return list(track.questions);
 return [0,3,6,9].map((start,i)=>{
  const title=i===3?'Собери слово из букв':`Описания ${start+1}–${start+3}`;
  return `<section class="listen-group"><h2>${title}</h2>${i<3?'<p class="muted small">Поставь запись на паузу после третьего описания в этой группе.</p>':''}${list(track.questions.slice(start,start+3))}</section>`;
 }).join('');
}
let listeningTrack=listeningTracks[0].file;
function listeningView(root){
 root.innerHTML=heading('Listening','Выбери запись, прочитай вопросы и послушай. Все вопросы к выбранной записи открыты сразу.')+`
  <div class="tabs" role="group" aria-label="Записи с заданиями">${listeningTracks.map(t=>`<button type="button" class="tab" data-track="${t.file}">${t.short||t.title}</button>`).join('')}</div>
  <div class="listening-exercise"></div>
  <details class="card extra-tracks"><summary>Три записи для повторения и пения</summary>
    <div class="grid">${tracks.filter(t=>!t.questions.length).map(t=>`<div>${audioMarkup(t)}${listeningTranslation(t)}</div>`).join('')}</div></details>
  <div class="section-head"><h2>Phonics · короткий /i/</h2></div>
  <div class="card yellow"><p class="phonics">heav<mark>y</mark> · stick<mark>y</mark> · bab<mark>y</mark> · lad<mark>y</mark></p>
    <p>В этих словах конечная y звучит как короткий /i/. В clay сочетание ay звучит иначе: /eɪ/.</p>
    ${teacherTranslation('Перевод слов для учителя',['heavy — тяжёлый · sticky — липкий · baby — малыш · lady — дама · clay — глина'])}
    <button class="button secondary phonics-say" type="button">♫ Произнести слова</button></div>`;
 const exercise=$('.listening-exercise',root);
 const frames=new Map();
 function show(file){
  cleanupMedia();
  listeningTrack=file;
  $$('[data-track]',root).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.track===file)));
  if(!frames.has(file)){
   const t=listeningTracks.find(track=>track.file===file);
   const frame=document.createElement('section');
   frame.innerHTML=audioMarkup(t)+listeningTranslation(t)
    +(t.image?figure(t.image,'Иллюстрации к аудиозаданию','listening-picture'):'')
    +listeningGroups(t);
   bindAudio(frame);
   t.questions.forEach(id=>renderQuestion($('[data-listening-question="'+id+'"]',frame),listeningQuestions.find(q=>q.id===id),{label:'Listening'}));
   frames.set(file,frame);
  }
  exercise.replaceChildren(frames.get(file));
 }
 bindAudio($('.extra-tracks',root));
 $$('[data-track]',root).forEach(b=>b.onclick=()=>show(b.dataset.track));
 $('.phonics-say',root).onclick=()=>speech('heavy, sticky, baby, lady');
 show(listeningTrack);
}
function speakingView(root){
 let {index,independent}=speakingSelection;root.innerHTML=heading('Speaking','Попробуй ответить по образцу. Потом замени детали и скажи свою версию.')+`<div class="tabs"><button class="tab with-teacher" aria-pressed="${!independent}">В диалоге с учителем</button><button class="tab independent" aria-pressed="${independent}">Самостоятельно</button></div><div class="speaking-main"></div>`;
 const draw=()=>{cleanupMedia();releaseRecording();releaseRecording=()=>{};const s=speaking[index],support=speakingSupport[index],extra=speakingExtras[index],area=$('.speaking-main',root);area.innerHTML=`<div class="card"><span class="section-label">SPEAKING CARD ${index+1} / ${speaking.length} · ${s.time} MIN</span><div class="speaking-intro"><div><h2 lang="en">${s.icon} ${s.title}</h2><p class="story-text">${s.prompt}</p>
  ${state.teacher?`<p class="muted">${escape(extra.title)}</p>`:''}</div>${figure(extra.image,extra.alt,'speaking-image')}</div><details class="speech-support" ${independent?'open':''}><summary><b>Речевые опоры</b></summary>${s.roles.map(r=>`<p lang="en">${escape(r)}</p>`).join('')}${teacherTranslation('Перевод речевых опор',extra.roles.length?extra.roles:extra.frames)}</details>
  <div class="speech-support speech-frames"><h3>Подставь свои слова</h3><p lang="en">${escape(support.words)}</p>${support.frames.map(r=>`<p lang="en"><b>${escape(r)}</b></p>`).join('')}${teacherTranslation('Перевод слов и шаблонов',[extra.words,...extra.frames])}</div>
  <details class="speech-support" open><summary><b>Пример ответа</b></summary>${support.model.map(r=>`<p lang="en">${escape(r)}</p>`).join('')}${teacherTranslation('Перевод примера для учителя',support.ru)}</details>${index===3?`<details class="speech-support"><summary><b>Сценка учебника · p.51</b></summary>${audioMarkup(tracks[1])}${listeningTranslation(tracks[1])}${playDialogue.map(([role,line])=>`<p><b>${role}:</b> ${escape(line)}</p>`).join('')}</details>`:''}${state.teacher?`<div class="hint">${s.goal}. Не прерывайте каждую ошибку: сначала завершите диалог, затем разберите 1–2 конструкции.</div>`:''}${independent?'<p class="small muted">Сначала скажи ответ вслух. При желании запиши себя и послушай.</p><div class="record-area"></div><label class="input-label">Мой план ответа<textarea class="speaking-draft" placeholder="First, I … Then, I …"></textarea></label><p class="writing-saved" role="status"></p>':''}<div class="question-controls"><button class="button secondary prev-card">Предыдущая карточка</button><button class="button next-card">Следующая карточка</button></div></div><p class="note">Автоматическая оценка произношения не используется. Обратную связь даёт преподаватель или сам ученик после прослушивания.</p>`;
  bindAudio(area);$('.prev-card',area).disabled=index===0;$('.next-card',area).disabled=index===speaking.length-1;$('.prev-card',area).onclick=()=>{speakingSelection.index=--index;draw()};$('.next-card',area).onclick=()=>{speakingSelection.index=++index;draw()};if(independent){const t=$('.speaking-draft',area);t.value=progress.drafts['speaking'+index]||'';if(!state.teacher)t.oninput=()=>{progress.drafts['speaking'+index]=t.value;save();$('.writing-saved',area).textContent=storageAvailable()?'План сохранён в этом браузере.':'Черновик доступен до закрытия страницы.'};setupRecorder($('.record-area',area))}};
 const setPractice=value=>{
  speakingSelection.independent=independent=value;
  $('.with-teacher',root).setAttribute('aria-pressed',String(!value));
  $('.independent',root).setAttribute('aria-pressed',String(value));
  draw();
 };
 $('.with-teacher',root).onclick=()=>setPractice(false);
 $('.independent',root).onclick=()=>setPractice(true);
 draw()
}
function setupRecorder(root){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){root.innerHTML='<p class="note">Запись голоса недоступна в этом браузере. Можно ответить вслух.</p>';return}
 let recorder,stream,url,active=true;root.innerHTML='<div class="row"><button class="button record-start">Записать ответ</button><button class="button secondary record-stop" disabled>Остановить</button><span class="record-status small" role="status"></span></div><div class="record-result"></div>';
 releaseRecording=()=>{active=false;if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url)};
 $('.record-start',root).onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!active){stream.getTracks().forEach(t=>t.stop());return}const chunks=[];recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(!active)return;if(url)URL.revokeObjectURL(url);const blob=new Blob(chunks,{type:recorder.mimeType});url=URL.createObjectURL(blob);$('.record-result',root).innerHTML=`<audio class="record-audio" controls src="${url}"></audio><a class="button secondary small" href="${url}" download="my-speaking-answer.${recorder.mimeType.includes('mp4')?'mp4':recorder.mimeType.includes('ogg')?'ogg':'webm'}">Скачать запись</a><p class="note">Запись остаётся на устройстве. Скачай её, чтобы сохранить после ухода со страницы.</p>`;$('.record-start',root).disabled=false;$('.record-stop',root).disabled=true;$('.record-status',root).textContent='Готово — послушай себя.'};recorder.start();$('.record-start',root).disabled=true;$('.record-stop',root).disabled=false;$('.record-status',root).textContent='Идёт запись…';}catch{if(active)toast('Не удалось включить микрофон. Можно ответить вслух.')}};$('.record-stop',root).onclick=()=>{if(recorder?.state==='recording')recorder.stop()}
}
const suggestedGames=['detective','meme-lab','royal-battle'];
let gamesExpanded=false;
function gamesView(root){
 root.innerHTML=heading('Games','Выбери игру про ремёсла, рыцарей или английские слова.')+`
  <div class="section-head"><h2>Три игры для этого урока</h2></div>
  ${historyCards({ids:suggestedGames})}
  <details class="card all-games" ${gamesExpanded?'open':''}>
   <summary>Все игры</summary>
   <div class="section-head"><h2>Другие исторические игры</h2></div>
   ${historyCards({ids:historyGames.map(game=>game.id).filter(id=>!suggestedGames.includes(id)),includeWarmup:true})}
   <div class="section-head"><h2>Слова и грамматика</h2></div>
   <div class="grid three">${gameModes.map(([id,title,desc,icon],i)=>`<button class="card game-card ${accents[i%accents.length]}" data-game="${id}"><span class="game-icon">${icon}</span><h3>${title}</h3><p>${desc}</p></button>`).join('')}</div>
  </details>`;
 const all=$('.all-games',root);
 all.ontoggle=()=>{gamesExpanded=all.open};
 $$('[data-game]',root).forEach(b=>b.onclick=()=>renderGame(root,b.dataset.game,()=>{
  gamesView(root);
  $('[data-game="'+b.dataset.game+'"]',root)?.focus();
 }));
}
function practiceView(root){
 root.innerHTML=heading('Make it your own','Закрепи слова, произношение и грамматику. Затем опиши, как мастер делает горшок из глиняного жгута.')+
  `<h2>Колесо заданий</h2><div class="practice-wheel"></div>
  <details class="card practice-extra"><summary>Упражнения на повторение · ${practice.length}</summary><div class="practice-quiz"></div></details>
  <div class="section-head"><h2>My craft story</h2><span class="tag">Письмо · p.55</span></div><div class="writing-grid"><div class="card"><div class="craft-plan"><div>${figure('coil-workbench','Руки мастера укладывают глиняный жгут по краю будущего горшка','craft-photo')}</div>
  <div class="speech-support"><h3>Твой план</h3><ol lang="en">${coilSteps.map(step=>`<li>${escape(step)}</li>`).join('')}</ol>
   <p lang="en">First, the potter … Then, he … Next, he … Finally, he …</p>
   ${teacherTranslation('Перевод плана для учителя',[...coilStepsRu.map((step,i)=>`${i+1}. ${step}`),'Сначала гончар … Потом он … Затем он … В конце он …'])}
  </div></div><label class="input-label">Напиши 5–7 предложений<textarea id="craft-writing" placeholder="First, the potter cuts the clay. …"></textarea></label><p class="writing-saved" role="status"></p><div class="row"><button class="button check-writing">Проверить свой текст по плану</button><button class="button secondary download-writing">Скачать текст</button></div><div class="writing-checklist"></div></div></div>${state.teacher?'<div class="teacher-box"><h3>Образец и критерии</h3><details><summary>Открыть образец</summary><p>First, the potter cuts the clay. Then, he pushes and pulls it into a smooth lump. Next, he rolls a long, thin piece. He coils the clay and makes the shape. He dries the pot slowly. Finally, he paints it.</p><p>Сначала гончар отрезает кусок глины. Затем мнёт и вытягивает её, пока не получится гладкий комок. Потом раскатывает длинный тонкий жгут, сворачивает глину витками и придаёт изделию форму. Горшок медленно сохнет. В конце гончар раскрашивает его.</p></details><p>Содержание и порядок — 0–2; слова юнита — 0–2; ясные предложения — 0–2. Не требуйте буквального совпадения с образцом.</p></div>':''}`;
 quizBank($('.practice-quiz',root),practice,{title:'Practice'});renderWheel($('.practice-wheel',root),[...practice,...speakingWheel]);const draft=$('#craft-writing',root);draft.value=progress.drafts.craft||'';draft.oninput=()=>{progress.drafts.craft=draft.value;save();$('.writing-saved',root).textContent=storageAvailable()?'Черновик сохранён в этом браузере.':'Черновик доступен до закрытия страницы.'};$('.check-writing',root).onclick=()=>{$('.writing-checklist',root).innerHTML='<div class="hint"><b>Проверь себя</b><p>□ Есть начало с First?<br>□ Этапы идут по порядку?<br>□ Есть слова clay, roll, coil, dry, paint?<br>□ Последний шаг начинается с Finally?<br>□ Каждое предложение начинается с большой буквы?</p><p>Это памятка для самопроверки. Содержание текста проверяет учитель.</p></div>'};$('.download-writing',root).onclick=()=>{if(!draft.value.trim()){toast('Сначала напиши текст.');return}download('my-craft-story.txt',draft.value,'text/plain;charset=utf-8')}
}
const examQuestions=()=>[...grammar.filter(q=>['g1','g3','g11','g12','g13','g18','g21'].includes(q.id)),...readings.slice(0,3).flatMap(r=>r.questions).filter(q=>['r2','r5','r8'].includes(q.id)),...practice.filter(q=>['p2','p7'].includes(q.id)),...listeningQuestions.filter(q=>['l5','l9','l18'].includes(q.id)).map(q=>({...q,audio:tracks.find(t=>t.questions.includes(q.id)).file})),...vocabulary.filter(w=>['weave','pour','smooth'].includes(w.en)).map(w=>({id:w.id,prompt:`Выбери перевод: ${w.en}`,answer:w.ru,options:shuffle([w.ru,...shuffle(vocabulary.filter(o=>o.id!==w.id)).slice(0,2).map(o=>o.ru)]),explain:w.example,teacherRu:[`${w.en} — ${w.ru}.`,w.exampleRu]}))].map(q=>({...q,id:'c-'+q.id,originalId:q.id}));
function challengeView(root){
 const begin=()=>{const exam=examQuestions();let index=0;const results=[];const next=()=>{cleanupMedia();if(index===exam.length){const score=results.filter(r=>r.correct).length;if(!state.teacher){progress.challenge.push({date:new Date().toISOString(),score,total:exam.length,results});save();}root.innerHTML=heading('Challenge complete!','Разбери ответы и выбери, что повторить.')+`<div class="card yellow"><div class="stat">${score} / ${exam.length}</div><p>Верно с первой попытки: ${Math.round(score/exam.length*100)}%.</p><div class="row"><button class="button retry-exam">Пройти заново</button>${link('progress','Мои результаты','button secondary')}</div></div><div class="result-list">${exam.map((q,i)=>`<div class="card"><strong>${results[i].correct?'✓':'○'} ${escape(q.prompt)}</strong><p>Твой ответ: ${escape(results[i].value)}</p><p>Правильный ответ: <b>${escape(q.answer)}</b>. ${escape(q.explain||'')}</p>${questionTranslation(q)}</div>`).join('')}</div>`;$('.retry-exam',root).onclick=begin;return}
  cleanupMedia();root.innerHTML=heading('Your little big challenge',`${exam.length} заданий. Ответ фиксируется один раз; разбор откроется после завершения.`)+`<span class="section-label">QUESTION ${index+1} / ${exam.length}</span><progress max="${exam.length}" value="${index}"></progress>${exam[index].audio?audioMarkup(tracks.find(t=>t.file===exam[index].audio)):''}<div class="question-stage"></div><div class="row"><button class="button exam-next" disabled>${index===exam.length-1?'Завершить испытание':'Дальше'}</button><button class="button secondary exit-exam">Выйти из испытания</button></div><p class="note">Незавершённый результат не попадёт в историю испытаний.</p>`;
  bindAudio(root);renderQuestion($('.question-stage',root),exam[index],{exam:true,label:'Challenge',onAnswer:(correct,value)=>{results[index]={id:exam[index].id,correct,value};$('.exam-next',root).disabled=false}});$('.exam-next',root).onclick=()=>{index++;next()};$('.exit-exam',root).onclick=()=>{if(confirm('Выйти? Эта незавершённая попытка не будет сохранена в истории.'))challengeView(root)};
 };next()};
 root.innerHTML=heading('Ready for a little challenge?','Всё, что ты уже изучил: слова, грамматика, чтение, аудирование и звук y. Без таймера и спешки.')+`<section class="card yellow challenge-short"><h2>Короткий финал · The Missing Vase</h2><p>Найди улику и расскажи королю, где нашлась ваза.</p>${vaseMissionEntry()}</section>
 <div class="card lilac"><h2>Полная проверка Unit 4</h2><p>18 заданий. Примерно 12–15 минут. Здесь нет подсказок; ответы откроются после завершения.</p><button class="button start-exam">Начать испытание</button></div><p class="note">Аудиозадания включены в испытание. Устную речь и письменную работу оценивает преподаватель отдельно.</p>`;$('.start-exam',root).onclick=begin
}
function badges(){const passed=progress.challenge.some(c=>(!c.unit||c.unit===4)&&c.total&&c.score/c.total>=.8);return [
 ['⭐','Vocabulary Star',mastered('v')>=20,`${mastered('v')} / 20 слов освоено`],['🧩','Grammar Hero',mastered('g')>=18,`${mastered('g')} / 18 заданий`],['📖','Reading Explorer',mastered('r')>=9,`${mastered('r')} / 9 заданий`],['🎧','Listening Master',mastered('l')>=9,`${mastered('l')} / 9 заданий`],['👑','Castle Games Badge',Object.values(progress.history).filter(x=>x?.attempts).length>=4,'Заверши четыре исторические игры'],['🏆','English Champion',passed&&mastered('v')>=20&&mastered('g')>=18&&mastered('r')>=9&&mastered('l')>=9,'Испытание ≥80% и все 4 награды']
 ]}
function progressView(root){
 const unitResults=progress.challenge.filter(c=>!c.unit||c.unit===4);const stats=[['Vocabulary',mastered('v'),vocabulary.length],['Grammar',mastered('g'),grammar.length],['Reading',mastered('r'),readings.flatMap(r=>r.questions).length],['Listening',mastered('l'),listeningQuestions.length],['Practice',mastered('p'),practice.length]];const mistakes=vocabulary.filter(w=>progress.answers[w.id]?.lastCorrect===false);
 const reviewBank=[...grammar,...readings.flatMap(r=>r.questions),...listeningQuestions,...practice];
 const mistakesToReview=()=>reviewBank.filter(q=>progress.answers[q.id]?.lastCorrect===false);
 root.innerHTML=heading('Look how far you’ve come','Маленькие шаги тоже считаются. Здесь — выполненные задания и реальные достижения.')+`<section class="card lilac mission-progress"><h2 lang="en">The Missing Vase</h2>
 <p>${progress.drafts[vaseMissionKey]?.finished?'Дело раскрыто!':'Разгадай загадку и расскажи королю, что произошло.'}</p>${vaseMissionEntry()}</section>
 <div class="grid three">${stats.map(([t,n,d])=>`<div class="card"><span class="section-label">${t}</span><div class="stat">${n}<span class="muted" style="font-size:20px"> / ${d}</span></div><progress max="${d||1}" value="${n}"></progress><p class="note">Освоенные задания</p></div>`).join('')}</div><div class="section-head"><h2>Your little victories</h2></div><div class="grid three">${badges().map(([icon,t,done,desc])=>`<div class="card badge-card"><span class="badge ${done?'earned':''}">${icon}</span><h3>${t}</h3><p>${done?'Получено!':desc}</p></div>`).join('')}</div><div class="section-head"><h2>Повторим ещё раз?</h2></div><div class="card"><p>${mistakes.length?mistakes.map(w=>escape(w.en)).join(' · '):'Пока нет слов для повторения после ошибок.'}</p><div class="row"><button class="button secondary repeat-mistakes" ${mistakes.length?'':'disabled'}>Потренировать эти слова</button><button class="button secondary repeat-exercises" ${mistakesToReview().length?'':'disabled'}>Повторить задания</button></div></div><div class="exercise-review"></div><div class="section-head"><h2>Исторические игры</h2></div>${historyResultList()}<div class="section-head"><h2>История испытаний</h2></div><div class="result-list">${unitResults.length?unitResults.slice().reverse().slice(0,10).map(c=>`<div class="result-row"><span>${new Date(c.date).toLocaleString('ru-RU')}</span><b>${c.score} / ${c.total} · ${Math.round(c.score/c.total*100)}%</b></div>`).join(''):'<p class="muted">Здесь появятся завершённые испытания.</p>'}</div><p class="note">Прогресс хранится в этом браузере на этом устройстве. Очистка данных браузера удалит результаты; синхронизация между устройствами пока не подключена.</p>${state.teacher?'<div class="teacher-box"><h3>Заметки преподавателя</h3><label class="input-label">Наблюдения и следующий шаг<textarea class="teacher-notes"></textarea></label><div class="row"><button class="button secondary export-progress">Скачать отчёт</button><button class="button danger reset-progress">Сбросить результаты</button></div></div>':''}`;
 $('.repeat-exercises',root).onclick=()=>quizBank($('.exercise-review',root),mistakesToReview(),{title:'Повторение'});
 $('.repeat-mistakes',root).onclick=()=>renderGame(root,'missing',()=>progressView(root),{reviewOnly:true});if(state.teacher){$('.teacher-notes',root).value=progress.notes;$('.teacher-notes',root).oninput=e=>{progress.notes=e.target.value;save()};$('.export-progress',root).onclick=()=>download('english-unit4-progress.json',JSON.stringify(progress,null,2),'application/json');$('.reset-progress',root).onclick=()=>{if(confirm('Удалить результаты, черновики и заметки Unit 4 из этого браузера?')){resetUnit4Progress();progressView(root);toast('Результаты сброшены.')}}}
}
function download(name,text,type){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
unitSelect.innerHTML=units.map(u=>`<option value="${u.id}">Unit ${u.id} · ${escape(u.title)}</option>`).join('');
unitSelect.onchange=e=>location.hash=`${e.target.value}/learn`;
const mainNav=$('#main-nav');
const menuToggle=$('#menu-toggle');
function closeMenu(){
 mainNav.classList.remove('open');
 menuToggle.setAttribute('aria-expanded','false');
}
menuToggle.addEventListener('click',()=>{
 const open=mainNav.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
});
mainNav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&mainNav.classList.contains('open')){closeMenu();menuToggle.focus()}
});
bindTeacherMode({dialog:$('#mode-dialog'),student:$('#student-mode'),teacher:$('#teacher-mode'),onChange(value){
 state.teacher=value;
 render();
}});
$('.skip').onclick=event=>{event.preventDefault();content.focus()};
window.addEventListener('hashchange',()=>{
 render();
 window.scrollTo({top:0,behavior:'instant'});
 content.focus({preventScroll:true});
});
window.addEventListener('pagehide',()=>{releaseRecording();cleanupMedia();stopGame()});
render();
