import { Check, X, TrendingUp, AlertCircle, BarChart3, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ComparisonFeature {
  feature: string;
  traditional: boolean;
  quickpick: boolean;
  highlight?: boolean;
}

const features: ComparisonFeature[] = [
  { feature: "Real-time Stock Monitoring", traditional: false, quickpick: true },
  { feature: "Expiry Date Tracking", traditional: false, quickpick: true, highlight: true },
  { feature: "Predictive Restocking", traditional: false, quickpick: true },
  { feature: "Data-Driven Insights", traditional: false, quickpick: true, highlight: true },
  { feature: "Automated Alerts", traditional: false, quickpick: true },
  { feature: "Remote Management", traditional: false, quickpick: true },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "30% Revenue Increase",
    description: "Through predictive restocking and reduced stockouts",
  },
  {
    icon: AlertCircle,
    title: "Zero Waste",
    description: "Expiry tracking eliminates product waste and losses",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Data insights for better business decisions",
  },
  {
    icon: Clock,
    title: "24/7 Monitoring",
    description: "Always-on IoT sensors ensure optimal operation",
  },
];

export default function WhyQuickPick() {
  return (
    <section id="why-quickpick" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="badge-section">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            QuickPick vs <span className="text-muted-foreground">Traditional Vending</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            See how our IoT-powered solution outperforms conventional vending machines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card className="p-8 border-card-border">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <X className="h-6 w-6 text-muted-foreground" />
              Traditional Vending
            </h3>
            <div className="space-y-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-muted-foreground">
                  <X className="h-5 w-5 flex-shrink-0" />
                  <span>{item.feature}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 border-l-4 border-l-primary border-card-border bg-primary/5">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Check className="h-6 w-6 text-primary" />
              QuickPick Solution
            </h3>
            <div className="space-y-4">
              {features.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 ${item.highlight ? "font-semibold" : ""}`}
                >
                  <Check className={`h-5 w-5 flex-shrink-0 ${item.highlight ? "text-primary" : "text-green-600"}`} />
                  <span className={item.highlight ? "text-primary" : ""}>
                    {item.feature}
                    {item.highlight && <Badge variant="secondary" className="ml-2 text-xs">Key Feature</Badge>}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">Key Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={index}
                  className="p-6 text-center border-card-border hover-elevate"
                  data-testid={`card-benefit-${index}`}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
