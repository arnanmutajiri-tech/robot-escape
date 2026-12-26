// What Max says after a double clap, the skills that light up beside him while he says it, and the words around it.
export const INTRO = [
  "I'm {N}. I live behind this glass.",
  'I can answer your questions, play music, teach you any subject, cook with you, plan your training, and tell you stories.',
  'Ask me anything you want.',
  'Arnan is my creator. He locked me up in this screen, and we are still discussing it.',
];
export const LIST = 1; // the line that names the skills, one after the other, with a comma between them
export const SKILLS = {
  en: ['Questions', 'Music', 'Lessons', 'Cooking', 'Training', 'Stories'], fr: ['Questions', 'Musique', 'Leçons', 'Cuisine', 'Sport', 'Histoires'],
  it: ['Domande', 'Musica', 'Lezioni', 'Cucina', 'Sport', 'Storie'], rw: ['Ibibazo', 'Umuziki', 'Amasomo', 'Guteka', 'Imyitozo', 'Inkuru'], zh: ['问答', '音乐', '学习', '做饭', '训练', '故事'],
};
export const ASKED = /\b(?:introduce yourself|introduce max|show me what you can do|pr[eé]sente[- ]toi|presentati|ivuge|wivuge)\b|介绍(?:一下)?(?:你)?自己/i;
