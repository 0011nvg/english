export const world = [
  ['In medieval times, people visited their “mother church.” Simnel cake later became associated with the day. Where?', ['Mexico', 'England', 'Thailand'], 1, 'England · Mothering Sunday takes place on the fourth Sunday of Lent.'],
  ['Mother’s Day is on 12 August, the birthday of Queen Sirikit. Which country?', ['Thailand', 'Russia', 'England'], 0, 'Thailand · The date honours Queen Sirikit, the Queen Mother.'],
  ['A newspaper helped start the celebration in 1922. The date is still 10 May. Where?', ['Russia', 'Thailand', 'Mexico'], 2, 'Mexico · The newspaper Excélsior promoted the idea.'],
  ['The date is the last Sunday in November. The country made the celebration official in 1998. Where?', ['England', 'Russia', 'Mexico'], 1, 'Russia · This year it falls on 29 November, just like in 1998.']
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
  ['brave hero', 'храбрый герой', 'The young soldier is the brave hero.']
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
    text: 'Olga and Mathew won [tickets|билеты] to an international [dance festival|танцевальный фестиваль]. It had dancers from forty-two countries. On Tuesday, Olga went to see The Nutcracker, a ballet performed by dancers from Moscow. She read the [programme|программка спектакля] before the show began.',
    clue: 'В каком предложении говорится, откуда приехали артисты балета?',
    check: ['Where were the ballet dancers from?', ['Tokyo', 'Moscow', 'St Petersburg'], 1, 'The ballet dancers at this festival were from Moscow.']
  },
  {
    title: 'Clara’s midnight battle',
    text: 'At a family party, Clara got a [wooden nutcracker|деревянный щелкунчик]. It looked like a toy soldier. At midnight the Mouse King appeared with an army of giant mice. They attacked Clara. The nutcracker [came alive|ожил] and [protected|защитил] her. The toy soldiers joined the [battle|битва], and the nutcracker defeated the Mouse King.',
    clue: 'Найди фразу, где обычная игрушка превращается в живого защитника.',
    check: ['What happened to the toy at midnight?', ['It disappeared.', 'It broke.', 'It came alive.'], 2, 'It came alive and protected Clara.']
  },
  {
    title: 'Snow, sweets and a surprise',
    text: 'The nutcracker became a prince. He took Clara to the Land of Snow, then to the Land of Sweets. They watched Spanish, Chinese, Arabian and Russian dances. When the dancers [disappeared|исчезли], Clara was back home with her toy. It was a dream. Olga loved the exciting story, the fight and the [graceful|грациозные] dancers. Outside, the streets felt quiet and [gloomy|мрачные].',
    clue: 'Назови три вещи, которые понравились Ольге. Найди их рядом в тексте.',
    check: ['Where did the prince take Clara first?', ['To the Land of Snow', 'To the Land of Sweets', 'To the theatre'], 0, 'The Land of Snow comes before the Land of Sweets.']
  },
  {
    title: 'Fans, masks and a brave soldier',
    text: 'On Wednesday afternoon Mathew saw dancers from Japan. In the first dance all the [performers|исполнители] were women. Dancers in old Japanese dances often hold a [fan|веер] or an [umbrella|зонт]. Only men perform some dances. The last dance told a story about a [brave|храбрый] soldier and an [evil|злой] king. The king wore a black and gold [costume|сценический костюм] and a mask with [fierce eyes|свирепые глаза].',
    clue: 'Сравни первый и последний танец. Где появляется злой король?',
    check: ['Which dance told the story of the soldier and the king?', ['The first dance', 'The last dance', 'The ballet'], 1, 'The story about the two characters was in the last Japanese dance.']
  },
  {
    title: 'Mathew hears drums',
    text: 'On Wednesday evening Mathew watched a group of brilliant dancers from Palestine. Musicians played [drums and pipes|барабаны и дудки]. The dances were fast, and the men [leapt|подпрыгивали] high into the air. The poster for the show names the New Theatre.',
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

export const speaking = [
  {title: 'Interview Olga', task: 'Ask Olga what she liked. Get three examples from the text. Then swap roles.', frames: ['What did you like about the ballet?', 'I liked the …, the … and the …', 'Which part would you watch again?'], model: 'I liked the exciting story, the fight and the graceful dancers.'},
  {title: 'Interview Mathew', task: 'Which show do you think Mathew enjoyed most? Look for a word or detail that supports your guess.', frames: ['I think he liked … best because …', 'He says the dancers were …', 'What detail made you think that?'], model: 'I think he liked the Palestinian show best because he called the dancers “brilliant” and described their high leaps.'},
  {title: 'Pick your show', task: 'Recommend one performance. Give two details and a reason. Your partner argues for a different show.', frames: ['I’d go to …', 'I want to see … and hear …', 'It sounds more exciting because …'], model: 'I’d go to the Japanese show. I want to see the mask and the fan. A dance that tells a story sounds exciting.'},
  {title: 'From dream to headlines', task: 'Retell Clara’s story as a 45-second news report. Include the gift, the battle and the ending.', frames: ['Breaking news! At midnight …', 'Then …', 'In the end …'], model: 'At midnight the Mouse King appeared. The nutcracker came alive and protected Clara. In the end she was back home. It was all a dream.'}
];
