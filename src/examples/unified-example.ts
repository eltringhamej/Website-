import { runUnifiedAgent } from '../agent.js';
import { promises as fs } from 'fs';
import path from 'path';

async function main() {
  console.log('🤖 Unified Agent Demo\n');
  console.log('This agent can handle both questions and landing page requests.\n');

  // Test with different types of inputs
  const inputs = [
    {
      type: 'Question',
      input: 'What are the key components of a good landing page?'
    },
    {
      type: 'Landing Page Request',
      input: `Create a landing page for a SaaS productivity tool called "FocusFlow".
              Include a hero, 3 features about focus modes, analytics, and integrations,
              pricing with 2 tiers, and a footer.`
    },
    {
      type: 'Question',
      input: 'How do tool calls work in the Claude API?'
    }
  ];

  for (let i = 0; i < inputs.length; i++) {
    const { type, input } = inputs[i];
    console.log('\n' + '='.repeat(80));
    console.log(`${i + 1}. ${type}`);
    console.log('='.repeat(80) + '\n');

    const result = await runUnifiedAgent(input);

    if (result.type === 'qa') {
      console.log('✅ Answer received and displayed above.\n');
    } else if (result.type === 'landing_page') {
      // Save landing page to file
      const outputDir = path.join(process.cwd(), 'output');
      await fs.mkdir(outputDir, { recursive: true });

      const outputPath = path.join(outputDir, `unified-landing-page-${i + 1}.json`);
      await fs.writeFile(
        outputPath,
        JSON.stringify(result.result, null, 2),
        'utf-8'
      );

      console.log(`\n📁 Landing page saved to: ${outputPath}\n`);
    }

    console.log('='.repeat(80) + '\n');
  }

  console.log('✅ Unified agent demo complete!');
}

main().catch(console.error);
