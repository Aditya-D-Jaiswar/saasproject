import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    price: { monthly: 19, annual: 15 },
    features: [
      "Up to 5 users",
      "10GB storage",
      "Basic analytics",
      "Email support",
      "Core integrations",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Professional",
    description: "Best for growing businesses",
    price: { monthly: 59, annual: 47 },
    features: [
      "Up to 25 users",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "All integrations",
      "Workflow automation",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    price: { monthly: "Custom", annual: "Custom" },
    features: [
      "Unlimited users",
      "Unlimited storage",
      "Custom analytics",
      "24/7 phone support",
      "Custom integrations",
      "Advanced security",
      "Dedicated manager",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Choose your <span className="gradient-text">perfect plan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Start free and scale as you grow. All plans include our core
            features with no hidden fees.
          </p>

          <div className="inline-flex items-center bg-white rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                !isAnnual
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                isAnnual
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Annual{" "}
              <span className="text-success text-sm font-medium">(-20%)</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card bg-white rounded-2xl p-8 shadow-lg border card-hover relative ${
                plan.featured
                  ? "featured border-primary shadow-2xl"
                  : "border-gray-100"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    {typeof plan.price.monthly === "number"
                      ? `$${isAnnual ? plan.price.annual : plan.price.monthly}`
                      : plan.price.monthly}
                  </span>
                  {typeof plan.price.monthly === "number" && (
                    <span className="text-gray-600">/month</span>
                  )}
                </div>
                <Button
                  className={`w-full py-3 px-6 font-semibold transition-all duration-200 ${
                    plan.featured
                      ? "gradient-bg text-white hover:opacity-90"
                      : "bg-gray-100 text-text-primary hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>

              <div className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
