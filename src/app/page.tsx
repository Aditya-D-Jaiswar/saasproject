'use client';

import { trpc } from '@/components/providers/trpc-provider';

export default function HomePage() {
  const hello = trpc.hello.useQuery({ name: 'Next.js 15' });
  const triggerHelloJob = trpc.triggerHelloJob.useMutation();
  const triggerWebsiteGeneration = trpc.triggerWebsiteGeneration.useMutation();

  const handleTriggerHello = () => {
    triggerHelloJob.mutate({ name: 'Background Job' });
  };

  const handleTriggerWebsite = () => {
    triggerWebsiteGeneration.mutate({
      userId: 'user-123',
      projectId: 'project-456',
      prompt: 'Create a beautiful landing page for a SaaS product',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold gradient-text mb-6">
            AI Vibe Coding Website Builder
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Building the foundation for AI-powered website creation
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            <div className="bg-card p-6 rounded-lg border shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Foundation Setup Complete</h2>
              <p className="text-muted-foreground">
                Next.js 15 with React 19 and Tailwind v4 ready for development
              </p>
            </div>
            
            <div className="bg-card p-6 rounded-lg border shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">tRPC Integration</h2>
              {hello.isLoading ? (
                <p className="text-muted-foreground">Loading...</p>
              ) : hello.error ? (
                <p className="text-destructive">Error: {hello.error.message}</p>
              ) : (
                <div>
                  <p className="text-muted-foreground mb-2">{hello.data?.greeting}</p>
                  <p className="text-xs text-muted-foreground">
                    Timestamp: {hello.data?.timestamp}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-card p-6 rounded-lg border shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Background Jobs</h2>
              <div className="space-y-3">
                <button
                  onClick={handleTriggerHello}
                  disabled={triggerHelloJob.isPending}
                  className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
                >
                  {triggerHelloJob.isPending ? 'Triggering...' : 'Trigger Hello Job'}
                </button>
                
                <button
                  onClick={handleTriggerWebsite}
                  disabled={triggerWebsiteGeneration.isPending}
                  className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 disabled:opacity-50"
                >
                  {triggerWebsiteGeneration.isPending ? 'Triggering...' : 'Trigger Website Job'}
                </button>

                {(triggerHelloJob.data || triggerWebsiteGeneration.data) && (
                  <div className="mt-4 p-3 bg-muted rounded-md">
                    <p className="text-sm text-muted-foreground">
                      Job triggered successfully!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}