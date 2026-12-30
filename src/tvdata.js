// What can be picked on a television, where most remotes cannot type or listen. Every phrase is one Max understands.
// A group: the phrase, and what may follow it (shown right after his answer).
const g = (...l) => l;
export const BOARD = {
  en: [g('Introduce yourself'), g('Good morning'), g('Play Rwandan music'), g('Tell me a joke', 'Another one'), g('Give me a riddle', 'Give me a hint', 'What was the answer?', 'Another one'), g('Tell me a fun fact', 'Another one'), g("Show me Arnan's work"),
    g('Quiz', 'A', 'B', 'C'), g('Rock paper scissors', 'Rock', 'Paper', 'Scissors'), g('Tell me about Rwanda', 'Another one'), g('Tell me a story by the fire'), g('Rap for me'), g('What is the weather in Kigali?', 'What about tomorrow?'),
    g('Play some rap'), g('Why do cats purr?'), g('Bible verse for today', 'Another one'), g('Make your eyes red', 'Rainbow eyes', 'Normal eyes'), g('Who made you?', 'Why did Arnan lock you in?'), g('Open the glass')],
  fr: [g('Présente-toi'), g('Mon briefing'), g('Mets de la musique rwandaise'), g('Raconte une blague', 'Encore une'), g('Une devinette', 'Un indice', 'Une devinette'), g('Une anecdote', 'Encore une'), g('Montre-moi ton portfolio'),
    g('Raconte une histoire'), g('Parle-moi du Rwanda', 'Encore une'), g('Quel temps fait-il à Kigali ?', 'Et demain ?'), g('Mets du rap'), g('Pourquoi les chats ronronnent ?'), g('Yeux rouges', 'Yeux arc-en-ciel'), g("Qui t'a créé ?"), g('Ouvre la vitre')],
  it: [g('Presentati'), g('Mio briefing'), g('Metti musica ruandese'), g('Raccontami una barzelletta', "Un'altra"), g('Una curiosità', "Un'altra"), g('I suoi progetti'), g('Racconta una storia'),
    g('Parlami del Ruanda', "Un'altra"), g('Che tempo fa a Kigali?', 'E domani?'), g('Metti del rap'), g('Perché i gatti fanno le fusa?'), g('Occhi rossi', 'Occhi arcobaleno'), g('Chi ti ha creato?'), g('Apri il vetro')],
  rw: [g('Ivuge'), g('Mwaramutse'), g('Shyiramo umuziki nyarwanda'), g('Mbwira urwenya', 'Ikindi'), g('Mbwira inkuru'), g('Mbwira ku Rwanda', 'Ikindi'), g('Ikirere i Kigali kimeze gute?', 'Ejo'),
    g('Shyiramo rap'), g('Imishinga ye'), g('Ni nde wakuremye?'), g('Fungura ikirahure')],
  zh: [g('介绍一下你自己'), g('早上好'), g('放点音乐'), g('讲个笑话', '再来一个'), g('讲个冷知识', '再来一个'), g('他的作品'), g('讲个故事'),
    g('介绍一下卢旺达', '再来一个'), g('基加利天气怎么样？', '明天呢？'), g('放点说唱'), g('为什么猫会打呼噜？'), g('眼睛变红', '彩虹眼睛'), g('谁创造了你？'), g('打开玻璃')],
};
const w = (en, fr, it, rw, zh) => ({ en, fr, it, rw, zh });
export const TV = {
  more: w('More to pick', "D'autres idées", 'Altre idee', 'Ibindi', '更多'), type: w('Type', 'Écrire', 'Scrivi', 'Andika', '打字'),
  keys: w('Arrows to move, OK to pick, Back to go back', 'Flèches pour bouger, OK pour choisir, Retour pour revenir', 'Frecce per muoverti, OK per scegliere, Indietro per tornare', 'Imyambi yo kwimuka, OK yo guhitamo, Back yo gusubira inyuma', '方向键移动，OK键选择，返回键后退'),
};
