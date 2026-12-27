/* Finds and stories of the three worlds: 22 places, 66 finds, two chapters per world and one last chapter. Story only, no game rules.
   x and y: place on the picture in percent. need: the deed the game remembers (see ACH in play.html), or season_end.
   u: units that belong to a place, by role: the two places where the commanders of that role are seen. Every card has one place. */
window.PT_FINDS={ts:{
q:'What happened to the Nexus on Day 9?',lead:'The data city sealed itself behind a wall of light, and nobody can say who did it. Follow the trail through eight places. The Nexus is open to everyone. What you do in the game opens the rest.',
num:'Eight',roles:{army:[3,2],defense:[1,7],economy:[2,5],science:[0,4],diplomacy:[5,7],intel:[0,6],grand:[7]},
places:[
{k:'nexus',u:'cyber_cell,quantum_hacker,ghost_squad',i:0,lon:14,lat:27,need:null,finds:[
 {k:'mast',ic:'device',x:50.4,y:10,n:'The listening mast',c:'The light has a source. Look up, not down.',p:'A receiver, bolted to the very top of the spire and facing the sky. Its log has one entry for Day 9: signal received. The sender field is empty.'},
 {k:'badge',ic:'badge',x:48,y:70,n:'Badge number nine',c:'The southern causeway is the way home. Someone dropped something there.',p:'A night shift badge, number 9 of 9. Name: I. Varen. The other eight were handed in at the gate on the morning of Day 9. This one was left on the road.'},
 {k:'list',ic:'letter',x:34.5,y:33,n:'The duty list',c:'Across the water, left of the spire, an old building kept its own power.',p:'Nine names on a sheet of paper. Eight are ticked off as going home. Next to the ninth, in small neat letters: staying. Somebody has to close the door.'}],
 file:'Nobody broke into the Nexus. It was closed from the inside, by someone on the night shift.'},
{k:'grid',u:'militia,ew_drone,field_hospital',i:1,lon:-98,lat:41,need:'first_build',ask:'Start your first nation in Terrastate',finds:[
 {k:'meter',ic:'device',x:31,y:41,n:'The flat line',c:'The dry plateau in the west makes power from sunlight. One meter there has stopped.',p:'At 04:12 on Day 9 every meter on the Grid jumped, and this one went flat. A sticker on the glass says: do not repair. Do not ask.'},
 {k:'radio',ic:'letter',x:15,y:80,n:'Radio note, platform four',c:'Far out at sea, in the south-west, a platform still keeps a radio log.',p:'"Small boat, one person, no flag. Asked for fuel and today\'s date. Paid with a data city pass." Signed by a radio operator with nothing better to do.'},
 {k:'key1',ic:'key',x:65,y:39,n:'Key part 1',c:'The brightest lights gather around the great lakes.',p:'A flat metal tooth, the size of a thumb, in a bank box rented for one night. It is stamped with a 1. The box was paid for by I. Varen.'}],
 file:'She left the Nexus by boat, and she was carrying something she did not want to keep.'},
{k:'ironhaven',u:'tank,titan_mech',i:2,lon:113,lat:33,need:'capture',ask:'Capture a region in Terrastate',finds:[
 {k:'photo',ic:'photo',x:18.5,y:60,n:'Shift photo',c:'Two chimneys wear red and white.',p:'Forty steel workers in front of a furnace. At the edge stands a visitor in a data city coat, looking at her watch. The date on the back is Day 11.'},
 {k:'order',ic:'letter',x:65,y:45,n:'An order nobody signed',c:'One cooling tower stands alone in the middle of the city.',p:'An order for one small steel key, to be cut into pieces. The customer asked for no invoice, no copy and no questions. The foreman wrote: paid in coffee.'},
 {k:'key2',ic:'key',x:73,y:76,n:'Key part 2',c:'A ship lies in the river and never leaves.',p:'Welded inside the anchor locker and painted over twice. Stamped with a 2. The welder remembers the job, because it was the only one that week that was not a tank.'}],
 file:'The key to the Nexus was made in Ironhaven, and broken there on the same day.'},
{k:'southern',u:'infantry,sapper,decoy',i:3,lon:24,lat:-10,need:'army',ask:'Field 500 units in Terrastate',finds:[
 {k:'pump',ic:'device',x:66,y:62,n:'The guest at the pump house',c:'Something blue shines behind a fence.',p:'This water plant is guarded better than the mine beside it. The guard book lists one guest: a single night, no name given, repaired the pump before leaving.'},
 {k:'road',ic:'map',x:35,y:20.5,n:'One road too many',c:'A lone peak watches the northern desert.',p:'A survey map from the old government. A road has been added by hand. It runs towards the base, and stops one kilometre short of it, at nothing at all.'},
 {k:'key3',ic:'key',x:86,y:72,n:'Key part 3',c:'The island in the east has no road to the base.',p:'Found in a lighthouse, behind the lens, where it threw a thin shadow over the sea every night. Stamped with a 3. The keeper thought it was part of the lamp.'}],
 file:'She never asked an army for help. She asked people who fix things.'},
{k:'mines',u:'supply_truck,artillery',i:5,lon:134,lat:-25,need:'first_tech',ask:'Research a technology in Terrastate',finds:[
 {k:'core',ic:'device',x:28,y:32,n:'Core sample 150',c:'The tallest rig drills day and night. It hit something.',p:'On Day 150 the drill struck metal, nine hundred metres down. The report calls it ore. The photo shows a straight edge.'},
 {k:'flags',ic:'object',x:81,y:85,n:'Three torn flags',c:'The dark heap in front was not here last month.',p:'Three flags under a heap of rock, from the three nations that claimed the mine in its first week. Two of them are no longer on any map.'},
 {k:'key4',ic:'key',x:72.5,y:62,n:'Key part 4',c:'Yellow trucks work the floor of the pit. One of them is waiting.',p:'Taped under the driver\'s seat. Stamped with a 4. He says a woman gave it to him and told him to drive carefully. He has done so ever since.'}],
 file:'Somebody dug here long before the first nation did.'},
{k:'delta',u:'spec_ops,sam,loitering_munition',i:6,lon:-54,lat:-7,need:'treaty',ask:'Join an alliance in Terrastate',finds:[
 {k:'flat',ic:'photo',x:68,y:29,n:'The tenant on the top floor',c:'The tallest tower stands above the fog.',p:'The rent is paid two years ahead for a flat with one chair, one telescope and a list of ships. The telescope does not point at the harbour. It points at the sky.'},
 {k:'flare',ic:'letter',x:20,y:44,n:'Long, short, short',c:'The refinery never sleeps. Watch its flames.',p:'A worker wrote down the flare stack for a month, because he thought it was broken. It was not. It repeats the same call sign every night: V9.'},
 {k:'key5',ic:'key',x:64,y:65,n:'Key part 5',c:'Boats rest side by side, near the far bank.',p:'Wrapped in oilcloth at the bottom of a fish crate. Stamped with a 5. The harbour pilot has kept it dry all this time and never asked why.'}],
 file:'She is still sending. The question is who she is sending to.'},
{k:'isles',u:'interceptor,strike_fighter,strat_bomber',i:4,lon:158,lat:8,need:'empire',ask:'Control 5 regions in Terrastate',finds:[
 {k:'coin',ic:'badge',x:22,y:75.5,n:'The captain\'s coin',c:'The grey ship is ready to sail.',p:'A coin from a navy that no longer exists. Scratched along the edge: she was never aboard. Ask me again and I will say the same.'},
 {k:'dome',ic:'device',x:55,y:12,n:'The second listener',c:'On the highest peak, something round is turning.',p:'This dome looks up, just like the mast on the Nexus. It heard the same signal, with the same empty sender field. But it heard it twice: on Day 9 and on Day 150.'},
 {k:'key6',ic:'key',x:28.5,y:25,n:'Key part 6',c:'A lonely rock in the mist, far behind the harbours.',p:'In a tin box, on a ledge that only a climber or a very stubborn engineer would reach. Stamped with a 6. There was a biscuit in the box as well.'}],
 file:'The signal of Day 9 came back on the day the Deep Mines opened.'},
{k:'capital',u:'powered_armor,mobile_shield',i:7,lon:4,lat:53,need:'season_end',ask:'Finish a season of Terrastate',finds:[
 {k:'memo',ic:'letter',x:73,y:42,n:'Memo to the night shift',c:'The brightest towers stand on the east side.',p:'"By morning the system will choose one nation to lead all others. Do not interfere." The signature has been cut out with a pair of scissors.'},
 {k:'book',ic:'letter',x:19,y:40,n:'Varen\'s notebook',c:'Snow lies on the ridge in the west.',p:'"If it chooses, the others will burn everything down. If nobody can open it alone, they will have to learn to hold it together. I can live with that."'},
 {k:'key7',ic:'key',x:75,y:69,n:'Key part 7',c:'A harbour city glows in the southern bay.',p:'In a drawer at the lost property office, with a label: for whoever comes last. Stamped with a 7.'}],
 file:'The Nexus was going to pick a winner. Ilse Varen did not let it.'}],
chapters:[
{k:'ch1',need:3,place:'nexus',t:'The ninth day',lock:'Find everything in the Nexus',p:[
 'At ten past four in the morning the Nexus had nine people in it, and eight of them were thinking about breakfast.',
 'Ilse Varen was thinking about the screen. For eight days the world outside had been coming apart, and for eight days the great machine under the spire had been quiet. Now it was asking a question. It had asked it politely, in the middle of the screen, and it was waiting for nobody in particular to press a key.',
 'She read it twice. Then she looked at the mast camera, because the question had not come from inside the building.',
 '"Go home," she told the others. "I will close up." They liked her, so they argued for a while. Then they went, over the southern causeway, with their coats over their arms. From the gate they saw the first light climb the spire. By the time they reached the bridge it was a wall.',
 'Eight people told that story afterwards, and they all told it the same way. None of them could say what the question had been. And none of them could explain the boat, because there was only one, and it left the Nexus two hours after the wall went up.']},
{k:'ch2',need:24,t:'Nine teeth',lock:'Find all 24 finds in Terrastate',p:[
 'Put the seven parts side by side and they fit. They make a flat steel key, as long as a hand, with the stamp of an Ironhaven furnace on the back.',
 'It took one woman a few weeks to scatter it over seven places. She chose places that hated each other. That was the point. Nobody would ever carry all seven parts, unless they had first learned to be welcome everywhere, or feared everywhere, or both.',
 'You carry all seven.',
 'But hold the key against the light and count. There are seven teeth, and two gaps. The gaps are not damage. They were left open on purpose, cut as cleanly as the rest, for two parts that were never made in Ironhaven at all.',
 'On the back, below the stamp, somebody has scratched two lines. One is a date by the Roman calendar. The other is a map number from 1944.']}],
medals:[['first_build','Groundbreaker','Complete your first building'],['first_tech','Innovator','Research a technology'],['army','Standing Army','Field 500+ units'],['treaty','Diplomat','Join an alliance'],['capture','Conqueror','Capture a region'],['banner','Raise Your Banner','Design your own flag'],['commander','Hall of Heroes','Recruit a commander'],['great','Great Power','Reach Great Power or higher'],['empire','Empire','Control 5 regions'],['dominion','Dominion','Control 10 regions'],['hegemony','Hegemony','Control 20 regions'],['scholar','Scholar','Research 5 technologies'],['enlightened','Enlightened','Research 12 technologies'],['treasury','Treasury','Hold €1B in cash'],['grand_army','Grand Army','Field 2,000+ units'],['general_staff','General Staff','Recruit 3 commanders'],['founder','Founder','Lead an alliance'],['bulwark','Bulwark','Hold off 10 attacks in one season'],['victor','Victor','Win a war'],['survivor','Survivor','Stay alive 100 turns'],['old_guard','Old Guard','Stay alive 400 turns'],['keeper','Keeper of the Nexus','Hold the Nexus'],['earth_command','Earth Command','Complete the Earth Command Center'],['champion','Champion','Top the rankings after turn 50'],['career3','Three Seasons','Finish three seasons'],['faces3','Many Faces','Earn three different legacy titles'],['podium','Podium','Finish a season in the top 3'],['eras','Both Eras','Play Terrastate and Romaterra on this site'],['settled','Score Settled','Beat a returning nemesis twice in one season'],['rivalry','Rivalry','Fight your rival five times in one season'],['phases5','Every Phase','Reach all five phase goals in one season'],['patron','Patron','Complete a prestige project'],['golden','Golden Age','Complete all three prestige projects in one season']]},
ro:{
q:'Who silenced the Reckoner of Roma?',lead:'Four kings claimed the empire, and the senate wanted a machine to choose between them. The night before it could speak, somebody took it apart. Follow the trail through eight places. Roma is open to everyone. What you do in the game opens the rest.',
num:'Eight',roles:{army:[1,7],defense:[2,1],economy:[7,4],science:[5,3],diplomacy:[0,3],intel:[4,6],grand:[0]},
set:{ic:'tile',n:'The eight plates of the Reckoner',p:['Not one','of you','will be','given','all','of it.','So learn','to share.'],l:['A','B','C','D','E','F','G','H']},
places:[
{k:'roma',u:'powered_armor,quantum_hacker,cyber_cell',i:0,lon:12.5,lat:41.9,need:null,finds:[
 {k:'frame',ic:'device',x:87,y:25,n:'The empty frame',c:'The round roof on the right was built around a machine.',p:'A bronze frame as tall as a man, made to hold eight plates in a ring. The plates are gone. The priests called the machine the Reckoner, and in all its years they had only asked it about harvests.'},
 {k:'decree',ic:'letter',x:28,y:30,n:'A decree with a hole in it',c:'The senate met in the long temple above the forum.',p:'"The senate will ask the Reckoner one question: which of the four kings shall rule us all. Its answer is law. The answer is:" There the scribe left a space, and nobody ever came back to fill it.'},
 {k:'tile1',ic:'tile',x:46,y:55,n:'Plate A',c:'One column stands taller than the others.',p:'A bronze plate as big as a hand, pushed under the foot of the column. The front shows the letter A, the first of the eight market days. On the back somebody has scratched two words with a nail.'}],
 file:'The Reckoner did not break. Somebody with a key and a steady hand took it apart.'},
{k:'limes',u:'militia,sapper,decoy,spec_ops',i:6,lon:9,lat:50.2,need:'capture',ask:'Capture a region in Romaterra',finds:[
 {k:'watch',ic:'letter',x:24,y:45,n:'The last watch',c:'The far tower on the wall kept its own book.',p:'Nine names stand under the last night. Eight are ticked off as marching home. The ninth man wrote: no tribes in sight. But there is a light above the trees that does not move with the stars.'},
 {k:'torch',ic:'object',x:52,y:62,n:'A torch that was borrowed',c:'The torches stand in a neat row. One was taken away and put back.',p:'The bracket is bent and the soot is on the wrong side. Somebody waved this torch at the sky for half a night. Long, short, short. No legion uses that signal.'},
 {k:'tile2',ic:'tile',x:80,y:75,n:'Plate B',c:'The wooden platform in front has a loose floorboard.',p:'Wrapped in a legionary\'s scarf, under the boards. The letter B. He was told that somebody would come for it one day, and that he should not wait up.'}],
 file:'The night the wall was left empty, one man was not looking at the forest. He was looking up.'},
{k:'portus',u:'strat_bomber,artillery',i:1,lon:-5.5,lat:36.4,need:'army',ask:'Field 500 units in Romaterra',finds:[
 {k:'cargo',ic:'letter',x:91,y:75,n:'Cargo of a grain ship',c:'A small boat lies close to the rocks.',p:'"Twenty sacks of grain, four of salt, one passenger. Her name is Varena. She kept the calendar in Roma. She has no money, but she repaired the pump, so she eats with the crew."'},
 {k:'lamp',ic:'device',x:61,y:48,n:'One dark hour',c:'The small tower by the sea carries a lamp.',p:'The keeper let the lamp go out for one hour and was paid for it. Not in coins, but with a bronze bolt, thick as a finger. He said he had never seen a thread cut so clean.'},
 {k:'tile3',ic:'tile',x:22,y:40,n:'Plate C',c:'The square keep has walls three metres thick. One stone is hollow.',p:'The letter C. The mason who closed the wall signed his work, as masons do. Next to his name he wrote: not my idea.'}],
 file:'Varena, keeper of the calendar, left Roma by sea with eight plates in a grain sack.'},
{k:'achaea',u:'loitering_munition,interceptor',i:3,lon:20.8,lat:36.9,need:'first_tech',ask:'Research a scholarship in Romaterra',finds:[
 {k:'climb',ic:'map',x:27,y:17,n:'A climber\'s map',c:'Look at the highest peaks. Somebody went up there.',p:'A path to the summit, drawn in red. At the top is a small circle with the words: it is louder here. A shepherd says she sat there for nine nights with a bronze bowl on her knees.'},
 {k:'smith',ic:'letter',x:81,y:50,n:'A bill for nothing',c:'In the town by the sea on the right, a smith keeps his bills.',p:'"To copy one small tooth of grey metal: not possible. It is harder than my hammer. I asked where it was made. She said that when was the better question."'},
 {k:'tile4',ic:'tile',x:43,y:78,n:'Plate D',c:'The last village in the south has a gate.',p:'The letter D, nailed above the gate where a horseshoe should be. The village thinks it brings luck. So far they are right.'}],
 file:'Varena carried something that no smith in the empire could have made.'},
{k:'alexandria',u:'supply_truck,titan_mech',i:4,lon:32.5,lat:31.2,need:'treaty',ask:'Join an alliance in Romaterra',finds:[
 {k:'shadow',ic:'device',x:45,y:31,n:'The late shadow',c:'A scholar measured the shadow of the pyramid every day.',p:'A year of chalk marks in a perfect curve, except for one. On the ninth day before the Kalends of April the shadow is in the wrong place. He measured it three times and wrote: the sun is on time. We are not.'},
 {k:'customs',ic:'letter',x:61,y:49,n:'A customs report',c:'Follow the sail on the water.',p:'"A warship pretending to be a merchant. Let it pass, today they all are. On board a woman who asked for the library, and for the oldest thing in it that nobody can read."'},
 {k:'tile5',ic:'tile',x:33,y:59,n:'Plate E',c:'Two heavy towers guard the entrance.',p:'The letter E, bricked in above the gate. The builder charged double because she wanted it done at night, and half because she knew what the stars were called.'}],
 file:'For one morning in spring, the whole world was a little out of step with itself.'},
{k:'athenae',u:'field_hospital,sam',i:5,lon:24.3,lat:38.7,need:'scholar',ask:'Research 5 technologies in Romaterra',finds:[
 {k:'quarrel',ic:'letter',x:24,y:48,n:'The quarrel of the two teachers',c:'The temple on the left has been a school for years.',p:'She asked them: if a machine can choose the best ruler, should you let it? The first teacher said yes, of course. The second asked who had chosen the machine. They have not spoken to each other since.'},
 {k:'ring',ic:'badge',x:81,y:65,n:'Varena\'s seal ring',c:'One column on the right stands all by itself.',p:'A plain ring with a V and nine small strokes. It was left on purpose, on top of a note: keep this for my daughter\'s daughter\'s daughter, and so on. She will be good with machines.'},
 {k:'tile6',ic:'tile',x:59,y:33,n:'Plate F',c:'Climb to the temple at the top of the hill.',p:'The letter F, in use as a paperweight. The philosophers had written eleven essays about what it could mean. None of them had turned it over.'}],
 file:'A machine that chooses a ruler is a ruler.'},
{k:'aegyptus',u:'strike_fighter,tank,ew_drone',i:2,lon:30.5,lat:26.2,need:'empire',ask:'Control 5 regions in Romaterra',finds:[
 {k:'wall',ic:'photo',x:70,y:68,n:'The older wall',c:'The great temple was built around something else.',p:'Behind the plaster is a carving, much older than the temple. A tall spire in a ring of light. Eight small figures walk away from it. The ninth stands inside, with her hand on the door.'},
 {k:'priest',ic:'letter',x:22,y:45,n:'What the priest told her',c:'Somebody still lives among the ruins on the left.',p:'"She asked me if the gods send letters. I said yes, but only to people who are awake at that hour. She laughed and said: then I know who will get them."'},
 {k:'tile7',ic:'tile',x:39,y:40,n:'Plate G',c:'Cross the canal to the smaller temples.',p:'The letter G, at the bottom of a jar of honey. The honey is still good. The plate is very sticky.'}],
 file:'Somebody drew the Nexus thousands of years before it was built.'},
{k:'sicilia',u:'infantry,mobile_shield,ghost_squad',i:7,lon:14.2,lat:37.4,need:'season_end',ask:'Finish a season of Romaterra',finds:[
 {k:'letter',ic:'letter',x:27,y:33,n:'Varena\'s last letter',c:'The temple on the hill has a drawer nobody opens.',p:'"I did not hide the answer because it was wrong. I hid it because they would have stopped talking to each other. Let them be angry with me, as long as they are angry together."'},
 {k:'tile8',ic:'tile',x:59,y:45,n:'Plate H',c:'The water comes in over tall arches.',p:'The letter H, set in the aqueduct where the water runs over it. The last plate. Now the eight backs can be read in one go.'},
 {k:'key8',ic:'key',x:54,y:64,n:'The eighth tooth',c:'Something in the courtyard shines at the bottom of the water.',p:'A flat steel tooth, the size of a thumb, without a spot of rust. It is stamped with an 8, in figures nobody in Roma can read. Below it is a date they can: the ninth day before the Kalends of April.'}],
 file:'The eighth tooth was made for a key that did not exist yet.'}],
chapters:[
{k:'ch1',need:3,place:'roma',t:'The keeper of the calendar',lock:'Find everything in Roma',p:[
 'Varena had the quietest office in Roma. Every morning she turned the Reckoner by one tooth, wrote down what it said about the weather, and went home to feed the cat.',
 'Then the empire fell apart into four kingdoms, and the senate remembered that it owned a machine that was never wrong. They came with forty men and a decree. Tomorrow at dawn the Reckoner would say who should rule, and that would be the end of the war.',
 'That night she wound the machine for its big day. Before she had touched a single plate, it turned by itself. It turned to the ninth day before the Kalends of April, it stopped, and it asked her the question first.',
 'She thought about the four kings. She thought about what the other three would do an hour after the answer. Then she took off her sandals, so that the guards would not hear her on the marble, and fetched a wrench.',
 'In the morning there was a bronze frame, a decree with a hole in it, and a very hungry cat.']},
{k:'ch2',need:24,t:'Not one of you',lock:'Find all 24 finds in Romaterra',p:[
 'Eight plates, from the end of the wall to the end of the Nile. Lay them in a ring and the letters run from A to H, one for every market day. Turn them over and they say what Varena wanted to say to the senate, if only the senate had been the kind of people who listen.',
 'Not one of you will be given all of it. So learn to share.',
 'The four kings each found one or two plates in their lifetime. Each of them thought he had found a treasure and hid it from the other three. It never came up at dinner.',
 'And then there is the tooth. It was not part of the Reckoner. Varena found it on the floor of her office that night, under the frame, still warm. She carried it across the whole world to ask who had made it, and in the end she put it in the water, where it would keep.',
 'It is good steel. It fits a key with nine teeth. There is a furnace in Ironhaven that could have made it, in about two thousand years.']}],
medals:0},
if:{
q:'Why is headquarters hunting for one map?',lead:'Every truck is searched for a single map sheet, and nobody may say which one. Follow the trail through six places. The Cliff Coast is open to everyone. What you do in the game opens the rest.',
num:'Six',roles:{army:[1,5],defense:[0,2],economy:[4,2],science:[3,0],diplomacy:[4,1],intel:[3,5],grand:[3]},
set:{ic:'wheel',n:'The six wheels of the cipher machine',p:['0','4','1','2','0','9'],l:['I','II','III','IV','V','VI']},
places:[
{k:'cliff',u:'artillery,sam,interceptor,strat_bomber',i:0,lon:-1.5,lat:49.4,need:null,finds:[
 {k:'diary',ic:'letter',x:11,y:49,n:'The gunner\'s diary',c:'The bunker on the left has a good radio and a bored crew.',p:'"All night the set gave the same call. Long, short, short. No name, no unit. We reported it and were ordered to stop listening. So now the whole bunker is listening."'},
 {k:'search',ic:'map',x:11,y:76,n:'Search order 7',c:'The truck was emptied in a hurry.',p:'"Stop every vehicle. Look for one map sheet. The number is secret." Somebody wrote below it: how do we know when we have found it? There is no reply.'},
 {k:'wheel1',ic:'wheel',x:87,y:30,n:'Wheel I',c:'Behind the cliffs a church tower is still standing.',p:'A cipher wheel with ten figures, tied inside the church bell. Nine of the ten notches have been filed away. It can only stop at one figure: 0.'}],
 file:'Headquarters wanted a map so badly that it would not tell its own men which one.'},
{k:'danube',u:'tank,sapper,mobile_shield',i:1,lon:20.5,lat:45.2,need:'capture',ask:'Capture a region in Ironfront',finds:[
 {k:'signal',ic:'device',x:33,y:83,n:'A message without a sender',c:'A field radio stands in the trench.',p:'"Received at 04:12. Sender: empty. Operator: Corporal E. Varen." Below that, in pencil: it wants to know which side should win. I said I would call back.'},
 {k:'board',ic:'letter',x:11,y:45,n:'Behind the signboard',c:'The board on the left tells you where you are. It hides something too.',p:'A folded note. "If they ask, you never saw me. P.S. Your radio works again. P.P.S. Stop hitting it."'},
 {k:'wheel2',ic:'wheel',x:60,y:57,n:'Wheel II',c:'Everybody wants the bridge. Nobody looks at what holds it up.',p:'Bolted under the bridge, where a charge should have been. She took the explosives out and put this in. It stops at 4.'}],
 file:'At twelve minutes past four, a corporal with a radio was asked who should win the war.'},
{k:'grauwald',u:'infantry,field_hospital,titan_mech',i:3,lon:6.6,lat:51.6,need:'army',ask:'Field 500 units in Ironfront',finds:[
 {k:'frame',ic:'device',x:78,y:24,n:'Item 88: furniture',c:'The old fort on the hill has a cellar older than itself.',p:'The army found a bronze frame below the chapel, as tall as a man, made to hold eight plates. The stores clerk wrote it down as furniture. It was collected the next day, by officers who do not usually move furniture.'},
 {k:'headset',ic:'photo',x:58,y:50,n:'The listening room',c:'The house in the middle does not look like a post office. It says it is one.',p:'A photo of twelve headsets on hooks and one chair facing the wall. The wall is full of tally marks, in groups of nine. On the back: she says it comes back every nine days.'},
 {k:'wheel3',ic:'wheel',x:76,y:78,n:'Wheel III',c:'A small outpost in front guards nothing at all. That is odd.',p:'Hidden in a stove pipe. The guard was told to protect the stove. He did, all winter, without one question. It stops at 1.'}],
 file:'The army had found the Reckoner of Roma, and put it on the furniture list.'},
{k:'burgwald',u:'cyber_cell,quantum_hacker,ew_drone,strike_fighter',i:2,lon:11.5,lat:49.2,need:'first_tech',ask:'Research a technology in Ironfront',finds:[
 {k:'pass',ic:'badge',x:7,y:55,n:'Pass number nine',c:'A lantern hangs on the left. Somebody left something in it.',p:'A headquarters pass, number 9 of 9. Corporal E. Varen, signals. It was found inside, on a night when nobody had seen her go in.'},
 {k:'selector',ic:'letter',x:28,y:40,n:'Memo: the Selector',c:'The far tower keeps the papers that should have been burned.',p:'"The machine in the cellar is ready. At dawn it will name the side that should win. Both sides will be told, and the war will be over." In the margin, by hand: no. Then it will never be over.'},
 {k:'wheel4',ic:'wheel',x:78,y:70,n:'Wheel IV',c:'Every car has to stop at the gate.',p:'Inside the barrier, where it knocks softly every time the bar goes up. The guards call it the ghost. It stops at 2.'}],
 file:'In the cellar of Burgwald stood a machine that was about to choose a winner.'},
{k:'oldtown',u:'militia,supply_truck,decoy',i:4,lon:16.6,lat:50.6,need:'treaty',ask:'Join an alliance in Ironfront',finds:[
 {k:'clock',ic:'device',x:44,y:17,n:'The stubborn clock',c:'Look up at the town hall.',p:'The clock stopped at 04:12. The clockmaker has repaired it three times. Every time it runs perfectly, until it is twelve minutes past four.'},
 {k:'crate',ic:'letter',x:16,y:82,n:'Shipping papers',c:'The armoured car did not come here to fight. It made a delivery.',p:'"One crate, very heavy. Contents: furniture. By sea to the far side of the world, and down the deepest shaft they have there. Paid in advance. Sender:" and then nothing.'},
 {k:'wheel5',ic:'wheel',x:89,y:37,n:'Wheel V',c:'The watchtower on the right sees the whole square.',p:'Used as the foot of a wobbly table, by men who have watched the square for a year and never looked down. It stops at 0.'}],
 file:'She could not destroy the machine. So she buried it as far away as a ship could sail.'},
{k:'ardenwald',u:'spec_ops,loitering_munition,ghost_squad,powered_armor',i:5,lon:4.6,lat:47.4,need:'season_end',ask:'Finish a season of Ironfront',finds:[
 {k:'book',ic:'letter',x:50,y:38,n:'The last page of a signals book',c:'The camp in the middle was left in good order.',p:'"There is no such map. I invented the number so that they would all go and look for a place. It is not a place." The next page has been torn out. She used it to light the stove.'},
 {k:'wheel6',ic:'wheel',x:75,y:24,n:'Wheel VI',c:'The farthest camp lies up on the slope.',p:'The last wheel, hung in a tree like a birdhouse. A bird did move in. It stops at 9.'},
 {k:'key9',ic:'key',x:68,y:63,n:'The ninth tooth',c:'The big camp in front still has a warm stove.',p:'Taped inside the lid. A flat steel tooth, the size of a thumb, stamped with a 9. The army laboratory tested it and sent it back with a complaint: according to our tests, this has not been made yet.'}],
 file:'The number was never a map. It is a moment.'}],
chapters:[
{k:'ch1',need:3,place:'cliff',t:'The call from nobody',lock:'Find everything on the Cliff Coast',p:[
 'Corporal Elsa Varen could repair any radio in the army, and that was the problem. Give her a dead set and an hour, and it would pick up things the makers had never promised.',
 'So when the call came in, at twelve minutes past four, on a set with no battery, she did not scream. She wrote down the time. She wrote down the sender, or she would have, if there had been one. Then she wrote down the question.',
 'It was a very polite question. It wanted to know which side should win.',
 'Within a day the message had gone all the way up, and an order had come all the way down. The machine in the cellar of Burgwald would answer in her place. Officers had found it under an old fort. It only needed the right setting, and the setting, they had been told, was the number of a map.',
 '"Which map?" they asked the corporal who had taken the call. She looked at the six wheels on the table, and told them that it was a secret.']},
{k:'ch2',need:18,t:'Twelve minutes past four',lock:'Find all 18 finds in Ironfront',p:[
 'Six wheels, one figure each. Zero, four, one, two, zero, nine. Headquarters printed that number on nine hundred search orders without ever saying it aloud, and four armies turned every truck on the continent inside out for map sheet 041209.',
 'It kept them busy for eleven days. That was all Elsa Varen needed. A crate marked furniture went through the Old Town, past every checkpoint, down to the harbour and onto a ship.',
 'She had told them one true thing, because she was a bad liar. The number was real. It had come with the call. She had only kept to herself what kind of number it was.',
 'Read it again, slowly. Not as a place. Four twelve in the morning, on the ninth day.',
 'Of what, she never found out. She taped the ninth tooth inside the lid of a stove, warmed her hands, and went to find out whether her side still existed.']}],
medals:0},
last:{k:'last',t:'The sender',lock:'Find all 66 finds in the three worlds',p:[
 'Seven teeth from a furnace in Ironhaven. One from the bottom of a pool in Sicilia. One from the lid of a stove in the Ardenwald. Put them next to each other and they close without a gap. The key is whole, and that has never happened before.',
 'Lay the three stories side by side as well. A keeper of the calendar, a corporal with a radio, an engineer on the night shift. Three women with the same name and the same trouble. Each of them was asked who should have everything, at twelve minutes past four, on a ninth day. Each of them had a machine that was ready to answer. Each of them took it away before it could.',
 'Nobody ever found out who asked. The sender was always empty. The first people to dig in the Deep Mines hit an old crate, nine hundred metres down, and the call rang out once more, still without a name.',
 'But look at the key. The last two teeth are the same steel as the other seven, from the same furnace, on the same day. They were made in Ironhaven after all. They only took the long way round. They went out with the call, and the call goes backwards.',
 'So this is what the key does. Turn it in the Nexus, and the question leaves the mast and goes to everyone who was ever awake at the right hour. Once in Roma. Once at the Danube. Once on Day 9. The field for the sender is empty because whoever turns the key has not done it yet.',
 'Ilse Varen knew. That is why she did not melt the key down. Without the question, nobody would have been there to refuse it. She cut it into pieces instead, and left them with people who do not trust each other, so that it could only ever be turned by somebody who had learned to share.',
 'It is a little after four in the morning. The mast is listening. You have nine teeth, and somebody ought to put a name in that field.']}
};
(function(F){var t=function(o){return F.ts.medals.map(function(m){return o[m[0]]||m;}).map(function(m,i){return m.length===3?m:[F.ts.medals[i][0],m[0],m[1]];});};
F.ro.medals=t({first_tech:['Innovator','Research a scholarship'],banner:['Raise Your Banner','Design your own standard'],treasury:['Treasury','Hold Ð1B in cash'],keeper:['Keeper of Roma','Hold Roma'],earth_command:['World Command','Complete the Imperial Palace'],eras:['Both Eras','Play Terrastate and Romaterra on this site']});
F.if.medals=t({treasury:['Treasury','Hold £1B in cash'],keeper:['Keeper of the Capital Sector','Hold the Capital Sector'],earth_command:['Earth Command','Complete the GHQ Bunker'],eras:['Every Era','Play Terrastate, Romaterra and Ironfront on this site']});
})(window.PT_FINDS);
