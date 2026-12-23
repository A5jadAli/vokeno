import type { LanguageTrack } from '@/features/language/config';

/** An approved picture and what it shows, for the screen reader. */
export type Picture = { source: number; alt: string };

/** One still per language, for the welcome, the language sheet and lists without their own. */
export const languageStills: Record<LanguageTrack, Picture> = {
  JA: {
    source: require('@/assets/art/ja/language.webp'),
    alt: 'Two friends at a tiny ramen counter in Tokyo at night',
  },
  DE: {
    source: require('@/assets/art/de/language.webp'),
    alt: 'Two friends with coffee in a sunny Leipzig flat',
  },
  ES: {
    source: require('@/assets/art/es-language.webp'),
    alt: 'Two friends talking at a café in Mexico City',
  },
  EN: {
    source: require('@/assets/art/en-language.webp'),
    alt: 'Friends in line at a coffee shop on a rainy day',
  },
};

const picture = (source: number, alt: string): Picture => ({ source, alt });

/** Every checkpoint and the practice exam happen in the same room. */
const examRoom = picture(require('@/assets/art/de/cp-poster.webp'), 'Frau Schulz in the exam room');

const japaneseExamRoom = picture(
  require('@/assets/art/ja/cp-poster.webp'),
  'Tanaka-san waits at a low desk, a cat beside her',
);

/** 9:16, behind Today and the start of a story. */
const posters: Record<string, Picture> = {
  'de-a1-u1': picture(
    require('@/assets/art/de/u01-poster.webp'),
    'Lena at the door of a shared flat',
  ),
  'de-a1-u2': picture(
    require('@/assets/art/de/u02-poster.webp'),
    'Maria on a break with a paper cup',
  ),
  'de-a1-u3': picture(require('@/assets/art/de/u03-poster.webp'), 'Alex at a gym reception'),
  'de-a1-u4': picture(
    require('@/assets/art/de/u04-poster.webp'),
    'Lena with a photo album and tea',
  ),
  'de-a1-u5': picture(
    require('@/assets/art/de/u05-poster.webp'),
    'Maria at a café window with cake',
  ),
  'de-a1-u6': picture(
    require('@/assets/art/de/u06-poster.webp'),
    'A crate of apples, tomatoes and bread at the market',
  ),
  'de-a1-u7': picture(require('@/assets/art/de/u07-poster.webp'), 'Karim in his new flat'),
  'de-a1-u8': picture(
    require('@/assets/art/de/u08-poster.webp'),
    'Frau Wagner on the stairs with a shopping bag',
  ),
  'de-a1-u9': picture(require('@/assets/art/de/u09-poster.webp'), 'Lena reads by a rainy window'),
  'de-a1-u10': picture(require('@/assets/art/de/u10-poster.webp'), 'Alex at the hair salon'),
  'de-a1-u11': picture(
    require('@/assets/art/de/u11-poster.webp'),
    'Alex with a map on an old square',
  ),
  'de-a1-u12': picture(
    require('@/assets/art/de/u12-poster.webp'),
    'Jonas runs along a station platform',
  ),
  'de-a1-u13': picture(
    require('@/assets/art/de/u13-poster.webp'),
    'Maria tries on a yellow winter jacket',
  ),
  'de-a1-u14': picture(
    require('@/assets/art/de/u14-poster.webp'),
    'Alex with a scarf in a waiting room',
  ),
  'de-a1-u15': picture(
    require('@/assets/art/de/u15-poster.webp'),
    'Aylin with a mug at the office door',
  ),
  'de-a1-u16': picture(
    require('@/assets/art/de/u16-poster.webp'),
    'Lena under a yellow umbrella at a picnic',
  ),
  'de-a1-u17': picture(
    require('@/assets/art/de/u17-poster.webp'),
    'Maria with a form in an office corridor',
  ),
  'de-a1-u18': picture(
    require('@/assets/art/de/u18-poster.webp'),
    'Maria looks at her phone on a bus at night',
  ),
  'de-a1-u19': picture(require('@/assets/art/de/u19-poster.webp'), 'Jonas with a bag of rolls'),
  'de-a1-u20': picture(require('@/assets/art/de/u20-poster.webp'), 'Maria behind a birthday cake'),
  'de-a1-u21': picture(
    require('@/assets/art/de/u21-poster.webp'),
    'Lena by the sea with a suitcase and a lighthouse',
  ),
  'de-a1-u22': picture(
    require('@/assets/art/de/u22-poster.webp'),
    'Tom beside an abstract painting',
  ),
  'de-a1-u23': picture(require('@/assets/art/de/u23-poster.webp'), 'Karim reads a menu and smiles'),
  'de-a1-u24': picture(
    require('@/assets/art/de/u24-poster.webp'),
    'Jonas searches his coat for his key',
  ),
  'de-a1-u25': picture(
    require('@/assets/art/de/u25-poster.webp'),
    'Aylin by a yellow fridge at a party',
  ),
  'de-a1-u26': picture(require('@/assets/art/de/u26-poster.webp'), 'Jonas with a brown parcel'),
  'de-a1-u27': picture(require('@/assets/art/de/u27-poster.webp'), 'Karim raises a glass'),
  'de-a1-cp1': examRoom,
  'de-a1-cp2': examRoom,
  'de-a1-cp3': examRoom,
  'de-a1-cp4': examRoom,
  'de-a1-cp5': examRoom,
  'ja-a1-u1': picture(
    require('@/assets/art/ja/u01-poster.webp'),
    'Haru opens the door of an old Tokyo house',
  ),
  'ja-a1-u2': picture(
    require('@/assets/art/ja/u02-poster.webp'),
    'Ken and Mia look at you over a globe and tea',
  ),
  'ja-a1-u3': picture(
    require('@/assets/art/ja/u03-poster.webp'),
    'A hand takes a rice ball from a shop shelf',
  ),
  'ja-a1-u4': picture(
    require('@/assets/art/ja/u04-poster.webp'),
    'Taisho puts a bowl of ramen on the counter',
  ),
  'ja-a1-u5': picture(
    require('@/assets/art/ja/u05-poster.webp'),
    'A cat sits in a box of lost things',
  ),
  'ja-a1-u6': picture(
    require('@/assets/art/ja/u06-poster.webp'),
    'Ken yawns under a kitchen clock',
  ),
  'ja-a1-u7': picture(
    require('@/assets/art/ja/u07-poster.webp'),
    'Haru at breakfast with coffee, fish and rice',
  ),
  'ja-a1-u8': picture(
    require('@/assets/art/ja/u08-poster.webp'),
    'A policeman points the way at dusk',
  ),
  'ja-a1-u9': picture(
    require('@/assets/art/ja/u09-poster.webp'),
    'A green train comes in at sunset',
  ),
  'ja-a1-u10': picture(require('@/assets/art/ja/u10-poster.webp'), 'Mia shows her holiday photos'),
  'ja-a1-u11': picture(
    require('@/assets/art/ja/u11-poster.webp'),
    'Haru plays the guitar beside a sleeping cat',
  ),
  'ja-a1-u12': picture(
    require('@/assets/art/ja/u12-poster.webp'),
    'Taisho under an umbrella in the rain',
  ),
  'ja-a1-u13': picture(
    require('@/assets/art/ja/u13-poster.webp'),
    'Ken holds up a pink flowered shirt',
  ),
  'ja-a1-u14': picture(
    require('@/assets/art/ja/u14-poster.webp'),
    'Tanaka-san shows her family album',
  ),
  'ja-a1-u15': picture(
    require('@/assets/art/ja/u15-poster.webp'),
    'Yuki waves in front of the station',
  ),
  'ja-a1-u16': picture(
    require('@/assets/art/ja/u16-poster.webp'),
    'Tanaka-san and Mia drink tea at a mountain inn',
  ),
  'ja-a1-u17': picture(
    require('@/assets/art/ja/u17-poster.webp'),
    'Taisho watches somebody chop spring onions',
  ),
  'ja-a1-u18': picture(
    require('@/assets/art/ja/u18-poster.webp'),
    'Haru laughs on the phone, a cat on her lap',
  ),
  'ja-a1-u19': picture(
    require('@/assets/art/ja/u19-poster.webp'),
    'A cat puts its paw in a garden pond',
  ),
  'ja-a1-u20': picture(
    require('@/assets/art/ja/u20-poster.webp'),
    'Ken ill on the sofa with soup and tea',
  ),
  'ja-a1-u21': picture(
    require('@/assets/art/ja/u21-poster.webp'),
    'Taisho reads an application very critically',
  ),
  'ja-a1-u22': picture(
    require('@/assets/art/ja/u22-poster.webp'),
    'Haru and Ken on a roof at night',
  ),
  'ja-a1-u23': picture(
    require('@/assets/art/ja/u23-poster.webp'),
    'People wait in a train that has stopped',
  ),
  'ja-a1-u24': picture(
    require('@/assets/art/ja/u24-poster.webp'),
    'Taisho and Haru raise their glasses',
  ),
  'ja-a1-cp1': japaneseExamRoom,
  'ja-a1-cp2': japaneseExamRoom,
  'ja-a1-cp3': japaneseExamRoom,
  'ja-a1-cp4': japaneseExamRoom,
  'ja-a1-cp5': japaneseExamRoom,
};

/** 16:9, in lessons, on Story and in the episodes. */
const frames: Record<string, Picture> = {
  'de-a1-u1': picture(
    require('@/assets/art/de/u01-frame.webp'),
    'Alex moves in and shakes Lena’s hand',
  ),
  'de-a1-u2': picture(
    require('@/assets/art/de/u02-frame.webp'),
    'Maria and Karim talk over coffee',
  ),
  'de-a1-u3': picture(
    require('@/assets/art/de/u03-frame.webp'),
    'Alex at the gym desk with a receptionist',
  ),
  'de-a1-u4': picture(
    require('@/assets/art/de/u04-frame.webp'),
    'Lena and Alex look at family photos',
  ),
  'de-a1-u5': picture(
    require('@/assets/art/de/u05-frame.webp'),
    'Tim takes an order at Maria’s table',
  ),
  'de-a1-u6': picture(require('@/assets/art/de/u06-frame.webp'), 'Shopping at a market stall'),
  'de-a1-u7': picture(require('@/assets/art/de/u07-frame.webp'), 'Karim shows his empty flat'),
  'de-a1-u8': picture(
    require('@/assets/art/de/u08-frame.webp'),
    'Frau Wagner stops Alex on the stairs',
  ),
  'de-a1-u9': picture(
    require('@/assets/art/de/u09-frame.webp'),
    'Lena reads and Jonas plays guitar on the sofa',
  ),
  'de-a1-u10': picture(
    require('@/assets/art/de/u10-frame.webp'),
    'A hairdresser on the phone looks at the calendar with Alex',
  ),
  'de-a1-u11': picture(
    require('@/assets/art/de/u11-frame.webp'),
    'Alex asks a man with a hat for the way',
  ),
  'de-a1-u12': picture(
    require('@/assets/art/de/u12-frame.webp'),
    'Jonas and Alex with one ticket at the station',
  ),
  'de-a1-u13': picture(
    require('@/assets/art/de/u13-frame.webp'),
    'Maria chooses between two jackets',
  ),
  'de-a1-u14': picture(
    require('@/assets/art/de/u14-frame.webp'),
    'A doctor listens to Alex, who holds his throat',
  ),
  'de-a1-u15': picture(
    require('@/assets/art/de/u15-frame.webp'),
    'Aylin explains something to Alex at a laptop',
  ),
  'de-a1-u16': picture(
    require('@/assets/art/de/u16-frame.webp'),
    'Lena and Maria in the park under an umbrella',
  ),
  'de-a1-u17': picture(
    require('@/assets/art/de/u17-frame.webp'),
    'Maria talks to a clerk about her papers',
  ),
  'de-a1-u18': picture(
    require('@/assets/art/de/u18-frame.webp'),
    'Maria writes a message on the bus',
  ),
  'de-a1-u19': picture(require('@/assets/art/de/u19-frame.webp'), 'Jonas and Lena at the bakery'),
  'de-a1-u20': picture(
    require('@/assets/art/de/u20-frame.webp'),
    'Friends bring Maria a birthday cake',
  ),
  'de-a1-u21': picture(
    require('@/assets/art/de/u21-frame.webp'),
    'Lena and Maria with suitcases by the sea',
  ),
  'de-a1-u22': picture(
    require('@/assets/art/de/u22-frame.webp'),
    'A museum guard stops Tom from touching a painting',
  ),
  'de-a1-u23': picture(require('@/assets/art/de/u23-frame.webp'), 'Karim and Lena at a restaurant'),
  'de-a1-u24': picture(
    require('@/assets/art/de/u24-frame.webp'),
    'Jonas looks inside a cabinet while his keys lie on top',
  ),
  'de-a1-u25': picture(
    require('@/assets/art/de/u25-frame.webp'),
    'Aylin and Lena whisper about a man at the party',
  ),
  'de-a1-u26': picture(
    require('@/assets/art/de/u26-frame.webp'),
    'Jonas has a parcel weighed at the post office',
  ),
  'de-a1-u27': picture(
    require('@/assets/art/de/u27-frame.webp'),
    'A long table of people talking in a café',
  ),
  'de-a1-story-1': picture(
    require('@/assets/art/de/s01-frame.webp'),
    'Lena waves from the open flat door',
  ),
  'de-a1-story-2': picture(
    require('@/assets/art/de/s02-frame.webp'),
    'Jonas asks a question over breakfast',
  ),
  'de-a1-story-3': picture(
    require('@/assets/art/de/s03-frame.webp'),
    'A courier holds out a very big parcel',
  ),
  'de-a1-story-4': picture(
    require('@/assets/art/de/s04-frame.webp'),
    'Frau Wagner beside her old family photos',
  ),
  'de-a1-story-5': picture(require('@/assets/art/de/s05-frame.webp'), 'Lena hands you a coffee'),
  'de-a1-story-6': picture(
    require('@/assets/art/de/s06-frame.webp'),
    'Jonas points at an empty milk shelf',
  ),
  'de-a1-story-7': picture(
    require('@/assets/art/de/s07-frame.webp'),
    'A pale blue envelope behind an old wardrobe',
  ),
  'de-a1-story-8': picture(
    require('@/assets/art/de/s08-frame.webp'),
    'Karim takes bread out of the oven',
  ),
  'de-a1-story-9': picture(
    require('@/assets/art/de/s09-frame.webp'),
    'Karim on the phone with a football',
  ),
  'de-a1-story-10': picture(
    require('@/assets/art/de/s10-frame.webp'),
    'The blue envelope under a magnifying glass',
  ),
  'de-a1-story-11': picture(
    require('@/assets/art/de/s11-frame.webp'),
    'A man with a hat points the way',
  ),
  'de-a1-story-12': picture(
    require('@/assets/art/de/s12-frame.webp'),
    'Lena at the station with a bag of sandwiches',
  ),
  'de-a1-story-13': picture(
    require('@/assets/art/de/s13-frame.webp'),
    'Lena holds up a red coat at a flea market',
  ),
  'de-a1-story-14': picture(
    require('@/assets/art/de/s14-frame.webp'),
    'Krümel asleep on your blanket',
  ),
  'de-a1-story-15': picture(
    require('@/assets/art/de/s15-frame.webp'),
    'Tim spills milk at the coffee machine',
  ),
  'de-a1-story-16': picture(
    require('@/assets/art/de/s16-frame.webp'),
    'Frau Wagner at the door in a storm',
  ),
  'de-a1-story-17': picture(
    require('@/assets/art/de/s17-frame.webp'),
    'A waiting room with a long corridor',
  ),
  'de-a1-story-18': picture(
    require('@/assets/art/de/s18-frame.webp'),
    'Frau Wagner behind a green front door',
  ),
  'de-a1-story-19': picture(
    require('@/assets/art/de/s19-frame.webp'),
    'Frau Wagner holds the blue letter',
  ),
  'de-a1-story-20': picture(
    require('@/assets/art/de/s20-frame.webp'),
    'Lena on a windy harbour street',
  ),
  'de-a1-story-21': picture(
    require('@/assets/art/de/s21-frame.webp'),
    'An old painting of a couple dancing by the sea',
  ),
  'de-a1-story-22': picture(
    require('@/assets/art/de/s22-frame.webp'),
    'Karim cooks while the phone rings',
  ),
  'de-a1-story-23': picture(
    require('@/assets/art/de/s23-frame.webp'),
    'Frau Wagner searches under a carpet',
  ),
  'de-a1-story-24': picture(
    require('@/assets/art/de/s24-frame.webp'),
    'Frau Wagner writes invitations',
  ),
  'de-a1-story-25': picture(
    require('@/assets/art/de/s25-frame.webp'),
    'A postal worker about to close the shutter',
  ),
  'de-a1-story-26': picture(
    require('@/assets/art/de/s26-frame.webp'),
    'An old man with yellow flowers steps off a train',
  ),
  'ja-a1-u1': picture(
    require('@/assets/art/ja/u01-frame.webp'),
    'Haru opens the door of an old Tokyo house',
  ),
  // The first door is Tanaka-san's; Haru opens it in the later sessions of the unit.
  'ja-a1-u1-door': picture(
    require('@/assets/art/ja/s01-frame.webp'),
    'Tanaka-san at the door of an old Tokyo house',
  ),
  'ja-a1-u2': picture(
    require('@/assets/art/ja/u02-frame.webp'),
    'Ken and Mia at the kitchen table',
  ),
  'ja-a1-u3': picture(
    require('@/assets/art/ja/u03-frame.webp'),
    'A hand takes a rice ball from a shop shelf',
  ),
  'ja-a1-u4': picture(require('@/assets/art/ja/u04-frame.webp'), 'Taisho behind his counter'),
  'ja-a1-u5': picture(
    require('@/assets/art/ja/u05-frame.webp'),
    'A cat sits in a box of lost things',
  ),
  'ja-a1-u6': picture(require('@/assets/art/ja/u06-frame.webp'), 'Ken yawns under a kitchen clock'),
  'ja-a1-u7': picture(require('@/assets/art/ja/u07-frame.webp'), 'Haru with a cup of coffee'),
  'ja-a1-u8': picture(
    require('@/assets/art/ja/u08-frame.webp'),
    'A policeman points the way at dusk',
  ),
  'ja-a1-u9': picture(
    require('@/assets/art/ja/u09-frame.webp'),
    'A green train comes in at sunset',
  ),
  'ja-a1-u10': picture(require('@/assets/art/ja/u10-frame.webp'), 'Mia shows her holiday photos'),
  'ja-a1-u11': picture(require('@/assets/art/ja/u11-frame.webp'), 'Haru with her guitar'),
  'ja-a1-u12': picture(
    require('@/assets/art/ja/u12-frame.webp'),
    'Taisho under an umbrella in the rain',
  ),
  'ja-a1-u13': picture(
    require('@/assets/art/ja/u13-frame.webp'),
    'Ken holds up a pink flowered shirt',
  ),
  'ja-a1-u14': picture(
    require('@/assets/art/ja/u14-frame.webp'),
    'Tanaka-san on the tatami, a cat asleep behind her',
  ),
  'ja-a1-u15': picture(
    require('@/assets/art/ja/u15-frame.webp'),
    'Yuki waves in front of the station',
  ),
  'ja-a1-u16': picture(
    require('@/assets/art/ja/u16-frame.webp'),
    'Tanaka-san and Mia drink tea at a mountain inn',
  ),
  'ja-a1-u17': picture(require('@/assets/art/ja/u17-frame.webp'), 'Taisho with his arms folded'),
  'ja-a1-u18': picture(require('@/assets/art/ja/u18-frame.webp'), 'Haru laughs on the phone'),
  'ja-a1-u19': picture(
    require('@/assets/art/ja/u19-frame.webp'),
    'A cat puts its paw in a garden pond',
  ),
  'ja-a1-u20': picture(
    require('@/assets/art/ja/u20-frame.webp'),
    'Ken in a blanket with a thermometer',
  ),
  'ja-a1-u21': picture(
    require('@/assets/art/ja/u21-frame.webp'),
    'Taisho reads an application very critically',
  ),
  'ja-a1-u22': picture(
    require('@/assets/art/ja/u22-frame.webp'),
    'Haru and Ken on a roof at night',
  ),
  'ja-a1-u23': picture(
    require('@/assets/art/ja/u23-frame.webp'),
    'People wait in a train that has stopped',
  ),
  'ja-a1-u24': picture(
    require('@/assets/art/ja/u24-frame.webp'),
    'Taisho and Haru raise their glasses',
  ),
  'ja-a1-story-1': picture(
    require('@/assets/art/ja/s01-frame.webp'),
    'Tanaka-san hurries out with a small white box',
  ),
  'ja-a1-story-2': picture(
    require('@/assets/art/ja/s02-frame.webp'),
    'A pudding stands on Taisho’s counter',
  ),
  'ja-a1-story-3': picture(
    require('@/assets/art/ja/s03-frame.webp'),
    'Ken behind the till, puddings in front of him',
  ),
  'ja-a1-story-4': picture(
    require('@/assets/art/ja/s04-frame.webp'),
    'Haru in sunglasses studies an old note',
  ),
  'ja-a1-story-5': picture(
    require('@/assets/art/ja/s05-frame.webp'),
    'Mochi sits in a box in the paper shop',
  ),
  'ja-a1-story-6': picture(
    require('@/assets/art/ja/s06-frame.webp'),
    'Tanaka-san is caught at the stove at night',
  ),
  'ja-a1-story-7': picture(
    require('@/assets/art/ja/s07-frame.webp'),
    'Taisho looks at an empty plate',
  ),
  'ja-a1-story-8': picture(
    require('@/assets/art/ja/s08-frame.webp'),
    'Taisho and Tanaka-san laugh over a pudding',
  ),
};

/** A speaker's face, by the name on the subtitle. */
const germanFaces: Record<string, Picture> = {
  Alex: picture(require('@/assets/art/de/face-alex.webp'), 'Alex'),
  Lena: picture(require('@/assets/art/de/face-lena.webp'), 'Lena'),
  Jonas: picture(require('@/assets/art/de/face-jonas.webp'), 'Jonas'),
  Maria: picture(require('@/assets/art/de/face-maria.webp'), 'Maria'),
  Karim: picture(require('@/assets/art/de/face-karim.webp'), 'Karim'),
  'Frau Wagner': picture(require('@/assets/art/de/face-wagner.webp'), 'Frau Wagner'),
  'Frau Schulz': picture(require('@/assets/art/de/face-schulz.webp'), 'Frau Schulz'),
  Tim: picture(require('@/assets/art/de/face-tim.webp'), 'Tim'),
  Aylin: picture(require('@/assets/art/de/face-aylin.webp'), 'Aylin'),
  Tom: picture(require('@/assets/art/de/face-tom.webp'), 'Tom'),
};

const japaneseFaces: Record<string, Picture> = {
  Haru: picture(require('@/assets/art/ja/face-haru.webp'), 'Haru'),
  Ken: picture(require('@/assets/art/ja/face-ken.webp'), 'Ken'),
  'Tanaka-san': picture(require('@/assets/art/ja/face-tanaka.webp'), 'Tanaka-san'),
  Taisho: picture(require('@/assets/art/ja/face-taisho.webp'), 'Taisho, the ramen cook'),
  Mia: picture(require('@/assets/art/ja/face-mia.webp'), 'Mia'),
  Yuki: picture(require('@/assets/art/ja/face-yuki.webp'), 'Yuki'),
};

const faces: Partial<Record<LanguageTrack, Record<string, Picture>>> = {
  DE: germanFaces,
  JA: japaneseFaces,
};

/** Who a general call is with. */
const coaches: Partial<Record<LanguageTrack, string>> = { DE: 'Frau Schulz', JA: 'Haru' };

/** The rude coach (coach-tone.ts), waiting and shouting. */
const moods: Record<string, { waiting: Picture; shouting: Picture }> = {
  Lena: {
    waiting: picture(require('@/assets/art/de/mood-lena-wait.webp'), 'Lena, out of patience'),
    shouting: picture(require('@/assets/art/de/mood-lena-shout.webp'), 'Lena, shouting'),
  },
  baker: {
    waiting: picture(require('@/assets/art/de/mood-baker-wait.webp'), 'Your coach, fed up'),
    shouting: picture(require('@/assets/art/de/mood-baker-shout.webp'), 'Your coach, shouting'),
  },
  Taisho: {
    waiting: picture(require('@/assets/art/ja/mood-taisho-wait.webp'), 'Taisho, out of patience'),
    shouting: picture(require('@/assets/art/ja/mood-taisho-shout.webp'), 'Taisho, shouting'),
  },
};
/** Who a general call is with, or the unit's character when that one has a temper too. */
export const moodsFor = (track: LanguageTrack, name?: string) =>
  moods[name ?? (track === 'JA' ? 'Taisho' : 'baker')];

export const posterFor = (id: string | undefined) => (id ? posters[id] : undefined);
export const frameFor = (id: string | undefined) => (id ? frames[id] : undefined);
export const faceFor = (track: LanguageTrack, name: string | undefined) =>
  name ? faces[track]?.[name] : undefined;
export const coachFace = (track: LanguageTrack) => faceFor(track, coaches[track]);

/** The first person of the cast that a text names. */
export function castIn(track: LanguageTrack, text: string) {
  return Object.keys(faces[track] ?? {})
    .map((name) => ({ name, at: text.search(new RegExp(`\\b${name}\\b`)) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at)[0]?.name;
}

/** A listening dialogue uses the scene it belongs to. Filled as pictures are approved. */
const scenarioScenes: Record<string, string> = {
  'erster-tag': 'de-a1-u2',
  markt: 'de-a1-u6',
  'wochenende-tom': 'de-a1-u22',
};
export const scenarioPicture = (id: string) => frameFor(scenarioScenes[id]);
