import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(root, '../src/data');
const specialTargets = new Set(['next_chapter', 'true_ending', 'ending']);

let totalChoices = 0;

for (let chapter = 1; chapter <= 5; chapter += 1) {
  const file = path.join(dataDir, `chapter${chapter}.json`);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));

  if (!Array.isArray(data.nodes)) {
    throw new Error(`${file} must contain nodes array`);
  }

  const ids = new Set(data.nodes.map((node) => node.id));
  const choices = data.nodes.filter((node) => node.type === 'choice');

  if (choices.length !== 3) {
    throw new Error(`${file} must contain exactly 3 choice nodes`);
  }

  for (const node of data.nodes) {
    if (!node.id || !node.type) {
      throw new Error(`${file} contains a node without id/type`);
    }

    if (node.next && !ids.has(node.next) && !specialTargets.has(node.next)) {
      throw new Error(`${file} node ${node.id} has broken next target ${node.next}`);
    }

    if (node.type !== 'choice') continue;

    if (!node.narration || typeof node.narration !== 'string') {
      throw new Error(`${file} ${node.id} must include narration text`);
    }

    if (!Array.isArray(node.options) || node.options.length !== 4) {
      throw new Error(`${file} ${node.id} must have exactly 4 options`);
    }

    const qualities = node.options.map((option) => option.quality).sort().join(',');
    if (qualities !== 'best,partial,wrong,wrong') {
      throw new Error(`${file} ${node.id} must have 1 best, 1 partial, and 2 wrong options`);
    }

    for (const option of node.options) {
      if (!option.key || !option.label || !option.consequence || !option.feedback) {
        throw new Error(`${file} ${node.id} option ${option.key} is missing required fields`);
      }
      if (typeof option.timelineDelta !== 'number' || typeof option.evidenceDelta !== 'number') {
        throw new Error(`${file} ${node.id} option ${option.key} has invalid deltas`);
      }
      if (!ids.has(option.consequence) && !specialTargets.has(option.consequence)) {
        throw new Error(`${file} ${node.id} option ${option.key} has broken consequence ${option.consequence}`);
      }
    }
  }

  totalChoices += choices.length;
}

if (totalChoices !== 15) {
  throw new Error(`Expected 15 total questions, found ${totalChoices}`);
}

console.log('VNR chapter data ok');
