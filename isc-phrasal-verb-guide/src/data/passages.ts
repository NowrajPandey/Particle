// ISC-style connected passages. Blank format: {verb|answer|alt}
// The student sees the base verb in brackets and must supply the correct phrasal verb in the right form.

export interface Passage {
  id: string;
  title: string;
  text: string;
}

export const PASSAGES: Passage[] = [
  {
    id: "p1",
    title: "The Rainy Fair",
    text: `The school fair was meant to {come|come off} on Saturday, but heavy rains {set|set in} late on Friday night. The Principal {call|called in} the staff for an urgent meeting, and after a long discussion they decided to {put|put off} the event by a week. Some students {back|backed out of} their promise to help, but Meera, who always {stand|stands by} her friends, {take|took up} the task of reorganising everything. She {set|set about} printing new posters while her brother {look|looked after} the stalls. Money was a problem, as the funds had nearly {run|run out}, yet the committee {draw|drew up} a fresh budget and refused to {give|give up}.`,
  },
  {
    id: "p2",
    title: "A Hard Year",
    text: `After his father's death, Arjun was {bring|brought up} by his uncle, and in looks he {take|takes after} his father. When his health {break|broke down} in the middle of the year, many people thought he would {drop|drop out} of school. It took him months to {get|get over} the shock, but his teachers {stand|stood by} him and his mother {look|looked after} him day and night. Slowly the boy {pull|pulled through}. He refused to {give|give in} to despair and {carry|carried on} with his studies. His hard work {bring|brought about} a remarkable change, and he soon learnt to {keep|keep up with} the rest of his class.`,
  },
  {
    id: "p3",
    title: "Night of the Fire",
    text: `A fire {break|broke out} in the old market late last night. The shopkeepers tried to {put|put out} the flames with buckets of water, but the power supply had been {cut|cut off}, and the fire brigade was {hold|held up} in heavy traffic. The residents {call|called for} immediate help from the police. When the officers finally {turn|turned up}, they asked everyone to {keep|keep out of} the area. A committee has been formed to {look|look into} the matter, and the shopkeepers have been told to {hand|hand over} all their records. The government now wants to {do|do away with} the narrow lanes that {bring|brought about} such a disaster.`,
  },
];

export interface Blank {
  n: number;
  verb: string;
  answer: string;
  alts: string[];
}
export type Chunk = { t: "text"; s: string } | { t: "blank"; b: Blank };

export function parsePassage(p: Passage): Chunk[] {
  const out: Chunk[] = [];
  const re = /\{([^}]+)\}/g;
  let last = 0;
  let n = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(p.text))) {
    if (m.index > last) out.push({ t: "text", s: p.text.slice(last, m.index) });
    const [verb, answer, ...alts] = m[1].split("|");
    out.push({ t: "blank", b: { n: ++n, verb, answer, alts } });
    last = m.index + m[0].length;
  }
  if (last < p.text.length) out.push({ t: "text", s: p.text.slice(last) });
  return out;
}
