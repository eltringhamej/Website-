import Anthropic from '@anthropic-ai/sdk';
import type {
  HeroSection,
  FeaturesSection,
  PricingSection,
  TestimonialsSection,
  CTASection,
  FooterSection,
  LandingPage,
  LandingPageSection
} from './types.js';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Define tools for building UI components
const tools: Anthropic.Tool[] = [
  {
    name: 'create_hero_section',
    description: 'Creates a hero section for the landing page with headline, subheadline, and call-to-action button.',
    input_schema: {
      type: 'object',
      properties: {
        headline: {
          type: 'string',
          description: 'The main headline text for the hero section'
        },
        subheadline: {
          type: 'string',
          description: 'The subheadline or description text'
        },
        ctaText: {
          type: 'string',
          description: 'Text for the call-to-action button'
        },
        ctaLink: {
          type: 'string',
          description: 'URL or route for the CTA button'
        },
        backgroundColor: {
          type: 'string',
          description: 'Background color (hex, rgb, or CSS color name)'
        }
      },
      required: ['headline', 'subheadline', 'ctaText', 'ctaLink']
    }
  },
  {
    name: 'create_features_section',
    description: 'Creates a features section showcasing product or service features.',
    input_schema: {
      type: 'object',
      properties: {
        sectionTitle: {
          type: 'string',
          description: 'Title for the features section'
        },
        sectionDescription: {
          type: 'string',
          description: 'Optional description for the section'
        },
        features: {
          type: 'array',
          description: 'Array of feature objects',
          items: {
            type: 'object',
            properties: {
              icon: {
                type: 'string',
                description: 'Icon name or emoji for the feature'
              },
              title: {
                type: 'string',
                description: 'Feature title'
              },
              description: {
                type: 'string',
                description: 'Feature description'
              }
            },
            required: ['icon', 'title', 'description']
          }
        },
        layout: {
          type: 'string',
          enum: ['grid', 'list', 'cards'],
          description: 'Layout style for features'
        }
      },
      required: ['sectionTitle', 'features', 'layout']
    }
  },
  {
    name: 'create_pricing_section',
    description: 'Creates a pricing section with different pricing tiers.',
    input_schema: {
      type: 'object',
      properties: {
        sectionTitle: {
          type: 'string',
          description: 'Title for the pricing section'
        },
        sectionDescription: {
          type: 'string',
          description: 'Optional description for the pricing section'
        },
        tiers: {
          type: 'array',
          description: 'Array of pricing tier objects',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'Name of the pricing tier'
              },
              price: {
                type: 'string',
                description: 'Price amount'
              },
              period: {
                type: 'string',
                description: 'Billing period (e.g., /month, /year)'
              },
              features: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of features included in this tier'
              },
              ctaText: {
                type: 'string',
                description: 'CTA button text for this tier'
              },
              highlighted: {
                type: 'boolean',
                description: 'Whether this tier should be highlighted'
              }
            },
            required: ['name', 'price', 'period', 'features', 'ctaText']
          }
        }
      },
      required: ['sectionTitle', 'tiers']
    }
  },
  {
    name: 'create_testimonials_section',
    description: 'Creates a testimonials section with customer reviews and feedback.',
    input_schema: {
      type: 'object',
      properties: {
        sectionTitle: {
          type: 'string',
          description: 'Title for the testimonials section'
        },
        testimonials: {
          type: 'array',
          description: 'Array of testimonial objects',
          items: {
            type: 'object',
            properties: {
              quote: {
                type: 'string',
                description: 'The testimonial quote'
              },
              author: {
                type: 'string',
                description: 'Name of the person giving the testimonial'
              },
              role: {
                type: 'string',
                description: 'Job title or role of the person'
              },
              company: {
                type: 'string',
                description: 'Company name'
              }
            },
            required: ['quote', 'author', 'role']
          }
        }
      },
      required: ['sectionTitle', 'testimonials']
    }
  },
  {
    name: 'create_cta_section',
    description: 'Creates a call-to-action section to encourage user action.',
    input_schema: {
      type: 'object',
      properties: {
        headline: {
          type: 'string',
          description: 'Main headline for the CTA section'
        },
        description: {
          type: 'string',
          description: 'Description or supporting text'
        },
        primaryButtonText: {
          type: 'string',
          description: 'Text for the primary CTA button'
        },
        primaryButtonLink: {
          type: 'string',
          description: 'Link for the primary button'
        },
        secondaryButtonText: {
          type: 'string',
          description: 'Optional secondary button text'
        },
        secondaryButtonLink: {
          type: 'string',
          description: 'Optional secondary button link'
        },
        backgroundColor: {
          type: 'string',
          description: 'Background color for the CTA section'
        }
      },
      required: ['headline', 'description', 'primaryButtonText', 'primaryButtonLink']
    }
  },
  {
    name: 'create_footer_section',
    description: 'Creates a footer section with company info and links.',
    input_schema: {
      type: 'object',
      properties: {
        companyName: {
          type: 'string',
          description: 'Company or product name'
        },
        tagline: {
          type: 'string',
          description: 'Optional company tagline'
        },
        links: {
          type: 'array',
          description: 'Array of footer links',
          items: {
            type: 'object',
            properties: {
              text: {
                type: 'string',
                description: 'Link text'
              },
              url: {
                type: 'string',
                description: 'Link URL'
              }
            },
            required: ['text', 'url']
          }
        },
        socialLinks: {
          type: 'object',
          description: 'Social media links',
          properties: {
            twitter: { type: 'string' },
            linkedin: { type: 'string' },
            github: { type: 'string' },
            facebook: { type: 'string' }
          }
        },
        copyright: {
          type: 'string',
          description: 'Copyright text'
        }
      },
      required: ['companyName', 'links']
    }
  }
];

// Tool execution functions
function executeToolCall(toolName: string, toolInput: any): LandingPageSection {
  switch (toolName) {
    case 'create_hero_section':
      return {
        type: 'hero',
        ...toolInput
      } as HeroSection;

    case 'create_features_section':
      return {
        type: 'features',
        ...toolInput
      } as FeaturesSection;

    case 'create_pricing_section':
      return {
        type: 'pricing',
        ...toolInput
      } as PricingSection;

    case 'create_testimonials_section':
      return {
        type: 'testimonials',
        ...toolInput
      } as TestimonialsSection;

    case 'create_cta_section':
      return {
        type: 'cta',
        ...toolInput
      } as CTASection;

    case 'create_footer_section':
      return {
        type: 'footer',
        ...toolInput
      } as FooterSection;

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

// Main agent function
export async function runLandingPageAgent(userPrompt: string): Promise<LandingPage> {
  console.log('🤖 Starting Landing Page Builder Agent...\n');
  console.log(`📝 User Request: ${userPrompt}\n`);

  const sections: LandingPageSection[] = [];
  let conversationHistory: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: userPrompt
    }
  ];

  let continueLoop = true;
  let iterationCount = 0;
  const maxIterations = 20;

  while (continueLoop && iterationCount < maxIterations) {
    iterationCount++;
    console.log(`\n--- Iteration ${iterationCount} ---`);

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      tools,
      messages: conversationHistory
    });

    console.log(`Stop Reason: ${response.stop_reason}`);

    // Process the response
    const assistantMessage: Anthropic.MessageParam = {
      role: 'assistant',
      content: response.content
    };
    conversationHistory.push(assistantMessage);

    // Handle different stop reasons
    if (response.stop_reason === 'end_turn') {
      // Agent is done
      console.log('\n✅ Agent finished building the landing page.');

      // Extract any final text response
      const textContent = response.content.find(block => block.type === 'text');
      if (textContent && textContent.type === 'text') {
        console.log(`\n💬 Agent: ${textContent.text}`);
      }

      continueLoop = false;
    } else if (response.stop_reason === 'tool_use') {
      // Process tool calls
      const toolResults: Anthropic.ToolResultBlockParam[] = [];

      for (const block of response.content) {
        if (block.type === 'tool_use') {
          console.log(`\n🔧 Tool Called: ${block.name}`);
          console.log(`📊 Input:`, JSON.stringify(block.input, null, 2));

          try {
            const componentSection = executeToolCall(block.name, block.input);
            sections.push(componentSection);

            toolResults.push({
              type: 'tool_result',
              tool_use_id: block.id,
              content: JSON.stringify({
                success: true,
                message: `${block.name} created successfully`,
                component: componentSection
              })
            });

            console.log(`✓ Component created: ${componentSection.type}`);
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            toolResults.push({
              type: 'tool_result',
              tool_use_id: block.id,
              content: JSON.stringify({
                success: false,
                error: errorMessage
              }),
              is_error: true
            });

            console.log(`✗ Error: ${errorMessage}`);
          }
        } else if (block.type === 'text') {
          console.log(`\n💬 Agent: ${block.text}`);
        }
      }

      // Add tool results to conversation
      if (toolResults.length > 0) {
        conversationHistory.push({
          role: 'user',
          content: toolResults
        });
      }
    } else if (response.stop_reason === 'max_tokens') {
      console.log('\n⚠️  Warning: Max tokens reached');
      continueLoop = false;
    }
  }

  if (iterationCount >= maxIterations) {
    console.log('\n⚠️  Warning: Max iterations reached');
  }

  // Build the final landing page object
  const landingPage: LandingPage = {
    title: 'AI Generated Landing Page',
    description: 'A landing page built by an AI agent using Claude SDK',
    sections,
    metadata: {
      author: 'Claude Landing Page Builder Agent',
      keywords: ['AI', 'landing page', 'automation']
    }
  };

  console.log(`\n\n🎉 Landing Page Complete!`);
  console.log(`📦 Total sections created: ${sections.length}`);
  sections.forEach((section, idx) => {
    console.log(`   ${idx + 1}. ${section.type}`);
  });

  return landingPage;
}

// Q&A Agent function
export async function runQAAgent(question: string): Promise<string> {
  console.log('🤖 Starting Q&A Agent...\n');
  console.log(`❓ Question: ${question}\n`);

  const response = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: question
      }
    ]
  });

  const textContent = response.content.find(block => block.type === 'text');
  if (textContent && textContent.type === 'text') {
    console.log(`\n💬 Answer: ${textContent.text}\n`);
    return textContent.text;
  }

  return 'No answer available';
}

// Unified agent that can handle both Q&A and landing page building
export async function runUnifiedAgent(userInput: string): Promise<{ type: 'qa' | 'landing_page'; result: string | LandingPage }> {
  console.log('🤖 Starting Unified Agent...\n');

  // First, ask Claude to determine the intent
  const intentResponse = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `You are an intent classifier. Determine if the following user request is:
1. A question that needs an answer (respond with "QA")
2. A request to build a landing page or website (respond with "LANDING_PAGE")

User request: "${userInput}"

Respond with only "QA" or "LANDING_PAGE".`
      }
    ]
  });

  const intentText = intentResponse.content.find(block => block.type === 'text');
  const intent = intentText && intentText.type === 'text' ? intentText.text.trim() : 'QA';

  console.log(`🎯 Intent detected: ${intent}\n`);

  if (intent === 'LANDING_PAGE') {
    const landingPage = await runLandingPageAgent(userInput);
    return { type: 'landing_page', result: landingPage };
  } else {
    const answer = await runQAAgent(userInput);
    return { type: 'qa', result: answer };
  }
}

export { tools };
