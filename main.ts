// The Houseplant's Long Memory — make.fun entry
// Bounty: u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// Gate (kit RULES.txt): /output/entry.txt is UTF-8 text of 1 to 200
// characters, not only white space.
//
// Judge brief, in order: (1) one line spoken by a houseplant to the
// person who forgot to water it, passive-aggressive, clearly about
// neglect; (2) passive aggression through courtesy / backhanded
// concern / polite disappointment, not open complaint; (3) one
// concrete piece of plant life; (4) single line, no setup, no
// explanation; (5) the plant's own weary, pointed voice.
//
// Candidates scored against those five criteria (v1 draft):
//  A. "Don't trouble yourself — I told the dust on my leaves you'd
//      be back by Sunday, three Sundays ago."  Courtesy opener, one
//      concrete detail (dust on leaves), the remembered Sunday does
//      the long-memory work, twist lands last. Leading.
//  B. "I'm fine, truly — just counting my fallen leaves again while
//      you water the plastic one out of habit."  Strong sting, but
//      the plastic-plant gag is a person's joke more than the
//      plant's own memory.
//  C. "No need to apologise — I still have the last one, and it
//      keeps my cracked soil company."  Tight and polite; the
//      neglect is implied rather than remembered.
//  D. "No rush — I've only been rehearsing my droop since Tuesday,
//      and I remember every Tuesday."  Good, but "rehearsing" reads
//      theatrical rather than weary.
//  E. "Lovely of you to visit — the fern by the sink says you
//      watered her twice, but I'm sure my brown edges are a
//      choice."  Funny gossip voice; longer setup, second plant
//      dilutes the single concrete detail.
//  F. "Hope your holiday was lovely; I spent it watching my newest
//      leaf curl, and I've named it after you."  Backhanded concern
//      lands, but assumes a holiday the brief never gives.
//  G. "Take your time; I've learned to ration the last sip from
//      March and call it independence."  Dry, but "sip" is weak
//      plant-life specificity.
//  H. "Please, sit — my soil has been dry so long I've started
//      remembering rain for both of us."  Lyrical rather than
//      cutting; courtesy tips into invitation.
//  I. "Please don't worry about me; my soil cracked on Thursday,
//      but I've kept your apology from last month to reread."
//      Close to C; "reread" explains the joke a beat too much.
//  J. "Do forgive the drooping; I was only reminding the soil of
//      rain, as I have every dry week since you brought me home."
//      Poetic, but the plant apologises instead of stinging.
//
// Winner: A — the only candidate where the memory itself (a Sunday
// promised, three Sundays gone) is the guilt, with the dust on the
// leaves as its single concrete witness.
//
// Revision 1: "Please" added to the opener. Criterion 2 rewards
// passive aggression landed through courtesy; a bare "Don't trouble
// yourself" can read as blunt dismissal, while "Please don't trouble
// yourself" stays polite on the surface and cuts underneath — the
// exact register the brief calls strongest.
//
// Revision 2: "told" becomes "kept telling". One telling is a fact;
// keeping telling the dust — while the dust itself kept settling —
// is a habit of hope the plant maintained for weeks and has now
// quietly given up. That repetition is the long memory, it deepens
// the weary voice (criterion 5), and it makes "three Sundays ago"
// land as a betrayal of the plant's own reassurances, not just a
// missed date. The output path also no longer leaves a probe file
// in /output: the primary write is attempted directly.
//
// Revision 3: "you'd be back by Sunday" becomes "you'd bring water
// by Sunday". Criterion 1 is the most important and it is specific:
// a note about being forgotten for watering. Absence alone could be
// read as a missed visit; naming the water the plant kept expecting
// makes the neglect unmistakable, while the dust stays the single
// concrete detail and the courtesy opener is untouched.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Please don't trouble yourself — I kept telling the dust on my leaves you'd bring water by Sunday, three Sundays ago.";

function validateGate(text: string): void {
  // UTF-8 round-trip check.
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
  // Character range per gate: 1..200 characters (counted as code points).
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry length ${charCount} outside 1..200`);
  }
  // Not only white space.
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // Judge brief: a single line.
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(): string {
  // Kit output path first; a local output/ only if /output is
  // unavailable (e.g. a dev machine without permission).
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY, "utf8");
    return "/output/entry.txt";
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const local = join(here, "output");
    mkdirSync(local, { recursive: true });
    const target = join(local, "entry.txt");
    writeFileSync(target, ENTRY, "utf8");
    return target;
  }
}

validateGate(ENTRY);

const target = writeEntry();

// Read-back verification: the file must hold exactly the entry bytes.
const written = readFileSync(target, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: file does not hold the entry");
}
validateGate(written);

console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
