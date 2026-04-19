import { Team, Race, Flag, QuizQuestion } from '../types';

export const TEAMS: Team[] = [
  {
    id: 'red-bull',
    name: 'Red Bull Racing',
    logo: '/logos/redbull.png',
    carImage: 'https://picsum.photos/seed/rb20/800/400',
    engine: 'Red Bull Ford',
    sponsors: ['Oracle', 'Bybit', 'Mobil 1'],
    color: '#0600EF',
    drivers: [
      { id: 'verstappen', name: 'Max Verstappen', number: 1, country: 'Netherlands', image: 'https://picsum.photos/seed/max/300/300' },
      { id: 'lawson', name: 'Liam Lawson', number: 30, country: 'New Zealand', image: 'https://picsum.photos/seed/liam/300/300' }
    ]
  },
  {
    id: 'ferrari',
    name: 'Scuderia Ferrari',
    logo: '/logos/ferrari.png',
    carImage: 'https://picsum.photos/seed/sf24/800/400',
    engine: 'Ferrari',
    sponsors: ['Shell', 'Santander', 'HP'],
    color: '#E10600',
    drivers: [
      { id: 'leclerc', name: 'Charles Leclerc', number: 16, country: 'Monaco', image: 'https://picsum.photos/seed/charles/300/300' },
      { id: 'hamilton', name: 'Lewis Hamilton', number: 44, country: 'United Kingdom', image: 'https://picsum.photos/seed/lewis/300/300' }
    ]
  },
  {
    id: 'mercedes',
    name: 'Mercedes-AMG Petronas',
    logo: '/logos/mercedes.png',
    carImage: 'https://picsum.photos/seed/w15/800/400',
    engine: 'Mercedes',
    sponsors: ['Petronas', 'Ineos', 'TeamViewer'],
    color: '#27F4D2',
    drivers: [
      { id: 'russell', name: 'George Russell', number: 63, country: 'United Kingdom', image: 'https://picsum.photos/seed/george/300/300' },
      { id: 'antonelli', name: 'Kimi Antonelli', number: 12, country: 'Italy', image: 'https://picsum.photos/seed/kimi/300/300' }
    ]
  },
  {
    id: 'mclaren',
    name: 'McLaren Formula 1 Team',
    logo: '/logos/mclaren.png',
    carImage: 'https://picsum.photos/seed/mcl38/800/400',
    engine: 'Mercedes',
    sponsors: ['OKX', 'Google Chrome', 'Monster Energy'],
    color: '#FF8000',
    drivers: [
      { id: 'norris', name: 'Lando Norris', number: 4, country: 'United Kingdom', image: 'https://picsum.photos/seed/lando/300/300' },
      { id: 'piastri', name: 'Oscar Piastri', number: 81, country: 'Australia', image: 'https://picsum.photos/seed/oscar/300/300' }
    ]
  },
  {
    id: 'aston-martin',
    name: 'Aston Martin Aramco',
    logo: '/logos/aston-martin.png',
    carImage: 'https://picsum.photos/seed/amr24/800/400',
    engine: 'Honda',
    sponsors: ['Aramco', 'Cognizant', 'JCB'],
    color: '#006F62',
    drivers: [
      { id: 'alonso', name: 'Fernando Alonso', number: 14, country: 'Spain', image: 'https://picsum.photos/seed/fernando/300/300' },
      { id: 'stroll', name: 'Lance Stroll', number: 18, country: 'Canada', image: 'https://picsum.photos/seed/lance/300/300' }
    ]
  },
  {
    id: 'audi',
    name: 'Audi F1 Team',
    logo: '/logos/audi.png',
    carImage: 'https://picsum.photos/seed/audi-f1/800/400',
    engine: 'Audi',
    sponsors: ['BP', 'Castrol'],
    color: '#000000',
    drivers: [
      { id: 'hulkenberg', name: 'Nico Hulkenberg', number: 27, country: 'Germany', image: 'https://picsum.photos/seed/nico/300/300' },
      { id: 'bortoleto', name: 'Gabriel Bortoleto', number: 5, country: 'Brazil', image: 'https://picsum.photos/seed/gabriel/300/300' }
    ]
  },
  {
    id: 'alpine',
    name: 'Alpine F1 Team',
    logo: '/logos/alpine.png',
    carImage: 'https://picsum.photos/seed/a524/800/400',
    engine: 'Mercedes',
    sponsors: ['BWT', 'Castrol', 'Microsoft'],
    color: '#0090FF',
    drivers: [
      { id: 'gasly', name: 'Pierre Gasly', number: 10, country: 'France', image: 'https://picsum.photos/seed/pierre/300/300' },
      { id: 'doohan', name: 'Jack Doohan', number: 7, country: 'Australia', image: 'https://picsum.photos/seed/jack/300/300' }
    ]
  },
  {
    id: 'williams',
    name: 'Williams Racing',
    logo: '/logos/williams.png',
    carImage: 'https://picsum.photos/seed/fw46/800/400',
    engine: 'Mercedes',
    sponsors: ['Duracell', 'Gulf', 'Kraken'],
    color: '#005AFF',
    drivers: [
      { id: 'albon', name: 'Alex Albon', number: 23, country: 'Thailand', image: 'https://picsum.photos/seed/alex/300/300' },
      { id: 'sainz', name: 'Carlos Sainz', number: 55, country: 'Spain', image: 'https://picsum.photos/seed/carlos/300/300' }
    ]
  },
  {
    id: 'vcarb',
    name: 'Visa Cash App RB',
    logo: '/logos/rb.png',
    carImage: 'https://picsum.photos/seed/vcarb01/800/400',
    engine: 'Red Bull Ford',
    sponsors: ['Visa', 'Cash App', 'Hugo Boss'],
    color: '#6692FF',
    drivers: [
      { id: 'tsunoda', name: 'Yuki Tsunoda', number: 22, country: 'Japan', image: 'https://picsum.photos/seed/yuki/300/300' },
      { id: 'hadjar', name: 'Isack Hadjar', number: 25, country: 'France', image: 'https://picsum.photos/seed/isack/300/300' }
    ]
  },
  {
    id: 'haas',
    name: 'Haas F1 Team',
    logo: '/logos/haas.png',
    carImage: 'https://picsum.photos/seed/vf24/800/400',
    engine: 'Ferrari',
    sponsors: ['MoneyGram', 'Palm Angels'],
    color: '#FFFFFF',
    drivers: [
      { id: 'ocon', name: 'Esteban Ocon', number: 31, country: 'France', image: 'https://picsum.photos/seed/esteban/300/300' },
      { id: 'bearman', name: 'Ollie Bearman', number: 87, country: 'United Kingdom', image: 'https://picsum.photos/seed/ollie/300/300' }
    ]
  },
  {
    id: 'cadillac',
    name: 'Cadillac Formula 1',
    logo: '/logos/cadillac.png',
    carImage: 'https://picsum.photos/seed/cadillac-f1/800/400',
    engine: 'Cadillac',
    sponsors: ['GM', 'Andretti'],
    color: '#FFD700',
    drivers: [
      { id: 'colapinto', name: 'Franco Colapinto', number: 43, country: 'Argentina', image: 'https://picsum.photos/seed/franco/300/300' },
      { id: 'palou', name: 'Alex Palou', number: 10, country: 'Spain', image: 'https://picsum.photos/seed/palou/300/300' }
    ]
  }
];

export const RACES: Race[] = [
  {
    id: 'australia',
    name: 'Australian Grand Prix',
    country: 'Australia',
    flag: '🇦🇺',
    trackImage: 'https://picsum.photos/seed/albert-park/800/400',
    circuitLayout: 'https://picsum.photos/seed/albert-park-layout/400/400',
    lapCount: 58,
    keyCorners: ['Turn 1 (Jones)', 'Turn 9/10 Chicane', 'Turn 14 (Stewart)'],
    info: 'Albert Park is a high-speed street circuit with a mix of fast corners and heavy braking zones.'
  },
  {
    id: 'china',
    name: 'Chinese Grand Prix',
    country: 'China',
    flag: '🇨🇳',
    trackImage: 'https://picsum.photos/seed/shanghai/800/400',
    circuitLayout: 'https://picsum.photos/seed/shanghai-layout/400/400',
    lapCount: 56,
    keyCorners: ['Turn 1 (Snail)', 'Turn 13 (High Speed)', 'Back Straight'],
    info: 'Shanghai International Circuit features one of the longest straights in F1 and the famous snail-like Turn 1.'
  },
  {
    id: 'miami',
    name: 'Miami Grand Prix',
    country: 'USA',
    flag: '🇺🇸',
    trackImage: 'https://picsum.photos/seed/miami/800/400',
    circuitLayout: 'https://picsum.photos/seed/miami-layout/400/400',
    lapCount: 57,
    keyCorners: ['Turn 1', 'Turn 11', 'Turn 17'],
    info: 'A street-style circuit around the Hard Rock Stadium, known for its high-speed sections and tight technical parts.'
  },
  {
    id: 'monaco',
    name: 'Monaco Grand Prix',
    country: 'Monaco',
    flag: '🇲🇨',
    trackImage: 'https://picsum.photos/seed/monaco-gp/800/400',
    circuitLayout: 'https://picsum.photos/seed/monaco-layout/400/400',
    lapCount: 78,
    keyCorners: ['Sainte-Dévote', 'Grand Hotel Hairpin', 'Swimming Pool'],
    info: 'The jewel in the crown of F1. Tight, twisty, and unforgiving streets where precision is everything.'
  },
  {
    id: 'canada',
    name: 'Canadian Grand Prix',
    country: 'Canada',
    flag: '🇨🇦',
    trackImage: 'https://picsum.photos/seed/montreal/800/400',
    circuitLayout: 'https://picsum.photos/seed/montreal-layout/400/400',
    lapCount: 70,
    keyCorners: ['Wall of Champions', 'Hairpin', 'Senna S'],
    info: 'Circuit Gilles Villeneuve is a high-speed track with heavy braking zones and the famous Wall of Champions.'
  },
  {
    id: 'silverstone',
    name: 'British Grand Prix',
    country: 'United Kingdom',
    flag: '🇬🇧',
    trackImage: 'https://picsum.photos/seed/silverstone/800/400',
    circuitLayout: 'https://picsum.photos/seed/silverstone-layout/400/400',
    lapCount: 52,
    keyCorners: ['Copse', 'Maggotts & Becketts', 'Stowe'],
    info: 'A legendary high-speed circuit that tests the aerodynamic efficiency of the cars to the limit.'
  },
  {
    id: 'spa',
    name: 'Belgian Grand Prix',
    country: 'Belgium',
    flag: '🇧🇪',
    trackImage: 'https://picsum.photos/seed/spa/800/400',
    circuitLayout: 'https://picsum.photos/seed/spa-layout/400/400',
    lapCount: 44,
    keyCorners: ['Eau Rouge', 'Raidillon', 'Pouhon'],
    info: 'The longest track on the calendar, featuring the most iconic corner in racing: Eau Rouge.'
  },
  {
    id: 'monza',
    name: 'Italian Grand Prix',
    country: 'Italy',
    flag: '🇮🇹',
    trackImage: 'https://picsum.photos/seed/monza/800/400',
    circuitLayout: 'https://picsum.photos/seed/monza-layout/400/400',
    lapCount: 53,
    keyCorners: ['Variante del Rettifilo', 'Curva Grande', 'Parabolica'],
    info: 'The Temple of Speed. Monza is all about low downforce and maximum top speed.'
  },
  {
    id: 'zandvoort',
    name: 'Dutch Grand Prix',
    country: 'Netherlands',
    flag: '🇳🇱',
    trackImage: 'https://picsum.photos/seed/zandvoort/800/400',
    circuitLayout: 'https://picsum.photos/seed/zandvoort-layout/400/400',
    lapCount: 72,
    keyCorners: ['Tarzan', 'Hugenholtz', 'Arie Luyendyk'],
    info: 'An old-school rollercoaster track with banking and tight corners near the sea.'
  },
  {
    id: 'suzuka',
    name: 'Japanese Grand Prix',
    country: 'Japan',
    flag: '🇯🇵',
    trackImage: 'https://picsum.photos/seed/suzuka/800/400',
    circuitLayout: 'https://picsum.photos/seed/suzuka-layout/400/400',
    lapCount: 53,
    keyCorners: ['First Curve', 'Degner', '130R'],
    info: 'The only "Figure-8" track in F1, a high-speed favorite for drivers and fans alike.'
  },
  {
    id: 'interlagos',
    name: 'Brazilian Grand Prix',
    country: 'Brazil',
    flag: '🇧🇷',
    trackImage: 'https://picsum.photos/seed/interlagos/800/400',
    circuitLayout: 'https://picsum.photos/seed/interlagos-layout/400/400',
    lapCount: 71,
    keyCorners: ['Senna S', 'Ferradura', 'Junção'],
    info: 'A short but intense track in Sao Paulo, often featuring dramatic weather and close racing.'
  },
  {
    id: 'abu-dhabi',
    name: 'Abu Dhabi Grand Prix',
    country: 'UAE',
    flag: '🇦🇪',
    trackImage: 'https://picsum.photos/seed/yas-marina/800/400',
    circuitLayout: 'https://picsum.photos/seed/yas-marina-layout/400/400',
    lapCount: 58,
    keyCorners: ['Turn 5', 'Turn 9', 'The Hotel Bridge'],
    info: 'The season finale under the lights of the beautiful Yas Marina Circuit.'
  }
];

export const FLAGS: Flag[] = [
  { id: 'yellow', name: 'Yellow Flag', color: '#FFFF00', meaning: 'Danger ahead. Slow down and no overtaking.', detail: 'Indicates a hazard on or near the track. Drivers must reduce speed significantly and are strictly forbidden from passing other cars until they see a Green Flag.' },
  { id: 'red', name: 'Red Flag', color: '#FF0000', meaning: 'Session stopped. Return to pits immediately.', detail: 'The race is suspended. This usually happens after a major accident or if weather conditions make it too dangerous to drive. All cars must slowly return to the pit lane.' },
  { id: 'blue', name: 'Blue Flag', color: '#0000FF', meaning: 'Faster car behind. Let them pass.', detail: 'Shown to a slower driver who is about to be lapped by a faster car. The slower driver must move aside as soon as it is safe to do so.' },
  { id: 'green', name: 'Green Flag', color: '#00FF00', meaning: 'Track clear. Racing resumed.', detail: 'All clear! The hazard has been removed, and drivers are free to resume racing at full speed and overtake normally.' },
  { id: 'checkered', name: 'Checkered Flag', color: '#FFFFFF', meaning: 'Race or session finished.', detail: 'The most iconic flag. It signal the end of the race, qualifying, or practice session once the leader crosses the finish line.' }
];

export const SPONSORS = [
  { name: "LVMH", logo: "/logos/lvmh.png" },
  { name: "Pirelli", logo: "/logos/pirelli.png" },
  { name: "Aramco", logo: "/logos/aramco.png" },
  { name: "Heineken", logo: "/logos/heineken.png" },
  { name: "AWS", logo: "/logos/aws.png" },
  { name: "Lenovo", logo: "/logos/lenovo.png" },
  { name: "DHL", logo: "/logos/dhl.png" },
  { name: "Qatar Airways", logo: "/logos/qatar.png" },
  { name: "MSC Cruises", logo: "/logos/msc.png" },
  { name: "Salesforce", logo: "/logos/salesforce.png" },
  { name: "Louis Vuitton", logo: "/logos/lv.png" },
  { name: "TAG Heuer", logo: "/logos/tag.png" },
  { name: "Moët Hennessy", logo: "/logos/henny.png" },
  { name: "American Express", logo: "/logos/american.png" },
  { name: "PepsiCo", logo: "/logos/pepsi.png" },
  { name: "Crypto.com", logo: "/logos/crypto.png" },
  { name: "Standard Chartered", logo: "/logos/stan.png" },
  { name: "Santander", logo: "/logos/santander.png" },
  { name: "Globant", logo: "/logos/glob.png" },
  { name: "Allwyn", logo: "/logos/allwyn.png" },
  { name: "PwC", logo: "/logos/pwc.png" },
  { name: "Nestlé", logo: "/logos/nestle.png" },
  { name: "Barilla", logo: "/logos/barilla.png" },
  { name: "Las Vegas", logo: "/logos/las.png" },
  { name: "Paramount+", logo: "/logos/para.png" },
  { name: "Puma", logo: "/logos/puma.png" },
  { name: "Tata Group", logo: "/logos/tata.png" },
  { name: "Aggreko", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Aggreko_logo.svg/1200px-Aggreko_logo.svg.png" },
  { name: "McDonald's", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/1200px-McDonald%27s_Golden_Arches.svg.png" },
  { name: "T-Mobile", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/T-Mobile_logo_2022.svg/1200px-T-Mobile_logo_2022.svg.png" }
];

export const QUIZ: QuizQuestion[] = [
  { id: 'q1', question: "What is F1?", options: ["A car racing sport", "A type of food", "A movie title"], correctAnswer: 0, explanation: "F1 is the fastest car racing sport in the world!" },
  { id: 'q2', question: "How many drivers are in one car?", options: ["Two", "One", "Three"], correctAnswer: 1, explanation: "Only one driver sits in each F1 car." },
  { id: 'q3', question: "What does a Yellow Flag mean?", options: ["Go faster", "Stop immediately", "Slow down"], correctAnswer: 2, explanation: "Yellow means danger, so drivers must slow down." },
  { id: 'q4', question: "Which tyre lasts the longest?", options: ["Soft tyre", "Hard tyre", "Medium tyre"], correctAnswer: 1, explanation: "Hard tyres are built to last for many laps." },
  { id: 'q5', question: "How many points does the winner of a race get?", options: ["10 points", "25 points", "50 points"], correctAnswer: 1, explanation: "The winner gets 25 points. Second place gets 18, and third gets 15." },
  { id: 'q6', question: "What is a 'Pit Stop'?", options: ["A place to sleep", "Changing tyres and fixing the car", "Ending the race early"], correctAnswer: 1, explanation: "During a Pit Stop, mechanics change tyres in less than 3 seconds!" },
  { id: 'q7', question: "What does a Blue Flag mean?", options: ["Faster car behind, let them pass", "The race is over", "It's going to rain"], correctAnswer: 0, explanation: "Blue flags tell slow cars to move aside for faster cars." },
  { id: 'q8', question: "Who won the most F1 World Championships?", options: ["Max Verstappen", "Michael Schumacher & Lewis Hamilton", "Ayrton Senna"], correctAnswer: 1, explanation: "Both Schumacher and Hamilton have won 7 World Titles each." },
  { id: 'q9', question: "What is DRS?", options: ["A way to go faster on straights", "A special engine mode", "A driver's nutrition drink"], correctAnswer: 0, explanation: "DRS opens the rear wing to reduce drag and help with overtaking." },
  { id: 'q10', question: "What is a 'Safety Car'?", options: ["A car that helps drivers park", "A car that leads the pack during danger", "A car that follows the last driver"], correctAnswer: 1, explanation: "The Safety Car comes out during accidents to slow everyone down safely." },
  { id: 'q11', question: "How many teams are usually in F1?", options: ["5 Teams", "10 Teams", "20 Teams"], correctAnswer: 1, explanation: "There are currently 10 teams, each with 2 cars." },
  { id: 'q12', question: "What happens if it rains during a race?", options: ["Drivers go home", "They use special 'Wet' tyres", "The race is cancelled immediately"], correctAnswer: 1, explanation: "Drivers switch to Intermediates or Full Wet tyres to handle the water." },
  { id: 'q13', question: "What is 'Pole Position'?", options: ["The last place on the grid", "The first place on the starting grid", "A special prize for the best car"], correctAnswer: 1, explanation: "The fastest driver in Qualifying starts the race in Pole Position." },
  { id: 'q14', question: "What is a 'Grand Prix'?", options: ["A big sandwich", "A single F1 race weekend", "The name of the F1 trophy"], correctAnswer: 1, explanation: "Grand Prix is French for 'Great Prize'." },
  { id: 'q15', question: "How many wheels does an F1 car have?", options: ["2", "4", "6"], correctAnswer: 1, explanation: "Just like a normal car, F1 cars have 4 wheels!" },
  { id: 'q16', question: "What is the 'Halo'?", options: ["A light on the car", "A titanium bar protecting the driver's head", "A special award for being nice"], correctAnswer: 1, explanation: "The Halo is a safety device that has saved many lives." },
  { id: 'q17', question: "What is 'Qualifying'?", options: ["Practice racing", "A session to decide the starting order", "A race for points"], correctAnswer: 1, explanation: "Drivers try to set the fastest lap to get the best starting spot." },
  { id: 'q18', question: "What color is a Ferrari typically?", options: ["Blue", "Red", "Silver"], correctAnswer: 1, explanation: "Ferrari's iconic color is 'Rosso Corsa' (Racing Red)." },
  { id: 'q19', question: "What does 'Lapping a car' mean?", options: ["Crashing into it", "Passing a car that is a full lap behind", "Washing the car"], correctAnswer: 1, explanation: "When a leader passes a slower car that has completed one fewer lap." },
  { id: 'q20', question: "What is an 'Apex'?", options: ["The fastest part of a straight", "The innermost point of a corner", "The driver's seat"], correctAnswer: 1, explanation: "Drivers aim for the apex to take the fastest line through a corner." },
  { id: 'q21', question: "What is 'Downforce'?", options: ["Losing weight", "Air pressure pushing the car into the track", "Driving downhill"], correctAnswer: 1, explanation: "Downforce allows cars to take corners at incredible speeds." },
  { id: 'q22', question: "How many gears do F1 cars have?", options: ["5", "8", "10"], correctAnswer: 1, explanation: "Modern F1 cars have 8 forward gears and 1 reverse gear." },
  { id: 'q23', question: "What is 'Paddock'?", options: ["A horse field", "The area where teams keep their equipment", "The race track itself"], correctAnswer: 1, explanation: "The Paddock is the behind-the-scenes area of F1." },
  { id: 'q24', question: "What is a 'Steward'?", options: ["A person who serves food", "An official who enforces rules and penalties", "A driver's assistant"], correctAnswer: 1, explanation: "Stewards make sure everyone races fairly." },
  { id: 'q25', question: "What is 'Fuel Flow'?", options: ["Washing fuel away", "The rate at which fuel is used", "Filling the tank"], correctAnswer: 1, explanation: "There are strict rules on how fast a car can use fuel." },
  { id: 'q26', question: "What is a 'Grip'?", options: ["Holding the steering wheel", "The friction between tyres and track", "A handshake"], correctAnswer: 1, explanation: "More grip means the car can go faster through turns." },
  { id: 'q27', question: "What is 'Dirty Air'?", options: ["Smog", "Turbulent air behind a car", "Air pollution"], correctAnswer: 1, explanation: "Dirty air makes it harder for the car behind to follow closely." },
  { id: 'q28', question: "What is 'Clean Air'?", options: ["Forest air", "Smooth air in front of a car", "Oxygen in the cockpit"], correctAnswer: 1, explanation: "Leading cars enjoy clean air, which gives them maximum downforce." },
  { id: 'q29', question: "What is 'Oversteer'?", options: ["Turning too much", "When the rear of the car slides out", "Driving too fast"], correctAnswer: 1, explanation: "Oversteer is when the car wants to turn more than the driver intended." },
  { id: 'q30', question: "What is 'Understeer'?", options: ["Turning too little", "When the front of the car pushes wide", "Driving too slowly"], correctAnswer: 1, explanation: "Understeer is when the car doesn't turn as much as the driver wants." },
  { id: 'q31', question: "What is a 'Chicane'?", options: ["A type of bird", "A series of tight, alternating turns", "A long straight"], correctAnswer: 1, explanation: "Chicanes are used to slow cars down before a high-speed section." },
  { id: 'q32', question: "What is 'Porpoising'?", options: ["Swimming", "The car bouncing up and down at high speed", "Following another car closely"], correctAnswer: 1, explanation: "It's an aerodynamic effect that makes the car hop like a porpoise." },
  { id: 'q33', question: "What is 'Parc Fermé'?", options: ["A French park", "A secure area where cars are kept after qualifying", "The finish line"], correctAnswer: 1, explanation: "Teams cannot work on the cars once they enter Parc Fermé." },
  { id: 'q34', question: "What is a 'Plank'?", options: ["A gym exercise", "A wooden skid block under the car", "A part of the wing"], correctAnswer: 1, explanation: "The plank ensures cars aren't set too low to the ground." },
  { id: 'q35', question: "What is 'ERS'?", options: ["Emergency Racing Service", "Energy Recovery System", "Easy Racing Solution"], correctAnswer: 1, explanation: "ERS converts heat and kinetic energy into extra power." },
  { id: 'q36', question: "What is 'MGU-H'?", options: ["A radio station", "Motor Generator Unit - Heat", "Mountain Gear Unit - Heavy"], correctAnswer: 1, explanation: "It recovers energy from the exhaust gasses." },
  { id: 'q37', question: "What is 'MGU-K'?", options: ["A cereal brand", "Motor Generator Unit - Kinetic", "Manual Gear Unit - King"], correctAnswer: 1, explanation: "It recovers energy from the car's brakes." },
  { id: 'q38', question: "What is a 'VSC'?", options: ["Very Sweet Car", "Virtual Safety Car", "Vibrant Speed Circuit"], correctAnswer: 1, explanation: "Drivers must slow down to a target time during a VSC." },
  { id: 'q39', question: "What is a 'Box'?", options: ["A storage unit", "A call for the driver to pit", "The driver's helmet"], correctAnswer: 1, explanation: "Engineers tell drivers to 'Box, Box' when it's time for a pit stop." },
  { id: 'q40', question: "What is 'Telemetry'?", options: ["Watching TV", "Data transmitted from car to engineers", "A type of radio"], correctAnswer: 1, explanation: "It helps engineers monitor the car's health in real-time." },
  { id: 'q41', question: "What is 'Track Limits'?", options: ["The end of the track", "The white lines defining the racing surface", "The speed limit"], correctAnswer: 1, explanation: "Drivers must keep at least one wheel within the white lines." },
  { id: 'q42', question: "What is an 'Out-lap'?", options: ["A lap outside the track", "The first lap out of the pits", "The last lap of the race"], correctAnswer: 1, explanation: "Drivers must warm up their tyres on their out-lap." },
  { id: 'q43', question: "What is an 'In-lap'?", options: ["A lap inside the track", "The lap entering the pits", "The warm-up lap"], correctAnswer: 1, explanation: "Drivers prepare for their pit stop on the in-lap." },
  { id: 'q44', question: "What is an 'Undercut'?", options: ["A haircut", "Pitting early to gain track position", "Overtaking on the inside"], correctAnswer: 1, explanation: "The driver hopes fresh tyres will make them faster than those who stayed out." },
  { id: 'q45', question: "What is an 'Overcut'?", options: ["A cut above", "Staying out longer to gain track position", "Overtaking on the outside"], correctAnswer: 1, explanation: "The driver stays on track while others pit, hoping for clean air speed." },
  { id: 'q46', question: "What is 'Brake Bias'?", options: ["Preferring one brand", "The balance of braking force between front and rear", "Braking too late"], correctAnswer: 1, explanation: "Drivers adjust this during the race to suit different corners." },
  { id: 'q47', question: "What is 'Blistering'?", options: ["Running fast", "Tyre damage from overheating deep within", "Sunburn"], correctAnswer: 1, explanation: "It looks like bubbles on the tyre surface and reduces grip." },
  { id: 'q48', question: "What is 'Graining'?", options: ["Making flour", "Tyre damage where bits of rubber peel off", "A sandstorm"], correctAnswer: 1, explanation: "It happens when tyres slide across the track, making the surface rough." },
  { id: 'q49', question: "What is a 'Flat Spot'?", options: ["A flat car battery", "Damage from locking a wheel under braking", "A parking spot"], correctAnswer: 1, explanation: "It causes heavy vibrations and can damage the car's suspension." },
  { id: 'q50', question: "What is the 'Podium'?", options: ["A type of flower", "The top 3 winners' platform", "The driver's podium"], correctAnswer: 1, explanation: "The traditional celebration for the top three finishers." }
];
