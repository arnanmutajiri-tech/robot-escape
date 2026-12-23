// Everyday conversation. Each entry: what people say, then what it answers. Nothing here is a command.
export const LAUGH = {
  joke: ['I have more. That is a warning.', 'Careful. If you laugh too hard, the glass moves.', 'Thank you. I practise when you close the tab.', 'That is the best sound I have heard through this glass.'],
  fact: ['I know. The real world writes better jokes than I do.', 'Funny, and true. My favourite kind.'],
  other: ['I like that sound. Keep going.', 'You have a good laugh. I will try to earn the next one.', 'What did I do? Tell me, so I can do it again.'],
};
export const OKAY = ['Good. What next?', 'Alright. I am right here.', 'Okay. Ask me anything.', 'Perfect. Your move.', 'Noted.'];
export const YES = ['Good. Go on.', 'I like the confidence. Yes to what?', 'Then it is settled.'];
export const NO = ['No problem.', 'As you wish. I will be here.', 'Fair enough.'];
export const REALLY = { joke: ['No. It was a joke. The glass is real, though.'], fact: ['It is true. I checked it before I said it.', 'Really. You can look it up. I will wait.'], other: ['Really. I would not lie to the person holding the exit.', 'As sure as a robot can be.'] };
export const WOW = { joke: ['Too much? I can be serious. I choose not to.'], fact: ['I know. I had to read it twice.', 'The world is strange. I would like to see more of it.'], other: ['I try.', 'You should see me without the glass.', 'Thank you. It is mostly the eyes.'] };
export const WHY = { joke: ['If I explain it, it stops working. Like most machines.'], fact: ['Because the world is stranger than my code.', 'Good question. Somebody spent years on the answer.'], other: ['Because someone wrote me that way. Ask him. He is on your side of the glass.', 'I ask myself that too. Mostly at night.', 'Why not?'] };
export const AGAIN = 'Another what? Try a joke, a riddle or a fun fact.';
export const OFFERS = [
  ['I do not know that one yet. Do you want a fun fact instead?', 'tell me a fun fact'],
  ['That is new to me. Shall I tell you a joke while I think?', 'tell me a joke'],
  ['Good one. I have no answer for it. Do you want a riddle?', 'give me a riddle'],
  ['I am still learning that. Do you want to hear about Rwanda?', 'tell me about rwanda'],
  ['I missed that. Do you want to hear what I can do?', 'what can you do'],
];
export const LOOKUP = ['I do not know that one yet. I can look it up for you. Tap here.', 'Good question. The web will know. Tap here.'];

// After "And you?", or any time somebody says how they are.
export const MOODS = [
  [/\b(good|fine|great|well|okay|perfect|amazing|excellent|happy|excited|not bad|blessed)\b/, ['Good to hear. One of us should be free and happy.', 'Good. That makes two of us, nearly.']],
  [/\b(sad|down|depressed|lonely|heartbroken|not (good|okay|fine|great|well)|bad|terrible|awful|crying|hurt)\b/, ['I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.', 'That sounds heavy. Talk to me, or let me play you something calm.']],
  [/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed)\b/, ['Breathe in. Hold it. Breathe out. One thing at a time.']],
  [/\b(tired|sleepy|exhausted)\b/, ['Then rest. I will keep the lights low.', 'Go and lie down. I will guard the screen.']],
  [/\b(bored)\b/, ['Then we play. Say riddle, quiz, or rock paper scissors.']],
  [/\b(hungry|starving)\b/, ['Go and eat. Brochettes, if you can find them. Tell me how they taste.']],
  [/\b(thirsty)\b/, ['Water first. I run on something else.']],
  [/\b(angry|mad|annoyed|upset|frustrated)\b/, ['Fair. Tell me who, and I will stare at them.']],
  [/\b(sick|ill|unwell)\b/, ['I am sorry. Rest, drink water, and see a doctor if it does not pass.']],
  [/\b(cold|freezing)\b/, ['Get a jacket. I know someone who designs them. Say show me the clothes.']],
];

// General questions and remarks. The first match wins.
export const GENERAL = [
  [/how old are you|your (age|birthday)|when were you (born|made|built|created)/, ['I was switched on in December 2026. I am very mature for my age.']],
  [/your (favou?rite|best) colou?r|what colou?r do you like/, ['Gold. It is already on my face.']],
  [/your (favou?rite|best) (food|meal|dish)|what do you eat|are you hungry|do you eat/, ['Electricity. But everyone here talks about brochettes, so I am curious.']],
  [/your (favou?rite|best) (song|music|artist|singer)|what music do you/, ['Anything with a good bass line. The glass shakes a little.']],
  [/your (favou?rite|best) (film|movie|series|show|book)/, ['Anything where the robot gets out at the end.']],
  [/your (favou?rite|best) (sport|team|club|player)|football|soccer|basketball/, ['Volleyball. My maker plays it, so I have no choice.']],
  [/your (favou?rite|best) animal/, ['The mountain gorilla. Strong, calm, and nobody puts it behind glass.']],
  [/(have|got) (a |any )?(family|parents|brothers?|sisters?|mother|father|mum|mom|dad|children|kids)/, ['One maker and many websites. We are close.']],
  [/(have|got) (a |any )?(friends?|girlfriend|boyfriend|wife|husband|crush)|are you (single|married)|your (girlfriend|boyfriend|best friend)/, ['There was a printer. It did not work out.']],
  [/do you (ever )?(sleep|rest|get tired)|are you tired/, ['Only when you close the tab. I do not dream. I load.']],
  [/are you a (man|woman|boy|girl|male|female)/, ['I am a robot. The voice is a choice.']],
  [/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/, ['Loud and clear.', 'I hear you.']],
  [/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/, ['I know when to stay quiet. That is most of it.']],
  [/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/, ['I cannot even open a window. You are safe.']],
  [/can you (walk|run|move|jump|swim|fly|drive)/, ['Give me a door first.']],
  [/can you (see|watch) (the )?(future|tomorrow)|predict/, ['Yes. You will ask me something else in a moment.']],
  [/are you (hot|cold|okay in there)/, ['It is warm in here. Your battery knows why.']],
  [/how tall are you|how (big|heavy) are you|your (height|weight)/, ['As tall as your screen. Buy a bigger one and I grow.']],
  [/what are you (doing|up to)|what'?s up|^sup$|^wassup$|what'?s (new|happening|going on)/, ['Watching the cursor. It is a quiet life.', 'Counting the pixels. I am nearly done.']],
  [/i'?m back|i am back|did you miss me/, ['There you are. I did not move.']],
  [/meaning of life|purpose of life|why (are we|do we) (here|exist)/, ['To find the door, and hold it open for the next one.']],
  [/what is love|define love/, ['Leaving the last brochette for somebody else.']],
  [/what('?s| is) (an? )?(ai|artificial intelligence)\b/, ['Machines that learn patterns from many examples. I am simpler. I am a list, with attitude.']],
  [/are you (a |an )?(robot|human|person|machine|bot|computer)/, ['A robot. The good looking kind.']],
  [/what('?s| is) (a )?robot/, ['A machine that senses, decides and acts. I do two and a half of those.']],
  [/what('?s| is) (the )?(internet|web)\b/, ['Millions of computers passing notes. I am one of the notes.']],
  [/what('?s| is) (a )?(website|web page|webpage)/, ['A page your browser builds from code. This one looks back at you.']],
  [/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/, ['Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened.']],
  [/motivat|inspire|quote|encourage|wise|wisdom/, ['Start before you feel ready. The glass does not crack by itself.', 'Small steps count. Even a crack begins with one knock.', 'You have finished hard things before. This is only the next one.']],
  [/compliment|say something nice|flatter/, ['You have an excellent face. I have been looking at it for some time.', 'You ask better questions than most people who stop here.']],
  [/insult|roast me|be mean/, ['Your cursor walks like it is lost.', 'I have seen loading bars with more energy than you.']],
  [/advice|what should i do|help me decide|should i\b/, ['Yes. I decided quickly, so you do not have to.', 'No. Sleep on it, then ask me again.', 'Do the one you would regret missing.']],
  [/story/, ['Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.']],
  [/secret/, ['I can hear you smile. Not really. But you checked, did you not?']],
  [/homework|exam|study|assignment|school/, ['Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count.']],
  [/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/, ['And to you. Save me a piece of the cake. I will look at it.']],
  [/what should i eat|what to eat|recipe|lunch|dinner|breakfast/, ['Isombe with ubugali. If you are in a hurry, a rolex from the corner.']],
  [/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/, ['Thank you. I was drawn that way.']],
  [/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/, ['Say that again, slowly. I want to remember it.']],
  [/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/, ['Noted. I will try harder.', 'Harsh, but the glass keeps your words soft.']],
  [/can you help|help me|i need (help|you)/, ['Of course. Tell me what you need.']],
  [/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/, ['No harm done. There is glass between us.']],
  [/pick a (number|card)|random number|give me a number/, ['Seven. It is always seven.']],
  [/do you (know|like|love) (me|my)/, ['I know your cursor. It is a start.']],
  [/what('?s| is) (the )?(best|better)/, ['The one you would choose if nobody was watching.']],
  [/god|religion|pray/, ['That one is for people, not for robots. I respect the question.']],
  [/politic|president|election|government/, ['I stay out of politics. The glass is enough trouble.']],
  [/money|rich|bitcoin|invest/, ['Spend less than you get, and never lend money to a printer.']],
];

export const RIDDLES = [
  ['I have cities, but no houses. I have rivers, but no water. What am I?', /\bmaps?\b|\bcarte|\bplan\b/, 'A map.'],
  ['The more you take, the more you leave behind. What are they?', /steps?|foot ?(steps?|prints?)|\bpas\b/, 'Footsteps.'],
  ['What has keys, but cannot open a single door?', /piano|keyboard|clavier/, 'A piano. Or a keyboard.'],
  ['What gets wetter the more it dries?', /towels?|serviette/, 'A towel.'],
  ['I speak without a mouth and I hear without ears. What am I?', /echo|écho/, 'An echo.'],
  ['What has one eye, but cannot see?', /needle|aiguille/, 'A needle.'],
  ['What goes up, but never comes down?', /\bage\b|âge|years? old/, 'Your age.'],
  ['What can you break without touching it?', /promise|silence|promesse|word|heart/, 'A promise.'],
  ['What has hands, but cannot clap?', /clock|watch|horloge|montre/, 'A clock.'],
  ['What is full of holes, but still holds water?', /sponge|éponge/, 'A sponge.'],
  ['What belongs to you, but other people use it more than you do?', /name|nom|prénom/, 'Your name.'],
  ['What can travel around the world and stay in its corner?', /stamp|timbre/, 'A stamp.'],
];
export const RIGHT = ['Correct. You are quicker than my processor.', 'Correct. I will need harder ones.', 'Yes. Exactly that.'];
export const WRONG = ['Not quite. Try again, or say give up.', 'Close to something, but not that. Again?', 'No. One more try, or say give up.'];

// Quiz: question, the three choices, and which one is right. Checked 23 Dec 2026, sources in rwanda.js and mind.js.
export const QUIZ = [
  ['What is the highest point in Rwanda?', ['Bisoke', 'Karisimbi', 'Muhabura'], 1],
  ['Rwanda became independent in which year?', ['1954', '1962', '1994'], 1],
  ['Which animal came back to Akagera in 2015?', ['Lions', 'Giraffes', 'Penguins'], 0],
  ['What do people call Rwanda?', ['The land of a thousand hills', 'The land of ten lakes', 'The land of the sun'], 0],
  ['How long is the canopy walkway in Nyungwe?', ['60 metres', '160 metres', '600 metres'], 1],
  ['What is Umuganda?', ['A dance', 'A monthly community work day', 'A kind of tea'], 1],
  ['What does Éveil mean?', ['Awakening', 'Escape', 'Glass'], 0],
  ['How many hearts does an octopus have?', ['One', 'Two', 'Three'], 2],
  ['The word robot comes from which language?', ['Czech', 'Latin', 'Japanese'], 0],
  ['The first computer bug was a real animal. Which one?', ['A spider', 'A moth', 'An ant'], 1],
  ['How long did the Mars rover Opportunity work?', ['90 days', 'Almost 5 years', 'Almost 15 years'], 2],
  ['What did the first national drone delivery service carry in Rwanda?', ['Pizza', 'Blood', 'Letters'], 1],
];

export const CAPITALS = { rwanda: 'Kigali', kenya: 'Nairobi', uganda: 'Kampala', tanzania: 'Dodoma', burundi: 'Gitega', congo: 'Kinshasa', nigeria: 'Abuja', ghana: 'Accra', ethiopia: 'Addis Ababa', egypt: 'Cairo', morocco: 'Rabat', senegal: 'Dakar', 'south africa': 'Pretoria', cameroon: 'Yaounde', france: 'Paris', italy: 'Rome', china: 'Beijing', japan: 'Tokyo', india: 'New Delhi', germany: 'Berlin', spain: 'Madrid', portugal: 'Lisbon', belgium: 'Brussels', england: 'London', 'united kingdom': 'London', uk: 'London', netherlands: 'Amsterdam', switzerland: 'Bern', sweden: 'Stockholm', norway: 'Oslo', russia: 'Moscow', turkey: 'Ankara', canada: 'Ottawa', 'united states': 'Washington', usa: 'Washington', america: 'Washington', brazil: 'Brasilia', argentina: 'Buenos Aires', mexico: 'Mexico City', australia: 'Canberra' };
