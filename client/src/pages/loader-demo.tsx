import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader, InlineLoader, ButtonLoader } from "@/components/ui/loader";

export default function LoaderDemo() {
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState(false);

  const handleAsyncAction = () => {
    setIsButtonLoading(true);
    setTimeout(() => {
      setIsButtonLoading(false);
    }, 2000);
  };

  const handleInlineLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Loader <span className="gradient-text">Components</span>
          </h1>
          <p className="text-gray-600">
            Various loading states and spinner components available in the application.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Loaders</CardTitle>
              <CardDescription>
                Different sizes and text options for loading indicators.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Small Loader</h4>
                <Loader size="sm" />
              </div>
              <div>
                <h4 className="font-medium mb-2">Medium Loader with Text</h4>
                <Loader size="md" text="Processing..." />
              </div>
              <div>
                <h4 className="font-medium mb-2">Large Loader</h4>
                <Loader size="lg" text="Please wait..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Interactive Examples</CardTitle>
              <CardDescription>
                Buttons and content areas with loading states.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Button with Loader</h4>
                <Button 
                  onClick={handleAsyncAction}
                  disabled={isButtonLoading}
                  className="gradient-bg text-white"
                >
                  {isButtonLoading ? (
                    <>
                      <ButtonLoader className="mr-2" />
                      Loading...
                    </>
                  ) : (
                    "Click to Load"
                  )}
                </Button>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Inline Content Loader</h4>
                <Button onClick={handleInlineLoading} variant="outline">
                  Trigger Inline Loading
                </Button>
                <div className="mt-2 min-h-[100px] border rounded-lg">
                  {isLoading ? (
                    <InlineLoader text="Loading content..." />
                  ) : (
                    <div className="p-4">
                      <p className="text-gray-600">Content loaded successfully!</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Usage Examples</CardTitle>
            <CardDescription>
              Code snippets showing how to implement the loaders in your components.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Page Loader (App.tsx)</h4>
                <code className="block bg-gray-100 p-3 rounded text-sm">
                  {`<PageLoader isVisible={isLoading} text="Initializing..." />`}
                </code>
              </div>
              <div>
                <h4 className="font-medium mb-2">Button with Loading State</h4>
                <code className="block bg-gray-100 p-3 rounded text-sm">
                  {`<Button disabled={loading}>
  {loading ? <><ButtonLoader className="mr-2" />Loading...</> : "Submit"}
</Button>`}
                </code>
              </div>
              <div>
                <h4 className="font-medium mb-2">Inline Content Loading</h4>
                <code className="block bg-gray-100 p-3 rounded text-sm">
                  {`{isLoading ? <InlineLoader text="Loading..." /> : <YourContent />}`}
                </code>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}