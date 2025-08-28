export default function HomePage() {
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
          <div className="bg-card p-6 rounded-lg border shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Foundation Setup Complete</h2>
            <p className="text-muted-foreground">
              Next.js 15 with React 19 and Tailwind v4 ready for development
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}