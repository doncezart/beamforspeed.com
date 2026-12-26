import airCall from './audio/air.mp3';
import boxCall from './audio/box.mp3';
import escapedCall from './audio/escaped.mp3';
import pursuitCall from './audio/pursuit.mp3';
import sideRoadsCall from './audio/side-roads.mp3';
import carBarstow from './images/car-barstow.webp';
import car200bx from './images/car-200bx.webp';
import carCovet from './images/car-covet.webp';
import carMarshal from './images/car-marshal.webp';
import career from './images/career.webp';
import freeplay from './images/freeplay.webp';
import mapCoastStill from './images/map-coast.webp';
import mapItalyStill from './images/map-italy.webp';
import mapUtahStill from './images/map-utah.webp';
import police from './images/police.webp';
import empStill from './images/emp.webp';
import ramStill from './images/ram.webp';
import sideRoadStill from './images/side-road.webp';
import spikesStill from './images/spikes.webp';
import paintBlack from './images/paint-black.webp';
import paintGreen from './images/paint-green.webp';
import paintIce from './images/paint-ice.webp';
import paintMidnight from './images/paint-midnight.webp';
import paintOrange from './images/paint-orange.webp';
import paintPurple from './images/paint-purple.webp';
import paintRed from './images/paint-red.webp';
import paintWhite from './images/paint-white.webp';
import paintYellow from './images/paint-yellow.webp';
import emp from './video/emp.mp4';
import mapCoast from './video/map-coast.mp4';
import mapCoastSmall from './video/map-coast-small.mp4';
import mapItaly from './video/map-italy.mp4';
import mapItalySmall from './video/map-italy-small.mp4';
import mapUtah from './video/map-utah.mp4';
import mapUtahSmall from './video/map-utah-small.mp4';
import ram from './video/ram.mp4';
import sideRoad from './video/side-road.mp4';
import spikes from './video/spikes.mp4';

/** The project on GitHub. */
export const repoUrl = 'https://github.com/doncezart/beamforspeed';

/** The ZIP of the newest version. */
export const downloadUrl = `${repoUrl}/archive/refs/heads/main.zip`;

/** The page of the mod in the mod repository of BeamNG. Set it when the mod is there: the install part then offers it first. */
export const modPageUrl: string | null = null;

/** The folder that the mod is copied into. */
export const installPath = '%LOCALAPPDATA%\\BeamNG\\BeamNG.drive\\current\\mods\\unpacked';

/** The address of the site, such as 'https://example.com'. Discord and others need it to show the picture of a link. */
export const siteUrl: string | null = null;

/** The links at the top, in the order of the page. */
export const nav = [
	{ href: '/#police', label: 'Police' },
	{ href: '/#escape', label: 'Escape' },
	{ href: '/#races', label: 'Races' },
	{ href: '/#city', label: 'City' },
	{ href: '/#career', label: 'Career' },
	{ href: '/wiki', label: 'Wiki' }
];

/** The strip below the first picture. */
export const facts = [
	{ name: 'Heat levels', value: '10' },
	{ name: 'Kinds of race', value: '7' },
	{ name: 'Road events', value: '14' },
	{ name: 'Radio clips', value: '2,000+' }
];

/** What runs through the ticker: lines from the police radio of the mod. */
export const radio = [
	'Command: Side roads closing ahead',
	'Alpha One: Alpha Two, take the front',
	'Command: You are clear to pit',
	'Air One: Suspect in sight from above',
	'Command: Received. Units, mind the strip',
	'Air One: It went under cover'
];

export type Mode = { name: string; text: string; image: string; alt: string; route: string; data: [string, string][] };

/** `route` is the white line over the picture, drawn on 200 x 130. */
export const modes: Mode[] = [
	{
		name: 'Freeplay',
		text: 'Any car, any map. Play for points.',
		image: freeplay,
		alt: 'An orange coupe slides through a bend above the sea in the evening sun',
		route: 'M30 112 72 60 64 34Q62 18 78 16L112 10Q128 8 126 24L120 50Q118 62 130 66L172 80Q186 86 178 98 172 108 158 104L104 92Q92 90 84 98L58 120Q46 128 30 112Z',
		data: [['Car', 'Any'], ['Map', 'Any'], ['Goal', 'Points']]
	},
	{
		name: 'Career',
		text: 'Start with a cheap car. Earn money, cars and a crew.',
		image: career,
		alt: 'A worn green hatchback with its bonnet open under the lamp of a small garage',
		route: 'M22 70Q18 30 56 26L92 30Q104 32 108 44 112 56 126 52L150 44Q176 38 180 62 182 84 160 92L120 104Q106 108 98 98 90 86 76 92L52 102Q26 108 22 70Z',
		data: [['You start with', '$1,500'], ['Saves', '3'], ['State', 'Beta']]
	},
	{
		name: 'Police RTS',
		text: 'Command the police from above.',
		image: police,
		alt: 'Five police cars close in on an orange car at a crossing, seen from above',
		route: 'M24 24H92V52H132V20H178V72H146V108H64V80H24Z',
		data: [['View', 'From above'], ['State', 'Planned']]
	}
];

/** Three maps of the game, each with a film. `at` and `phone` say which part always stays in the picture. */
export const maps = [
	{ name: 'Italy', text: 'Villages, tight streets and a long coast road.', film: mapItaly, small: mapItalySmall, image: mapItalyStill, alt: 'Two Italian police cars chase the orange coupe on a coast road by day', at: '50% 50%', phone: '52% 50%' },
	{ name: 'Utah', text: 'Long desert roads with nowhere to hide.', film: mapUtah, small: mapUtahSmall, image: mapUtahStill, alt: 'Two sheriff cars chase the orange coupe on a dirt road through a red canyon', at: '50% 50%', phone: '40% 50%' },
	{ name: 'West Coast USA', text: 'City, highway and hills. The best place to start.', film: mapCoast, small: mapCoastSmall, image: mapCoastStill, alt: 'The orange coupe flies over the crest of a city street, two police cars behind it', at: '50% 50%', phone: '55% 50%' }
];

export type Car = { name: string; power: string; drive: string; image: string };

/** The four cars a career can start with, in the order of the game. */
export const cars: Car[] = [
	{ name: 'Ibishu Covet', power: '108 hp', drive: 'Front wheels', image: carCovet },
	{ name: 'Ibishu 200BX', power: '145 hp', drive: 'Rear wheels', image: car200bx },
	{ name: 'Gavril Barstow', power: '186 hp', drive: 'Rear wheels', image: carBarstow },
	{ name: 'Gavril Grand Marshal', power: '223 hp', drive: 'Rear wheels', image: carMarshal }
];
export const startMoney = '$1,500';

export const steps = [
	{ title: 'Download the ZIP', text: 'Get it from GitHub and unpack it.' },
	{ title: 'Copy one folder', text: 'Put the folder “policecommand” here:', path: installPath },
	{ title: 'Play', text: 'Switch off the game’s own traffic. In the main menu, click Beam for Speed.' }
];

/** What each heat level brings. `cars` is the most police cars at once. */
export const heats = [
	{ name: 'Routine stop', cars: 2, news: 'Pull over, pay the fine, drive on.' },
	{ name: 'Fleeing suspect', cars: 2, news: 'People phone in where you are.' },
	{ name: 'Reckless driver', cars: 5, news: 'They ram, box you in and block the road.' },
	{ name: 'Dangerous driver', cars: 6, news: 'Two interceptors can wait ahead.' },
	{ name: 'Full pursuit', cars: 7, news: 'PIT, spike strips and the grappler.' },
	{ name: 'Major pursuit', cars: 8, news: 'The helicopter joins.' },
	{ name: 'Public danger', cars: 10, news: 'EMP. Side roads close before a roadblock.' },
	{ name: 'All units', cars: 11, news: 'Cars from side roads hit harder.' },
	{ name: 'Top priority', cars: 12, news: 'Bridges are blocked too.' },
	{ name: 'Everything we have', cars: 14, news: 'Heavy units come at you head-on.' }
];

/** Something the police do. `film` runs while it is on the screen. */
export type Threat = { title: string; heat: number; text: string; beat: string; image: string; film: string };

export const ramming: Threat = { title: 'They ram you', heat: 3, text: 'A car with a push bar hits you from behind.', beat: 'Change lane or accelerate.', image: ramStill, film: ram };
export const sideAttack: Threat = { title: 'Out of a side road', heat: 3, text: 'A heavy car waits there with its lights off. It arrives when you do.', beat: 'You hear a dark horn first. Brake hard or turn off.', image: sideRoadStill, film: sideRoad };
export const spikeStrip: Threat = { title: 'Spikes', heat: 5, text: 'One strip, flat tyres. Pale arrows on the road show the free lane.', beat: 'Take the free lane.', image: spikesStill, film: spikes };
export const empCar: Threat = { title: 'EMP', heat: 7, text: 'One bump, and your engine and lights are off for 2 seconds.', beat: 'Keep your distance.', image: empStill, film: emp };

/** Real clips from the police radio of the mod, in the order of a chase. */
export const radioClips = [
	{ who: 'Alpha One', line: 'In pursuit. Vehicle is not stopping.', sound: pursuitCall },
	{ who: 'Command', line: 'Side roads closing ahead.', sound: sideRoadsCall },
	{ who: 'Bravo One', line: 'Suspect is contained. Slow it down.', sound: boxCall },
	{ who: 'Air One', line: 'Visual on the suspect vehicle.', sound: airCall },
	{ who: 'Command', line: 'Contact lost. Pursuit ended.', sound: escapedCall }
];

export const powers = [
	{ name: 'Oil', text: 'Cars behind you lose their grip.' },
	{ name: 'Smoke', text: 'The police behind you see nothing.' },
	{ name: 'Jammer', text: 'Their radio is dead for 12 seconds.' },
	{ name: 'Pulse', text: 'Police cars around you lose their engine.' }
];

/** The seven kinds of race. The prize is for equal cars. */
export const races = [
	{ name: 'Sprint', text: 'First at the finish', prize: '$300 to $640' },
	{ name: 'Long run', text: 'All checkpoints, then the finish', prize: '$935 to $1,500' },
	{ name: 'Catch him', text: 'Pass before the finish', prize: '$375 to $595' },
	{ name: 'Take the lead', text: 'Get in front and stay there', prize: '$270' },
	{ name: 'Lose him', text: 'Get 300 m away', prize: '$320' },
	{ name: 'Stay on him', text: 'Do not let the other car go', prize: '$340' },
	{ name: 'Top speed', text: 'Fastest on a long straight', prize: 'About $190' }
];
/** Four of the road events. The others are in the wiki. */
export const events = [
	{ name: 'Manhunt', text: 'Stop the car the police chase.', pay: '$350' },
	{ name: 'Stolen car', text: 'Follow it unnoticed.', pay: '$300' },
	{ name: 'Drunk driver', text: 'Box the car in.', pay: '$250' },
	{ name: 'Breakdown', text: 'Push the car off the road.', pay: '$120' }
];

/** Money transports, from small to big, with the most you can get. */
export const heists = [
	{ name: 'Cash van', pay: '$1,500' },
	{ name: 'Guarded cash van', pay: '$2,800' },
	{ name: 'Bank convoy', pay: '$6,500' },
	{ name: 'Heavy bank convoy', pay: '$13,000' },
	{ name: 'Federal convoy', pay: '$28,000' }
];
/** Four of the eight people. The others are in the wiki. */
export const crew = [
	{ name: 'Decoy', text: 'Half of the police follow another car.', pay: '$900' },
	{ name: 'Hacker', text: 'Kills the police radio.', pay: '$700' },
	{ name: 'Mechanic', text: 'Waits up the road and repairs your car.', pay: '$600' },
	{ name: 'Runner', text: 'Brings another car of yours. The chase ends.', pay: '$1,100' }
];

/** From number 10 to number 1. */
export const rivals = [
	{ name: 'Mara Quill', car: 'Ibishu 200BX', stake: '$600' },
	{ name: 'Dutch', car: 'Gavril Barstow', stake: '$1,000' },
	{ name: 'Sol', car: 'Hirochi Sunburst', stake: '$1,600' },
	{ name: 'Nell Harrow', car: 'Bruckell Nine', stake: '$2,400' },
	{ name: 'Rook', car: 'ETK K-Series', stake: '$3,500' },
	{ name: 'Idris Vane', car: 'Cherrier Vivace', stake: '$5,000' },
	{ name: 'The Twins', car: 'Bruckell Bastion', stake: '$7,000' },
	{ name: 'Juno Reyes', car: 'Hirochi SBR4', stake: '$10,000' },
	{ name: 'Halden', car: 'ETK K-Series', stake: '$15,000' },
	{ name: 'Vera Kade', car: 'Civetta Bolide', stake: '$25,000' }
];

/** The tuned car in other colours. */
export const paints = [
	{ name: 'Orange', colour: '#ff7a2f', image: paintOrange },
	{ name: 'Red', colour: '#d0141f', image: paintRed },
	{ name: 'Yellow', colour: '#ffc21c', image: paintYellow },
	{ name: 'Green', colour: '#14693c', image: paintGreen },
	{ name: 'Ice blue', colour: '#86cbea', image: paintIce },
	{ name: 'Midnight blue', colour: '#20388f', image: paintMidnight },
	{ name: 'Purple', colour: '#66309f', image: paintPurple },
	{ name: 'White', colour: '#eef0f2', image: paintWhite },
	{ name: 'Black', colour: '#2c2d31', image: paintBlack }
];
