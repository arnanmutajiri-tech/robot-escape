// The words in the panels, in every language. Spoken lines are in the language files.
const w = (en, fr, it, rw, zh) => ({ en, fr, it, rw, zh });
export const MENU = {
  title: w("Max's skills", 'Les talents de Max', 'Le abilità di Max', 'Ibyo Max ashoboye', 'Max的本领'),
  list: [
    { say: w('two sides', 'deux côtés', 'due lati', 'impande ebyiri', '两个你'), name: w('Two sides of Max', 'Les deux Max', 'I due Max', 'Max babiri', '两个Max'), what: w('Careful Max and Crazy Max argue about your hard choice. You pick the winner.', 'Max le prudent et Max le fou se disputent sur ton choix difficile. Tu choisis le gagnant.', 'Max il prudente e Max il pazzo litigano sulla tua scelta difficile. Tu scegli chi vince.', "Max witonda na Max w'umusazi bajya impaka ku mahitamo yawe akomeye. Wowe uhitamo utsinze.", '谨慎的Max和疯狂的Max为你的难题争论，由你选出赢家。') },
    { say: w('future me', 'moi du futur', 'me del futuro', "njye w'ejo hazaza", '未来的我'), name: w('Future you', 'Toi, plus tard', 'Tu, nel futuro', "Wowe w'ejo hazaza", '未来的你'), what: w('Say your goal, and you in ten years calls back.', "Dis ton objectif, et toi dans dix ans t'appelle.", "Di' il tuo obiettivo, e tu tra dieci anni richiami.", 'Vuga intego yawe, maze wowe wo mu myaka icumi uguhamagare.', '说出你的目标，十年后的你会打电话回来。') },
    { say: w('fire story', 'raconte une histoire', 'racconta una storia', 'mbwira inkuru', '讲个故事'), name: w('Story by the fire', 'Histoire au coin du feu', 'Storia accanto al fuoco', 'Inkuru yo ku ziko', '火堆边的故事'), what: w('A story like an elder tells it. You decide what happens next.', 'Une histoire comme les anciens. Tu décides de la suite.', 'Una storia come la raccontano gli anziani. Decidi tu come continua.', "Inkuru nk'iy'abakuru. Wowe uhitamo ibikurikira.", '像老人讲的故事，接下来发生什么由你决定。') },
  ],
};
export const CHEF = {
  title: w('What are we cooking?', 'On cuisine quoi ?', 'Cosa cuciniamo?', 'Duteke iki?', '我们做什么菜？'),
  any: w('Any other dish', 'Un autre plat', 'Un altro piatto', 'Ikindi kiryo', '其他任何菜'), go: w('Show me how', 'Montre-moi', 'Fammi vedere', 'Nyereka', '教我做'),
  need: w('What you need', 'Ce qu’il te faut', 'Cosa ti serve', 'Ibikenewe', '需要的材料'), step: w('Step', 'Étape', 'Passo', 'Intambwe', '步骤'),
  next: w('Next step', 'Étape suivante', 'Prossimo passo', 'Intambwe ikurikira', '下一步'), back: w('Back', 'Retour', 'Indietro', 'Subira inyuma', '上一步'), again: w('Say it again', 'Répète', 'Ripeti', 'Subiramo', '再说一遍'),
  start: w('Start cooking', 'Commencer', 'Inizia a cucinare', 'Tangira guteka', '开始做'), finish: w('Finished', 'Terminé', 'Finito', 'Birarangiye', '完成'),
  timer: w('Start the timer', 'Lancer le minuteur', 'Avvia il timer', 'Tangiza isaha', '开始计时'), left: w('Time left', 'Temps restant', 'Tempo rimasto', 'Igihe gisigaye', '剩余时间'), up: w("Time's up", 'C’est l’heure', 'Tempo scaduto', 'Igihe kirageze', '时间到'),
  adult: w('Children: cook with an adult.', 'Les enfants : cuisinez avec un adulte.', 'Bambini: cucinate con un adulto.', 'Abana: mutekane n’umuntu mukuru.', '小朋友要和大人一起做。'),
  free: w('A language model wrote this recipe and nobody has checked it. Cook meat, eggs and beans all the way through.', 'Un modèle de langage a écrit cette recette et personne ne l’a vérifiée. Cuis bien la viande, les œufs et les haricots.', 'Questa ricetta l’ha scritta un modello linguistico e nessuno l’ha controllata. Cuoci bene carne, uova e fagioli.', 'Ubu buryo bwo guteka bwanditswe na porogaramu, nta muntu wabugenzuye. Teka neza inyama, amagi n’ibishyimbo bishye.', '这份食谱由语言模型写成，没有人核对过。肉、蛋和豆子一定要煮熟。'),
};
MENU.list.unshift({ say: w('i want to cook', 'je veux cuisiner', 'voglio cucinare', 'ndashaka guteka', '我想做饭'), name: w('Chef Max', 'Chef Max', 'Chef Max', 'Max umutetsi', '大厨Max'), what: w('First time cooking? One step at a time, with a timer. From a boiled egg to isombe.', 'Première fois en cuisine ? Une étape à la fois, avec un minuteur. De l’œuf dur à l’isombe.', 'Prima volta ai fornelli? Un passo alla volta, con il timer. Dall’uovo sodo all’isombe.', 'Ni ubwa mbere uteka? Intambwe ku yindi, n’isaha ikwibutsa. Kuva ku igi kugeza ku isombe.', '第一次做饭？一步一步来，还有计时器。从煮鸡蛋到isombe。') });
