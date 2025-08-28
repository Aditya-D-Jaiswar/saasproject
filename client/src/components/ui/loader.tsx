import { cn } from "@/lib/utils";

interface LoaderProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  text?: string;
}

export function Loader({ className, size = "md", text }: LoaderProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10", 
    lg: "w-16 h-16"
  };

  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <div
        className={cn(
          "rounded-full border-4 border-gray-200 border-t-transparent gradient-bg animate-spin",
          sizeClasses[size]
        )}
        style={{
          borderTopColor: "transparent",
          background: "linear-gradient(135deg, hsl(246, 84%, 67%) 0%, hsl(269, 84%, 68%) 100%)",
          mask: "radial-gradient(closest-side, transparent 79%, black 80%)",
          WebkitMask: "radial-gradient(closest-side, transparent 79%, black 80%)"
        }}
      />
      {text && (
        <p className="mt-4 text-sm text-gray-600 animate-pulse">{text}</p>
      )}
    </div>
  );
}

interface PageLoaderProps {
  isVisible: boolean;
  text?: string;
}

export function PageLoader({ isVisible, text = "Loading..." }: PageLoaderProps) {
  return (
    <div 
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-white transition-all duration-500",
        isVisible ? "opacity-100 visible" : "opacity-0 invisible"
      )}
      role="status"
      aria-label="Loading"
    >
      <div className="text-center">
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded transform rotate-45"></div>
          </div>
          <span className="text-xl font-bold text-text-primary">SaaSify</span>
        </div>
        <Loader size="lg" text={text} />
      </div>
    </div>
  );
}

// Inline loader component for smaller loading states within components
export function InlineLoader({ size = "md", text, className }: LoaderProps) {
  return (
    <div className={cn("flex items-center justify-center p-4", className)}>
      <Loader size={size} text={text} />
    </div>
  );
}

// Button loader for loading states in buttons
export function ButtonLoader({ className }: { className?: string }) {
  return (
    <div 
      className={cn("w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin", className)}
    />
  );
}