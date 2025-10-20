# Landing Page Builder Agent

An intelligent AI agent built with the Claude SDK that can:
1. Answer questions about any topic
2. Build complete landing pages using UI components as tool calls

## Features

- **Dual-Mode Agent**: Automatically detects whether you're asking a question or requesting a landing page
- **Component-Based Architecture**: Uses tool calls to build different sections of a landing page
- **6 UI Components**: Hero, Features, Pricing, Testimonials, CTA, and Footer
- **React Components**: Pre-built React components for rendering the landing pages
- **Type-Safe**: Built with TypeScript for better developer experience

## Architecture

### Agent System

The agent uses Claude's function calling capability to build landing pages. Each UI component is defined as a tool:

- `create_hero_section` - Creates a hero section with headline, subheadline, and CTA
- `create_features_section` - Creates a features grid/list/cards layout
- `create_pricing_section` - Creates pricing tiers with features
- `create_testimonials_section` - Creates customer testimonials
- `create_cta_section` - Creates a call-to-action section
- `create_footer_section` - Creates a footer with links and social media

### How It Works

1. **User Input**: You provide a prompt (either a question or a request to build a landing page)
2. **Intent Detection**: The unified agent determines if it's a Q&A or landing page request
3. **Tool Execution**: For landing pages, Claude makes tool calls to create each section
4. **Component Assembly**: Each tool call adds a section to the landing page
5. **Output**: The agent returns either an answer (for Q&A) or a complete landing page structure

### Example Flow

```
User: "Build a landing page for a fitness app"
  ↓
Agent: Analyzes request and identifies components needed
  ↓
Tool Call 1: create_hero_section(headline: "Get Fit with AI", ...)
  ↓
Tool Call 2: create_features_section(features: [...])
  ↓
Tool Call 3: create_pricing_section(tiers: [...])
  ↓
... more tool calls ...
  ↓
Output: Complete LandingPage object with all sections
```

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up your environment variables:

```bash
export ANTHROPIC_API_KEY=your_api_key_here
```

## Usage

### Running Examples

#### Q&A Mode

```bash
npm run build
tsx src/examples/qa-example.ts
```

#### Landing Page Builder

```bash
tsx src/examples/landing-page-example.ts
```

#### Unified Agent

```bash
tsx src/examples/unified-example.ts
```

### Using the Agent Programmatically

#### Question & Answer

```typescript
import { runQAAgent } from './agent.js';

const answer = await runQAAgent('What is machine learning?');
console.log(answer);
```

#### Building a Landing Page

```typescript
import { runLandingPageAgent } from './agent.js';

const landingPage = await runLandingPageAgent(
  'Build a landing page for a project management tool with hero, features, and pricing sections'
);

console.log(landingPage);
// Returns a structured LandingPage object with all sections
```

#### Unified Agent (Auto-Detect)

```typescript
import { runUnifiedAgent } from './agent.js';

// Will automatically detect if it's a question or landing page request
const result = await runUnifiedAgent('Your input here');

if (result.type === 'qa') {
  console.log('Answer:', result.result);
} else {
  console.log('Landing Page:', result.result);
}
```

### Rendering with React

```typescript
import { LandingPage } from './components/LandingPage.js';
import { landingPageData } from './generated-data.js';

function App() {
  return <LandingPage landingPage={landingPageData} />;
}
```

## Project Structure

```
├── src/
│   ├── agent.ts                    # Main agent logic with tool definitions
│   ├── types.ts                    # TypeScript type definitions
│   ├── components/                 # React components
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTA.tsx
│   │   ├── Footer.tsx
│   │   ├── LandingPage.tsx        # Main landing page component
│   │   └── index.ts
│   └── examples/                   # Example usage scripts
│       ├── qa-example.ts
│       ├── landing-page-example.ts
│       └── unified-example.ts
├── package.json
├── tsconfig.json
└── README.md
```

## API Reference

### Agent Functions

#### `runQAAgent(question: string): Promise<string>`

Runs the agent in Q&A mode to answer questions.

**Parameters:**
- `question`: The question to ask

**Returns:** The answer as a string

#### `runLandingPageAgent(prompt: string): Promise<LandingPage>`

Runs the agent in landing page building mode.

**Parameters:**
- `prompt`: Description of the landing page to build

**Returns:** A `LandingPage` object with all sections

#### `runUnifiedAgent(input: string): Promise<{type: 'qa' | 'landing_page', result: string | LandingPage}>`

Automatically detects intent and runs the appropriate agent mode.

**Parameters:**
- `input`: Either a question or a landing page request

**Returns:** An object with `type` and `result`

### Component Types

All components are fully typed with TypeScript. See `src/types.ts` for detailed type definitions.

## Available Tool Calls

### create_hero_section
```typescript
{
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundColor?: string;
}
```

### create_features_section
```typescript
{
  sectionTitle: string;
  sectionDescription?: string;
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  layout: 'grid' | 'list' | 'cards';
}
```

### create_pricing_section
```typescript
{
  sectionTitle: string;
  sectionDescription?: string;
  tiers: Array<{
    name: string;
    price: string;
    period: string;
    features: string[];
    ctaText: string;
    highlighted?: boolean;
  }>;
}
```

### create_testimonials_section
```typescript
{
  sectionTitle: string;
  testimonials: Array<{
    quote: string;
    author: string;
    role: string;
    company?: string;
  }>;
}
```

### create_cta_section
```typescript
{
  headline: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  backgroundColor?: string;
}
```

### create_footer_section
```typescript
{
  companyName: string;
  tagline?: string;
  links: Array<{
    text: string;
    url: string;
  }>;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    facebook?: string;
  };
  copyright?: string;
}
```

## Example Prompts

### Landing Page Examples

**SaaS Product:**
```
Build a landing page for a cloud storage service called "CloudVault".
Include hero with headline about secure storage, 4 features about
encryption, sharing, backup, and mobile access, 3 pricing tiers,
customer testimonials, and a footer.
```

**E-commerce:**
```
Create a landing page for an online course platform. Include hero,
features highlighting course quality and learning paths, pricing
for individual and team plans, testimonials from students, and footer.
```

**Mobile App:**
```
Build a landing page for a meditation app with a calming hero section,
features about guided meditation and sleep stories, simple pricing,
user testimonials, and footer with social links.
```

## Advanced Usage

### Customizing the Agent

You can modify the system prompt in `agent.ts` to change how the agent behaves:

```typescript
const systemPrompt = `You are a landing page builder. When given a request,
analyze what components are needed and use the available tools to build
each section. Always include a hero and footer at minimum.`;
```

### Adding New Components

1. Define the type in `src/types.ts`
2. Add the tool definition in `src/agent.ts`
3. Create the React component in `src/components/`
4. Update the `executeToolCall` function
5. Add the component to `LandingPage.tsx`

## Environment Variables

- `ANTHROPIC_API_KEY` - Your Anthropic API key (required)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Credits

Built with:
- [Anthropic Claude SDK](https://github.com/anthropics/anthropic-sdk-typescript)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
