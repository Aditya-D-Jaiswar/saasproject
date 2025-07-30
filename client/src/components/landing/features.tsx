import { TrendingUp, Users, Shield, Settings, Plug, Smartphone } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Advanced Analytics",
    description:
      "Get deep insights into your business performance with real-time analytics, custom dashboards, and automated reporting.",
    color: "text-primary bg-primary/10",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Enable seamless teamwork with shared workspaces, real-time collaboration tools, and integrated communication features.",
    color: "text-secondary bg-secondary/10",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Protect your data with bank-level encryption, SSO integration, compliance certifications, and advanced access controls.",
    color: "text-accent bg-accent/10",
  },
  {
    icon: Settings,
    title: "Workflow Automation",
    description:
      "Automate repetitive tasks and complex workflows with our intuitive automation builder and pre-built templates.",
    color: "text-success bg-success/10",
  },
  {
    icon: Plug,
    title: "API Integrations",
    description:
      "Connect with 500+ popular tools and services through our robust API and extensive integration marketplace.",
    color: "text-purple-600 bg-purple-100",
  },
  {
    icon: Smartphone,
    title: "Mobile Excellence",
    description:
      "Access your workspace anywhere with our native mobile apps and fully responsive web interface.",
    color: "text-orange-600 bg-orange-100",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Everything you need to <span className="gradient-text">succeed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive suite of tools and features helps businesses of all
            sizes streamline operations and accelerate growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card card-hover bg-white p-8 rounded-2xl border border-gray-100 shadow-lg"
            >
              <div
                className={`feature-icon w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}
              >
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
