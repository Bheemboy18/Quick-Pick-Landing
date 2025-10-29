import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import iotSensingImg from "@assets/generated_images/IoT_sensing_illustration_b4034ef8.png";
import predictiveImg from "@assets/generated_images/Predictive_restocking_illustration_ea35f38e.png";
import expiryImg from "@assets/generated_images/Expiry_alerts_illustration_28586029.png";

interface Step {
  number: string;
  title: string;
  description: string;
  image: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "IoT Sensing",
    description: "Real-time sensors monitor stock levels, temperature, and product status 24/7 with precision accuracy.",
    image: iotSensingImg,
  },
  {
    number: "02",
    title: "Predictive Restocking",
    description: "AI-powered analytics predict demand patterns and automatically trigger restocking before items run out.",
    image: predictiveImg,
  },
  {
    number: "03",
    title: "Expiry Alerts",
    description: "Smart tracking system alerts you about upcoming expiry dates, ensuring fresh products always.",
    image: expiryImg,
  },
];

export default function HowItWorks() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="badge-section">
            How It Works
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Three Simple Steps to <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">Smart Vending</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Our IoT-powered system transforms traditional vending into an intelligent, predictive solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card
              key={step.number}
              className={`p-8 relative border-card-border hover-elevate transition-all duration-500 ${
                visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              data-testid={`card-step-${index}`}
            >
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">{step.number}</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="w-32 h-32 mx-auto mb-6 rounded-lg overflow-hidden flex items-center justify-center bg-muted/30">
                  <img src={step.image} alt={step.title} className="w-full h-full object-contain p-4" />
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center items-center gap-4">
          {steps.map((_, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${visibleCards[index] ? "bg-primary" : "bg-muted"}`} />
              {index < steps.length - 1 && <div className="w-12 h-0.5 bg-border mx-2" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
