// The film side of German A1 (docs/design/foundation-2.0, §10): where each scene is set and one
// line about it, 12 words or fewer. Pictures are listed in pictures.ts once a person has checked
// them; a scene without one shows its title card.

export type SceneText = { place: string; logline: string };

export const germanScenes: Record<string, SceneText> = {
  'de-a1-u1': {
    place: 'Int. shared kitchen, Leipzig · Day',
    logline: 'Alex moves in and meets everyone.',
  },
  'de-a1-u2': {
    place: 'Int. course break room · Day',
    logline: 'Maria and Karim ask where Alex comes from.',
  },
  'de-a1-u3': {
    place: 'Int. gym reception · Evening',
    logline: 'Alex joins a gym and needs the right numbers.',
  },
  'de-a1-u4': {
    place: 'Int. shared kitchen · Sunday',
    logline: 'Lena wants to know about Alex’s family.',
  },
  'de-a1-u5': {
    place: 'Int. café near the course · Day',
    logline: 'Maria and Alex order, change their minds and pay.',
  },
  'de-a1-cp1': { place: 'Ext. courtyard, Leipzig · Day', logline: 'You meet someone new.' },
  'de-a1-u6': {
    place: 'Ext. Saturday market · Morning',
    logline: 'Jonas writes a list. Alex does the shopping.',
  },
  'de-a1-u7': {
    place: 'Int. Karim’s new flat · Day',
    logline: 'Karim has four rooms and one chair.',
  },
  'de-a1-u8': {
    place: 'Int. stairwell · Monday morning',
    logline: 'Alex is late, and Frau Wagner has a question.',
  },
  'de-a1-u9': {
    place: 'Int. living room · Rainy Sunday',
    logline: 'It rains, and everyone has a different plan.',
  },
  'de-a1-u10': {
    place: 'Int. hair salon · Afternoon',
    logline: 'Alex books an appointment, then has to cancel.',
  },
  'de-a1-cp2': {
    place: 'Int. empty room, Leipzig · Day',
    logline: 'You look at a room and make a plan.',
  },
  'de-a1-u11': { place: 'Ext. city centre · Day', logline: 'Alex is lost and asks two strangers.' },
  'de-a1-u12': {
    place: 'Ext. Leipzig main station · Morning',
    logline: 'Alex and Jonas have five minutes and one ticket.',
  },
  'de-a1-u13': {
    place: 'Int. clothes shop · Afternoon',
    logline: 'Winter is coming, and Maria needs a warm jacket.',
  },
  'de-a1-u14': {
    place: 'Int. doctor’s practice · Morning',
    logline: 'Alex’s throat hurts, and the doctor has questions.',
  },
  'de-a1-u15': {
    place: 'Int. small office · First day',
    logline: 'Alex starts a new job, and Aylin shows the way.',
  },
  'de-a1-cp3': { place: 'Ext. tram stop · Evening', logline: 'You get through a long day.' },
  'de-a1-u16': {
    place: 'Ext. park, Leipzig · April',
    logline: 'Sun, rain, sun. Lena and Maria want a picnic.',
  },
  'de-a1-u17': {
    place: 'Int. citizens’ office · Day',
    logline: 'Maria has a number, a form and no idea.',
  },
  'de-a1-u18': {
    place: 'Ext. bus window · Evening',
    logline: 'Maria is late and sends one message after another.',
  },
  'de-a1-u19': {
    place: 'Int. bakery · Early morning',
    logline: 'Everyone wants to know what happened last night.',
  },
  'de-a1-u20': {
    place: 'Int. Maria’s party · Night',
    logline: 'It is Maria’s birthday, and everybody talks at once.',
  },
  'de-a1-u21': {
    place: 'Ext. seaside, Warnemünde · Evening',
    logline: 'Lena and Maria arrive late by the sea.',
  },
  'de-a1-cp4': { place: 'Ext. platform, Leipzig · Friday', logline: 'You plan a weekend away.' },
  'de-a1-u22': {
    place: 'Int. art museum · Day',
    logline: 'Tom loves art. The museum does not love Tom.',
  },
  'de-a1-u23': {
    place: 'Int. small restaurant · Evening',
    logline: 'Karim and Lena finally try the new restaurant.',
  },
  'de-a1-u24': {
    place: 'Int. hallway · Ten to eight',
    logline: 'Jonas has to go. His key is on holiday.',
  },
  'de-a1-u25': {
    place: 'Int. party, by the fridge · Night',
    logline: 'Aylin has seen somebody interesting.',
  },
  'de-a1-u26': {
    place: 'Int. post office · Saturday',
    logline: 'Jonas has no money, and Frau Wagner has a printer.',
  },
  'de-a1-u27': {
    place: 'Int. café, German evening · Night',
    logline: 'Eleven new people came, and you say hello.',
  },
  'de-a1-cp5': {
    place: 'Int. exam room · Morning',
    logline: 'Every part of the exam, one after another.',
  },
};
