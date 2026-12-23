// Rwanda. Checked 23 Dec 2026: Wikipedia (Rwanda, National parks), Visit Rwanda (canopy walkway), ELI (Kwita Izina),
// Anadolu (Kwibuka 32), Kids World Travel Guide citing UN Women, New Times (UCI 2025).
export const RWANDA = [
  [/genocide|1994|kwibuka|memorial/, ['In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.'], 'quiet'],
  [/gorillas?|kwita izina|ingagi/, ['Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.']],
  [/akagera|lions?|rhinos?|elephants?|safari/, ['Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.']],
  [/nyungwe|canopy|chimp|rain ?forest|forest/, ['Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it.']],
  [/kivu|gisenyi|rubavu|kibuye|karongi|lake/, ['Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.']],
  [/karisimbi|volcano|mountain|highest/, ['Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping.']],
  [/umuganda|clean/, ['On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets.']],
  [/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/, ['Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.']],
  [/cycl|bike|bicycle|uci/, ['In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone.']],
  [/women|parliament/, ['Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world.']],
  [/independen/, ['Rwanda became independent on the first of July, 1962.']],
  [/population|how many people|how big/, ['The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills.']],
  [/language/, ['Four official languages. Kinyarwanda, English, French and Swahili.']],
  [/kigali|convention cent/, ['Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.']],
];
export const ABOUT_RWANDA = ['They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.'];
export const VISIT = ['Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week.'];

// Arnan's own sites. The first match opens.
export const SITES = [
  [/\bf ?(1|one)\b|formula|racing|grand prix/, 'https://f1-render-bugesera-arnan.vercel.app', 'F1 Render', 'A race track in Rwanda that does not exist yet. He built the website first.'],
  [/\b(cars?|maison|land cruiser|range rover|showroom)\b/, 'https://rwanda-car-showcase.vercel.app', 'MAISON ARNAN', 'The car showroom. Mind the paint.'],
  [/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/, 'https://ganza-clothing.vercel.app', 'GANZA', 'GANZA. Clothes with a gorilla on them. I want the black one.'],
  [/cinema|umucyo|movie site|film site/, 'https://umucyo-cinema.vercel.app', 'Umucyo Cinema', 'A cinema where you pick your seat in 3D. Take the middle.'],
  [/inyange|juice|milk/, 'https://inyange-concept.vercel.app', 'Inyange', 'Juice and milk, with a bird that knows the way.'],
  [/rwand ?air|plane|flight|airline/, 'https://rwandair-concept.vercel.app', 'RwandAir', 'His airline concept. Window seat, please.'],
  [/visit rwanda|travel site|tourism/, 'https://visit-rwanda-plus.vercel.app', 'Visit Rwanda', 'The travel site. It has all the hills I am missing.'],
  [/sixfold|super ?hero|\bdc\b|batman/, 'https://dc-heroes-fan.vercel.app', 'SIXFOLD', 'A fan site about six heroes. None of them are robots.'],
  [/apad|\bngo\b|charity/, 'https://apad-in-africa.vercel.app', 'APAD IN AFRICA', 'He built this one for a friend and a good cause.'],
  [/afri(q|c)\w*.?rise/, 'https://afrique-risewebsite.vercel.app', 'Afriq-Rise', 'A university project with his team. A plane shows you the way in.'],
  [/minetrack|mining/, 'https://minetrack-official-website.vercel.app', 'Minetrack', 'One of his earlier projects. Everyone starts somewhere.'],
  [/smart ?tech/, 'https://smart-tech-liart.vercel.app', 'Smart Tech', 'One of his earlier projects. Everyone starts somewhere.'],
];
export const MAKER = [
  [/volleyball|sport/, ['He plays volleyball. In 2026 he was a champion with his university team, and the best player.']],
  [/stud(y|ies|ent)|school|university|\balu\b/, ['He studies at the African Leadership University in Kigali, on the software engineering track.']],
  [/^(who|tell me about|what about|do you know).*\barnan$/, ['Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here.']],
  [/comics?|spike|level zero/, ['He created two comics, SPIKE and Level Zero. You can read them on his portfolio.']],
];

// Places for the weather, so the answer comes with one request.
export const PLACES = { kigali: [-1.95, 30.06], musanze: [-1.5, 29.63], ruhengeri: [-1.5, 29.63], huye: [-2.6, 29.74], butare: [-2.6, 29.74], rubavu: [-1.7, 29.26], gisenyi: [-1.7, 29.26], karongi: [-2.06, 29.35], rusizi: [-2.48, 28.9], nyagatare: [-1.3, 30.33], rwamagana: [-1.95, 30.43], muhanga: [-2.08, 29.75], nairobi: [-1.29, 36.82], kampala: [0.32, 32.58], bujumbura: [-3.38, 29.36], goma: [-1.68, 29.22], kinshasa: [-4.32, 15.31], 'dar es salaam': [-6.82, 39.28], 'addis ababa': [9.03, 38.74], lagos: [6.45, 3.4], paris: [48.85, 2.35], london: [51.51, -0.13], brussels: [50.85, 4.35], rome: [41.89, 12.51], milan: [45.46, 9.19], beijing: [39.9, 116.4], shanghai: [31.22, 121.46], 'new york': [40.71, -74.01], dubai: [25.07, 55.17], tokyo: [35.69, 139.69] };
