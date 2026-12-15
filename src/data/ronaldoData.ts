import heroImg from '../assets/images/ronaldo_hero.jpg';
import portraitImg from '../assets/images/ronaldo_portrait.jpg';
import ballonDorImg from '../assets/images/ronaldo_ballon_dor.jpg';
import madridImg from '../assets/images/ronaldo_madrid.jpg';
import euro2016Img from '../assets/images/ronaldo_portugal_2016.jpg';
import juventusImg from '../assets/images/ronaldo_juventus.jpg';

export type PageView = 'overview' | 'biography' | 'honours' | 'gallery';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  era: 'Portugal' | 'Real Madrid' | 'Juventus';
  year: string;
  location: string;
  caption: string;
  credit: string;
  aspect: 'landscape' | 'portrait';
  objectPosition?: string;
}

export interface CareerStatHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface SignatureMatch {
  id: string;
  year: string;
  competition: string;
  title: string;
  venue: string;
  summary: string;
  statNote: string;
}

export interface ClubLedgerRow {
  club: string;
  nation: string;
  years: string;
  appearances: string;
  goals: string;
  signatureHonour: string;
}

export interface BioChapter {
  index: string;
  years: string;
  title: string;
  subtitle: string;
  body: string[];
  highlight: string;
}

export interface HonourEntry {
  id: string;
  title: string;
  category: 'Club' | 'International' | 'Individual';
  organization: string;
  count: string;
  years: string;
  note: string;
}

export interface WorldRecordEntry {
  record: string;
  figure: string;
  competition: string;
  context: string;
}

export const HERO_MEDIA = {
  src: heroImg,
  alt: 'Cristiano Ronaldo executing his trademark mid-air celebration for Portugal in number 7 kit during international duty',
  credit: 'Wikimedia Commons · CC BY-SA 4.0',
};

export const PORTRAIT_MEDIA = {
  src: portraitImg,
  alt: 'Cristiano Ronaldo wearing the crimson Portugal jersey before facing Spain at the 2018 FIFA World Cup',
  caption: 'Portugal captain Cristiano Ronaldo at the 2018 FIFA World Cup in Sochi (June 15, 2018)',
  credit: 'Wikimedia Commons · CC BY-SA 3.0',
};

export const VERIFIED_HERO_METRICS: CareerStatHighlight[] = [
  {
    value: '5×',
    label: 'Ballon d’Or Winner',
    detail: '2008, 2013, 2014, 2016, 2017',
  },
  {
    value: '5×',
    label: 'UEFA Champions League',
    detail: 'First five-time UCL era winner',
  },
  {
    value: '140',
    label: 'Champions League Goals',
    detail: 'All-time top scorer in 183 matches',
  },
  {
    value: '900+',
    label: 'Official Career Goals',
    detail: 'All-time men’s football record',
  },
];

export const GLOBAL_STAGE_NUMBERS: CareerStatHighlight[] = [
  {
    value: '450',
    label: 'Real Madrid Goals',
    detail: 'In 438 appearances (club record)',
  },
  {
    value: '145',
    label: 'Manchester United Goals',
    detail: 'Across two spells (346 matches)',
  },
  {
    value: '101',
    label: 'Juventus Goals',
    detail: 'Fastest player to 100 Juve goals',
  },
  {
    value: '140+',
    label: 'Portugal Goals',
    detail: 'All-time men’s international leader',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ballon-dor-2014',
    src: ballonDorImg,
    title: 'Presenting the FIFA Ballon d’Or',
    era: 'Real Madrid',
    year: '2015',
    location: 'Estadio Santiago Bernabéu, Madrid',
    caption:
      'Cristiano Ronaldo holds his third Ballon d’Or trophy aloft before supporters at the Santiago Bernabéu after inspiring Real Madrid to La Décima in 2014.',
    credit: 'Wikimedia Commons · CC BY 2.0',
    aspect: 'portrait',
    objectPosition: 'center 18%',
  },
  {
    id: 'euro-2016-leap',
    src: euro2016Img,
    title: 'Aerial Dominance at UEFA Euro 2016',
    era: 'Portugal',
    year: '2016',
    location: 'Stade Vélodrome, Marseille',
    caption:
      'Rising high above the Polish defence during the UEFA Euro 2016 quarter-final as Portugal marched toward their first major international tournament trophy.',
    credit: 'Wikimedia Commons · CC BY-SA 4.0',
    aspect: 'portrait',
    objectPosition: 'center 22%',
  },
  {
    id: 'madrid-ucl-action',
    src: madridImg,
    title: 'European Nights in Royal White',
    era: 'Real Madrid',
    year: '2010',
    location: 'Estadio Santiago Bernabéu, Madrid',
    caption:
      'In full stride during UEFA Champions League group-stage action against AC Milan—part of a nine-year Real Madrid tenure that produced 450 goals.',
    credit: 'Wikimedia Commons · CC BY-SA 2.0',
    aspect: 'landscape',
    objectPosition: 'center 25%',
  },
  {
    id: 'juventus-turin-2019',
    src: juventusImg,
    title: 'Scudetto Era in Turin',
    era: 'Juventus',
    year: '2019',
    location: 'Stadio Olimpico Grande Torino, Turin',
    caption:
      'Wearing Juventus black and white during the 2019–20 Serie A title-winning campaign, where Ronaldo was named Serie A Footballer of the Year.',
    credit: 'Wikimedia Commons · CC BY-SA 4.0',
    aspect: 'portrait',
    objectPosition: 'center 15%',
  },
  {
    id: 'sochi-2018-portrait',
    src: portraitImg,
    title: 'Captain of the Seleção',
    era: 'Portugal',
    year: '2018',
    location: 'Fisht Olympic Stadium, Sochi',
    caption:
      'Moments before Portugal’s 2018 FIFA World Cup opener against Spain, in which Ronaldo scored a dramatic hat-trick culminating in an 88th-minute free kick.',
    credit: 'Wikimedia Commons · CC BY-SA 3.0',
    aspect: 'portrait',
    objectPosition: 'center 18%',
  },
  {
    id: 'portugal-celebration-2025',
    src: heroImg,
    title: 'The Trademark Mid-Air Celebration',
    era: 'Portugal',
    year: '2025',
    location: 'Vazgen Sargsyan Republican Stadium, Yerevan',
    caption:
      'Extending his all-time men’s international goalscoring record more than two decades after making his senior Portugal debut in August 2003.',
    credit: 'Wikimedia Commons · CC BY-SA 4.0',
    aspect: 'landscape',
    objectPosition: '60% 25%',
  },
];

export const SIGNATURE_MATCHES: SignatureMatch[] = [
  {
    id: 'moscow-2008',
    year: '2008',
    competition: 'UEFA Champions League Final',
    title: 'First European Crown in Moscow',
    venue: 'Luzhniki Stadium, Moscow',
    summary:
      'Towered above Chelsea’s defence to head home the opening goal in a 42-goal season that secured Manchester United’s third European Cup and his first Ballon d’Or.',
    statNote: '42 goals in 2007–08 · European Golden Shoe',
  },
  {
    id: 'lisbon-2014',
    year: '2014',
    competition: 'UEFA Champions League',
    title: 'La Décima & 17-Goal Single-Season Record',
    venue: 'Estádio da Luz, Lisbon',
    summary:
      'Scored in his native Lisbon as Real Madrid lifted their tenth European Cup, finishing the tournament with an unprecedented 17 goals in a single Champions League campaign.',
    statNote: '17 UCL goals · Still unbeaten single-season mark',
  },
  {
    id: 'paris-2016',
    year: '2016',
    competition: 'UEFA Euro 2016',
    title: 'Portugal’s Historic First Major Trophy',
    venue: 'Stade de France, Saint-Denis',
    summary:
      'Delivered crucial goals against Hungary and Wales before rallying teammates from the touchline after a first-half injury as Portugal defeated hosts France 1–0 in extra time.',
    statNote: '3 goals, 3 assists · Silver Boot & Team of Tournament',
  },
  {
    id: 'turin-2018',
    year: '2018',
    competition: 'UEFA Champions League Quarter-Final',
    title: 'The Overhead Bicycle Kick in Turin',
    venue: 'Juventus Stadium, Turin',
    summary:
      'Connected cleanly at 2.38 metres above the turf to score one of the finest goals in Champions League history, earning a spontaneous standing ovation from Juventus supporters.',
    statNote: 'UEFA Goal of the Season · 2.38 m contact height',
  },
  {
    id: 'sochi-2018',
    year: '2018',
    competition: 'FIFA World Cup Group Stage',
    title: 'Iberian Derby Hat-Trick vs Spain',
    venue: 'Fisht Olympic Stadium, Sochi',
    summary:
      'Became the oldest player to score a FIFA World Cup hat-trick, curling a 25-yard free kick into the top corner in the 88th minute to rescue a 3–3 draw.',
    statNote: '3 goals · 51st career hat-trick',
  },
  {
    id: 'nations-league-2019-2025',
    year: '2019 & 2025',
    competition: 'UEFA Nations League',
    title: 'Two-Time UEFA Nations League Champion',
    venue: 'Porto & Munich',
    summary:
      'Netted a semi-final hat-trick against Switzerland to capture the inaugural 2019 trophy on home soil, then helped captain Portugal to a second UEFA Nations League title in 2025.',
    statNote: '3 major international trophies with Portugal',
  },
];

export const PERSONAL_PROFILE = [
  { label: 'Full Name', value: 'Cristiano Ronaldo dos Santos Aveiro' },
  { label: 'Born', value: 'February 5, 1985 · Funchal, Madeira, Portugal' },
  { label: 'Height', value: '1.87 m (6 ft 2 in)' },
  { label: 'Position', value: 'Forward (Left Winger / Centre-Forward)' },
  { label: 'Signature Number', value: 'No. 7' },
  { label: 'Portugal Debut', value: 'August 20, 2003 vs Kazakhstan (age 18)' },
  { label: 'Youth Academies', value: 'Andorinha · Nacional · Sporting CP' },
  { label: 'Senior Clubs', value: 'Sporting CP · Man United · Real Madrid · Juventus · Al Nassr' },
];

export const BIO_CHAPTERS: BioChapter[] = [
  {
    index: '01',
    years: '1985 – 2003',
    title: 'Madeira Roots & Lisbon Breakthrough',
    subtitle: 'Funchal, Madeira & Sporting CP',
    body: [
      'Born in Funchal on the Portuguese island of Madeira to Maria Dolores dos Santos Viveiros da Aveiro and José Dinis Aveiro, Cristiano Ronaldo began playing organised youth football at local club Andorinha before joining Nacional.',
      'At age twelve he passed a three-day trial with Sporting CP in Lisbon, moving alone to the mainland. Promoted to the senior squad in 2002, he made 31 appearances and dazzled Manchester United in an August 2003 friendly that inaugurated Estádio José Alvalade.',
    ],
    highlight: 'Signed by Sir Alex Ferguson days after his standout display against Manchester United in August 2003.',
  },
  {
    index: '02',
    years: '2003 – 2009',
    title: 'Old Trafford & First Ballon d’Or',
    subtitle: 'Manchester United',
    body: [
      'Handed Manchester United’s storied number 7 shirt at eighteen, Ronaldo evolved from a dazzling touchline winger into the most complete attacking force in English football. Across six seasons he won three consecutive Premier League titles (2006–07 to 2008–09), the 2004 FA Cup, and two League Cups.',
      'His 2007–08 campaign yielded 42 goals in all competitions, the Premier League Golden Boot (31 goals), the European Golden Shoe, the UEFA Champions League trophy in Moscow, and his maiden Ballon d’Or.',
    ],
    highlight: '118 goals in 292 matches during his first spell in Manchester.',
  },
  {
    index: '03',
    years: '2009 – 2018',
    title: 'Nine Historic Years at Santiago Bernabéu',
    subtitle: 'Real Madrid',
    body: [
      'Joining Real Madrid in 2009 for a then-world-record transfer fee of €94 million, Ronaldo shattered virtually every goalscoring benchmark in Spanish and European football. He scored 450 goals in just 438 appearances—averaging more than a goal per game over nine seasons.',
      'Alongside two La Liga championships and two Copas del Rey, he spearheaded four UEFA Champions League triumphs in five seasons (2014, 2016, 2017, 2018), becoming the first player in the Champions League era to win the competition five times and adding four more Ballons d’Or.',
    ],
    highlight: 'Real Madrid’s all-time top scorer with 450 goals and six consecutive 50+ goal seasons.',
  },
  {
    index: '04',
    years: '2018 – 2022',
    title: 'Conquering Italy & Returning to England',
    subtitle: 'Juventus & Manchester United',
    body: [
      'In July 2018 Ronaldo moved to Juventus, swiftly winning back-to-back Serie A titles (2018–19 and 2019–20), the Coppa Italia, and two Supercoppa Italiana trophies. By finishing 2020–21 as Capocannoniere with 29 league goals, he became the first footballer to finish top scorer in the Premier League, La Liga, and Serie A.',
      'He returned to Old Trafford in August 2021, scoring 24 goals in all competitions (18 in the Premier League) during the 2021–22 season and surpassing 800 official career goals.',
    ],
    highlight: 'Fastest player in Juventus history to reach 100 official goals (131 appearances).',
  },
  {
    index: '05',
    years: '2023 – Present',
    title: 'Al Nassr, 900+ Goals & Enduring Seleção Leadership',
    subtitle: 'Saudi Pro League & Portugal',
    body: [
      'Signing with Al Nassr in January 2023, Ronaldo ushered in a new era for Asian club football—lifting the 2023 Arab Club Champions Cup and setting a new Saudi Pro League single-season scoring record with 35 league goals in 2023–24.',
      'For Portugal, he remains the all-time men’s leader in both international appearances (220+) and international goals (140+). On September 5, 2024 against Croatia in Lisbon, he became the first men’s footballer to reach 900 official senior goals, before helping Portugal win a second UEFA Nations League title in 2025.',
    ],
    highlight: 'Three major international trophies with Portugal: Euro 2016, Nations League 2019, and Nations League 2025.',
  },
];

export const CLUB_LEDGER: ClubLedgerRow[] = [
  {
    club: 'Sporting CP',
    nation: 'Portugal',
    years: '2002 – 2003',
    appearances: '31',
    goals: '5',
    signatureHonour: 'Supertaça Cândido de Oliveira (2002)',
  },
  {
    club: 'Manchester United (1st)',
    nation: 'England',
    years: '2003 – 2009',
    appearances: '292',
    goals: '118',
    signatureHonour: '3× Premier League · 1× UEFA Champions League',
  },
  {
    club: 'Real Madrid',
    nation: 'Spain',
    years: '2009 – 2018',
    appearances: '438',
    goals: '450',
    signatureHonour: '4× UEFA Champions League · 2× La Liga',
  },
  {
    club: 'Juventus',
    nation: 'Italy',
    years: '2018 – 2021',
    appearances: '134',
    goals: '101',
    signatureHonour: '2× Serie A · 1× Coppa Italia',
  },
  {
    club: 'Manchester United (2nd)',
    nation: 'England',
    years: '2021 – 2022',
    appearances: '54',
    goals: '27',
    signatureHonour: 'Sir Matt Busby Player of the Year (2021–22)',
  },
  {
    club: 'Al Nassr',
    nation: 'Saudi Arabia',
    years: '2023 – Present',
    appearances: '150+',
    goals: '130+',
    signatureHonour: 'Arab Club Champions Cup (2023) · 2× League Golden Boot',
  },
  {
    club: 'Portugal Senior Team',
    nation: 'International',
    years: '2003 – Present',
    appearances: '220+',
    goals: '140+',
    signatureHonour: 'UEFA Euro 2016 · 2× UEFA Nations League (2019, 2025)',
  },
];

export const HONOURS_CABINET: HonourEntry[] = [
  {
    id: 'ballon-dor',
    title: 'Ballon d’Or',
    category: 'Individual',
    organization: 'France Football / FIFA',
    count: '5×',
    years: '2008, 2013, 2014, 2016, 2017',
    note: 'Most Ballon d’Or awards won by any European player in football history.',
  },
  {
    id: 'ucl',
    title: 'UEFA Champions League',
    category: 'Club',
    organization: 'Manchester United (1) · Real Madrid (4)',
    count: '5×',
    years: '2007–08, 2013–14, 2015–16, 2016–17, 2017–18',
    note: 'First player to win five titles in the Champions League era and top scorer in every winning campaign.',
  },
  {
    id: 'euro-2016',
    title: 'UEFA European Championship',
    category: 'International',
    organization: 'Portugal National Team',
    count: '1×',
    years: '2016',
    note: 'Captained Portugal to their first major senior international championship in France.',
  },
  {
    id: 'nations-league',
    title: 'UEFA Nations League',
    category: 'International',
    organization: 'Portugal National Team',
    count: '2×',
    years: '2019, 2025',
    note: 'Won the inaugural 2019 finals in Porto and added a second title in the 2025 campaign.',
  },
  {
    id: 'golden-shoe',
    title: 'European Golden Shoe',
    category: 'Individual',
    organization: 'European Sports Media',
    count: '4×',
    years: '2007–08, 2010–11, 2013–14, 2014–15',
    note: 'First player in European football to capture four Golden Shoes.',
  },
  {
    id: 'premier-league',
    title: 'English Premier League',
    category: 'Club',
    organization: 'Manchester United',
    count: '3×',
    years: '2006–07, 2007–08, 2008–09',
    note: 'Three consecutive English top-flight crowns under Sir Alex Ferguson.',
  },
  {
    id: 'la-liga',
    title: 'La Liga Championship',
    category: 'Club',
    organization: 'Real Madrid',
    count: '2×',
    years: '2011–12, 2016–17',
    note: 'Key figure in Real Madrid’s 100-point 2011–12 title and 2016–17 domestic-European double.',
  },
  {
    id: 'serie-a',
    title: 'Serie A Scudetto',
    category: 'Club',
    organization: 'Juventus',
    count: '2×',
    years: '2018–19, 2019–20',
    note: 'Named Serie A Footballer of the Year in both championship seasons.',
  },
  {
    id: 'club-world-cup',
    title: 'FIFA Club World Cup',
    category: 'Club',
    organization: 'Manchester United (1) · Real Madrid (3)',
    count: '4×',
    years: '2008, 2014, 2016, 2017',
    note: 'All-time top scorer in FIFA Club World Cup history with 7 goals, including a 2016 final hat-trick.',
  },
  {
    id: 'fifa-best',
    title: 'FIFA Men’s World Player / The Best',
    category: 'Individual',
    organization: 'FIFA',
    count: '3×',
    years: '2008, 2016, 2017',
    note: 'Honoured as FIFA World Player of the Year in 2008 and back-to-back winner of The Best FIFA Men’s Player.',
  },
  {
    id: 'uefa-poty',
    title: 'UEFA Men’s Player of the Year',
    category: 'Individual',
    organization: 'UEFA',
    count: '3×',
    years: '2014, 2016, 2017',
    note: 'Record three-time recipient of UEFA’s flagship individual European honour.',
  },
  {
    id: 'domestic-cups',
    title: 'Domestic Cups & Super Cups',
    category: 'Club',
    organization: 'Portugal · England · Spain · Italy · Arab Club',
    count: '16×',
    years: '2002 – 2023',
    note: 'Includes FA Cup (1), EFL Cup (2), Copa del Rey (2), Coppa Italia (1), UEFA Super Cup (3), national Super Cups (6), and Arab Club Champions Cup (1).',
  },
];

export const WORLD_RECORDS: WorldRecordEntry[] = [
  {
    record: 'All-time official senior career goals (men’s football)',
    figure: '900+',
    competition: 'FIFA / Official Senior Matches',
    context: 'First men’s footballer to surpass 900 official senior goals (September 5, 2024 vs Croatia)',
  },
  {
    record: 'All-time men’s international goals',
    figure: '140+',
    competition: 'Portugal Senior National Team',
    context: 'Broke Ali Daei’s 109-goal record in September 2021 and continues to extend the mark',
  },
  {
    record: 'All-time men’s international appearances',
    figure: '220+',
    competition: 'Portugal Senior National Team',
    context: 'First men’s player to surpass 200 senior international caps (June 2023 vs Iceland)',
  },
  {
    record: 'UEFA Champions League all-time top scorer',
    figure: '140',
    competition: 'UEFA Champions League',
    context: 'Scored in 183 appearances; also holds record for most UCL assists (42) and knockout goals (67)',
  },
  {
    record: 'Most goals in a single Champions League season',
    figure: '17',
    competition: 'UEFA Champions League (2013–14)',
    context: 'Unbroken single-campaign record set en route to Real Madrid’s La Décima',
  },
  {
    record: 'UEFA European Championship all-time top scorer',
    figure: '14',
    competition: 'UEFA Euro (2004 – 2024)',
    context: 'Record 6 European Championship final tournaments played (2004, 2008, 2012, 2016, 2020, 2024)',
  },
  {
    record: 'First player to score in five FIFA World Cups',
    figure: '5 Editions',
    competition: 'FIFA World Cup (2006 – 2022)',
    context: 'Scored in 2006, 2010, 2014, 2018, and 2022 World Cup finals',
  },
  {
    record: 'Top scorer across England, Spain, Italy & Saudi Arabia',
    figure: '4 Leagues',
    competition: 'Premier League · La Liga · Serie A · SPL',
    context: 'First player to finish top league scorer in England, Spain, and Italy, plus Saudi Pro League record 35 goals in 2023–24',
  },
];

export const VERIFIED_SOURCES = [
  'UEFA Official Historical Records (Champions League & European Championship)',
  'FIFA Official Tournament Archives (World Cup & Club World Cup)',
  'Federação Portuguesa de Futebol (FPF) Cap & Goal Registry',
  'Real Madrid C.F. Official All-Time Scorers Archive',
  'Wikimedia Commons Verified Creative Commons Photography',
];
