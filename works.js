/* All the images on the site.
   To add one: put the file in img/, then add a line to the right list.
   file: name in img/   ratio: width / height   alt: short description (Hebrew)
   post: Instagram path (optional) */
const PAINTINGS = [ // each inner list is one row on a wide screen
  [
    { file: 'paint-111.webp', ratio: 1124/1108, alt: 'ציור פנים בכחול וורוד, עיניים עצומות ויד על הלחי', post: 'p/DJjA9aWIIQe' },
    { file: 'paint-118.webp', ratio: 1360/1700, alt: 'ציפור אדומה על ענף', post: 'p/DIwPDhlA45S' },
    { file: 'paint-115.webp', ratio: 894/1152, alt: 'שושנים אדומות, ציור בעקבות השיר ליום הזיכרון', post: 'reel/DJCLPXFoAEj' }
  ],
  [
    { file: 'paint-87.webp', ratio: 640/823, alt: 'פנתר שחור חושף שיניים', post: 'reel/DS9teceiIcX' },
    { file: 'paint-88.webp', ratio: 640/656, alt: 'פנים בכחול עז על בד חשוף', post: 'reel/DS5cBRbiN1t' },
    { file: 'paint-38.webp', ratio: 956/1700, alt: 'אישה, יונקי דבש ופרחים, עם נגיעות זהב', post: 'reel/DemzRAWOaxL' }
  ],
  [
    { file: 'paint-90.webp', ratio: 640/595, alt: 'פרופיל אישה וציפורים בגווני אדום וורוד', post: 'reel/DSzaZrJCLkA' },
    { file: 'paint-61.webp', ratio: 1101/1700, alt: 'יונק דבש מוזהב לצד פנים, צילום מקרוב', post: 'reel/Dd6lHqeuOxX' },
    { file: 'paint-105.webp', ratio: 617/757, alt: 'פרה בצבעי אדמה, בתהליך ציור', post: 'reel/DLK9ZsRIPBl' }
  ],
  [
    { file: 'paint-157.webp', ratio: 541/399, alt: 'בול טרייר בצבעי מים', post: 'reel/C_54D6qIfLI' },
    { file: 'paint-57.webp', ratio: 866/1219, alt: 'קקטוס גולגולת על רקע ורוד', post: 'reel/DeEilVrO3Zp' },
    { file: 'paint-43.webp', ratio: 611/442, alt: 'אייל צבעוני בסקצ׳בוק', post: 'reel/DecLGz9oBnD' }
  ]
];

const INK = [
  { file: 'ink-29.webp', day: 26, word: 'Zip', alt: 'פנים שנפתחות ברוכסן ומגלות שמי לילה', post: 'reel/De9AemdOzJJ' },
  { file: 'ink-52.webp', day: 2, word: 'Relic', alt: 'גולגולת עם כתר', post: 'p/DeMyLjOjpzm' },
  { file: 'ink-30.webp', day: 25, word: 'Fracture', alt: 'פרח שצומח מתוך אדמה סדוקה', post: 'reel/De6dHarOnPe' },
  { file: 'ink-48.webp', day: 10, word: 'Mystical', alt: 'פטריית גולגולת', post: 'reel/DeUc7EEowTx' },
  { file: 'ink-37.webp', day: 18, word: 'Flightless', alt: 'פינגווין על קרחון', post: 'reel/DeoKrhqO8CK' },
  { file: 'ink-31.webp', day: 24, word: 'Bake', alt: 'שעון נמס לתוך קאפקייק', post: 'reel/De4hjsFuNsP' },
  { file: 'ink-50.webp', day: 9, word: 'Ram', alt: 'אישה עם קרני איל', post: 'reel/DeRKLa7OPnI' },
  { file: 'ink-32.webp', day: 23, word: 'Dapper', alt: 'תומאס שלבי', post: 'reel/De1UpcZOCoq' },
  { file: 'ink-25.webp', day: 30, word: 'Cookie', alt: 'עוגייה בחלל', post: 'reel/DfHUIMduJhw' },
  { file: 'ink-28.webp', day: 27, word: 'Dumb', alt: 'חיה מונחת בכפות ידיים', post: 'reel/De_fntsutYR' },
  { file: 'ink-33.webp', day: 22, word: 'Beacon', alt: 'מגדלור', post: 'reel/DeySWQDutUI' },
  { file: 'ink-27.webp', day: 28, word: 'Trophy', alt: 'מכונת מזל', post: 'reel/DfCREI5ul8W' },
  { file: 'ink-41.webp', day: 15, word: 'Hooray', alt: 'שתי ידיים משיקות קרני שתייה', post: 'reel/DegXmx1Ok9b' },
  { file: 'ink-24.webp', day: 31, word: 'Flex', alt: 'דמות מותחת חוט בין הידיים', post: 'reel/DfKfEx6OzXJ' }
];

const BOOKS = [
  { file: 'sketch-150.webp', ratio: 1155/1700, alt: 'דמות עם סרט ורוד וידיים על הפנים, בטושים', post: 'reel/DD2Hqyio2wJ' },
  { file: 'sketch-149.webp', ratio: 1700/1419, alt: 'כפולה בסקצ׳בוק: חתול ספינקס ושתי דמויות', post: 'reel/DD4zCuCoHEH' },
  { file: 'sketch-116.webp', ratio: 640/1136, alt: 'אישה עם תלתלים חומים, בטושים', post: 'reel/DI_HugnoVeg' },
  { file: 'sketch-160.webp', ratio: 1360/1700, alt: 'סקיצות פנים בדיו שחור', post: 'p/C_K_LNeAVHP' },
  { file: 'sketch-63.webp', ratio: 1215/1656, alt: 'סקיצת עיפרון של דמות עם כובע ליצן', post: 'reel/DdmAxHWocFe' },
  { file: 'sketch-17.webp', ratio: 624/834, alt: 'אישה ג׳ינג׳ית ולצידה טלפון', post: 'reel/DfzRYWGo5iF' },
  { file: 'sketch-162.webp', ratio: 630/768, alt: 'אישה עם שיער שחור על רקע ירוק', post: 'reel/C_D2sP3ox8D' },
  { file: 'sketch-23.webp', ratio: 1115/1084, alt: 'סקיצת פנים עם כוכבים בטורקיז', post: 'reel/DfPH3fxuX18' }
];

const WEAR = [
  { file: 'wear-69.webp', ratio: 1215/1489, alt: 'חולצת ילדים עם ציור כריש', post: 'reel/Dcqigy_Io24' },
  { file: 'wear-167.webp', ratio: 1284/1251, alt: 'חולצה לבנה עם ציור כריש גובלין', post: 'reel/C-N12QvIadU' }
];

const MAKEUP_LEAD = { file: 'makeup-8.webp', ratio: 1320/1306, alt: 'תהילה מורחת סומק', post: 'reel/DhSa1EdIRat' };

const LOOKS = [[
  { file: 'makeup-7.webp', ratio: 640/811, alt: 'איפור בגוונים חמים עם שפתיים מודגשות', post: 'reel/DhUsRNwICIO' },
  { file: 'makeup-9.webp', ratio: 720/908, alt: 'סומק ואודם בגוון חם', post: 'reel/DhPjaubo5uQ' },
  { file: 'makeup-6.webp', ratio: 1320/1327, alt: 'אייליינר עדין, סומק וגלוס', post: 'reel/DhXWNReuu-c' },
  { file: 'makeup-10.webp', ratio: 720/939, alt: 'איפור ערב עם שפתיים מבריקות', post: 'reel/DhNSmLeIUqB' }
]];
