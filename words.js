// Pool of possible solution words (5 letters, uppercase).
export const SOLUTIONS = [
  'APPLE','BRAVE','CRANE','DREAM','EARTH','FLAME','GRAPE','HOUSE','IVORY','JOKER',
  'KNIFE','LEMON','MANGO','NIGHT','OCEAN','PLANT','QUEEN','RIVER','STONE','TIGER',
  'UNITY','VIVID','WATER','YOUTH','ZEBRA','ALERT','BEACH','CHAIR','DANCE','EAGLE',
  'FROST','GHOST','HEART','INPUT','JELLY','LIGHT','MUSIC','NOBLE','PIANO','QUIET',
  'ROBOT','SMILE','TRAIN','ULTRA','VOICE','WORLD','XENON','YEAST','ZESTY','BLAZE',
  'CLOUD','DRIVE','ENTRY','FLOOR','GRASS','HAPPY','IMAGE','JUICE','KARMA','LUNAR',
  'MONEY','NURSE','ORBIT','PEACH','QUOTE','REACT','SUGAR','TABLE','UNDER','VALUE',
];

// Additional valid guesses that are not solutions. In a production app this
// would be a full dictionary; here valid guesses = SOLUTIONS + EXTRA_VALID.
export const EXTRA_VALID = [
  'ABOUT','ABOVE','ACTOR','ADULT','AFTER','AGAIN','AGENT','ALARM','ALONE','ANGLE',
  'BASIC','BLACK','BLOOD','BOARD','BRAIN','BREAD','BRING','BUILD','CANDY','CARRY',
  'CHEST','CLEAN','CLOCK','CLOSE','COAST','COUNT','CRAFT','CROWN','DAILY','DEPTH',
  'DOZEN','DRAFT','EIGHT','EMPTY','ENJOY','EQUAL','EVENT','FAITH','FIELD','FIRST',
  'GAMES','GIANT','GLASS','GREEN','GUESS','HORSE','HOTEL','INDEX','LARGE','LEARN',
  'LEVEL','MAJOR','MATCH','MEDIA','NEVER','OFFER','PAPER','PHONE','POINT','POWER',
  'QUICK','RADIO','RAISE','SCORE','SHARE','SHIFT','SMART','SOUND','SPACE','START',
  'STORY','THEIR','THINK','TODAY','TOTAL','UNTIL','WHICH','WHITE','WOMAN','WRITE',
];

export const VALID_GUESSES = new Set([...SOLUTIONS, ...EXTRA_VALID]);

export function getRandomSolution() {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)];
}
