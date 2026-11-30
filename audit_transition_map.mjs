import fs from 'node:fs';
import assert from 'node:assert/strict';

const graph = JSON.parse(fs.readFileSync('dist/graph.json', 'utf8'));
const byId = new Map(graph.screens.map(screen => [screen.id, screen]));
const edges = graph.screens.flatMap(screen => screen.hotspots.map(hotspot => ({
  from: screen.id,
  to: hotspot.to,
  label: hotspot.label
})));
const broken = edges.filter(edge => !byId.has(edge.to));
assert.equal(broken.length, 0, 'Figma transitions point to missing frames');

const reachable = new Set([graph.start]);
const queue = [graph.start];
while (queue.length) {
  const from = queue.shift();
  for (const edge of edges.filter(edge => edge.from === from)) {
    if (!reachable.has(edge.to)) {
      reachable.add(edge.to);
      queue.push(edge.to);
    }
  }
}

const orphaned = graph.screens.filter(screen => !reachable.has(screen.id));
const distinctTransitions = new Set(edges.map(edge => `${edge.from}->${edge.to}`));
const report = `# Extracted Figma transition audit\n\n` +
  `- Frames: ${graph.screens.length}\n` +
  `- Click actions: ${edges.length}\n` +
  `- Distinct frame-to-frame transitions: ${distinctTransitions.size}\n` +
  `- Broken destination IDs: ${broken.length}\n` +
  `- Frames reachable from Home: ${reachable.size}\n` +
  `- Orphaned states: ${orphaned.length}\n\n` +
  `## Orphaned Figma states\n\n` +
  orphaned.map(screen => `- ${screen.id} ${screen.name}`).join('\n') +
  `\n\nThis checks the extracted Figma graph only. It does not prove that the HTML prototype implements or visually matches each transition. The app flow checks are in \`verify_flows.mjs\`; a browser walkthrough is still required.\n`;
fs.writeFileSync('TRANSITION_AUDIT.md', report);
console.log(`Audited ${edges.length} Figma actions; ${broken.length} broken targets; ${orphaned.length} orphaned frames.`);
