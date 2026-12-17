import * as fs from "node:fs";
import * as path from "node:path";

// One Line: The Funniest Excuse for Being Late to Work. Gate cap 140
// characters. Ridiculous and believable at once, sayable to a manager.
//
// Drafting notes: the best late excuse is a true-feeling small event
// with an unanswerable moral. A bus stopping for a duck family is
// specific, visual and nobody's fault, and praising the ducks'
// traffic discipline makes the teller sound like a good citizen
// rather than a late one. A manager can be annoyed at traffic; being
// annoyed at ducklings makes them the villain of the story.
const line =
  "My bus stopped for a duck family crossing the road, and honestly, they had the right of way and better discipline than traffic.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`line is ${chars} characters, cap is 140`);
  if (text.includes("\n")) throw new Error("line must be one line");
  for (const need of ["bus", "duck family", "right of way"]) {
    if (!text.includes(need)) throw new Error(`line lost: ${need}`);
  }
  if (!/^[ -~]+$/.test(text)) throw new Error("line must be plain ASCII");
  if (text.split(" ").length > 26) throw new Error("excuse must stay sayable in one breath");
}

validate(line);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
