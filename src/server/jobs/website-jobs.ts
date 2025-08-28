import { inngest } from '@/lib/inngest';

export const helloWorldJob = inngest.createFunction(
  { id: 'hello-world' },
  { event: 'test/hello.world' },
  async ({ event, step }) => {
    await step.sleep('wait-a-moment', '1s');
    
    return { 
      message: `Hello ${event.data.name || 'World'}!`,
      timestamp: new Date().toISOString(),
      eventData: event.data,
    };
  }
);

export const processWebsiteGeneration = inngest.createFunction(
  { id: 'process-website-generation' },
  { event: 'website/generation.requested' },
  async ({ event, step }) => {
    const { userId, projectId, prompt } = event.data;

    // Step 1: Validate the request
    const validation = await step.run('validate-request', async () => {
      return {
        valid: true,
        userId,
        projectId,
        prompt,
      };
    });

    // Step 2: Process the generation (placeholder)
    const result = await step.run('generate-website', async () => {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate work
      return {
        success: true,
        generatedContent: `Website generated for prompt: ${prompt}`,
        projectId,
      };
    });

    return { validation, result };
  }
);