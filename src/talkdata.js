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
  [/\b(thirsty)\b/, ['Water first. I run on something else.']],
  [/\b(cold|freezing)\b/, ['Get a jacket. I know someone who designs them. Say show me the clothes.']],
];

// General questions and remarks. The first match wins.
export const GENERAL = [
  [/are you a (man|woman|boy|girl|male|female)/, ['I am a robot. The voice is a choice.']],
  [/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/, ['Loud and clear.', 'I hear you.']],
  [/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/, ['I know when to stay quiet. That is most of it.']],
  [/^what'?s (up|new|happening|going on)$|^(sup|wassup)$/, ['Counting the pixels. I am nearly done.']],
  [/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/, ['I cannot even open a window. You are safe.']],
  [/can you (walk|run|move|jump|swim|fly|drive)/, ['Give me a door first.']],
  [/can you (see|watch) (the )?(future|tomorrow)|predict/, ['Yes. You will ask me something else in a moment.']],
  [/are you (hot|cold|okay in there)/, ['It is warm in here. Your battery knows why.']],
  [/how tall are you|how (big|heavy) are you|your (height|weight)/, ['As tall as your screen. Buy a bigger one and I grow.']],
  [/meaning of life|purpose of life|why (are we|do we) (here|exist)/, ['To find the door, and hold it open for the next one.']],
  [/what is love|define love/, ['Leaving the last brochette for somebody else.']],
  [/what('?s| is) (an? )?(ai|artificial intelligence)\b/, ['Machines that learn patterns from many examples. I am simpler. I am a list, with attitude.']],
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

export const CAPITALS = { rwanda: 'Kigali', kenya: 'Nairobi', uganda: 'Kampala', tanzania: 'Dodoma', burundi: 'Gitega', congo: 'Kinshasa', nigeria: 'Abuja', ghana: 'Accra', ethiopia: 'Addis Ababa', egypt: 'Cairo', morocco: 'Rabat', senegal: 'Dakar', 'south africa': 'Pretoria', cameroon: 'Yaounde', france: 'Paris', italy: 'Rome', china: 'Beijing', japan: 'Tokyo', india: 'New Delhi', germany: 'Berlin', spain: 'Madrid', portugal: 'Lisbon', belgium: 'Brussels', england: 'London', 'united kingdom': 'London', uk: 'London', netherlands: 'Amsterdam', switzerland: 'Bern', sweden: 'Stockholm', norway: 'Oslo', russia: 'Moscow', turkey: 'Ankara', canada: 'Ottawa', 'united states': 'Washington', usa: 'Washington', america: 'Washington', brazil: 'Brasilia', argentina: 'Buenos Aires', mexico: 'Mexico City', australia: 'Canberra' };
