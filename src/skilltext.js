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
