import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle, Rocket } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-surface via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:pr-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Rocket className="w-4 h-4 mr-2" />
              <span>New: AI-Powered Analytics Dashboard</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Transform Your Business with{" "}
              <span className="gradient-text">Powerful SaaS</span> Solutions
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl">
              Streamline operations, boost productivity, and scale effortlessly
              with our comprehensive business platform. Join thousands of
              companies already transforming their workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="gradient-bg text-white px-8 py-4 text-lg font-semibold hover:opacity-90 transition-opacity duration-200">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-gray-200 text-text-primary px-8 py-4 text-lg font-semibold hover:border-primary hover:text-primary transition-colors duration-200"
              >
                <Play className="w-5 h-5 mr-2" />
                <span>Watch Demo</span>
              </Button>
            </div>

            <div className="flex items-center mt-8 space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-success mr-2" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-success mr-2" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-success mr-2" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=800"
              alt="Modern SaaS dashboard interface"
              className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
