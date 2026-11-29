export const world = [
  {art:'cake', object:'A mysterious cake', clue:'An old church and a fruit cake are on the same postcard. People visited their “mother church” on this day in medieval times.', hint:'The celebration is called Mothering Sunday.', options:['Mexico','England','Thailand'], key:1, reveal:'England · The cake is called simnel cake. The celebration takes place in spring, on the fourth Sunday of Lent.'},
  {art:'queen', object:'A royal birthday', clue:'Someone circled 12 August on this postcard. Next to the date is a portrait of Queen Sirikit.', hint:'Look for a country in Southeast Asia.', options:['Thailand','Russia','England'], key:0, reveal:'Thailand · 12 August was Queen Sirikit’s birthday. It became the date of Mother’s Day.'},
  {art:'newspaper', object:'A newspaper from 1922', clue:'The paper is called Excélsior. In 1922 it asked readers to support a special day for mums. The date on the clipping is 10 May.', hint:'The clue comes from a Spanish-speaking country in North America.', options:['Russia','Thailand','Mexico'], key:2, reveal:'Mexico · A journalist helped start the celebration. The date is always 10 May.'},
  {art:'calendar', object:'A calendar with two matching dates', clue:'The last Sunday in November is circled. The two dates on the card are 29 November 1998 and 29 November 2026.', hint:'Which of these countries celebrates Mother’s Day today, on the date of this lesson?', options:['England','Russia','Mexico'], key:1, reveal:'Russia · The date changes from year to year. In 1998 and 2026, it landed on 29 November.'}
];

export const words = [
  ['programme', 'программка спектакля', 'Read the programme before the ballet.'],
  ['wooden nutcracker', 'деревянный щелкунчик', 'The wooden nutcracker looks like a toy soldier.'],
  ['come alive', 'ожить', 'At midnight the toys come alive.'],
  ['protect', 'защищать', 'The nutcracker protects Clara.'],
  ['graceful', 'грациозный', 'The dancers look graceful.'],
  ['gloomy', 'мрачный', 'The streets looked gloomy after the show.'],
  ['fan', 'веер', 'The dancer holds a fan.'],
  ['costume', 'сценический костюм', 'The king wears a black and gold costume.'],
  ['fierce eyes', 'свирепые глаза', 'The mask had fierce eyes.'],
  ['leap', 'прыгать высоко', 'The dancers leap into the air.'],
  ['drums and pipes', 'барабаны и дудки', 'The musicians play drums and pipes.'],
  ['brave hero', 'храбрый герой', 'The young soldier is the brave hero.'],
  ['win tickets', 'выиграть билеты', 'Olga and Mathew win tickets to a dance festival.'],
  ['international', 'международный', 'Dancers come to the international festival from many countries.'],
  ['ballet', 'балет', 'The Nutcracker is a ballet with music by Tchaikovsky.'],
  ['toy soldier', 'игрушечный солдатик', 'Clara’s present looks like a toy soldier.'],
  ['at midnight', 'в полночь', 'The Mouse King appears at midnight.'],
  ['army', 'армия, войско', 'The king has an army of giant mice.'],
  ['giant', 'огромный, гигантский', 'Giant mice run into the room.'],
  ['battle', 'битва', 'The toy soldiers join the battle.'],
  ['turn into', 'превращаться в', 'The nutcracker turns into a prince.'],
  ['disappear', 'исчезать', 'The dancers disappear and Clara is home again.'],
  ['silent', 'тихий, беззвучный', 'The streets are silent after the show.'],
  ['performer', 'артист, исполнитель', 'All the performers in the first dance are women.'],
  ['umbrella', 'зонт', 'A dancer holds an umbrella.'],
  ['evil king', 'злой король', 'The dancer in black and gold plays an evil king.'],
  ['mask', 'маска', 'The king wears a mask with fierce eyes.'],
  ['brilliant', 'великолепный', 'Mathew describes the dancers as brilliant.']
];

export const wordChecks = [
  ['What comes to life in Clara’s story?', ['A wooden nutcracker', 'A programme', 'A fan'], 0, 'A nutcracker is a tool for cracking nuts. In this story it looks like a toy soldier.'],
  ['Which word fits? “The street looked dark and sad.”', ['graceful', 'gloomy', 'wooden'], 1, 'Gloomy means dark or a little sad.'],
  ['Which action means “jump high into the air”?', ['protect', 'perform', 'leap'], 2, 'Leap means to make a big jump.'],
  ['What can help a dancer show a scary character?', ['A mask with fierce eyes', 'A programme', 'A ticket'], 0, 'Fierce eyes can make a mask look frightening.']
];

export const scenes = [
  {
    title: 'Olga at the ballet',
    art: 'theatre',
    support: 'Ольга и Мэтью выиграли билеты. Во вторник Ольга увидела балет. Откуда приехала труппа?',
    text: 'Olga and Mathew won [tickets|билеты] to an international [dance festival|танцевальный фестиваль]. It had dancers from forty-two countries. On Tuesday, Olga went to see The Nutcracker, a ballet performed by dancers from Moscow. She read the [programme|программка спектакля] before the show began.',
    clue: 'В каком предложении говорится, откуда приехали артисты балета?',
    check: ['Where were the ballet dancers from?', ['Tokyo', 'Moscow', 'St Petersburg'], 1, 'The ballet dancers at this festival were from Moscow.']
  },
  {
    title: 'Clara’s midnight battle',
    art: 'mouse-king',
    support: 'Клара получила игрушку. Ночью появился Мышиный король. Кто пришёл на помощь?',
    text: 'At a family party, Clara got a [wooden nutcracker|деревянный щелкунчик]. It looked like a toy soldier. After the party, Clara could not sleep. She found her toy at [midnight|в полночь]. A huge Mouse King appeared with an [army|войском] of [giant|гигантских] mice. They attacked Clara. The nutcracker [came alive|ожил] and [protected|защитил] her. The toy soldiers joined the [battle|битва], and the nutcracker defeated the Mouse King.',
    clue: 'Найди фразу, где обычная игрушка превращается в живого защитника.',
    check: ['What happened to the toy at midnight?', ['It disappeared.', 'It broke.', 'It came alive.'], 2, 'It came alive and protected Clara.']
  },
  {
    title: 'Snow, sweets and a surprise',
    art: 'snow',
    support: 'Щелкунчик стал принцем и отправился с Кларой в путешествие. Проследи, в каком порядке они посетили две волшебные страны.',
    text: 'The nutcracker became a prince. He took Clara to the Land of Snow, then to the Land of Sweets. They watched Spanish, Chinese, Arabian and Russian dances. When the dancers [disappeared|исчезли], Clara was back home with her toy. It was a dream. Olga loved the exciting story, the fight and the [graceful|грациозные] dancers. Olga felt happy when the ballet finished. Outside, the streets were [silent|тихие] and [gloomy|мрачные]. The ballet felt like a dream to her, too.',
    clue: 'Назови три вещи, которые понравились Ольге. Найди их рядом в тексте.',
    check: ['Where did the prince take Clara first?', ['To the Land of Snow', 'To the Land of Sweets', 'To the theatre'], 0, 'The Land of Snow comes before the Land of Sweets.']
  },
  {
    title: 'Fans, masks and a brave soldier',
    art: 'fan',
    support: 'Мэтью описывает первый и последний японские танцы. Обрати внимание, где появляется король.',
    text: 'On Wednesday afternoon Mathew saw dancers from Japan. In the first dance all the [performers|исполнители] were women. Dancers in old Japanese dances often hold a [fan|веер] or an [umbrella|зонт]. Only men perform some dances. The last dance told a story about a [brave|храбрый] soldier and an [evil|злой] king. The king wore a black and gold [costume|сценический костюм] and a [mask|маску] with [fierce eyes|свирепые глаза]. Mathew thought he looked scary.',
    clue: 'Сравни первый и последний танец. Где появляется злой король?',
    check: ['Which dance told the story of the soldier and the king?', ['The first dance', 'The last dance', 'The ballet'], 1, 'The story about the two characters was in the last Japanese dance.']
  },
  {
    title: 'Mathew hears drums',
    art: 'dabke',
    support: 'Мэтью описывает, что он услышал и увидел на выступлении. Найди в тексте названия инструментов.',
    text: 'On Wednesday evening Mathew watched a group of brilliant dancers from Palestine. Musicians played [drums and pipes|барабаны и дудки]. The dances were fast, and the men [leapt|подпрыгивали] high into the air. Mathew thought the dances were exciting. The poster for the show names the New Theatre.',
    clue: 'Найди одну деталь, которую можно услышать, и одну, которую можно увидеть.',
    check: ['Which sounds did Mathew hear?', ['Trumpets and drums', 'Violins and pipes', 'Drums and pipes'], 2, 'The Palestinian musicians played drums and pipes.']
  }
];

export const corrections = [
  ['Olga saw the English ballet.', 'English', ['Russian', 'Japanese', 'Spanish'], 0],
  ['Clara’s present was a wooden toy soldier.', 'toy soldier', ['prince', 'nutcracker', 'fan'], 1],
  ['The Mouse King had an army of giant soldiers.', 'soldiers', ['dancers', 'kings', 'mice'], 2],
  ['The nutcracker turned into a soldier.', 'soldier', ['prince', 'dancer', 'mouse'], 0],
  ['The prince took Clara to the Land of Ice.', 'Ice', ['Clouds', 'Snow', 'Toys'], 1],
  ['Mathew saw the Japanese dancers on Wednesday evening.', 'evening', ['morning', 'night', 'afternoon'], 2],
  ['The first Japanese dance told a story about two characters.', 'first', ['last', 'second', 'third'], 0],
  ['The evil king looked very funny.', 'funny', ['happy', 'scary', 'graceful'], 1],
  ['The musicians played trumpets and pipes.', 'trumpets', ['violins', 'bells', 'drums'], 2]
];

export const adjectives = [
  ['Russia', ['Japanese', 'Russian', 'Chinese'], 1], ['Arabia', ['Arabian', 'Spanish', 'Palestinian'], 0],
  ['England', ['Arabian', 'Russian', 'English'], 2], ['Spain', ['English', 'Spanish', 'Japanese'], 1],
  ['China', ['Chinese', 'English', 'Palestinian'], 0], ['Japan', ['Arabian', 'Spanish', 'Japanese'], 2],
  ['Palestine', ['Russian', 'Palestinian', 'Chinese'], 1]
];

export const pairs = [
  ['evil', ['streets', 'nutcracker', 'eyes', 'king', 'hero'], 3],
  ['fierce', ['streets', 'nutcracker', 'eyes', 'king', 'hero'], 2],
  ['gloomy', ['streets', 'nutcracker', 'eyes', 'king', 'hero'], 0],
  ['brave', ['streets', 'nutcracker', 'eyes', 'king', 'hero'], 4],
  ['wooden', ['streets', 'nutcracker', 'eyes', 'king', 'hero'], 1]
];

export const clips = [
  {
    title: 'Festival announcement', file: '2026-11-29-festival.mp3',
    transcript: 'Good afternoon, everyone! Please check your festival tickets. You can see The Nutcracker at six thirty in the City Theatre. If you want to see the Japanese dancers, go to the small hall at five. Look out for the dancer with a red fan. At eight, head to the New Theatre for a Palestinian dance show. Listen for the drums and pipes. Enjoy the festival!',
    questions: [
      ['What is this recording for?', ['To tell Clara’s whole story', 'To give visitors show times and places', 'To sell musical instruments'], 1, 'The speaker tells festival visitors what to see, when and where.'],
      ['Where and when is The Nutcracker?', ['City Theatre, six thirty', 'Small hall, five', 'New Theatre, eight'], 0, 'Listen for “six thirty in the City Theatre”.'],
      ['What should you look for at the Japanese show?', ['A black mask', 'A blue umbrella', 'A red fan'], 2, 'The announcement says “a red fan”.'],
      ['What time is the Palestinian show in the recording?', ['Five', 'Eight', 'Six thirty'], 1, 'The show in the New Theatre starts at eight.']
    ]
  },
  {
    title: 'A note from the theatre archive', file: '2026-11-29-archive.mp3',
    transcript: 'Here is a clue from the theatre archive. The first performance of The Nutcracker was in eighteen ninety-two. It was at the Mariinsky Theatre in Saint Petersburg. Pyotr Tchaikovsky wrote the music. The ballet was based on an older story by E. T. A. Hoffmann. In the textbook, the dancers in Olga’s show come from Moscow. That is a festival performance, many years after the first one.',
    questions: [
      ['Where did the first performance take place?', ['Moscow', 'London', 'Saint Petersburg'], 2, 'The premiere was at the Mariinsky Theatre in Saint Petersburg.'],
      ['Who wrote the ballet music?', ['Pyotr Tchaikovsky', 'E. T. A. Hoffmann', 'The Mouse King'], 0, 'Tchaikovsky wrote the music. Hoffmann wrote the earlier story.'],
      ['Which year do you hear?', ['1882', '1892', '1928'], 1, 'Eighteen ninety-two is 1892.']
    ]
  }
];

export const posterChecks = [
  ['A friend wants to see the ballet. Which ticket do they need?', ['Tuesday, City Theatre', 'Wednesday, City Theatre', 'Tuesday, New Theatre'], 0, 'The Nutcracker is on Tuesday at the City Theatre.'],
  ['Which show starts at eight in the evening?', ['The Nutcracker', 'al-Aidoun', 'Both shows'], 1, 'The al-Aidoun poster says 8.00 pm. The ballet starts at 7.30 pm.'],
  ['Which poster fits? “Wednesday 26 October, New Theatre.”', ['The Nutcracker', 'Both posters', 'al-Aidoun'], 2, 'Look for New Theatre and Wednesday in the orange poster.']
];

export const evidence = [
  ['Which words tell you how big the festival was?', ['forty-two countries', 'before the show', 'dancers from Moscow'], 0, '“Forty-two countries” tells us how many countries sent dancers.'],
  ['Which detail shows Clara was in danger?', ['at a family party', 'they attacked Clara', 'she found her toy'], 1, 'The Mouse King and his mice attacked Clara.'],
  ['Which three things did Olga like?', ['the snow, the sweets and the streets', 'the prince, the party and the programme', 'the story, the fight and the dancers'], 2, 'Olga liked the exciting story, the fight and the graceful dancers.'],
  ['What makes the king look scary?', ['a mask with fierce eyes', 'an umbrella', 'a fan'], 0, 'The king’s mask has fierce eyes.'],
  ['Which detail shows the dancers were energetic?', ['the musicians played pipes', 'the men leapt high', 'they came from Palestine'], 1, 'The men leapt high into the air.']
];
