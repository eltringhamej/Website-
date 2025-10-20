#!/usr/bin/env node

import { runUnifiedAgent } from './agent.js';
import { promises as fs } from 'fs';
import path from 'path';

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
🤖 Landing Page Builder Agent

Usage:
  npm start -- "Your prompt here"

Examples:
  npm start -- "What is the Claude SDK?"
  npm start -- "Build a landing page for a fitness app"

Or use the example scripts:
  npm run dev           # Run with tsx watch
  tsx src/examples/qa-example.ts
  tsx src/examples/landing-page-example.ts
  tsx src/examples/unified-example.ts
`);
    process.exit(0);
  }

  const userInput = args.join(' ');

  console.log('🚀 Starting agent...\n');

  const result = await runUnifiedAgent(userInput);

  if (result.type === 'landing_page') {
    // Save the landing page
    const outputDir = path.join(process.cwd(), 'output');
    await fs.mkdir(outputDir, { recursive: true });

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputPath = path.join(outputDir, `landing-page-${timestamp}.json`);

    await fs.writeFile(
      outputPath,
      JSON.stringify(result.result, null, 2),
      'utf-8'
    );

    console.log(`\n✅ Landing page saved to: ${outputPath}`);
  }

  console.log('\n✨ Done!');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
