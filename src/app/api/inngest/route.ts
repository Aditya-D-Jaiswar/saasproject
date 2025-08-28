import { serve } from 'inngest/next';
import { inngest } from '@/lib/inngest';
import { helloWorldJob, processWebsiteGeneration } from '@/server/jobs/website-jobs';

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    helloWorldJob,
    processWebsiteGeneration,
  ],
});