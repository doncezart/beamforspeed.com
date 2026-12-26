/* The text of the wiki. The source is docs/How it works.md of the mod. If a number changes there, change it here. */
import type { IconName } from './icons.js';
import build from './images/build.webp';
import career from './images/career.webp';
import chase from './images/chase.webp';
import empStill from './images/emp.webp';
import escape from './images/escape.webp';
import race from './images/race.webp';
import ramStill from './images/ram.webp';
import sideRoad from './images/side-road.webp';
import spikesStill from './images/spikes.webp';
import { downloadUrl, installPath, modPageUrl } from './site.js';
import emp from './video/emp.mp4';
import ram from './video/ram.mp4';
import sideRoadFilm from './video/side-road.mp4';
import spikes from './video/spikes.mp4';

export type Block =
	| { kind: 'text'; text: string }
	/** Up to four numbers that matter most. */
	| { kind: 'facts'; rows: [name: string, value: string][] }
	| { kind: 'list'; rows: [name: string, text: string][] }
	| { kind: 'steps'; rows: string[] }
	| { kind: 'table'; head: string[]; rows: string[][] }
	/** What to do against it. */
	| { kind: 'beat'; text: string }
	/** Details that stay closed until somebody wants them. */
	| { kind: 'more'; title: string; blocks: Block[] };

export type Topic = {
	id: string;
	title: string;
	/** One or two sentences that are enough for most readers. */
	lead: string;
	blocks: Block[];
	/** A short label beside the title, such as the heat level. */
	tag?: string;
	image?: string;
	alt?: string;
	film?: string;
	/** Ids of related topics. */
	see?: string[];
};
export type Chapter = { id: string; title: string; icon: IconName; text: string; police?: boolean; topics: Topic[] };

const text = (t: string): Block => ({ kind: 'text', text: t });
const facts = (...rows: [string, string][]): Block => ({ kind: 'facts', rows });
const list = (...rows: [string, string][]): Block => ({ kind: 'list', rows });
const steps = (...rows: string[]): Block => ({ kind: 'steps', rows });
const table = (head: string[], ...rows: string[][]): Block => ({ kind: 'table', head, rows });
const beat = (t: string): Block => ({ kind: 'beat', text: t });
const more = (title: string, ...blocks: Block[]): Block => ({ kind: 'more', title, blocks });

export const chapters: Chapter[] = [
	{
		id: 'basics',
		title: 'Basics',
		icon: 'play',
		text: 'Install it, pick a mode, learn the keys.',
		topics: [
			{
				id: 'installing',
				title: 'Install',
				lead: 'Needs BeamNG.drive 0.41. The mod is in beta.',
				blocks: [
					...(modPageUrl ? [text('Easiest: subscribe to Beam for Speed in the game’s own mod repository. By hand:')] : []),
					steps(
						'Download the ZIP from GitHub and unpack it.',
						`Copy the folder “policecommand” into ${installPath}`,
						'Switch off the game’s own traffic. The mod brings its own.',
						'In the main menu, click Beam for Speed, then Play.'
					),
					list(
						['First start', 'Takes longer. The shapes of the traffic cars are read once.'],
						['Missing sounds', 'The GitHub version leaves out sounds whose licences do not allow sharing. The mod runs without them.']
					)
				]
			},
			{
				id: 'round',
				title: 'How a round goes',
				lead: 'Drive around, get into trouble, get away.',
				blocks: [
					steps(
						'Free driving. Find races, events, jobs and garages. Good driving pays small rewards.',
						'Trouble. A patrol sees an offence, or somebody you hit calls the police.',
						'Heat 1 and 2. They want you to stop and pay a fine.',
						'Heat 3 to 10. They stop you by force.',
						'The end. You get away and earn money, or you are busted and pay.'
					)
				],
				see: ['levels', 'payouts']
			},
			{
				id: 'modes',
				title: 'Game modes',
				lead: 'Freeplay is for a quick drive. Career keeps your money and cars.',
				blocks: [
					table(
						['', 'Freeplay', 'Career (beta)'],
						['You earn', 'Points, from 0', 'Dollars, from $1,500'],
						['Cars', 'Any, swap while driving', 'Your own'],
						['Saved', 'Only your last choice', '3 saves'],
						['Tuning parts', 'Free', 'Cost money'],
						['Jobs, rivals, car heat', 'No', 'Yes'],
						['Fine when busted', 'All of it, even below 0', 'At most half of your money']
					),
					text('Police RTS, where you command the police from above, is planned. It is locked in the menu.')
				],
				see: ['rules', 'new-career']
			},
			{
				id: 'rules',
				title: 'Arcade and Realistic',
				lead: 'Two sets of rules for Freeplay. Career always runs with Arcade.',
				blocks: [
					table(
						['', 'Arcade', 'Realistic'],
						['Reset and teleport', 'Yes', 'No'],
						['Swap or take cars', 'Yes', 'No'],
						['Broken car', 'Reset, garage or mechanic', 'Garage or mechanic']
					),
					text('Police, prices, traffic and rewards are the same in both. You can switch in the pause menu.')
				]
			},
			{
				id: 'keys',
				title: 'Keys',
				lead: 'You can change them all in the game’s controls menu.',
				blocks: [
					table(
						['Key', 'What it does'],
						['G', 'Hold: nitrous'],
						['T', 'Hold: do what the screen says. Tap: directions, or ask a racer for a race'],
						['Y', 'Use the picked power'],
						['U', 'Pick the next power. Beside a racer: pick the kind of race'],
						['O', 'Phone'],
						['[', 'Pick a switch of your car, such as ESC or 4WD'],
						[']', 'Change that switch'],
						['K', 'Beam for Speed window']
					),
					more(
						'What T does, and when',
						table(
							['Hold T to', 'Where'],
							['Refuel or charge', 'Stopped at a pump that fits the car'],
							['Repair, respray, tune', 'Stopped in a garage'],
							['Take a job', 'Stopped at the marker'],
							['Exchange insurance', 'Stopped within 25 m of the car you hit'],
							['Order fuel', 'Tank empty and stopped'],
							['Quit a race', 'In a race']
						),
						text('Each tap leads to the nearest place of the next kind: gas station, repair garage, respray garage, job, off.')
					)
				]
			},
			{
				id: 'phone',
				title: 'Phone',
				lead: 'O opens it while you drive. Tap T for the next row, hold T to take it.',
				blocks: [
					list(
						['Call the mechanic', 'Puts your car in the nearest repair garage, whole. $150 plus the repair. Not in a chase.'],
						['Ways', 'Directions to a garage or a gas station.'],
						['Find a racer', 'Leads you to the nearest one within 2.5 km.'],
						['Call the crew', 'The people who help you.'],
						['Rivals', 'Career only.'],
						['Start a chase', 'Freeplay only. Pick heat 3, 5, 7 or 10.'],
						['Another car', 'Freeplay with Arcade rules only.']
					)
				],
				see: ['crew', 'rivals', 'finding']
			},
			{
				id: 'screen',
				title: 'Reading the screen',
				lead: 'Map bottom left, speedometer bottom right, heat at the top. Dangers stand on a ring around the screen, in the direction they come from.',
				blocks: [
					list(
						['Pursuit', 'They see you.'],
						['Losing them', 'Nobody has seen you for 1.8 s.'],
						['Searching', 'They lost you and look for you.'],
						['Cooldown', 'They are about to give up.'],
						['Laying low', 'You are in a hideout.'],
						['Spotted', 'Somebody told them where you are.'],
						['Get moving', 'You are about to be arrested.']
					),
					more(
						'Marks on the map',
						table(
							['Mark', 'Meaning'],
							['White arrow', 'You'],
							['Red arrow', 'Police car in the chase. Flashing: it attacks'],
							['Red bar or zigzag', 'Roadblock or spike strip'],
							['Red cones', 'What each police car sees while they search'],
							['Red dashed circle', 'The area they search'],
							['Light blue circle', 'Hideout'],
							['Police lights with a circle', 'Patrol. The circle is how far it notices you'],
							['White signs', 'Gas, repair, respray, job, race, event'],
							['Orange signs', 'Where you are going']
						)
					)
				]
			},
			{
				id: 'maps',
				title: 'Maps',
				lead: 'Every map with enough roads works, mod maps too. West Coast USA is the best place to start.',
				blocks: [
					more(
						'The maps of the game',
						table(
							['Map', 'What to expect'],
							['West Coast USA', 'City, highway and hills'],
							['Italy', 'Villages, tight streets and a long coast road'],
							['East Coast USA', 'Small towns and fast country roads'],
							['Utah', 'Long desert roads with nowhere to hide'],
							['Jungle Rock Island', 'Narrow roads through the jungle'],
							['Industrial', 'Small. Tight corners between factories'],
							['Automation Test Track', 'Wide, fast roads and a race track'],
							['Snowy Mountain', 'Snow and mountain roads'],
							['Johnson Valley', 'Dirt tracks across the desert'],
							['Driver Training', 'A small training ground'],
							['Small Island', 'One small island, few ways out'],
							['Hirochi Raceway', 'A race track. Few roads to get lost on']
						)
					)
				]
			},
			{
				id: 'performance',
				title: 'Performance',
				lead: 'All cars are made once, behind the loading screen. When the frame rate drops, the mod removes cars nobody sees.',
				blocks: [
					facts(['Fewer cars below', '41 fps'], ['More again above', '48 fps'], ['Memory for all police cars', 'about 6 GB']),
					text('With less memory there are fewer police cars, but never fewer than 9.')
				]
			}
		]
	},
	{
		id: 'law',
		title: 'Heat and the law',
		icon: 'heat',
		text: 'What gets you into trouble, and how much of it.',
		police: true,
		topics: [
			{
				id: 'levels',
				title: 'Ten heat levels',
				lead: 'Heat decides how many police cars come, which ones, and what they may do.',
				blocks: [
					table(
						['Heat', 'Name', 'Police cars', 'New at this level'],
						['1', 'Routine stop', '2', 'Pull over and pay'],
						['2', 'Fleeing suspect', '2', 'People phone in where you are'],
						['3', 'Reckless driver', '5', 'Ramming, boxing in, roadblocks, cars from side roads'],
						['4', 'Dangerous driver', '6', 'Two interceptors can wait ahead'],
						['5', 'Full pursuit', '7', 'PIT, spike strips, grappler, pursuit cars'],
						['6', 'Major pursuit', '8', 'Helicopter, roadblocks with two cars'],
						['7', 'Public danger', '10', 'EMP, closed side roads, supercar'],
						['8', 'All units', '11', 'Side road cars hit harder'],
						['9', 'Top priority', '12', 'Bridges and narrow roads are blocked too'],
						['10', 'Everything we have', '14', 'Heavy units that come head-on']
					),
					text('The number is the most at once. It includes cars that wait ahead or stand in a roadblock.'),
					more(
						'How often things come',
						table(
							['Heat', 'Roadblock', 'Side road car', 'Spike strip', 'New car for a lost one'],
							['3', '65 s', '70 s', 'None', '9 s'],
							['4', '48 s', '58 s', 'None', '8 s'],
							['5', '34 s', '48 s', '110 s', '7 s'],
							['6', '30 s', '42 s', '100 s', '6 s'],
							['7', '26 s', '36 s', '90 s', '5 s'],
							['8', '23 s', '31 s', '78 s', '4 s'],
							['9', '20 s', '27 s', '66 s', '3 s'],
							['10', '17 s', '24 s', '60 s', '2 s']
						),
						text('Average times. None of them come while you drive under 32 km/h, are off the road, or are hidden.')
					)
				]
			},
			{
				id: 'offences',
				title: 'Offences',
				lead: 'A patrol must see it: within 100 m, with nothing in between. The circle around a patrol on the map shows its range.',
				blocks: [
					facts(['Speeding, from', '$60'], ['Red light', '$120'], ['Hit a car, from', '$150'], ['Hit a police car, from', '$400']),
					text('Doing the same again costs 50 % more each time, up to four times. Worse offences start the chase at a higher heat.'),
					more(
						'All offences and fines',
						table(
							['Offence', 'When', 'Fine'],
							['Speeding', '20 / 40 / 80 % over the limit', '$60 / $130 / $260'],
							['Red light', 'Faster than 11 km/h', '$120'],
							['Wrong side', 'For 3.5 / 9 s', '$140 / $220'],
							['Reckless driving', 'Slides, jumps, speeding on the wrong side', '$200 / $320'],
							['Street racing', '20 % over the limit in a race', '$300'],
							['Did not stop', 'Driving on at heat 1 or 2', '$200'],
							['Hit a car', 'By force', '$150 / $300 / $500'],
							['Hit and run', 'You leave while somebody calls', '$350'],
							['Hit a police car', 'By force', '$400 / $550 / $700'],
							['Damaged property', 'You knock things over', '$100 / $200'],
							['Robbery', 'You open a money transport', '$900'],
							['Revving at the police', 'About 5 s beside a slow patrol', '$80']
						)
					),
					more(
						'What they forgive',
						list(
							['A warning', 'For small things there is a 50 % chance of a warning only, once in 3 minutes.'],
							['After a stop', 'Small offences are free for 10 s.'],
							['Nudges', 'Touches under 11 km/h never count.']
						)
					)
				],
				see: ['crash', 'car-heat']
			},
			{
				id: 'traffic-stop',
				title: 'Traffic stop',
				tag: 'Heat 1 and 2',
				lead: 'Nobody touches your car. Stop, wait for the officer, pay the ticket and drive on.',
				blocks: [
					steps(
						'One or two patrol cars follow with lights and siren. The display shows the fine.',
						'Stop within 45 m of a police car.',
						'Wait 6 s for the officer.',
						'Pay. The most is $1,000, and in Career never more than half of your money.'
					),
					list(
						['Drive on', 'After 9 s it counts as not stopping. The heat rises.'],
						['Leave while the officer writes', 'The heat rises even more.'],
						['Hide', 'They give up after 10 s without seeing you at heat 1, 20 s at heat 2. Not after serious offences.']
					)
				]
			},
			{
				id: 'speed-gun',
				title: 'Speed guns',
				lead: 'Now and then a patrol car stands beside a fast road and measures. Half of them are unmarked and not on the map.',
				blocks: [
					facts(['Measures from', '250 m'], ['Unmarked, from', '150 m'], ['Time to slow down', '3 s']),
					beat('Your radar detector plays its laser sound. Brake at once and they let you go.')
				],
				see: ['detector']
			},
			{
				id: 'heat-changes',
				title: 'How heat rises and falls',
				lead: 'Being seen, driving fast and fighting back raise it. Hiding lowers it.',
				blocks: [
					table(
						['Raises it', 'Lowers it'],
						['Ramming police cars and taking them out', 'Nobody sees you for 10 s. After 30 s it falls faster'],
						['Dodging spikes, passing roadblocks, breaking out of a box', 'Driving under 47 km/h for more than 12 s'],
						['More than 101 km/h while they see you', 'The insider of your crew']
					),
					text('Speed alone takes about 10 minutes from heat 3 to 10.')
				],
				see: ['crew']
			},
			{
				id: 'busted',
				title: 'Busted',
				lead: 'Stand still near the police and the arrest meter fills. Nobody has to touch you.',
				blocks: [
					table(['Police within 25 m', 'Time until busted'], ['1 car', '8 s'], ['2 cars', '6 s'], ['3 or more', '4.5 s']),
					beat('Move. A full meter needs 4 s of driving to empty. Once you are busted, driving off does not help.')
				]
			},
			{
				id: 'payouts',
				title: 'Fines and payouts',
				lead: 'The higher the heat you reached, the more an escape pays and a bust costs.',
				blocks: [
					list(
						['Escaped', '$150 for each heat level, plus $2 for each second. Most: $3,300.'],
						['Busted', '$200, plus $100 for each heat level. In Career never more than half of your money.']
					),
					more(
						'By heat',
						table(
							['Highest heat', 'Escape after 2 min', 'After 5 min', 'After 15 min', 'Busted'],
							['1', '$390', '$750', '$1,950', '$300'],
							['3', '$690', '$1,050', '$2,250', '$500'],
							['5', '$990', '$1,350', '$2,550', '$700'],
							['7', '$1,290', '$1,650', '$2,850', '$900'],
							['10', '$1,740', '$2,100', '$3,300', '$1,200']
						),
						text('Freeplay uses the same numbers in points.')
					)
				]
			}
		]
	},
	{
		id: 'tactics',
		title: 'Police tactics',
		icon: 'police',
		text: 'What they do, how you notice it, how you beat it.',
		police: true,
		topics: [
			{
				id: 'teams',
				title: 'Teams',
				lead: 'They work in teams of up to four, called Alpha, Bravo, Charlie and Delta. Each has a leader who gives orders on the radio.',
				image: chase,
				alt: 'Three police cars behind the orange coupe on a bridge at night',
				blocks: [
					list(
						['Careful officers', 'Keep their distance and take few risks.'],
						['Steady officers', 'Follow the plan.'],
						['Experienced officers', 'The best at PIT moves. They fake attacks.'],
						['Reckless officers', 'Follow closely, brake in front of you, squeeze through gaps.']
					),
					text('The longer a chase lasts, the harder and quicker they hit, up to the third minute.'),
					more(
						'What they learn about you',
						text('They remember your last 12 cases of each habit, also in the next chase.'),
						table(
							['Your habit', 'Their answer'],
							['The side you dodge to', 'The car in front already sits there'],
							['Braking hard with a car behind you', 'It keeps 3 m more distance'],
							['The way you turn at junctions', 'Cars that cut you off go there'],
							['The side you pass roadblocks on', 'The roadblock closes that side']
						)
					)
				]
			},
			{
				id: 'ram',
				title: 'Ram and side push',
				tag: 'From heat 3',
				lead: 'A car with a push bar hits your tail, or a car beside you leans on your door until you leave the road.',
				image: ramStill,
				film: ram,
				blocks: [
					list(['Warning', 'A mark on the ring when it is within 9 m.']),
					beat('Change lane or accelerate against a ram. Brake against a side push, and it slides past.')
				]
			},
			{
				id: 'turn-ram',
				title: 'Turn ram',
				tag: 'From heat 3',
				lead: 'You turn round in the road, and the nearest car goes for your front wheel at 36 to 50 km/h.',
				blocks: [beat('Turn in a side road or on open ground, or when they are more than 65 m away.')]
			},
			{
				id: 'boxing-in',
				title: 'Boxing in',
				tag: 'From heat 3',
				lead: 'One car in front, one beside you, one behind. Then all three brake together.',
				blocks: [
					list(['Warning', 'The leader names the places on the radio: “Alpha Two, take the front.”']),
					beat('Move before the third car is in place. Leave on the side without a car, or brake hard and turn.')
				]
			},
			{
				id: 'rolling-roadblock',
				title: 'Rolling roadblock',
				tag: 'From heat 3',
				lead: 'Two or three cars ahead drive side by side, move with you and get slower.',
				blocks: [beat('Pass before they are level, use the verge, or turn off.')]
			},
			{
				id: 'roadblocks',
				title: 'Roadblocks',
				tag: 'From heat 3',
				lead: 'Cars wait up the road, out of your sight. There are three kinds, and the display does not tell you if the gap will close.',
				blocks: [
					table(
						['Kind', 'What it does', 'Beat it'],
						['Static', 'Stands across part of the road', 'Take the open side'],
						['Anticipating', 'Drives into the gap 0.8 s before you arrive', 'Brake late and go behind it'],
						['Interceptor', 'Waits in one lane, then joins the chase at speed', 'Take the open lane, fast']
					),
					list(['Warning', '“Roadblock ahead” or “Interceptor ahead”, about 7 s before.'])
				]
			},
			{
				id: 'side-road',
				title: 'Side road attack',
				tag: 'From heat 3',
				lead: 'A heavy vehicle waits in a side road with its lights off and reaches the junction together with you.',
				image: sideRoad,
				film: sideRoadFilm,
				alt: 'A police SUV waits in a side road at night and hits the orange coupe at the crossing',
				blocks: [
					facts(['Top speed at heat 3', '59 km/h'], ['At heat 10', '81 km/h'], ['Aims at your side from heat 5', '60 %']),
					list(['Warning', 'A dark horn, then “From the left” or “From the right”.']),
					beat('Brake hard before the junction, or turn off.')
				]
			},
			{
				id: 'pit',
				title: 'PIT',
				tag: 'From heat 5',
				lead: 'A car puts its nose beside your rear wheel and turns in. You spin.',
				blocks: [
					list(['Your speed', 'They try it between 32 and 130 km/h.']),
					beat('Brake, or steer into it. Move over in front of the car and it becomes a simple ram.')
				]
			},
			{
				id: 'spikes',
				title: 'Spike strips',
				tag: 'From heat 5',
				lead: 'A strip covers up to two thirds of the road, mostly on your side. Every tyre that rolls over it goes flat.',
				image: spikesStill,
				film: spikes,
				blocks: [
					list(['Warning', 'The sound of chains, then the side and the distance from 700 m. Pale arrows show the free lane.']),
					beat('Drive through the free lane.')
				]
			},
			{
				id: 'grappler',
				title: 'Grappler',
				tag: 'From heat 5',
				lead: 'A net locks one of your rear wheels and a strap ties you to the police car for up to 6 s.',
				blocks: [
					list(
						['Warning', 'A ratchet that gets faster while it aims for 1.3 s.'],
						['Before it hits', 'Swerve out of line or change speed.'],
						['After the strap', 'The net falls off after 150 m or 10 s of driving, sooner if you tore the strap.']
					),
					beat('Weave hard, use nitrous, or brake until the strap is loose and floor it.')
				]
			},
			{
				id: 'helicopter',
				title: 'Helicopter',
				tag: 'From heat 6',
				lead: 'As long as Air 1 sees you, every police car knows where you are.',
				blocks: [
					facts(['Sees by day', '450 m'], ['At night', '320 m'], ['In the air for', '5 min'], ['Then away for', '2 min']),
					beat('Drive under a roof, a bridge or into a forest. It loses you after 1 to 4 s. Behind a tunnel it waits at the exit.')
				],
				see: ['sight']
			},
			{
				id: 'emp',
				title: 'EMP',
				tag: 'From heat 7',
				lead: 'One bump from behind and your engine, lights and nitrous are off for 2 s. Steering and brakes still work.',
				image: empStill,
				film: emp,
				blocks: [
					list(['Warning', 'Blue sparks on its push bar and a sound that rises as it charges.']),
					beat('Do not get bumped. Keep your distance, change lane or turn.')
				]
			},
			{
				id: 'funnel',
				title: 'Funnel',
				tag: 'From heat 7',
				lead: 'Up to two side roads are closed before a roadblock, so that you drive into it.',
				blocks: [
					list(['Warning', 'Command says on the radio that side roads are closing.']),
					beat('Take a track, a verge or open ground, or turn back.')
				]
			},
			{
				id: 'rammer',
				title: 'Rammer',
				tag: 'Heat 10',
				lead: 'A three-tonne unit comes straight at you. One in three times it is a pair, side by side.',
				blocks: [
					facts(['First one after', '20 s'], ['Then every', '45 to 72 s'], ['Top speed', '252 km/h']),
					list(['Warning', '“Rammer ahead” with the lane, 8 s before. No sound.']),
					beat('Change lane in the last second. With two, drive through the middle.')
				]
			},
			{
				id: 'fleet',
				title: 'Police cars',
				lead: 'From heat 3 their cars get more power, matched to yours. The higher the heat, the faster the fleet.',
				blocks: [
					list(
						['Knock them out', 'A hit of 9 g ends it for that crew. Light cars are thrown aside, heavy ones hardly feel you.'],
						['Replacements', 'A new car takes the place after 9 s at heat 3, after 2 s at heat 10.']
					),
					more(
						'The fleet',
						table(
							['Car', 'Heat', 'Power'],
							['Patrol cars', '1 to 6', '145 to 223 hp'],
							['Interceptor, also unmarked', '3 to 10', '369 hp'],
							['Patrol SUV', '3 to 8', '264 hp'],
							['Extended cab pickup', '3 to 10', '290 hp'],
							['Highway, muscle and sports cars', '5 to 10', '263 to 353 hp'],
							['Crew cab pickup, off-road SUV', '5 to 10', '440 hp'],
							['Heavy SUV and van', '5 to 10', '223 hp'],
							['Widebody interceptor', '7 to 10', '600 hp'],
							['Supercar', '7 to 10', '661 hp'],
							['Custom interceptor', '7 to 10', '715 hp'],
							['Armoured 4x4', '7 to 10', '292 hp']
						),
						text('Factory power. If your car has more than 250 hp per tonne, the fastest ones come earlier.')
					)
				]
			},
			{
				id: 'radio',
				title: 'Police radio',
				lead: 'You hear their orders and reports. Listen and you know the plan.',
				blocks: [
					facts(['Clips', 'about 2,290'], ['Voices', '14']),
					text('Command, the leaders, the members and Air 1 have their own voices. Your jammer silences them all.')
				]
			}
		]
	},
	{
		id: 'getaway',
		title: 'Getting away',
		icon: 'search',
		text: 'They only know what they see.',
		topics: [
			{
				id: 'sight',
				title: 'What they see',
				lead: 'Houses, hills and bridges block their sight. Forest shortens it by up to 80 %.',
				image: escape,
				alt: 'The orange coupe and a police car drive away over a dark bridge',
				blocks: [
					facts(['To the front', '280 m'], ['To the sides and back', '70 m'], ['Always within', '25 m']),
					text('Your smoke hides you from every car more than 9 m away.')
				],
				see: ['powers', 'helicopter']
			},
			{
				id: 'clock',
				title: 'The escape clock',
				lead: 'Nobody has seen you for a few seconds: you are lost and the clock starts. When it runs out, you got away.',
				blocks: [
					table(
						['Heat', 'Lost after', 'Clock', 'A caller sees you every'],
						['1', '6 s', '47 s', 'Never'],
						['3', '7 s', '61 s', '20 s'],
						['5', '9 s', '75 s', '15 s'],
						['7', '11 s', '89 s', '11 s'],
						['10', '14 s', '110 s', '7 s']
					),
					list(
						['Stay calm', 'People only phone when you drive faster than 54 km/h on a road, or 90 km/h off it.'],
						['Stand still', 'Where nobody sees you, the clock runs 1.2 times faster.'],
						['Do not get noticed', 'While a police car thinks it sees something, the clock stops.']
					)
				]
			},
			{
				id: 'search',
				title: 'The search',
				lead: 'Three to seven cars look for you around the place where they last saw you. The circle on the map grows from 120 to 450 m.',
				blocks: [
					list(
						['Best cover', 'Standing off the road under trees. They notice you slowest there.'],
						['Worst idea', 'Driving fast on a road.'],
						['Red cones', 'What each car sees. Stay out of them. Within 35 m they notice you from any side.']
					)
				]
			},
			{
				id: 'hideouts',
				title: 'Hideouts',
				lead: 'Two to four quiet places appear on the map once they have lost you. Inside, the clock runs 2.5 times faster.',
				blocks: [
					facts(['Appear after about', '7 s'], ['Distance', '250 to 1,300 m'], ['Size', '28 m around']),
					text('They are gone at once when the police see you again.')
				]
			},
			{
				id: 'other-ways',
				title: 'Other ways out',
				lead: 'You do not have to wait for the clock.',
				blocks: [
					list(
						['Respray', 'Drive into a respray garage when nobody has seen you for 3 s. The chase ends with the full payout.'],
						['Runner', 'Brings another car of your garage. The chase ends.'],
						['Decoy', 'Half of the police follow another car.']
					)
				],
				see: ['crew', 'garages']
			}
		]
	},
	{
		id: 'car',
		title: 'Your car',
		icon: 'nitro',
		text: 'Nitrous, powers, fuel and repairs.',
		topics: [
			{
				id: 'nitrous',
				title: 'Nitrous',
				tag: 'Hold G',
				lead: 'Every car has it. A full bar lasts 6 s and adds 40 to 65 % power.',
				blocks: [
					table(
						['Fills the bar', 'How much'],
						['Drift', '6.25 % per second'],
						['Wrong side of the road', '3.8 % per second'],
						['Near miss', '5 % at once'],
						['Fast driving, from 90 km/h', 'Up to 2.2 % per second'],
						['Just driving', '0.9 % per second']
					),
					text('Empty it completely and nothing fills it for 5 s.')
				]
			},
			{
				id: 'powers',
				title: 'Four powers',
				tag: 'U and Y',
				lead: 'Free, in every car and both modes. Charges come back by themselves, 2.5 times faster while you drift, pass close or drive against the traffic.',
				blocks: [
					table(
						['Power', 'What it does', 'Charges', 'One back after'],
						['Oil', 'Cars behind you lose their grip', '2', '24 s'],
						['Smoke', 'Police behind you see nothing', '2', '30 s'],
						['Jammer', 'The police radio is dead for 12 s', '1', '75 s'],
						['Pulse', 'Police cars within 17 m lose their engine for 2.4 s and are pushed away', '1', '55 s']
					),
					more(
						'What the jammer stops',
						list(
							['No new', 'Roadblocks, spike strips, side road cars, EMP or grappler.'],
							['Helicopter', 'Cannot report that it sees you.'],
							['Callers', 'Cannot get through. A running call is cut off after 6 s.'],
							['Still a danger', 'Cars that see you keep chasing you.']
						)
					)
				]
			},
			{
				id: 'garages',
				title: 'Garages',
				lead: 'Up to 9 on each map. Repairs work during a chase too, but do not end it.',
				blocks: [
					table(
						['Repair', 'Price'],
						['Tyres', '$50 for a flat one, $150 for a lost wheel'],
						['Engine', '$60 to $900'],
						['Brakes, steering, suspension, gearbox', '$40 to $450'],
						['Body', '$20 to $500'],
						['Everything', '12 % less than one by one'],
						['Respray', '$250, 12 colours']
					),
					list(['Mechanic', 'Comes by phone: $150 plus the repair. Your car stands whole in the nearest garage.'])
				],
				see: ['tuning', 'other-ways']
			},
			{
				id: 'fuel',
				title: 'Fuel',
				lead: 'A tank lasts 28 minutes of hard driving. Stop at a pump and hold T.',
				blocks: [
					facts(['Petrol, diesel', '$1.60 per litre'], ['Electricity', '$0.45 per kWh'], ['Empty to full', '9 s']),
					text('Empty on the road? Hold T for 6 s and somebody brings 10 % of a tank for $60 plus the fuel. In the K window you can set the tank to 10 to 60 minutes.')
				]
			},
			{
				id: 'detector',
				title: 'Radar detector',
				lead: 'Every car has one. It warns you of patrols that have a reason to care about you.',
				blocks: [
					list(
						['Beeps', 'A patrol within 300 m can see you. Faster means closer.'],
						['Steady tone', 'Closer than about 48 m.'],
						['Two tones', 'A speed gun measures you. Brake.']
					)
				],
				see: ['speed-gun']
			},
			{
				id: 'rewards',
				title: 'Driving rewards',
				lead: 'Good driving pays all the time. Mix tricks to raise the multiplier up to ×5. A crash loses everything unpaid.',
				blocks: [
					facts(['Another kind of trick', '+0.25'], ['Highest', '×5'], ['Chain ends after', '6 s']),
					more(
						'All tricks',
						table(
							['Trick', 'What you do', 'Pays'],
							['Near miss', 'Pass a car with less than 1 m of air', '5 to 17'],
							['Close call', 'The same with a police car that chases you', '9 to 24'],
							['Threaded', 'Between two cars', '17 to 25'],
							['Traffic weave', 'Pass 5 cars in 12 s', '16'],
							['Drift', 'At least 1 s and 15 m', 'Up to 70'],
							['Air time', '0.6 s or more', 'Up to 55'],
							['Long jump', '30 m or more', 'Up to 40'],
							['High speed', '200 km/h or more for 4 s', 'By the second'],
							['Wrong side', '4 s at 60 km/h or more', 'Up to 66'],
							['Clean run', 'Every 2 km without a touch', '12 to 24'],
							['Handbrake turn, 180, full turn', '75, 150, 330 degrees', '9, 15, 22'],
							['J-turn', 'Out of reverse', '18'],
							['Slipstream', '3 s behind a fast car', 'Up to 18'],
							['Two wheels', '1.5 s', 'Up to 32']
						),
						text('Dollars in Career, points in Freeplay, before the multiplier. The same trick at the same place pays less each time.')
					)
				]
			},
			{
				id: 'switches',
				title: 'Switches',
				tag: '[ and ]',
				lead: 'Change ESC, ABS, four-wheel drive, low range, differentials, launch control and drive modes without a menu.',
				blocks: [text('Only what your car really has is shown.')]
			}
		]
	},
	{
		id: 'racing',
		title: 'Street races',
		icon: 'race',
		text: 'One opponent, a rolling start, open roads.',
		topics: [
			{
				id: 'finding',
				title: 'Find a racer',
				lead: 'About every 14th driver races, in a faster car than the rest. A card beside the car compares it with yours.',
				image: race,
				alt: 'The orange coupe and a silver sports car side by side on a highway at dusk',
				blocks: [
					steps(
						'Drive beside a racer. The phone leads you to one.',
						'Tap T, honk or change your headlights.',
						'Press U before that if you want a certain kind of race.',
						'Stay close. Two short honks, a long one, go.'
					),
					text('Reckless racers may flash you from behind and ask themselves. You have 10 s to accept.')
				]
			},
			{
				id: 'race-kinds',
				title: 'Seven kinds',
				lead: 'The prize is for equal cars. Without a choice of yours, the racer picks one that fits the road.',
				blocks: [
					table(
						['Race', 'You win when you', 'Length', 'Prize'],
						['Sprint', 'Are first at the finish', '1.4 to 4 km', '$300 to $640'],
						['Long run', 'Pass 3 to 6 checkpoints and finish first', '4.5 to 8 km', '$935 to $1,500'],
						['Catch him', 'Pass the racer before the finish', '1.8 to 3.5 km', '$375 to $595'],
						['Take the lead', 'Get in front and stay there', '90 s', '$270'],
						['Lose him', 'Get 300 m away', '120 s', '$320'],
						['Stay on him', 'Never fall more than 80 m behind for long', '60 s', '$340'],
						['Top speed', 'Are the fastest on a long straight', 'From 800 m', 'About $190']
					)
				]
			},
			{
				id: 'prize',
				title: 'Prize',
				lead: 'A stronger opponent pays more, up to double. So does heavy traffic. A lost race costs nothing.',
				blocks: [
					facts(['Least', '$40'], ['Most', '$1,500'], ['Police at the finish', '+25 %'], ['Opponent wrecked or gave up', 'Half'])
				]
			},
			{
				id: 'race-rules',
				title: 'Rules',
				lead: 'Contact is allowed. Traffic and police stay on the road.',
				blocks: [
					list(
						['You lose', 'If you are busted, reset, change cars, stop for 12 s, or drive 500 m the wrong way.'],
						['You win early', 'If the opponent is wrecked, stuck or lost. Calm racers give up at heat 4.'],
						['Police', 'Racing is an offence, if they see it. A chase does not stop the race.'],
						['No rubber band', 'A racer behind you never gets more engine. One far ahead eases off a little.']
					)
				]
			}
		]
	},
	{
		id: 'world',
		title: 'The city',
		icon: 'event',
		text: 'Traffic, crashes, patrols and fourteen road events.',
		topics: [
			{
				id: 'traffic',
				title: 'Traffic',
				lead: 'The mod brings its own: 12 drivers for each kilometre of road, up to 130 cars around you. They obey lights, form queues and turn round when the road is blocked.',
				blocks: [
					table(
						['Driver', 'Share', 'What is different'],
						['Calm', '45 %', 'Keeps the lane'],
						['Nervous', '43 %', 'More distance, more honking, more braking'],
						['Helper', '6 %', 'May block your way for the police'],
						['Fan', '6 %', 'May block the police for you']
					),
					text('When you come fast, some make room, some brake, and many do nothing. A few react too late.')
				]
			},
			{
				id: 'patrols',
				title: 'Patrols',
				lead: 'One for each 4.5 km of road, 5 to 14 on a map. One comes near you every 15 to 60 s.',
				blocks: [text('In Career, a car the police know meets them more often.')],
				see: ['offences', 'car-heat']
			},
			{
				id: 'crash',
				title: 'When you hit somebody',
				lead: 'You have 12 to 26 s before the driver decides to call the police. Go back, stop within 25 m and hold T to exchange insurance.',
				blocks: [
					table(
						['Crash speed', 'Chance of a call', 'Price'],
						['20 km/h', 'About 20 %', '$80'],
						['40 km/h', 'About 50 %', '$210'],
						['60 km/h', 'About 80 %', '$430'],
						['80 km/h', 'Over 90 %', '$730']
					),
					list(
						['Your fault only', 'If the other driver hit you, nothing happens.'],
						['Leaving', 'More than 100 m away counts as hit and run if somebody calls.'],
						['The call', 'One or two patrols search the place for 2 to 3 minutes. If they see you, the chase starts.'],
						['Stop the call', 'Run your jammer for 6 s.']
					)
				]
			},
			{
				id: 'events',
				title: 'Road events',
				lead: 'Small stories you meet by chance. A new one can start every 25 to 60 s. All are optional. Stop beside them, touch or follow to take part.',
				blocks: [
					table(
						['Event', 'What you do', 'Reward'],
						['Broken down', 'Stop beside the car for 5 s', '$50 to $90'],
						['Breakdown', 'Push the car gently onto the shoulder', '$120'],
						['Stranded taxi', 'Drive the passenger on', '$100 + $150 per km'],
						['Accident', 'Drive the injured driver to the hospital', '$140 + $180 per km'],
						['Tow truck at work', 'Pass slower than 50 km/h', '$20'],
						['Traffic stop', 'Lure the patrol away', '$30'],
						['Manhunt', 'Stop the car the police chase', '$350'],
						['Drunk driver', 'Box the car in or ram it', '$250'],
						['Stolen car', 'Follow it unnoticed for 25 s', '$300']
					)
				],
				see: ['transports']
			},
			{
				id: 'transports',
				title: 'Money transports',
				lead: 'Rare and well guarded. Break the armour, load the bags, lose the police. You are paid only when you got away.',
				blocks: [
					table(
						['Transport', 'Loot', 'Guards', 'Heat'],
						['Cash van', '$900 to $1,500', 'None', '2 to 3'],
						['Guarded cash van', '$1,800 to $2,800', 'Patrol car', '2 to 4'],
						['Bank convoy', '$4,000 to $6,500', '1 or 2 patrol cars', '3 to 5'],
						['Heavy bank convoy', '$8,500 to $13,000', '2 patrol cars', '5 to 7'],
						['Federal convoy', '$18,000 to $28,000', '2 armoured 4x4', '10 at once']
					),
					more(
						'How a robbery goes',
						steps(
							'Hit the truck or its guards. The alarm goes and the truck flees.',
							'Ram it until the armour is gone, or hold it still for some seconds.',
							'Stand in the circle of light. The bags come in one by one, 5 to 15 s in all.',
							'Leave when you want. A part of the money is fine too.',
							'Lose the police. If you are busted, all of it is gone.'
						),
						text('A quick job and a car with little damage raise the loot.')
					)
				]
			},
			{
				id: 'aftermath',
				title: 'After a chase',
				lead: 'Some police cars go back on patrol, the others drive to the station. A tow truck collects the wrecks.',
				blocks: []
			}
		]
	},
	{
		id: 'careers',
		title: 'Career',
		icon: 'garage',
		text: 'From $1,500 to the fastest car in the city.',
		topics: [
			{
				id: 'new-career',
				title: 'A new career',
				lead: 'Pick a save, a map and one of four cars. You start at a garage with $1,500.',
				image: career,
				alt: 'A worn hatchback with an open bonnet in a small garage',
				blocks: [
					table(
						['First car', 'Power', 'Weight', '0 to 60 mph', 'Drive'],
						['Ibishu Covet', '108 hp', '1,066 kg', '9.1 s', 'Front'],
						['Ibishu 200BX', '145 hp', '1,301 kg', '8.5 s', 'Rear'],
						['Gavril Barstow', '186 hp', '1,626 kg', '8.5 s', 'Rear'],
						['Gavril Grand Marshal', '223 hp', '1,881 kg', '8.2 s', 'Rear']
					),
					text('There are no levels and no XP. Parts, cars, jobs and maps are open from the start.')
				]
			},
			{
				id: 'jobs',
				title: 'Jobs',
				lead: 'Stop at a job marker and hold T. Damage takes up to 60 % off the pay.',
				blocks: [
					table(
						['Job', 'Pay', 'For 2 km', 'Police'],
						['Courier', '$100 + $160 per km', '$420', 'No'],
						['Hot delivery', '$300 + $450 per km', '$1,200', 'Called on the way. Deliver unseen'],
						['Getaway', '$900 + $150 per km', '$1,200', 'Called at the pickup. Done when you escape']
					),
					text('A failed job costs nothing. A getaway also pays the normal escape money.')
				]
			},
			{
				id: 'own-cars',
				title: 'Your cars',
				lead: 'Your garage holds 12. Swap, buy and sell them at any repair garage. A car sells for half of what you paid.',
				blocks: [
					list(['Taken cars', 'You can take a car from the street. It is gone when you drive another one, unless you buy papers, from $600.']),
					more(
						'21 cars for sale',
						table(
							['Car', 'Price', 'Power', 'Drive'],
							['Ibishu Covet', '$2,800', '108 hp', 'Front'],
							['Ibishu 200BX', '$4,200', '145 hp', 'Rear'],
							['Gavril Grand Marshal', '$5,200', '223 hp', 'Rear'],
							['Ibishu 200BX GTz', '$7,800', '215 hp', 'Rear'],
							['Cherrier Vivace 230S', '$8,600', '230 hp', 'Front'],
							['Ibishu Pessima GTz', '$9,400', '232 hp', 'All'],
							['Ibishu Hopper Sport', '$9,900', '164 hp', 'Four'],
							['Ibishu Covet, custom', '$11,500', '311 hp', 'Front'],
							['Hirochi Sunburst Sport RS', '$14,000', '276 hp', 'All'],
							['Gavril Barstow Kingsnake', '$15,500', '338 hp', 'Rear'],
							['Ibishu 200BX, street tuned', '$17,000', '332 hp', 'Rear'],
							['Bruckell Bastion Sport GT', '$21,000', '488 hp', 'Rear'],
							['ETK K-Series kc6 360', '$23,500', '366 hp', 'Rear'],
							['Cherrier Vivace Ardente, tuned', '$28,000', '503 hp', 'All'],
							['Hirochi SBR4 TT AWD S2', '$33,000', '454 hp', 'All'],
							['Bruckell Nine Hotbeams', '$36,000', '522 hp', 'Rear'],
							['Bruckell Bastion Battlehawk', '$39,000', '717 hp', 'Rear'],
							['ETK K-Series kc8x ttSport+', '$47,000', '603 hp', 'All'],
							['Civetta Bolide 390 GT', '$62,000', '327 hp', 'Rear'],
							['Civetta Scintilla GTs', '$94,000', '661 hp', 'Rear'],
							['Civetta Bolide, top speed', '$118,000', '805 hp', 'Rear']
						)
					)
				]
			},
			{
				id: 'car-heat',
				title: 'Car heat',
				lead: 'The police remember each car, from 0 to 10. A hot car is recognised by patrols and starts its chases at a higher heat.',
				blocks: [
					table(
						['Cools it down', 'By', 'Price'],
						['New plates', 'Up to 45 of 100 points', '$150, plus $90 for each level'],
						['Respray', 'Up to 25 points', '$250'],
						['Leave it in the garage', '1.2 points a minute', 'Free'],
						['Busted', 'Half of all points', 'The fine']
					),
					text('Paint and plates only help if the car got hotter since the last time. Paint from the tuning garage does not help.'),
					more(
						'What each level means',
						table(
							['Level', 'Name', 'A chase starts at heat'],
							['1', 'Noticed', '1'],
							['2 to 3', 'Noticed, Familiar', '2'],
							['4', 'Familiar', '3'],
							['5 to 6', 'Known', '4'],
							['7', 'Wanted', '5'],
							['8', 'Wanted', '6'],
							['9', 'Hunted', '7'],
							['10', 'Most wanted', '8']
						),
						text('The start heat is the least you get. Patrols recognise the car from level 2.')
					)
				]
			},
			{
				id: 'rivals',
				title: 'Ten rivals',
				lead: 'Beat them from number 10 to number 1. Win and you get the stake and the car. Lose and you pay the stake.',
				blocks: [
					list(['To challenge one', 'Beat the rival before, win enough street races, reach the heat, and have the stake in cash. Then call from the phone.']),
					table(
						['No.', 'Rival', 'Car', 'Wins', 'Heat', 'Stake'],
						['10', 'Mara Quill', 'Ibishu 200BX', '2', '2', '$600'],
						['9', 'Dutch', 'Gavril Barstow', '4', '3', '$1,000'],
						['8', 'Sol', 'Hirochi Sunburst', '6', '4', '$1,600'],
						['7', 'Nell Harrow', 'Bruckell Nine', '8', '5', '$2,400'],
						['6', 'Rook', 'ETK K-Series', '10', '5', '$3,500'],
						['5', 'Idris Vane', 'Cherrier Vivace', '13', '6', '$5,000'],
						['4', 'The Twins', 'Bruckell Bastion', '16', '7', '$7,000'],
						['3', 'Juno Reyes', 'Hirochi SBR4', '20', '8', '$10,000'],
						['2', 'Halden', 'ETK K-Series', '24', '9', '$15,000'],
						['1', 'Vera Kade', 'Civetta Bolide', '30', '10', '$25,000']
					)
				]
			},
			{
				id: 'crew',
				title: 'Crew',
				lead: 'Eight people you call by phone. Two come along at the start, a third after 5 escapes, a fourth after 15.',
				blocks: [
					table(
						['Who', 'What they do', 'Price', 'Joins after'],
						['Lookout', 'Marks roadblocks and spikes within 1.5 km', '$350', 'Open'],
						['Mechanic', 'Waits up the road, repairs the car and fills the nitrous', '$600', 'Open'],
						['Hacker', 'Kills the police radio for 20 to 35 s', '$700', '2 escapes'],
						['Decoy', 'Half of the police follow another car', '$900', '3 escapes'],
						['Plate maker', 'New plates where you stand', '$800', '4 escapes'],
						['Runner', 'Brings another car of yours. The chase ends', '$1,100', '2 own cars'],
						['Lawyer', 'You pay 50 to 20 % of a big fine', '$500', '2 busts'],
						['Insider', 'Takes 2 or 3 levels off the heat, from heat 6', '$1,500', 'Heat 6']
					),
					text('Each one rests 200 s after a call. After 4 calls they cost 10 % less, after 12 calls 20 %. In Freeplay all eight are open and cost points.')
				]
			},
			{
				id: 'tuning',
				title: 'Tuning garage',
				lead: 'In every repair garage, not in a chase. See each part on the car before you pay for the whole basket.',
				image: build,
				alt: 'The orange coupe with a body kit and a big spoiler in a black hall',
				blocks: [
					list(
						['Looks', 'Paint in 24 colours and 6 finishes, vinyls, bumpers, hood, spoiler, body kit, lights, details, wheels.'],
						['Performance', 'Tyres, engine, turbo, exhaust, nitrous, gearbox, suspension, brakes, weight.'],
						['Setup', 'Sliders for ride height, alignment, gears and more. Free.'],
						['Yours for good', 'A part you bought is free for every car of the same model.']
					),
					text('Five bars show what a part changes: top speed, acceleration, handling, braking, toughness.')
				]
			},
			{
				id: 'saves',
				title: 'Saves',
				lead: 'Three slots, saved every 30 s and after each job, chase and garage visit.',
				blocks: [
					list(
						['Coming back', 'You stand where you stopped, with a whole car and a full tank.'],
						['Not saved', 'A running chase, race or job.'],
						['Change map', 'Your money and car come along.']
					)
				]
			}
		]
	}
];
