import { runLandingPageAgent } from '../agent.js';
import { promises as fs } from 'fs';
import path from 'path';

async function main() {
  // Example prompts for different types of landing pages
  const prompts = [
    `Build a landing page for an AI-powered task management app called "TaskAI".
     Include:
     - A hero section with the headline "Manage Your Tasks with AI"
     - A features section with 4 features about AI automation, smart scheduling, natural language input, and team collaboration
     - A pricing section with Free, Pro ($9/month), and Enterprise ($29/month) tiers
     - A testimonials section with 3 customer reviews
     - A CTA section encouraging sign-up
     - A footer with the company name and links`,
  ];

  for (let i = 0; i < prompts.length; i++) {
    const prompt = prompts[i];
    console.log('\n' + '='.repeat(80));
    console.log(`Building Landing Page ${i + 1}...`);
    console.log('='.repeat(80) + '\n');

    const landingPage = await runLandingPageAgent(prompt);

    // Save the landing page data to a JSON file
    const outputDir = path.join(process.cwd(), 'output');
    await fs.mkdir(outputDir, { recursive: true });

    const outputPath = path.join(outputDir, `landing-page-${i + 1}.json`);
    await fs.writeFile(
      outputPath,
      JSON.stringify(landingPage, null, 2),
      'utf-8'
    );

    console.log(`\n📁 Landing page saved to: ${outputPath}`);
    console.log('\n' + '='.repeat(80) + '\n');
  }

  console.log('✅ All landing pages generated successfully!');
}

main().catch(console.error);
