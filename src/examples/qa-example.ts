import { runQAAgent } from '../agent.js';

async function main() {
  // Example questions
  const questions = [
    "What is the Claude SDK?",
    "How do AI agents work?",
    "What are the benefits of using tools with LLMs?",
    "Explain the concept of function calling in AI models"
  ];

  for (const question of questions) {
    console.log('\n' + '='.repeat(80));
    const answer = await runQAAgent(question);
    console.log('='.repeat(80) + '\n');
  }
}

main().catch(console.error);
