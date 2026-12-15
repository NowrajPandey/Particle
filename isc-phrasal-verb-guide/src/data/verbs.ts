// Format:  [*|+] Phrase | meaning | sentence with [[particle]] to be tested
//   *  = [IMPORTANT] (high-frequency in ISC)
//   +  = extra high-utility verb added to the core list
// Alternatives for the blank: [[down upon|down on]]

export interface Verb {
  id: number;
  root: string;
  phrase: string;
  meaning: string;
  before: string;
  answer: string;
  alts: string[];
  after: string;
  important: boolean;
  extra: boolean;
}

const RAW = `
# Act
Act on | act according to; produce effect | The poison acted [[on]] the mind of the patient.
Act for | officiate | During the absence of the Principal, the Vice Principal acts [[for]] him.
* Act upon | act fully / follow advice or information | You must always act [[upon]] the advice of your parents.

# Back
* Back out of | withdraw from a promise or agreement | My friend backed [[out of]] his promise.
Back up | support | C.P.I. is not backing [[up]] the Central Government.
Back off | retreat | Seeing me in great danger, he backed [[off]].
Back down | abandon a claim or position | Once the judge gave his verdict, he had no choice but to back [[down]].

# Break
* Break down | fail; stop functioning; collapse emotionally | The power supply in the city broke [[down]] yesterday.
* Break into | enter illegally or by force | The thief broke [[into]] the house last night, and stole all the ornaments.
Break off | stop a habit | He is trying to break [[off]] his bad habit.
Break off | discontinue; end abruptly | Due to constant maltreatment she has broken [[off]] her relations with her husband.
* Break out | appear suddenly (war, fire, disease, riots) | Jaundice has broken [[out]] in the city due to polluted water.
* Break up | end (a meeting, session or relationship) | The meeting broke [[up]] without taking any final decision.
Break with | finish a relationship | The man broke [[with]] a number of his relatives on account of his marriage.
Break away | be free of; separate from | The students left the school and broke [[away]] from all rules and regulations.

# Bear
* Bear out | confirm; support a statement | His statement in the court bore [[out]] what I had said.
Bear upon | be relevant to | What you say does not bear [[upon]] what you have given in writing.
* Bear in mind | remember; be attentive | You must always bear [[in mind]] what your teacher says.
* Bear with | be patient with | Nobody will bear [[with]] your insulting remarks again and again.
Bear down | overpower | The army general bore [[down]] all opposition and declared himself President.
Bear away | win | I bore [[away]] the first prize in the debate.
* Bear up | not despair; endure grief | It is not easy to bear [[up]] in the face of grief.

# Bring
* Bring up | rear or raise children; raise a topic | After the death of his father, he was brought [[up]] by his uncle.
Bring forth | give rise to | If you cultivate the land well, it will bring [[forth]] good harvest.
Bring forward | present | He could not bring [[forward]] any document to prove his claim.
* Bring out | produce; publish; highlight | The new edition of the book will be brought [[out]] soon.
Bring home | make clearly understood | He brought [[home]] my mistake to me.
Bring round | improve; bring to agreement or recovery | Every teacher brings us [[round]] and makes our life happy.
Bring in | earn; yield income | He depends on his house which brings [[in]] two thousand rupees per month as rent.
* Bring about | cause to happen | The removal of the Principal of the college was brought [[about]] by indiscipline among the students.
Bring back | recall; return | Your letter brought [[back]] the memories of your marriage ceremony.
Bring off | achieve success in something difficult | The Anti-terrorist Act brought [[off]] good results.
Bring on | cause an unpleasant result | Unemployment brings [[on]] youth unrest.

# Call
* Call in | summon; send for help or a specialist | As the patient is serious, you must call [[in]] the doctor at once.
* Call on | go to visit a person | It is your duty to call [[on]] the Minister, when he visits your town.
* Call up | remember; recall | Old persons amuse themselves by calling [[up]] proud memories.
* Call off | cancel | The workers called [[off]] the strike on the intervention of the officers.
* Call for | require; demand | He called [[for]] an explanation of his conduct.
Call upon | request or appeal to formally | I was called [[upon]] to discuss the problem of water pollution.
Call forth | evoke; bring out a reaction | His feats called [[forth]] loud applause from the audience.

# Carry
* Carry through | sustain; help survive difficulties | Perseverance will carry a man [[through]] great difficulties.
Carry over | postpone; transfer to a later period | The meeting was carried [[over]] to the next Sunday.
* Carry out | execute; fulfil orders or plans | He carried [[out]] the orders given by the Principal.
* Carry on | continue | He will carry [[on]] his studies in future.
* Carry away | inspire; get emotionally swept up | The Romans were carried [[away]] by Marc Antony's speech.

# Come
Come down | fall; decrease | In spite of all efforts by the government, prices are not coming [[down]].
* Come across | find or meet by chance (never "come across with") | While roaming alone in the forest, I came [[across]] a tiger.
* Come around | agree; recover consciousness or health | Friends may disagree in their discussion, but finally they should come [[around|round]] to a common point.
Come up to | be equal to; match expectations | By standing first, you have come [[up to]] my expectations.
* Come about | happen; occur | She does not know how it came [[about]].
Come by | get; acquire, often with effort | It is difficult to come [[by]] old coins.
* Come out | publish; appear; become known | I hope that the book will come [[out]] in the next month.
Come up | arise; be raised for discussion | The issue will come [[up]] tomorrow before the Parliament.
Come off | take place (an event or ceremony) | The annual function will come [[off]] in the month of January.

# Cut
Cut out | stop; eliminate | You must cut [[out]] smoking for your good health.
* Cut down | reduce quantity or expenses | If you want to get thin, you must cut [[down]] on eating sweets.
* Cut off | stop the supply of; disconnect; isolate | The power supply of the town has been cut [[off]].
Cut up | cause grief or distress | He was cut [[up]] on hearing the sad news.

# Do
* Do away with | discard; abolish | Do [[away with]] your bad habits.
Do up | get tired; decorate or fasten | After a day's hard labour, the poor labourer is completely done [[up]].
Do with | manage with; be content with | You should be prepared to do [[with]] all types of assistance these days.
Do out of | cheat someone out of money or rights | That dishonest person did the poor man [[out of]] his money.
Do for | ruin; destroy | He is done [[for]] after the stock market crash.
Do over | do again | The teacher asked him to do [[over]] the exercise once more.
* Do without | manage without | The peasants do [[without]] luxuries.

# Die
Die away | fade gradually until not audible | The thief waited till the sound of the owner of the house died [[away]].
* Die out | disappear or end completely | The dowry system is not going to die [[out]] soon.

# Drop
* Drop out | leave school, college or a course early | Due to shortage of money, he decided to drop [[out]] of college.
Drop in | visit informally without prior notice | I did not invite my friend to my birthday party, but he dropped [[in]].

# Draw
Draw back | retreat; move back | The army drew [[back]] in the face of fierce resistance.
Draw up | draft a document; attract | The lawyer drew [[up]] the agreement in a single afternoon.
Draw into | drag; involve unwillingly | She drew me [[into]] an argument with the police.
Draw on | depend on; use a reserve of experience or funds | They must draw [[on]] the experience of their parents.

# Fall
Fall in | collapse inward | The roof of the room fell [[in]] during the storm.
* Fall on | attack suddenly; devolve upon (a duty) | When we were going through a forest, a band of robbers fell [[on|upon]] us.
* Fall through | fail; not materialise (plans or deals) | The construction of the building has fallen [[through]] due to lack of sufficient money.
Fall back | retreat | Seeing Indian soldiers, the terrorists fell [[back]].
Fall off | become less; decline in number or quality | The attendance of the class fell [[off]] due to heavy rain.
* Fall out | quarrel; have a disagreement | She has fallen [[out]] with her friends.

# Get
Get up | rise; wake up | We must get [[up]] early in the morning.
* Get through | pass an exam; survive a tough situation | He worked hard and got [[through]].
Get about | move from place to place; circulate | Don't get [[about]] here and there in the night.
Get under | bring under control (e.g. a fire) | The fire was so terrible that it could not be got [[under]] easily.
Get out | leave; go out | The teacher asked the boy to get [[out]] of the class.
* Get along | have a friendly relationship; manage | We should get [[along]] with others for our own success.
* Get away | escape (often "get away with") | The servant got [[away]] with the ornament yesterday.
Get off | get rid of; leave a vehicle or punishment | He wants to get [[off]] smoking as it is a bad habit.
Get on with | agree; have a good rapport with | It is difficult for a lady to get [[on with|along with]] a wicked husband.
* Get over | recover from an illness, shock or problem | He could not get [[over]] the domestic problems.
Get ahead | succeed; make progress | Work hard to get [[ahead]] of others.
Get around | circulate; spread (news or rumours) | Bad news gets [[around|about]] very fast.
Get at | reach; discover the truth | An enquiry was ordered to get [[at]] the truth.

# Give
* Give away | distribute prizes or things; betray a secret | The Principal gave [[away]] the prizes.
* Give in | surrender; yield | The enemy finally gave [[in]] after a fight.
* Give way | break or collapse under weight or pressure | Due to heavy rains, the old bridge gave [[way]].
Give off | emit smoke, heat, smell or light | The chimney gives [[off]] smoke.
* Give out | be exhausted; fail; announce | His courage finally gave [[out]].
* Give up | lose hope; stop trying; quit a habit | The doctor gave [[up]] when the patient did not respond to the treatment.

# Go
* Go through | pass through; examine carefully; experience hardship | My friend was going [[through]] a dense forest yesterday.
* Go into | enquire into; investigate | He requested me to go [[into]] the matter carefully.
* Go by | accept as a guide; judge by | Honesty is a good rule to go [[by]].
Go off | leave; explode; take place | He went [[off]] in a hurry to catch the train.
Go beyond | exceed limits or authority | The police should not go [[beyond]] the law.
* Go back on | fail to keep a promise or word | Do not go [[back on]] your word.
Go forward | proceed; advance | Let us go [[forward]] with our work.
* Go ahead | continue; proceed | Don't be discouraged, go [[ahead]].
Go about | move here and there; tackle a task | It is bad to go [[about]] for nothing the whole day.
Go for | attack; like or choose | The dog went [[for]] the stranger as soon as he entered the street.
Go against | be opposed to | He went [[against]] the wishes of his father.
Go down | be received or believed in a certain way | His speech won't go [[down]] well with the public.

# Hand
Hand in | submit work or documents | Kindly hand [[in]] your homework.
Hand down | pass down a judgment or tradition | The judge handed [[down]] the judgement.
Hand out | distribute | The prizes were handed [[out]] by the Principal.
* Hand over | transfer authority, responsibility or custody | He handed [[over]] his charge to the teacher.

# Hang
Hang together | remain united; be consistent | The family have not been able to hang [[together]].
Hang on | hold tightly; wait | He hung [[on]] to the mast till the ship sank.
Hang around | loiter near; spend time aimlessly | Teenagers hang [[around]] fast food restaurants.

# Hold
* Hold back | keep secret; restrain | We should not hold [[back]] vital information from the police.
Hold out | endure; last | Do you think the strikers will be able to hold [[out]] for long?
Hold over | postpone | The Principal has held [[over]] the examination for a week due to the election.
Hold fast | hold tightly; adhere firmly | The boy held [[fast]] to his mother, when he was going to school.
* Hold up | stop by force; delay | The strangers were held [[up]] by the robbers.
Hold down | control; keep down prices or opposition | The government should hold [[down]] the prices.
* Hold on | wait; hold tightly | Please hold [[on]], I have sent for my mother.

# Keep
Keep down | control; keep low | We should keep [[down]] our weight.
* Keep back | hide; withhold | We should not keep [[back]] anything from our parents.
Keep out | check entry; stay outside | He ordered the servant to shut the door to keep me [[out]].
* Keep on | continue doing something | I kept [[on]] reading till I was completely tired.
Keep in | keep indoors | I was kept [[in]] due to heavy rain during the day.
* Keep up | maintain a standard or pace | She keeps [[up]] the reputation of her family.
Keep out of | stay away from | She kept [[out of]] my room.
Keep off | stay away from (grass, danger, etc.) | We should always keep [[off]] the grass.
+ Keep up with | stay level with; not fall behind | She works hard to keep [[up with]] her classmates.

# Look
* Look after | take care of | My mother looks [[after]] me.
* Look into | make an investigation | The Principal asked the teacher to look [[into]] the matter of student indiscipline.
* Look up | search for information in a book or dictionary | Look [[up]] the dictionary and find out the meaning of the word.
* Look down upon | despise; treat as inferior | The rich should not look [[down upon|down on]] the poor.
* Look for | search for | He is looking [[for]] a job.
Look over | examine or inspect quickly | The minister looked the papers [[over]] before placing the budget before Parliament.
+ Look forward to | await with pleasure (followed by -ing) | I am looking [[forward to]] meeting you next week.

# Lay
* Lay by | reserve; save money for the future | We should lay [[by]] a part of our income for the future.
* Lay down | surrender weapons; establish rules or principles | The dacoits laid [[down]] their arms before the police.
Lay off | dismiss workers temporarily or permanently | The factory had to lay [[off]] some workers.
Lay out | arrange; display | Lay [[out]] the goods for the exhibition.

# Let
Let off | excuse; let go without severe punishment | The class teacher let me [[off]] with the warning not to be late in future.
* Let down | disappoint; fail someone counting on you | We should not let [[down]] our friends in their difficulties.
Let into | tell someone a secret; allow in | I was completely let [[into]] his problem so that I might help him.
Let out | give on rent; release | I have a big house so I can let it [[out]].

# Make
* Make off | run away; escape hastily | The thieves made [[off]] as soon as the police arrived.
* Make out | understand; discern | You speak so badly that it is difficult for me to make [[out]] what you are saying.
* Make up | complete; compensate; invent a story | The train is one hour late; it will make [[up]] the time in due course.
Make for | be helpful; contribute to | Early rising makes [[for]] good health.
Make over | transform; legally transfer | He made [[over]] his old house.
Make for | rush toward a place | He made [[for]] home when it rained.

# Pass
* Pass away | die (polite) | M.K. Gandhi passed [[away]] in 1948.
Pass by | go past; ignore | I pass [[by]] those things which are not liked by me.
Pass off | finish; happen in a particular way | The rain passed [[off]] before I left for college.
Pass on | go forward; transmit | Let us pass [[on]] to another chapter.
Pass out | distribute or pass along; faint | He passed [[out]] information to the press reporter.
* Pass through | undergo; experience a difficult time | He is passing [[through]] a difficult phase of life.

# Put
Put in | present or submit; apply effort | You can put [[in]] whatever you wish in support of your case.
* Put on | wear clothes or accessories | He has put [[on]] new clothes today.
* Put off | postpone | They had to put [[off]] the match because of rain.
* Put out | extinguish a fire or light | Put [[out]] the light and sleep.
* Put up with | tolerate; bear with | Sometimes you have to put [[up with]] even arrogant people.
Put across | convey ideas clearly | He puts his ideas [[across]] convincingly.
Put aside | set aside; leave aside a plan or money | He was asked to put [[aside]] the unrealistic plan.
* Put down | write down; suppress | Please put [[down]] your address on this paper.

# Pull
* Pull down | demolish a building | Pulling [[down]] a building is easier than constructing it.
Pull up | reprimand; scold | I was pulled [[up]] by the Principal for my mistake.
* Pull through | recover from serious illness or crisis | The patient will pull [[through]] under proper care.
Pull in | arrive (especially a train into a station) | The Rajdhani Express finally pulled [[in]].
Pull out | withdraw; leave an agreement or place | He pulled [[out]] of the partnership because of differences.

# Run
Run away | flee; escape | Seeing the police the thief ran [[away]].
* Run after | chase; pursue | The policeman ran [[after]] the thief and caught him.
* Run out | finish; be used up (time, money, supplies) | He could not proceed to Delhi because his money had run [[out]].
* Run over | hit with a moving vehicle | The speeding truck ran [[over]] a small child.
Run down | hit with a vehicle; criticise; lose power | He was run [[down]] by a bus.
* Run across | meet or find by chance | I ran [[across]] my friend in the market.
Run for | contest an election | He ran [[for]] the post of village headman.
Run up | grow quickly (bills, expenses, scores) | My expenses have run [[up]] recently.
Run to | reach a certain amount or number | The bill ran [[to]] a thousand rupees.
+ Run out of | have none left; exhaust a supply | We have run [[out of]] sugar.

# Set
* Set in | begin (seasons, weather, an unpleasant state) | It will take a week for the rains to set [[in]].
* Set out | start a journey or task | I have decided to set [[out]] for Agra this week.
* Set up | establish a business, system or organisation | You must try to set [[up]] your own business now.
Set apart | reserve for a special purpose | Wise people always set [[apart]] some money for emergency.
Set on | instigate; urge someone to attack or act | Kindly tell me who set you [[on]] to do this.
Set about | begin working on something | We should set [[about]] fixing the roof.
* Set back | delay progress; check advancement | The fire in the factory set the production [[back]] by a year.
Set forth | begin a journey; explain ideas | He set [[forth]] to see the Taj on Monday.

# See
* See off | say goodbye to someone departing | He went to the station to see [[off]] his sister.
* See through | detect deceit; see past a trick | I could see [[through]] his plan at once.

# Stand
* Stand by | support; remain loyal in trouble | It is our duty to stand [[by]] our friends in their difficulties.
* Stand up for | defend; speak up for | We should always stand [[up for]] the weak members in our society.
Stand up | rise to one's feet | The teacher ordered the students to stand [[up]] in the class.
Stand for | represent; stand as a candidate | She decided to stand [[for]] election to the council.

# Strike
Strike out | cross out; erase written words | He struck [[out]] the last stanza.
Strike off | officially remove a name from a list | Her name was struck [[off]] from the college.
Strike down | afflict suddenly with illness or injury | She is struck [[down]] with fever.
Strike at | aim a blow at | My friend struck [[at]] me.

# Take
* Take after | resemble a parent or relative | In his physical appearance he has taken [[after]] his father.
* Take off | remove clothing; (plane) leave the ground | He took his shoes [[off]] before entering the temple.
* Take down | write down; record dictated words | You must take [[down]] what I say quickly when I dictate my judgement.
* Take up | pursue a study, hobby or issue | The teacher took [[up]] a new lesson in the class today.
Take to | develop a habit or fondness | He has now taken [[to]] gambling.
* Taken aback | shocked or surprised unexpectedly | She was taken [[aback]] on hearing the sad news.
Take out | remove; extract | Take that paper [[out]] of the file.
+ Take over | assume control or responsibility | The new manager will take [[over]] the company next month.

# Turn
* Turn down | reject; refuse an offer or request | The officer turned [[down]] the request of the clerk for two days' leave.
* Turn up | arrive; appear, often unexpectedly | All members must turn [[up]] on time for the meeting.
Turn out | expel; prove to be in the end | The boy misbehaved and so the teacher turned him [[out]] from class.
Turn off | switch off; repel | Please turn [[off]] the fan before you leave the room.
Turn against | become hostile or opposed to | The witness turned [[against]] the accused.
Turn away | refuse entry; send away | Many people were turned [[away]] as the stadium was full.

# Throw
Throw out | reject or dismiss a proposal or application | My application was thrown [[out]] by the Principal.
Throw up | resign from a post; bring up | The Principal was not satisfied with my work, so I threw [[up]] the post.

# Work
Work on | influence; try to persuade; work at a task | I tried my best to win him over, but no argument worked [[on]] him.
Work upon | act on emotions or feelings | Our leaders work [[upon]] the feelings of the ignorant villagers these days.
Work up | excite; stir up feelings | A good speaker always works [[up]] the listeners.
* Work out | solve a problem; calculate; succeed | I requested my class teacher to work [[out]] my problem.

# Wait
Wait for | await | Will she wait [[for]] you at the station at 5 O'clock?

# Write
Write down | record in writing | I want to write [[down]] your address.

# Find
+ Find out | discover; learn a fact | Detectives found [[out]] who had stolen the jewels.

# Figure
+ Figure out | understand; solve | I could not figure [[out]] the answer to the riddle.

# Catch
+ Catch up with | reach the same level or position as | He ran fast to catch [[up with]] the others.

# Ask
+ Ask for | request | He asked [[for]] a glass of water.
`;

function parse(): Verb[] {
  const out: Verb[] = [];
  let root = "";
  let id = 0;
  for (const rawLine of RAW.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      root = line.slice(1).trim();
      continue;
    }
    let important = false;
    let extra = false;
    let body = line;
    if (body.startsWith("*")) {
      important = true;
      body = body.slice(1).trim();
    } else if (body.startsWith("+")) {
      important = true;
      extra = true;
      body = body.slice(1).trim();
    }
    const [phrase, meaning, sentence] = body.split("|").length >= 3
      ? splitFirstTwo(body)
      : [body, "", ""];
    const m = sentence.match(/\[\[(.+?)\]\]/);
    if (!m) continue;
    const parts = m[1].split("|").map((s) => s.trim());
    const idx = sentence.indexOf(m[0]);
    out.push({
      id: id++,
      root,
      phrase: phrase.trim(),
      meaning: meaning.trim(),
      before: sentence.slice(0, idx),
      answer: parts[0],
      alts: parts.slice(1),
      after: sentence.slice(idx + m[0].length),
      important,
      extra,
    });
  }
  return out;
}

// split on the first two " | " separators only (sentences may contain "|" inside [[ ]])
function splitFirstTwo(s: string): [string, string, string] {
  const i = s.indexOf(" | ");
  const j = s.indexOf(" | ", i + 3);
  return [s.slice(0, i), s.slice(i + 3, j), s.slice(j + 3)];
}

export const VERBS: Verb[] = parse();
export const ROOTS: string[] = Array.from(new Set(VERBS.map((v) => v.root)));
export const VERB_BY_ID: Record<number, Verb> = Object.fromEntries(
  VERBS.map((v) => [v.id, v])
);

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function isCorrect(v: Verb, input: string): boolean {
  const n = normalize(input);
  if (!n) return false;
  return [v.answer, ...v.alts].some((a) => normalize(a) === n);
}

export const ALL_PARTICLES: string[] = Array.from(
  new Set(VERBS.map((v) => v.answer.toLowerCase()))
);

/** Build 3 distractors, preferring particles used with the same root verb (the "trap" options). */
export function distractors(v: Verb, n = 3): string[] {
  const ans = normalize(v.answer);
  const accepted = new Set([v.answer, ...v.alts].map(normalize));
  const same = Array.from(
    new Set(VERBS.filter((x) => x.root === v.root).map((x) => x.answer.toLowerCase()))
  ).filter((p) => !accepted.has(normalize(p)));
  const common = ["up", "down", "out", "off", "on", "in", "over", "through", "away", "for", "about", "after", "up with", "out of", "into", "back"]
    .filter((p) => !accepted.has(normalize(p)) && normalize(p) !== ans);
  const pick = (arr: string[]) => arr.sort(() => Math.random() - 0.5);
  const res: string[] = [];
  for (const p of [...pick(same), ...pick(common)]) {
    if (res.length >= n) break;
    // avoid options that are also valid for this exact sentence's verb stem
    if (!res.includes(p)) res.push(p);
  }
  return res;
}
